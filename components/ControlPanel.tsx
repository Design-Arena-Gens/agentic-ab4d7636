"use client";

import { ModConfig, MovementPreset } from "@/lib/ai";
import clsx from "clsx";

interface ControlPanelProps {
  config: ModConfig;
  onDamageChange: (value: number) => void;
  onMovementChange: (value: MovementPreset) => void;
}

const movementOptions: MovementPreset[] = ["Standard", "Fast", "Very Fast"];

export function ControlPanel({
  config,
  onDamageChange,
  onMovementChange
}: ControlPanelProps) {
  return (
    <section aria-labelledby="mod-options">
      <h2 id="mod-options" className="panel-title">
        SmartTeammates Mod Options
      </h2>
      <div className="options-grid">
        <div className="option-block">
          <label htmlFor="damage-multiplier">Damage Multiplier</label>
          <input
            id="damage-multiplier"
            type="range"
            min={1}
            max={5}
            step={0.25}
            value={config.damageMultiplier}
            onChange={(event) => onDamageChange(Number(event.target.value))}
            className="range-input"
          />
          <div className="range-label">
            <span>1x</span>
            <span>{config.damageMultiplier.toFixed(2)}x</span>
            <span>5x</span>
          </div>
        </div>
        <div className="option-block">
          <label>Movement Speed</label>
          <div className="movement-options">
            {movementOptions.map((option) => (
              <button
                key={option}
                type="button"
                className={clsx("movement-button")}
                data-active={config.movementSpeed === option}
                onClick={() => onMovementChange(option)}
              >
                <span>{option}</span>
                <span className="movement-tag">
                  {option === "Standard"
                    ? "Balanced"
                    : option === "Fast"
                      ? "+25% velocity"
                      : "+50% velocity"}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
