import { lazy, Suspense, useCallback, useEffect, useRef, useState } from "react";
import {
  Camera,
  CameraOff,
  Check,
  Download,
  LoaderCircle,
  LockKeyhole,
  RotateCcw,
  ScanFace,
  Sparkles,
} from "lucide-react";
import type { FaceLandmarker } from "@mediapipe/tasks-vision";
import { Button } from "@/components/ui/button";
import { GlassesFrame } from "@/components/orbit/glasses-frames";
import {
  FRAME_COLORS,
  FRAME_IDS,
  readFacialPose,
  smoothGlassesFit,
  type FrameColorId,
  type FrameId,
  type GlassesFit,
} from "@/lib/glasses";
import { calculateGlassesAttachment, type GlassesAttachment } from "@/lib/glasses-attachment";
import type { GlassesModelHandle } from "@/components/orbit/glasses-model";
import { images } from "@/lib/orbit";
import { useI18n } from "@/lib/i18n";

type CameraStatus = "idle" | "starting" | "ready" | "error";

const MAX_DETECTION_INTERVAL = 1000 / 30;
const GlassesModel = lazy(() => import("@/components/orbit/glasses-model"));

export function VirtualTryOn() {
  const { t } = useI18n();
  const copy = t.tryOn;
  const videoRef = useRef<HTMLVideoElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const modelHandleRef = useRef<GlassesModelHandle | null>(null);
  const attachmentRef = useRef<GlassesAttachment | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const landmarkerRef = useRef<FaceLandmarker | null>(null);
  const animationRef = useRef<number | null>(null);
  const sessionRef = useRef(0);
  const sizeRef = useRef(1);
  const fitRef = useRef<GlassesFit | null>(null);
  const targetFitRef = useRef<GlassesFit | null>(null);
  const faceVisibleRef = useRef(false);
  const [status, setStatus] = useState<CameraStatus>("idle");
  const [hasStream, setHasStream] = useState(false);
  const [faceVisible, setFaceVisible] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [frameId, setFrameId] = useState<FrameId>("rectangle");
  const [colorId, setColorId] = useState<FrameColorId>("ink");
  const [size, setSize] = useState(100);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [triangles, setTriangles] = useState<number[]>([]);

  const selectedColor = FRAME_COLORS.find((color) => color.id === colorId) ?? FRAME_COLORS[0];

  const updateFaceVisibility = useCallback((visible: boolean) => {
    if (faceVisibleRef.current === visible) return;
    faceVisibleRef.current = visible;
    setFaceVisible(visible);
  }, []);

  const releaseCamera = useCallback((updateState = true) => {
    sessionRef.current += 1;
    if (animationRef.current !== null) cancelAnimationFrame(animationRef.current);
    animationRef.current = null;
    streamRef.current?.getTracks().forEach((track) => track.stop());
    streamRef.current = null;
    landmarkerRef.current?.close();
    landmarkerRef.current = null;
    if (videoRef.current) videoRef.current.srcObject = null;
    fitRef.current = null;
    targetFitRef.current = null;
    faceVisibleRef.current = false;
    attachmentRef.current = null;
    modelHandleRef.current = null;
    if (updateState) {
      setStatus("idle");
      setHasStream(false);
      setFaceVisible(false);
      setErrorMessage("");
      setSaved(false);
    }
  }, []);

  useEffect(() => {
    sizeRef.current = size / 100;
  }, [size]);

  useEffect(() => () => releaseCamera(false), [releaseCamera]);

  const startCamera = async () => {
    releaseCamera();
    const session = sessionRef.current;
    setStatus("starting");
    setErrorMessage("");
    setSaved(false);

    if (!navigator.mediaDevices?.getUserMedia) {
      setStatus("error");
      setErrorMessage(copy.unsupported);
      return;
    }

    let cameraStarted = false;
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: "user",
          width: { ideal: 1280 },
          height: { ideal: 720 },
          frameRate: { ideal: 30, max: 30 },
        },
        audio: false,
      });
      if (session !== sessionRef.current) {
        stream.getTracks().forEach((track) => track.stop());
        return;
      }
      streamRef.current = stream;
      const video = videoRef.current;
      if (!video) throw new Error("Camera preview is unavailable");
      video.srcObject = stream;
      setHasStream(true);
      await video.play();
      cameraStarted = true;
      if (session !== sessionRef.current) return;

      const { FaceLandmarker: Tracker, FilesetResolver } = await import("@mediapipe/tasks-vision");
      const connections = Tracker.FACE_LANDMARKS_TESSELATION;
      const indices: number[] = [];
      for (let i = 0; i < connections.length; i += 3) {
        const first = connections[i],
          second = connections[i + 1];
        if (first && second) indices.push(first.start, first.end, second.end);
      }
      setTriangles(indices);
      const vision = await FilesetResolver.forVisionTasks("/mediapipe");
      let tracker: FaceLandmarker;
      try {
        tracker = await Tracker.createFromOptions(vision, {
          baseOptions: { modelAssetPath: "/models/face_landmarker.task", delegate: "GPU" },
          runningMode: "VIDEO",
          numFaces: 1,
          minFaceDetectionConfidence: 0.5,
          minFacePresenceConfidence: 0.5,
          outputFacialTransformationMatrixes: true,
        });
      } catch {
        tracker = await Tracker.createFromOptions(vision, {
          baseOptions: { modelAssetPath: "/models/face_landmarker.task", delegate: "CPU" },
          runningMode: "VIDEO",
          numFaces: 1,
          minFaceDetectionConfidence: 0.5,
          minFacePresenceConfidence: 0.5,
          outputFacialTransformationMatrixes: true,
        });
      }
      if (session !== sessionRef.current) {
        tracker.close();
        return;
      }
      landmarkerRef.current = tracker;
      setStatus("ready");

      let lastVideoTime = -1;
      let lastDetection = 0;
      let lastAnimation = performance.now();
      let missingFaces = 0;
      const detect = () => {
        if (session !== sessionRef.current) return;
        const currentVideo = videoRef.current;
        const stage = stageRef.current;
        const now = performance.now();
        const elapsed = now - lastAnimation;
        lastAnimation = now;
        try {
          if (
            currentVideo &&
            stage &&
            currentVideo.readyState >= 2 &&
            currentVideo.currentTime !== lastVideoTime &&
            now - lastDetection >= MAX_DETECTION_INTERVAL
          ) {
            lastDetection = now;
            lastVideoTime = currentVideo.currentTime;
            const result = tracker.detectForVideo(currentVideo, now);
            const face = result.faceLandmarks[0];
            const pose = readFacialPose(result.facialTransformationMatrixes[0]?.data);
            const attachment = face
              ? calculateGlassesAttachment(
                  face,
                  { width: currentVideo.videoWidth, height: currentVideo.videoHeight },
                  { width: stage.clientWidth, height: stage.clientHeight },
                  sizeRef.current,
                  pose,
                )
              : null;
            const nextFit = attachment?.fit;

            if (nextFit) {
              missingFaces = 0;
              attachmentRef.current = attachment;
              targetFitRef.current = nextFit;
              updateFaceVisibility(true);
            } else {
              missingFaces += 1;
              // Tolerate brief tracking losses instead of flickering the frame.
              if (missingFaces >= 6) {
                targetFitRef.current = null;
                updateFaceVisibility(false);
              }
            }
          }

          const target = targetFitRef.current;
          if (target) {
            const fit = smoothGlassesFit(fitRef.current, target, elapsed);
            fitRef.current = fit;
          } else if (!target) {
            fitRef.current = null;
          }
        } catch {
          setStatus("error");
          setErrorMessage(copy.modelError);
          updateFaceVisibility(false);
          fitRef.current = null;
          targetFitRef.current = null;
          return;
        }
        animationRef.current = requestAnimationFrame(detect);
      };
      detect();
    } catch (error) {
      if (session !== sessionRef.current) return;
      streamRef.current?.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
      landmarkerRef.current?.close();
      landmarkerRef.current = null;
      fitRef.current = null;
      targetFitRef.current = null;
      setHasStream(false);
      if (videoRef.current) videoRef.current.srcObject = null;
      setStatus("error");
      if (error instanceof DOMException && error.name === "NotAllowedError") {
        setErrorMessage(copy.denied);
      } else if (error instanceof DOMException && error.name === "NotFoundError") {
        setErrorMessage(copy.noCamera);
      } else {
        setErrorMessage(cameraStarted ? copy.modelError : copy.cameraError);
      }
    }
  };

  const savePreview = async () => {
    const video = videoRef.current;
    const stage = stageRef.current;
    const model = modelHandleRef.current;
    const fit = fitRef.current;
    if (!video || !stage || !fit || saving) return;
    if (!model) {
      setErrorMessage(copy.modelError);
      return;
    }

    setSaving(true);
    setSaved(false);
    let imageUrl = "";
    try {
      const outputScale = 1200 / stage.clientWidth;
      const canvas = document.createElement("canvas");
      canvas.width = 1200;
      canvas.height = Math.round(stage.clientHeight * outputScale);
      const context = canvas.getContext("2d");
      if (!context) throw new Error("Image export is unavailable");

      const videoScale = Math.max(
        canvas.width / video.videoWidth,
        canvas.height / video.videoHeight,
      );
      const drawWidth = video.videoWidth * videoScale;
      const drawHeight = video.videoHeight * videoScale;
      context.save();
      context.translate(canvas.width, 0);
      context.scale(-1, 1);
      context.drawImage(
        video,
        (canvas.width - drawWidth) / 2,
        (canvas.height - drawHeight) / 2,
        drawWidth,
        drawHeight,
      );
      context.restore();

      context.drawImage(model.capture(), 0, 0, canvas.width, canvas.height);

      const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/png"));
      if (!blob) throw new Error("Image export is unavailable");
      imageUrl = URL.createObjectURL(blob);
      const anchor = document.createElement("a");
      anchor.href = imageUrl;
      anchor.download = `orbit-${frameId}-glasses-preview.png`;
      anchor.click();
      setSaved(true);
    } catch {
      setErrorMessage(copy.saveError);
    } finally {
      if (imageUrl) URL.revokeObjectURL(imageUrl);
      setSaving(false);
    }
  };

  const statusText =
    status === "starting"
      ? copy.starting
      : status === "ready"
        ? faceVisible
          ? copy.tracking
          : copy.findFace
        : errorMessage || copy.cameraHint;

  const leftFrames = FRAME_IDS.slice(0, 4);
  const rightFrames = FRAME_IDS.slice(4);
  const renderShapeButton = (id: FrameId) => (
    <button
      key={id}
      type="button"
      className={`try-on-shape ${frameId === id ? "is-active" : ""}`}
      aria-pressed={frameId === id}
      onClick={() => {
        setFrameId(id);
        setSaved(false);
      }}
    >
      <GlassesFrame id={id} />
      <span>{copy.styles[id].name}</span>
    </button>
  );

  return (
    <div className="try-on-editorial">
      <div className="faq-header">
        <h2>{copy.eyebrow}</h2>
      </div>

      <div className="try-on-tool">
        <div className="try-on-top-meta">
          <div className="faq-category-label">
            <span className="faq-bracket" aria-hidden="true">
              [-]
            </span>
            <span>{copy.customize}</span>
          </div>
          <span className="try-on-shape-heading">{copy.shapeLabel}</span>
        </div>

        <fieldset className="try-on-shapes-fieldset">
          <legend className="sr-only">{copy.shapeLabel}</legend>
          <div className="try-on-workbench">
            <div className="try-on-shape-rail try-on-shape-rail--left">
              {leftFrames.map(renderShapeButton)}
            </div>

            <div className="try-on-camera-column">
              <div ref={stageRef} className={`try-on-stage ${hasStream ? "has-stream" : ""}`}>
                {!hasStream ? (
                  <div className="try-on-idle">
                    <img src={images.optical} alt="" width="1200" height="800" />
                    <div className="try-on-idle-shade" />
                    <div className="try-on-idle-content">
                      <span className="try-on-camera-icon">
                        <Camera aria-hidden="true" />
                      </span>
                      <h3>{copy.cameraTitle}</h3>
                      <p>{copy.cameraHint}</p>
                      <Button variant="orbit" size="lg" onClick={startCamera}>
                        <Camera aria-hidden="true" /> {status === "error" ? copy.retry : copy.start}
                      </Button>
                    </div>
                  </div>
                ) : null}
                <video
                  ref={videoRef}
                  className="try-on-video"
                  autoPlay
                  muted
                  playsInline
                  aria-label={copy.videoLabel}
                />
                {hasStream && triangles.length > 0 ? (
                  <Suspense fallback={null}>
                    <GlassesModel
                      fitRef={fitRef}
                      attachmentRef={attachmentRef}
                      handleRef={modelHandleRef}
                      videoRef={videoRef}
                      triangles={triangles}
                      id={frameId}
                      color={colorId}
                      onError={() => {
                        setStatus("error");
                        setErrorMessage(copy.modelError);
                      }}
                    />
                  </Suspense>
                ) : null}
                <div className="try-on-stage-top">
                  <span className="try-on-ai-badge">
                    <Sparkles aria-hidden="true" /> {copy.onDevice} · 180°
                  </span>
                  {hasStream ? (
                    <span
                      className={`try-on-live-dot ${faceVisible ? "is-tracking" : ""}`}
                      aria-hidden="true"
                    />
                  ) : null}
                </div>
                <div className="try-on-status" role="status" aria-live="polite">
                  {status === "starting" ? (
                    <LoaderCircle className="spin" aria-hidden="true" />
                  ) : (
                    <ScanFace aria-hidden="true" />
                  )}
                  <span>{statusText}</span>
                </div>
              </div>

              {hasStream ? (
                <div className="try-on-camera-actions">
                  <Button variant="quiet" onClick={() => releaseCamera()}>
                    <CameraOff aria-hidden="true" /> {copy.stop}
                  </Button>
                  {status === "error" ? (
                    <Button variant="orbit" onClick={startCamera}>
                      <RotateCcw aria-hidden="true" /> {copy.retry}
                    </Button>
                  ) : (
                    <Button variant="orbit" onClick={savePreview} disabled={!faceVisible || saving}>
                      {saved ? <Check aria-hidden="true" /> : <Download aria-hidden="true" />}
                      {saving ? copy.saving : saved ? copy.saved : copy.save}
                    </Button>
                  )}
                </div>
              ) : null}
            </div>

            <div className="try-on-shape-rail try-on-shape-rail--right">
              {rightFrames.map(renderShapeButton)}
            </div>
          </div>
        </fieldset>

        <div className="try-on-controls">
          <p className="try-on-style-description">
            <strong>{copy.styles[frameId].name}</strong> — {copy.styles[frameId].description}
          </p>

          <div className="try-on-controls-footer">
            <fieldset>
              <legend>{copy.colorLabel}</legend>
              <div className="try-on-color-row">
                {FRAME_COLORS.map((color) => (
                  <button
                    key={color.id}
                    type="button"
                    className={`try-on-color ${colorId === color.id ? "is-active" : ""}`}
                    aria-label={copy.colors[color.id]}
                    aria-pressed={colorId === color.id}
                    title={copy.colors[color.id]}
                    onClick={() => {
                      setColorId(color.id);
                      setSaved(false);
                    }}
                  >
                    <span style={{ backgroundColor: color.value }} aria-hidden="true" />
                    {colorId === color.id ? <Check aria-hidden="true" /> : null}
                  </button>
                ))}
              </div>
              <span className="try-on-color-name">{copy.colors[colorId]}</span>
            </fieldset>

            <div className="try-on-size-control">
              <label htmlFor="frame-size">{copy.sizeLabel}</label>
              <output htmlFor="frame-size">{size}%</output>
              <input
                id="frame-size"
                type="range"
                min="80"
                max="120"
                step="1"
                value={size}
                onChange={(event) => {
                  setSize(Number(event.target.value));
                  setSaved(false);
                }}
              />
              <Button variant="ghost" size="sm" onClick={() => setSize(100)} disabled={size === 100}>
                <RotateCcw aria-hidden="true" /> {copy.resetFit}
              </Button>
            </div>

            <p className="notice">{copy.inventoryNote}</p>
          </div>

          <div className="try-on-privacy">
            <LockKeyhole aria-hidden="true" />
            <p>
              <strong>{copy.privacyTitle}</strong> {copy.privacy}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
