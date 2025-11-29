"use client";

import { FormEvent, useState } from "react";
import { CombatFrame, SmartTeammatesSnapshot } from "@/lib/ai";

interface SimulatorProps {
  snapshot: SmartTeammatesSnapshot;
  timeline: CombatFrame[];
  onCommandSubmit: (command: string) => void;
}

export function Simulator({
  snapshot,
  timeline,
  onCommandSubmit
}: SimulatorProps) {
  const [draft, setDraft] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = draft.trim();
    if (!trimmed) return;
    onCommandSubmit(trimmed);
    setDraft("");
  };

  return (
    <section aria-labelledby="combat-simulator">
      <div className="simulator-header">
        <div>
          <h2 id="combat-simulator" className="panel-title">
            Combat Intelligence Feed
          </h2>
          <span className="status-indicator">
            <span
              className="status-pill"
              data-state={snapshot.state === "under-fire" ? "threat" : undefined}
            />
            Squad status: {snapshot.state.replace("-", " ")}
          </span>
        </div>
        <div>
          <span className="movement-tag">
            {snapshot.bots.length} bots active
          </span>
        </div>
      </div>

      <div className="sim-grid">
        {snapshot.bots.map((bot) => (
          <article key={bot.id} className="agent-card">
            <header>
              <h3>{bot.name}</h3>
              <span className="movement-tag">{bot.role}</span>
            </header>
            <div className="agent-meta">
              <span>Health: {Math.round(bot.health)}%</span>
              <span>Shield: {Math.round(bot.shield)}%</span>
              <span>Morale: {Math.round(bot.morale)}%</span>
              <span>Status: {bot.status}</span>
              {bot.targetId ? <span>Targeting: {bot.targetId}</span> : null}
              <span>Intent: {bot.intent}</span>
              <span>
                Ability: {bot.ability.name} ·{" "}
                {bot.ability.cooldownRemaining > 0
                  ? `${bot.ability.cooldownRemaining} turns`
                  : "Ready"}
              </span>
            </div>
            <div className="agent-actions">
              {bot.actions.length > 0 ? (
                bot.actions.map((action, index) => (
                  <span key={index} className="action-chip">
                    {action}
                  </span>
                ))
              ) : (
                <div className="empty-state">Awaiting battlefield update.</div>
              )}
            </div>
          </article>
        ))}
      </div>

      <div className="timeline">
        <div className="simulator-header">
          <h3 className="panel-title" style={{ marginBottom: 0 }}>
            Tactical Timeline
          </h3>
          <span className="movement-tag">
            Threats: {snapshot.threats.length}
          </span>
        </div>
        {timeline.length ? (
          timeline.map((entry) => (
            <div className="timeline-entry" key={entry.id}>
              <span className="timeline-timestamp">
                T+{Math.round((entry.timestamp - timeline[0].timestamp) / 1000)}s
              </span>
              <div className="timeline-body">
                <strong>{entry.headline}</strong>
                <span>{entry.narrative}</span>
                {entry.commandFeedback ? (
                  <span>
                    Command: {entry.commandFeedback.command} ·{" "}
                    {entry.commandFeedback.summary}
                  </span>
                ) : null}
                {entry.breakdown.map((line, index) => (
                  <span key={index}>{line}</span>
                ))}
              </div>
            </div>
          ))
        ) : (
          <div className="empty-state">
            Command log will populate once the simulation advances.
          </div>
        )}
      </div>

      <form className="command-console" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Issue a command (e.g. 'Flank the sniper', 'Hold position')"
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          aria-label="Command input"
        />
        <button type="submit">Transmit</button>
      </form>
    </section>
  );
}
