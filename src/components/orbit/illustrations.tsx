type IllustrationKind = "optics" | "retina" | "glaucoma" | "pediatric" | "cornea";

export function getServiceIllustration(slug: string): IllustrationKind {
  if (slug === "retina-care" || slug === "diagnostic-imaging") return "retina";
  if (slug === "glaucoma-care") return "glaucoma";
  if (slug === "pediatric-eye-care") return "pediatric";
  if (slug === "cornea-care" || slug === "oculoplasty" || slug === "laser-procedures") return "cornea";
  return "optics";
}

export function EyeCareIllustration({
  kind,
  caption,
}: {
  kind: IllustrationKind;
  caption?: string;
}) {
  return (
    <figure className="orbit-illustration">
      {kind === "optics" && (
        <svg viewBox="0 0 420 200" fill="none" role="img" aria-label="Optical focus illustration">
          <circle cx="250" cy="100" r="74" stroke="var(--primary)" strokeWidth="1.5" strokeDasharray="4 4" opacity="0.45" />
          <path d="M174 52 C152 75 152 125 174 148" stroke="var(--orbit-sky)" strokeWidth="3" strokeLinecap="round" />
          <ellipse cx="196" cy="100" rx="12" ry="34" fill="color-mix(in oklab, var(--orbit-sky) 18%, transparent)" stroke="var(--primary)" strokeWidth="2" />
          <path d="M28 66 L196 76 L322 100" stroke="var(--orbit-sky)" strokeWidth="2" />
          <path d="M28 100 L322 100" stroke="var(--primary)" strokeWidth="1.5" strokeDasharray="6 4" />
          <path d="M28 134 L196 124 L322 100" stroke="var(--orbit-sky)" strokeWidth="2" />
          <path d="M308 46 A74 74 0 0 1 308 154" stroke="var(--primary)" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="322" cy="100" r="5.5" fill="var(--orbit-sky)" />
          <circle cx="322" cy="100" r="11" stroke="var(--orbit-sky)" strokeWidth="1.5" opacity="0.45" />
        </svg>
      )}

      {kind === "retina" && (
        <svg viewBox="0 0 420 200" fill="none" role="img" aria-label="Retinal OCT scan illustration">
          <line x1="32" y1="162" x2="388" y2="162" stroke="var(--border)" strokeWidth="1.5" />
          <path d="M36 92 C98 92 146 86 184 114 C202 127 218 127 236 114 C274 86 322 92 384 92" stroke="var(--primary)" strokeWidth="2.5" />
          <path d="M36 116 C106 116 154 110 188 130 C204 139 216 139 232 130 C266 110 314 116 384 116" stroke="var(--orbit-sky)" strokeWidth="2.5" />
          <path d="M36 140 C120 140 165 138 210 142 C255 138 300 140 384 140" stroke="var(--primary)" strokeWidth="1.5" opacity="0.55" />
          <line x1="210" y1="30" x2="210" y2="166" stroke="var(--orbit-sky)" strokeWidth="1.5" strokeDasharray="4 4" />
          <circle cx="210" cy="124" r="6" fill="var(--orbit-sky)" />
          <rect x="46" y="34" width="110" height="22" rx="11" stroke="var(--border)" />
          <circle cx="60" cy="45" r="3.5" fill="var(--orbit-sky)" />
          <line x1="72" y1="45" x2="140" y2="45" stroke="var(--primary)" strokeWidth="2" opacity="0.6" />
        </svg>
      )}

      {kind === "glaucoma" && (
        <svg viewBox="0 0 420 200" fill="none" role="img" aria-label="Optic nerve and eye pressure illustration">
          <circle cx="150" cy="100" r="64" stroke="var(--primary)" strokeWidth="2" />
          <circle cx="150" cy="100" r="40" stroke="var(--orbit-sky)" strokeWidth="2" strokeDasharray="5 4" />
          <circle cx="150" cy="100" r="14" fill="color-mix(in oklab, var(--orbit-sky) 24%, transparent)" stroke="var(--orbit-sky)" strokeWidth="2" />
          <path d="M214 90 L356 76" stroke="var(--primary)" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M214 100 L368 100" stroke="var(--orbit-sky)" strokeWidth="3" strokeLinecap="round" />
          <path d="M214 110 L356 124" stroke="var(--primary)" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="368" cy="100" r="6" fill="var(--orbit-sky)" />
        </svg>
      )}

      {kind === "pediatric" && (
        <svg viewBox="0 0 420 200" fill="none" role="img" aria-label="Binocular visual alignment illustration">
          <circle cx="136" cy="108" r="44" stroke="var(--primary)" strokeWidth="2" />
          <circle cx="136" cy="108" r="14" fill="color-mix(in oklab, var(--orbit-sky) 24%, transparent)" stroke="var(--orbit-sky)" strokeWidth="2" />
          <circle cx="284" cy="108" r="44" stroke="var(--primary)" strokeWidth="2" />
          <circle cx="284" cy="108" r="14" fill="color-mix(in oklab, var(--orbit-sky) 24%, transparent)" stroke="var(--orbit-sky)" strokeWidth="2" />
          <path d="M136 94 L210 34 L284 94" stroke="var(--orbit-sky)" strokeWidth="2" strokeDasharray="5 4" />
          <circle cx="210" cy="34" r="7" fill="var(--orbit-sky)" />
          <circle cx="210" cy="34" r="14" stroke="var(--primary)" strokeWidth="1.5" opacity="0.4" />
        </svg>
      )}

      {kind === "cornea" && (
        <svg viewBox="0 0 420 200" fill="none" role="img" aria-label="Corneal surface curvature illustration">
          <path d="M76 154 C122 64 298 64 344 154" stroke="var(--primary)" strokeWidth="2.5" />
          <path d="M98 154 C140 82 280 82 322 154" stroke="var(--orbit-sky)" strokeWidth="2" strokeDasharray="5 4" />
          <path d="M126 154 C162 104 258 104 294 154" stroke="var(--primary)" strokeWidth="1.5" opacity="0.45" />
          <line x1="210" y1="34" x2="210" y2="154" stroke="var(--border)" strokeWidth="1.5" />
          <circle cx="210" cy="86" r="6" fill="var(--orbit-sky)" />
        </svg>
      )}
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}