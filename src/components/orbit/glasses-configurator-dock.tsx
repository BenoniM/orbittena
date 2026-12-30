import { useState } from "react";
import { RotateCcw } from "lucide-react";
import {
  DEFAULT_LENS_SELECTION,
  FRAME_COLORS,
  GRADIENT_LENS_SWATCHES,
  SOLID_LENS_SWATCHES,
  type FrameColorId,
  type LensCategory,
  type LensSelection,
  type LensSwatch,
} from "@/lib/glasses";
import { useI18n } from "@/lib/i18n";

type ExpandableCategory = Exclude<LensCategory, "clear">;

type GlassesConfiguratorDockProps = {
  colorId: FrameColorId;
  lens: LensSelection;
  size: number;
  onColorChange: (id: FrameColorId) => void;
  onLensChange: (selection: LensSelection) => void;
  onSizeChange: (size: number) => void;
};

type TintCardSpec = {
  category: ExpandableCategory;
  swatches: readonly LensSwatch[];
  title: string;
};

function getSwatchBackground(category: LensCategory, swatch: LensSwatch) {
  if (category === "gradient") {
    return `linear-gradient(180deg, ${swatch.swatch} 0%, ${swatch.swatchEnd ?? "#f0f2f5"} 100%)`;
  }
  return swatch.swatch;
}

export function GlassesConfiguratorDock({
  colorId,
  lens,
  size,
  onColorChange,
  onLensChange,
  onSizeChange,
}: GlassesConfiguratorDockProps) {
  const { t } = useI18n();
  const copy = t.tryOn;
  const dock = copy.dock;
  const [expanded, setExpanded] = useState<ExpandableCategory | null>(null);

  const tintCards: TintCardSpec[] = [
    { category: "solid", swatches: SOLID_LENS_SWATCHES, title: dock.solidLabel },
    { category: "gradient", swatches: GRADIENT_LENS_SWATCHES, title: dock.gradientLabel },
  ];

  const renderTintCard = ({ category, swatches, title }: TintCardSpec) => {
    const isExpanded = expanded === category;
    const isCategoryActive = lens.category === category;
    const activeSwatch = isCategoryActive
      ? (swatches.find((item) => item.id === lens.id) ?? swatches[0])
      : null;

    const previewSwatches: LensSwatch[] = (() => {
      if (activeSwatch && swatches[0] && activeSwatch.id !== swatches[0].id) {
        return [swatches[0], activeSwatch];
      }
      return swatches.slice(0, 2);
    })();

    const overflowCount = Math.max(0, swatches.length - previewSwatches.length);
    const subtitle = activeSwatch
      ? (dock.lensNames[activeSwatch.id] ?? activeSwatch.id)
      : dock.colorsCount.replace("{count}", String(swatches.length));

    return (
      <div
        key={category}
        className={`try-on-dock-card ${isExpanded ? "is-expanded" : ""} ${isCategoryActive ? "is-active" : ""}`}
        onMouseEnter={() => setExpanded(category)}
        onMouseLeave={() => setExpanded((current) => (current === category ? null : current))}
        onFocus={() => setExpanded(category)}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
            setExpanded((current) => (current === category ? null : current));
          }
        }}
      >
        <button
          type="button"
          className="try-on-dock-card-trigger"
          aria-expanded={isExpanded}
          onClick={() => setExpanded((current) => (current === category ? null : category))}
        >
          <span className="try-on-dock-card-title">{title}</span>
          <span className="try-on-dock-card-sub">{subtitle}</span>
        </button>

        {isExpanded ? (
          <div className="try-on-dock-swatches" role="group" aria-label={title}>
            {swatches.map((swatch) => {
              const isSelected = isCategoryActive && lens.id === swatch.id;
              const swatchName = dock.lensNames[swatch.id] ?? swatch.id;
              return (
                <button
                  key={swatch.id}
                  type="button"
                  className={`try-on-dock-swatch ${isSelected ? "is-selected" : ""}`}
                  aria-label={`${title}: ${swatchName}`}
                  aria-pressed={isSelected}
                  title={swatchName}
                  onClick={() =>
                    onLensChange(
                      isSelected ? DEFAULT_LENS_SELECTION : { category, id: swatch.id },
                    )
                  }
                >
                  <span
                    style={{ background: getSwatchBackground(category, swatch) }}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>
        ) : (
          <button
            type="button"
            className="try-on-dock-preview"
            aria-label={`${title} — ${subtitle}`}
            onClick={() => setExpanded(category)}
          >
            {previewSwatches.map((swatch) => {
              const isSelected = isCategoryActive && lens.id === swatch.id;
              return (
                <span
                  key={swatch.id}
                  className={`try-on-dock-swatch-dot ${isSelected ? "is-selected" : ""}`}
                >
                  <span
                    style={{ background: getSwatchBackground(category, swatch) }}
                    aria-hidden="true"
                  />
                </span>
              );
            })}
            {overflowCount > 0 ? (
              <span className="try-on-dock-overflow" aria-hidden="true">
                +{overflowCount}
              </span>
            ) : null}
          </button>
        )}
      </div>
    );
  };

  return (
    <div className="try-on-dock" aria-label={`${dock.frameGroup} & ${dock.lensesGroup}`}>
      <div className="try-on-dock-group">
        <span className="try-on-dock-label">{dock.frameGroup}</span>
        <div className="try-on-dock-row">
          <div className="try-on-dock-card try-on-dock-color-card">
            <span className="try-on-dock-card-title">{dock.colorLabel}</span>
            <span className="try-on-dock-card-sub">{copy.colors[colorId]}</span>
            <div className="try-on-dock-swatches" role="group" aria-label={copy.colorLabel}>
              {FRAME_COLORS.map((color) => {
                const isSelected = colorId === color.id;
                return (
                  <button
                    key={color.id}
                    type="button"
                    className={`try-on-dock-swatch ${isSelected ? "is-selected" : ""}`}
                    aria-label={copy.colors[color.id]}
                    aria-pressed={isSelected}
                    title={copy.colors[color.id]}
                    onClick={() => onColorChange(color.id)}
                  >
                    <span style={{ backgroundColor: color.value }} aria-hidden="true" />
                  </button>
                );
              })}
            </div>
          </div>

          <div className="try-on-dock-card try-on-dock-size-card">
            <label htmlFor="frame-size" className="try-on-dock-card-title">
              {copy.sizeLabel}
            </label>
            <span className="try-on-dock-size-value">
              <output htmlFor="frame-size">{size}%</output>
              {size !== 100 ? (
                <button
                  type="button"
                  className="try-on-dock-size-reset"
                  aria-label={copy.resetFit}
                  title={copy.resetFit}
                  onClick={() => onSizeChange(100)}
                >
                  <RotateCcw aria-hidden="true" />
                </button>
              ) : null}
            </span>
            <input
              id="frame-size"
              className="try-on-dock-slider"
              type="range"
              min="80"
              max="120"
              step="1"
              value={size}
              onChange={(event) => onSizeChange(Number(event.target.value))}
            />
          </div>
        </div>
      </div>

      <div className="try-on-dock-group try-on-dock-group--lenses">
        <span className="try-on-dock-label">{dock.lensesGroup}</span>
        <div className="try-on-dock-row">{tintCards.map(renderTintCard)}</div>
      </div>
    </div>
  );
}
