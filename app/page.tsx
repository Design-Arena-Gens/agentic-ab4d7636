'use client';

import { useEffect, useRef, useState } from "react";
import {
  ModConfig,
  MovementPreset,
  SmartTeammatesBrain,
  SmartTeammatesSnapshot,
  CombatFrame,
  createSmartTeammatesBrain
} from "@/lib/ai";
import { ControlPanel } from "@/components/ControlPanel";
import { Simulator } from "@/components/Simulator";

const defaultConfig: ModConfig = {
  damageMultiplier: 1,
  movementSpeed: "Standard"
};

export default function Home() {
  const brainRef = useRef<SmartTeammatesBrain>();
  if (!brainRef.current) {
    brainRef.current = createSmartTeammatesBrain(defaultConfig);
  }
  const brain = brainRef.current;

  const [config, setConfig] = useState<ModConfig>(defaultConfig);
  const [snapshot, setSnapshot] = useState<SmartTeammatesSnapshot>(
    brain.peek()
  );
  const [timeline, setTimeline] = useState<CombatFrame[]>([
    brain.peek().frame
  ]);

  useEffect(() => {
    brain.updateConfig(config);
  }, [brain, config]);

  useEffect(() => {
    const interval = setInterval(() => {
      const next = brain.step();
      setSnapshot(next);
      setTimeline((existing) => clampTimeline([...existing, next.frame]));
    }, 5000);
    return () => clearInterval(interval);
  }, [brain]);

  const handleDamageChange = (value: number) => {
    setConfig((current) => ({
      ...current,
      damageMultiplier: value
    }));
  };

  const handleMovementChange = (value: MovementPreset) => {
    setConfig((current) => ({
      ...current,
      movementSpeed: value
    }));
  };

  const handleCommand = (command: string) => {
    const next = brain.step(command);
    setSnapshot(next);
    setTimeline((existing) => clampTimeline([...existing, next.frame]));
  };

  return (
    <div className="app-shell">
      <header className="app-header">
        <h1>SmartTeammates · Skyline</h1>
        <p>
          Configure elite AI squadmates that adapt to battlefield conditions,
          support your playstyle, and obey real-time directives. Adjust damage
          output and mobility profiles to craft your perfect team.
        </p>
      </header>

      <main className="app-main">
        <ControlPanel
          config={config}
          onDamageChange={handleDamageChange}
          onMovementChange={handleMovementChange}
        />
        <Simulator
          snapshot={snapshot}
          timeline={timeline}
          onCommandSubmit={handleCommand}
        />
      </main>
    </div>
  );
}

function clampTimeline(frames: CombatFrame[], limit = 8) {
  return frames.slice(Math.max(frames.length - limit, 0));
}
