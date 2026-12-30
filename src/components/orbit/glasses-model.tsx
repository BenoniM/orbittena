import { useEffect, useLayoutEffect, useMemo, useRef, type MutableRefObject } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import type {
  FrameColorId,
  FrameId,
  GlassesFit,
  LensSelection,
} from "@/lib/glasses";
import {
  getGlassesModelScale,
  TRY_ON_CAMERA_FOV,
  type GlassesAttachment,
} from "@/lib/glasses-attachment";
import { buildGlassesFrame, getFrameHingeSpec, TEMPLE_EAR_REST_Z } from "@/lib/glasses-geometry";
import {
  DEFAULT_SCENE_LIGHTING,
  sampleVideoLighting,
  smoothSceneLighting,
  type SceneLighting,
} from "@/lib/glasses-lighting";
import { createGlassesMaterials } from "@/lib/glasses-materials";

export type GlassesModelHandle = { capture: () => HTMLCanvasElement };
type Props = {
  fitRef: MutableRefObject<GlassesFit | null>;
  attachmentRef: MutableRefObject<GlassesAttachment | null>;
  handleRef: MutableRefObject<GlassesModelHandle | null>;
  videoRef?: MutableRefObject<HTMLVideoElement | null>;
  triangles: number[];
  id: FrameId;
  color: FrameColorId;
  lens: LensSelection;
  onError: () => void;
};

const LIGHTING_SAMPLE_INTERVAL = 180;

function clamp(value: number, minimum: number, maximum: number) {
  return Math.min(maximum, Math.max(minimum, value));
}

function createContactShadowTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;
  const grad = ctx.createRadialGradient(32, 32, 2, 32, 32, 30);
  grad.addColorStop(0, "rgba(18, 12, 10, 0.55)");
  grad.addColorStop(0.5, "rgba(18, 12, 10, 0.2)");
  grad.addColorStop(1, "rgba(18, 12, 10, 0)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 64, 64);
  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

function CompleteModel({ id, color, lens, ...props }: Omit<Props, "onError">) {
  const groupRef = useRef<THREE.Group>(null);
  const headGroupRef = useRef<THREE.Group>(null);
  const shadowGroupRef = useRef<THREE.Group>(null);
  const ambientLightRef = useRef<THREE.AmbientLight>(null);
  const keyLightRef = useRef<THREE.DirectionalLight>(null);
  const fillLightRef = useRef<THREE.DirectionalLight>(null);
  const rimLightRef = useRef<THREE.DirectionalLight>(null);
  const lastLightSampleRef = useRef(0);
  const currentLightingRef = useRef<SceneLighting>({ ...DEFAULT_SCENE_LIGHTING });
  const targetLightingRef = useRef<SceneLighting>({ ...DEFAULT_SCENE_LIGHTING });
  const lensRef = useRef<LensSelection>(lens);
  const { gl, scene, camera, size } = useThree();

  const { model, materials, hingeSpec } = useMemo(() => {
    const matSet = createGlassesMaterials(id, color, lensRef.current);
    const frame = buildGlassesFrame(id, matSet);
    return { model: frame, materials: matSet, hingeSpec: getFrameHingeSpec(id) };
  }, [id, color]);

  useEffect(() => {
    lensRef.current = lens;
    materials.updateLens(lens);
  }, [lens, materials]);

  const { faceOcclusion, headOcclusion, neckOcclusion, torsoOcclusion } = useMemo(() => {
    const occluderMat = new THREE.MeshBasicMaterial({
      colorWrite: false,
      depthWrite: true,
      side: THREE.DoubleSide,
    });
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(new Float32Array(468 * 3), 3));
    geometry.setIndex(props.triangles);
    const faceMesh = new THREE.Mesh(geometry, occluderMat);
    faceMesh.frustumCulled = false;
    faceMesh.renderOrder = -3;

    const headGeom = new THREE.SphereGeometry(1, 22, 18);
    const headMesh = new THREE.Mesh(headGeom, occluderMat);
    headMesh.frustumCulled = false;
    headMesh.renderOrder = -2;

    // Gravity-aligned neck and upper-body occluders so turned/tilted temples never clip the body.
    const neckGeom = new THREE.CylinderGeometry(0.92, 1.05, 2, 18);
    const neckMesh = new THREE.Mesh(neckGeom, occluderMat);
    neckMesh.frustumCulled = false;
    neckMesh.renderOrder = -2;

    const torsoGeom = new THREE.SphereGeometry(1, 20, 14);
    const torsoMesh = new THREE.Mesh(torsoGeom, occluderMat);
    torsoMesh.frustumCulled = false;
    torsoMesh.renderOrder = -2;

    return {
      faceOcclusion: faceMesh,
      headOcclusion: headMesh,
      neckOcclusion: neckMesh,
      torsoOcclusion: torsoMesh,
    };
  }, [props.triangles]);

  const { shadowMesh, shadowTexture, shadowMaterial } = useMemo(() => {
    const tex = createContactShadowTexture();
    const mat = new THREE.MeshBasicMaterial({
      map: tex,
      transparent: true,
      opacity: 0.28,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    const geom = new THREE.PlaneGeometry(0.024, 0.014);
    const mesh = new THREE.Mesh(geom, mat);
    mesh.renderOrder = 1;
    return { shadowMesh: mesh, shadowTexture: tex, shadowMaterial: mat };
  }, []);

  const lightingRig = useMemo(() => {
    const samplerCanvas = document.createElement("canvas");
    samplerCanvas.width = 32;
    samplerCanvas.height = 24;
    const envCanvas = document.createElement("canvas");
    envCanvas.width = 64;
    envCanvas.height = 32;
    const envCtx = envCanvas.getContext("2d");
    if (envCtx) {
      const grad = envCtx.createLinearGradient(0, 0, 0, envCanvas.height);
      grad.addColorStop(0, "#ffffff");
      grad.addColorStop(0.55, "#e8edf5");
      grad.addColorStop(1, "#333842");
      envCtx.fillStyle = grad;
      envCtx.fillRect(0, 0, envCanvas.width, envCanvas.height);
    }
    const envTexture = new THREE.CanvasTexture(envCanvas);
    envTexture.mapping = THREE.EquirectangularReflectionMapping;
    envTexture.colorSpace = THREE.SRGBColorSpace;
    envTexture.needsUpdate = true;
    return { samplerCanvas, envCanvas, envTexture };
  }, []);

  const pmremRef = useRef<{
    generator: THREE.PMREMGenerator;
    target: THREE.WebGLRenderTarget | null;
  } | null>(null);

  useEffect(() => {
    const generator = new THREE.PMREMGenerator(gl);
    generator.compileEquirectangularShader();
    const initialTarget = generator.fromEquirectangular(lightingRig.envTexture);
    scene.environment = initialTarget.texture;
    scene.environmentIntensity = DEFAULT_SCENE_LIGHTING.envIntensity;
    pmremRef.current = { generator, target: initialTarget };

    return () => {
      scene.environment = null;
      initialTarget.dispose();
      if (pmremRef.current?.target && pmremRef.current.target !== initialTarget) {
        pmremRef.current.target.dispose();
      }
      generator.dispose();
      pmremRef.current = null;
    };
  }, [gl, scene, lightingRig]);

  useLayoutEffect(() => {
    if (camera instanceof THREE.PerspectiveCamera) {
      const fovRad = (TRY_ON_CAMERA_FOV * Math.PI) / 180;
      const distance = size.height / (2 * Math.tan(fovRad / 2));
      camera.fov = TRY_ON_CAMERA_FOV;
      camera.aspect = size.width / Math.max(1, size.height);
      camera.near = 10;
      camera.far = distance * 6;
      camera.position.set(size.width / 2, -size.height / 2, distance);
      camera.lookAt(size.width / 2, -size.height / 2, 0);
      camera.updateProjectionMatrix();
    }
  }, [camera, size]);

  useEffect(
    () => () => {
      model.traverse((node) => {
        if (node instanceof THREE.Mesh) node.geometry.dispose();
      });
      materials.dispose();
      faceOcclusion.geometry.dispose();
      headOcclusion.geometry.dispose();
      neckOcclusion.geometry.dispose();
      torsoOcclusion.geometry.dispose();
      (faceOcclusion.material as THREE.Material).dispose();
      shadowMesh.geometry.dispose();
      shadowMaterial.dispose();
      shadowTexture?.dispose();
      lightingRig.envTexture.dispose();
    },
    [
      model,
      materials,
      faceOcclusion,
      headOcclusion,
      neckOcclusion,
      torsoOcclusion,
      shadowMesh,
      shadowMaterial,
      shadowTexture,
      lightingRig,
    ],
  );

  useEffect(() => {
    props.handleRef.current = {
      capture: () => {
        gl.render(scene, camera);
        return gl.domElement;
      },
    };
    return () => {
      props.handleRef.current = null;
    };
  }, [gl, scene, camera, props.handleRef]);

  useFrame((_, delta) => {
    const fit = props.fitRef.current;
    const attachment = props.attachmentRef.current;
    const group = groupRef.current;
    const headGroup = headGroupRef.current;
    if (!group || !headGroup) return;

    const now = performance.now();
    const video = props.videoRef?.current;
    if (video && now - lastLightSampleRef.current >= LIGHTING_SAMPLE_INTERVAL) {
      lastLightSampleRef.current = now;
      const sampled = sampleVideoLighting(
        video,
        lightingRig.samplerCanvas,
        lightingRig.envCanvas,
        attachment?.faceBox,
        true,
      );
      if (sampled) {
        targetLightingRef.current = sampled;
        const pmrem = pmremRef.current;
        if (pmrem) {
          lightingRig.envTexture.needsUpdate = true;
          const nextTarget = pmrem.generator.fromEquirectangular(lightingRig.envTexture);
          scene.environment = nextTarget.texture;
          pmrem.target?.dispose();
          pmrem.target = nextTarget;
        }
      }
    }

    const lighting = smoothSceneLighting(
      currentLightingRef.current,
      targetLightingRef.current,
      Math.min(delta * 1000, 100),
    );
    currentLightingRef.current = lighting;

    gl.toneMappingExposure = lighting.exposure;
    scene.environmentIntensity = lighting.envIntensity;
    if (ambientLightRef.current) {
      ambientLightRef.current.intensity = lighting.ambientIntensity;
      ambientLightRef.current.color.set(lighting.ambientColor);
    }
    if (keyLightRef.current) {
      keyLightRef.current.position.set(...lighting.keyPosition);
      keyLightRef.current.intensity = lighting.keyIntensity;
      keyLightRef.current.color.set(lighting.keyColor);
    }
    if (fillLightRef.current) {
      fillLightRef.current.position.set(...lighting.fillPosition);
      fillLightRef.current.intensity = lighting.fillIntensity;
      fillLightRef.current.color.set(lighting.fillColor);
    }
    if (rimLightRef.current) {
      rimLightRef.current.position.set(...lighting.rimPosition);
      rimLightRef.current.intensity = lighting.rimIntensity;
      rimLightRef.current.color.set(lighting.keyColor);
    }

    const visible = Boolean(fit);
    const hasAttachment = Boolean(fit && attachment);
    group.visible = visible;
    headGroup.visible = hasAttachment;
    faceOcclusion.visible = hasAttachment;
    neckOcclusion.visible = hasAttachment;
    torsoOcclusion.visible = hasAttachment;

    if (fit) {
      const scale = getGlassesModelScale(fit);
      const pitchRad = (fit.pitch * Math.PI) / 180;
      const yawRad = (fit.yaw * Math.PI) / 180;
      const rollRad = (-fit.angle * Math.PI) / 180;

      group.position.set(fit.x, -fit.y, 0);
      group.rotation.set(pitchRad, yawRad, rollRad, "ZYX");
      group.scale.setScalar(scale);

      // Shift subtle bridge contact shadow opposite to the dominant real-world key light.
      if (shadowGroupRef.current) {
        const keyNormX = clamp(lighting.keyPosition[0] / 560, -1, 1);
        const keyNormY = clamp(lighting.keyPosition[1] / 560, -1, 1);
        shadowGroupRef.current.position.set(
          -keyNormX * 0.0018,
          hingeSpec.bridgeY - 0.0055 - keyNormY * 0.0016,
          -0.0085,
        );
        shadowMaterial.opacity = clamp(
          0.16 + lighting.contrast * 0.28 + lighting.luma * 0.08,
          0.14,
          0.42,
        );
      }

      if (attachment) {
        // Fit both temples gently to the user's measured ear width, ear height, and head depth.
        const targetEarHalfWModel = (attachment.earWidth * 0.5) / scale + 0.0022;
        const deltaX = targetEarHalfWModel - hingeSpec.hingeX;
        const outwardAngle = clamp(Math.atan2(deltaX, TEMPLE_EAR_REST_Z), -0.07, 0.09);

        const earDropYModel = attachment.earDropY / scale;
        const deltaY = earDropYModel - hingeSpec.hingeY;
        const templePitch = clamp(Math.atan2(deltaY, TEMPLE_EAR_REST_Z), -0.12, 0.1);
        const templeLenScale = clamp(attachment.earDepth / scale / TEMPLE_EAR_REST_Z, 0.88, 1.18);

        for (const node of model.children) {
          if (node.name.includes("temple")) {
            const side = node.name.endsWith("_l") ? -1 : 1;
            node.rotation.set(templePitch, -side * outwardAngle, 0);
            node.scale.set(1, 1, templeLenScale);
          }
        }

        const positions = faceOcclusion.geometry.getAttribute("position");
        attachment.face.forEach((point, i) =>
          positions.setXYZ(
            i,
            point.x + fit.x - attachment.fit.x,
            -point.y - fit.y + attachment.fit.y,
            point.z,
          ),
        );
        positions.needsUpdate = true;

        const earHalfW = attachment.earWidth * 0.5;
        const earDepth = attachment.earDepth;
        const headH = attachment.headHeight;

        // Rotate skull occluder inside the temple width so near-side arms never clip while far-side arms tuck behind.
        headGroup.position.set(fit.x, -fit.y, 0);
        headGroup.rotation.set(pitchRad, yawRad, rollRad, "ZYX");

        headOcclusion.position.set(0, -headH * 0.04, -earDepth * 1.06);
        headOcclusion.scale.set(earHalfW * 0.85, headH * 0.48, earDepth * 0.8);

        // Keep neck and shoulders strictly below the jaw and behind the head so they never clip temples.
        const neckDepth = Math.max(earDepth * 1.08, earHalfW * 1.08);
        const backX = -Math.sin(yawRad) * neckDepth;
        const backZ = -Math.cos(yawRad) * neckDepth;
        neckOcclusion.position.set(fit.x + backX, -fit.y - headH * 0.85, backZ);
        neckOcclusion.scale.set(earHalfW * 0.54, headH * 0.34, earHalfW * 0.54);

        const torsoDepth = Math.max(earDepth * 1.25, earHalfW * 1.3);
        const torsoBackX = -Math.sin(yawRad) * torsoDepth;
        const torsoBackZ = -Math.cos(yawRad) * torsoDepth;
        torsoOcclusion.position.set(fit.x + torsoBackX, -fit.y - headH * 1.45, torsoBackZ);
        torsoOcclusion.rotation.set(0, yawRad * 0.35, 0);
        torsoOcclusion.scale.set(earHalfW * 1.95, headH * 0.4, earHalfW * 0.68);
      }
    }
    gl.render(scene, camera);
    if (fit) gl.domElement.dataset["sceneReady"] = "true";
  }, 1);

  return (
    <>
      <ambientLight
        ref={ambientLightRef}
        intensity={DEFAULT_SCENE_LIGHTING.ambientIntensity}
        color={DEFAULT_SCENE_LIGHTING.ambientColor}
      />
      <directionalLight
        ref={keyLightRef}
        position={DEFAULT_SCENE_LIGHTING.keyPosition}
        intensity={DEFAULT_SCENE_LIGHTING.keyIntensity}
        color={DEFAULT_SCENE_LIGHTING.keyColor}
      />
      <directionalLight
        ref={fillLightRef}
        position={DEFAULT_SCENE_LIGHTING.fillPosition}
        intensity={DEFAULT_SCENE_LIGHTING.fillIntensity}
        color={DEFAULT_SCENE_LIGHTING.fillColor}
      />
      <directionalLight
        ref={rimLightRef}
        position={DEFAULT_SCENE_LIGHTING.rimPosition}
        intensity={DEFAULT_SCENE_LIGHTING.rimIntensity}
        color={DEFAULT_SCENE_LIGHTING.keyColor}
      />
      <primitive object={faceOcclusion} />
      <primitive object={neckOcclusion} />
      <primitive object={torsoOcclusion} />
      <group ref={headGroupRef}>
        <primitive object={headOcclusion} />
      </group>
      <group ref={groupRef}>
        <group ref={shadowGroupRef}>
          <primitive object={shadowMesh} />
        </group>
        <primitive object={model} />
      </group>
    </>
  );
}

export default function GlassesModel(props: Props) {
  return (
    <div className="try-on-3d" aria-hidden="true">
      <Canvas
        camera={{ fov: TRY_ON_CAMERA_FOV, near: 10, far: 6000 }}
        dpr={[1, 2]}
        gl={{
          alpha: true,
          antialias: true,
          preserveDrawingBuffer: true,
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: DEFAULT_SCENE_LIGHTING.exposure,
        }}
        onCreated={({ gl }) => {
          gl.setClearColor(0, 0);
          gl.domElement.addEventListener("webglcontextlost", props.onError);
        }}
      >
        <CompleteModel {...props} />
      </Canvas>
    </div>
  );
}
