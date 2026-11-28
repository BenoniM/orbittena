import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, RotateCcw, MoveHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/lib/i18n";
import { Reveal, ParallaxBackground } from "@/components/orbit/motion";

type PartId = "cornea" | "lens" | "retina" | "optic-nerve" | "focus";

const TARGET_ANGLES: Record<PartId, { yaw: number; pitch: number }> = {
  cornea: { yaw: -0.62, pitch: 0.14 },
  lens: { yaw: -0.25, pitch: 0.18 },
  retina: { yaw: 0.55, pitch: 0.12 },
  "optic-nerve": { yaw: 0.92, pitch: -0.08 },
  focus: { yaw: 0.08, pitch: 0.1 },
};

export function EyeExplorer3D({
  editorial = false,
  editorialImageSrc,
}: {
  editorial?: boolean;
  editorialImageSrc?: string;
} = {}) {
  const { t } = useI18n();
  const [selectedId, setSelectedId] = useState<PartId>("focus");
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const angleRef = useRef({ yaw: 0.08, pitch: 0.1, targetYaw: 0.08, targetPitch: 0.1 });
  const draggingRef = useRef<{ active: boolean; x: number; y: number }>({
    active: false,
    x: 0,
    y: 0,
  });
  const selectedRef = useRef<PartId>(selectedId);
  selectedRef.current = selectedId;

  const activePart =
    t.eyeModel.parts.find((part) => part.id === selectedId) ?? t.eyeModel.parts[0];

  const selectPart = (id: PartId) => {
    setSelectedId(id);
    const target = TARGET_ANGLES[id];
    angleRef.current.targetYaw = target.yaw;
    angleRef.current.targetPitch = target.pitch;
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let rafId = 0;
    let time = 0;

    const project = (x: number, y: number, z: number, yaw: number, pitch: number, cx: number, cy: number, scale: number) => {
      const cosY = Math.cos(yaw);
      const sinY = Math.sin(yaw);
      const x1 = x * cosY + z * sinY;
      const z1 = -x * sinY + z * cosY;
      const cosP = Math.cos(pitch);
      const sinP = Math.sin(pitch);
      const y2 = y * cosP - z1 * sinP;
      const z2 = y * sinP + z1 * cosP;
      const perspective = 4.2 / (4.2 - z2 * 0.65);
      return { x: cx + x1 * scale * perspective, y: cy + y2 * scale * perspective, z: z2, s: perspective };
    };

    const draw = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(280, Math.round(rect.width));
      const h = Math.max(260, Math.round(rect.height));
      if (canvas.width !== w * dpr || canvas.height !== h * dpr) {
        canvas.width = w * dpr;
        canvas.height = h * dpr;
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      const styles = getComputedStyle(document.documentElement);
      const primary = styles.getPropertyValue("--primary").trim() || "#1f3287";
      const accent = styles.getPropertyValue("--orbit-sky").trim() || "#00a6e6";
      const border = styles.getPropertyValue("--border").trim() || "#d8e0ef";
      const foreground = styles.getPropertyValue("--foreground").trim() || "#0f172a";

      if (!draggingRef.current.active) {
        if (!reducedMotion) {
          time += 0.012;
          angleRef.current.targetYaw += Math.sin(time * 0.4) * 0.0007;
        }
        angleRef.current.yaw += (angleRef.current.targetYaw - angleRef.current.yaw) * 0.08;
        angleRef.current.pitch += (angleRef.current.targetPitch - angleRef.current.pitch) * 0.08;
      }

      const { yaw, pitch } = angleRef.current;
      const cx = w * 0.5;
      const cy = h * 0.52;
      const radius = Math.min(w, h) * 0.31;
      const current = selectedRef.current;

      // Subtle orbital backdrop glow
      const glow = ctx.createRadialGradient(cx, cy, radius * 0.1, cx, cy, radius * 1.55);
      glow.addColorStop(0, "rgba(0, 166, 230, 0.14)");
      glow.addColorStop(1, "rgba(31, 50, 135, 0)");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, w, h);

      // 3D Sclera wire sphere (meridians & parallels)
      ctx.lineWidth = 1;
      for (let lat = -60; lat <= 60; lat += 30) {
        const phi = (lat * Math.PI) / 180;
        ctx.beginPath();
        for (let lon = 0; lon <= 360; lon += 10) {
          const theta = (lon * Math.PI) / 180;
          const p = project(
            Math.cos(phi) * Math.cos(theta),
            Math.sin(phi),
            Math.cos(phi) * Math.sin(theta),
            yaw,
            pitch,
            cx,
            cy,
            radius,
          );
          if (lon === 0) ctx.moveTo(p.x, p.y);
          else ctx.lineTo(p.x, p.y);
        }
        ctx.strokeStyle = border;
        ctx.globalAlpha = 0.55;
        ctx.stroke();
      }
      for (let lon = 0; lon < 180; lon += 30) {
        const theta = (lon * Math.PI) / 180;
        ctx.beginPath();
        for (let lat = 0; lat <= 360; lat += 10) {
          const phi = (lat * Math.PI) / 180;
          const p = project(
            Math.cos(phi) * Math.cos(theta),
            Math.sin(phi),
            Math.cos(phi) * Math.sin(theta),
            yaw,
            pitch,
            cx,
            cy,
            radius,
          );
          if (lat === 0) ctx.moveTo(p.x, p.y);
          else ctx.lineTo(p.x, p.y);
        }
        ctx.strokeStyle = border;
        ctx.globalAlpha = 0.45;
        ctx.stroke();
      }
      ctx.globalAlpha = 1;

      // Retina inner arc (back hemisphere x > 0.25)
      ctx.beginPath();
      for (let a = -1.15; a <= 1.15; a += 0.08) {
        const p = project(Math.cos(a) * 0.92, Math.sin(a) * 0.92, 0, yaw, pitch, cx, cy, radius);
        if (a === -1.15) ctx.moveTo(p.x, p.y);
        else ctx.lineTo(p.x, p.y);
      }
      ctx.strokeStyle = current === "retina" ? accent : primary;
      ctx.lineWidth = current === "retina" ? 5 : 2.5;
      ctx.stroke();

      // Optic nerve cylinder exiting back (x: 0.92 -> 1.48)
      const nerveStart = project(0.92, 0.14, 0, yaw, pitch, cx, cy, radius);
      const nerveEnd = project(1.48, 0.22, 0, yaw, pitch, cx, cy, radius);
      ctx.beginPath();
      ctx.moveTo(nerveStart.x, nerveStart.y);
      ctx.lineTo(nerveEnd.x, nerveEnd.y);
      ctx.strokeStyle = current === "optic-nerve" ? accent : primary;
      ctx.lineWidth = current === "optic-nerve" ? 11 : 7;
      ctx.lineCap = "round";
      ctx.stroke();

      // Cornea dome protruding at front (x < -0.78)
      ctx.beginPath();
      for (let a = -0.78; a <= 0.78; a += 0.08) {
        const p = project(-0.88 - Math.cos(a) * 0.34, Math.sin(a) * 0.56, 0, yaw, pitch, cx, cy, radius);
        if (a === -0.78) ctx.moveTo(p.x, p.y);
        else ctx.lineTo(p.x, p.y);
      }
      ctx.strokeStyle = current === "cornea" ? accent : primary;
      ctx.lineWidth = current === "cornea" ? 5 : 2.8;
      ctx.stroke();

      // Crystalline lens ring (x = -0.52)
      ctx.beginPath();
      for (let a = 0; a <= Math.PI * 2 + 0.1; a += 0.16) {
        const p = project(-0.52 + Math.cos(a) * 0.13, Math.sin(a) * 0.36, 0, yaw, pitch, cx, cy, radius);
        if (a === 0) ctx.moveTo(p.x, p.y);
        else ctx.lineTo(p.x, p.y);
      }
      ctx.fillStyle = current === "lens" ? "rgba(0, 166, 230, 0.32)" : "rgba(31, 50, 135, 0.14)";
      ctx.fill();
      ctx.strokeStyle = current === "lens" ? accent : primary;
      ctx.lineWidth = current === "lens" ? 3.2 : 2;
      ctx.stroke();

      // Incoming light rays focusing onto retina
      const rayOffsets = [-0.28, 0, 0.28];
      const retinaFocus = project(0.9, 0, 0, yaw, pitch, cx, cy, radius);
      ctx.setLineDash(current === "focus" ? [] : [5, 5]);
      for (const offset of rayOffsets) {
        const rayIn = project(-1.55, offset, 0, yaw, pitch, cx, cy, radius);
        const lensHit = project(-0.52, offset * 0.72, 0, yaw, pitch, cx, cy, radius);
        ctx.beginPath();
        ctx.moveTo(rayIn.x, rayIn.y);
        ctx.lineTo(lensHit.x, lensHit.y);
        ctx.lineTo(retinaFocus.x, retinaFocus.y);
        ctx.strokeStyle = current === "focus" ? accent : primary;
        ctx.globalAlpha = current === "focus" ? 0.92 : 0.42;
        ctx.lineWidth = current === "focus" ? 2.4 : 1.4;
        ctx.stroke();
      }
      ctx.setLineDash([]);
      ctx.globalAlpha = 1;

      // Interactive 3D anchor nodes
      const nodes: { id: PartId; pos: [number, number, number] }[] = [
        { id: "cornea", pos: [-1.18, 0, 0] },
        { id: "lens", pos: [-0.52, 0, 0] },
        { id: "retina", pos: [0.88, -0.34, 0] },
        { id: "optic-nerve", pos: [1.32, 0.2, 0] },
        { id: "focus", pos: [0.9, 0, 0] },
      ];
      for (const node of nodes) {
        const p = project(node.pos[0], node.pos[1], node.pos[2], yaw, pitch, cx, cy, radius);
        const isSelected = node.id === current;
        ctx.beginPath();
        ctx.arc(p.x, p.y, isSelected ? 7.5 : 4.5, 0, Math.PI * 2);
        ctx.fillStyle = isSelected ? accent : foreground;
        ctx.fill();
        if (isSelected) {
          ctx.beginPath();
          ctx.arc(p.x, p.y, 13, 0, Math.PI * 2);
          ctx.strokeStyle = accent;
          ctx.lineWidth = 1.6;
          ctx.globalAlpha = 0.55;
          ctx.stroke();
          ctx.globalAlpha = 1;
        }
      }

      rafId = window.requestAnimationFrame(draw);
    };

    rafId = window.requestAnimationFrame(draw);
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  const stageContent = (
    <Reveal variant="fade-up" className={`eye-explorer-stage ${editorial ? "eye-explorer-stage--plain" : ""}`}>
      <div className="eye-explorer-bar">
        <span className="eye-explorer-hint">
          <MoveHorizontal aria-hidden="true" />
          {t.eyeModel.dragHint}
        </span>
        <button
          type="button"
          className="eye-explorer-reset"
          onClick={() => selectPart("focus")}
        >
          <RotateCcw aria-hidden="true" />
          {t.eyeModel.resetView}
        </button>
      </div>
      <canvas
        ref={canvasRef}
        className="eye-explorer-canvas"
        aria-label={t.eyeModel.title}
        onPointerDown={(e) => {
          draggingRef.current = { active: true, x: e.clientX, y: e.clientY };
          e.currentTarget.setPointerCapture(e.pointerId);
        }}
        onPointerMove={(e) => {
          if (!draggingRef.current.active) return;
          const dx = e.clientX - draggingRef.current.x;
          const dy = e.clientY - draggingRef.current.y;
          draggingRef.current.x = e.clientX;
          draggingRef.current.y = e.clientY;
          angleRef.current.yaw += dx * 0.008;
          angleRef.current.targetYaw = angleRef.current.yaw;
          angleRef.current.pitch = Math.max(-0.7, Math.min(0.7, angleRef.current.pitch + dy * 0.006));
          angleRef.current.targetPitch = angleRef.current.pitch;
        }}
        onPointerUp={() => {
          draggingRef.current.active = false;
        }}
        onPointerCancel={() => {
          draggingRef.current.active = false;
        }}
      />
      <div className="eye-explorer-tabs" role="tablist" aria-label={t.eyeModel.eyebrow}>
        {t.eyeModel.parts.map((part) => (
          <button
            key={part.id}
            type="button"
            role="tab"
            aria-selected={selectedId === part.id}
            className={`eye-explorer-tab ${selectedId === part.id ? "is-active" : ""}`}
            onClick={() => selectPart(part.id)}
          >
            {part.label}
          </button>
        ))}
      </div>
    </Reveal>
  );

  const infoContent = (
    <Reveal variant="fade-up" delay={100} className="eye-explorer-info">
      {!editorial && (
        <>
          <div className="eyebrow">{t.eyeModel.eyebrow}</div>
          <h2>{t.eyeModel.title}</h2>
          <p className="eye-explorer-subtitle">{t.eyeModel.subtitle}</p>
        </>
      )}
      {activePart && (
        <div className="eye-explorer-card">
          <span className="eye-explorer-role">{activePart.role}</span>
          <h3>{activePart.label}</h3>
          <p>{activePart.detail}</p>
          <Button variant="orbit" asChild>
            <Link to="/services/$slug" params={{ slug: activePart.serviceSlug }}>
              {t.eyeModel.exploreService} <ArrowRight />
            </Link>
          </Button>
        </div>
      )}
    </Reveal>
  );

  if (editorial) {
    return (
      <div className="focus-editorial-anatomy">
        <div className="focus-editorial-center">{stageContent}</div>
        <div className="focus-editorial-pair">
          <div className="focus-editorial-col">
            {editorialImageSrc ? (
              <Reveal variant="curtain" className="focus-editorial-photo">
                <ParallaxBackground src={editorialImageSrc} alt={t.eyeModel.title} strength={32} />
              </Reveal>
            ) : null}
            {infoContent}
          </div>
          <div aria-hidden="true" />
        </div>
      </div>
    );
  }

  return (
    <section className="eye-explorer-section">
      <div className="container">
        <div className="eye-explorer-grid">
          {stageContent}
          {infoContent}
        </div>
      </div>
    </section>
  );
}