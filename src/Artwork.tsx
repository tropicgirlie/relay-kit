// The hero scene is built from Relay Kit's own components rather than drawn
// characters: Scout reports, Echo proposes an action, and a person's cursor
// approves it. People appear the way they do in a shared design file, as a
// named cursor; agents appear as their expressive shapes.
import { Check, X } from "lucide-react";
import { AgentMark, AgentMessage, StatusPill } from "./components";
import { Shape } from "./shapes";

function Cursor({ name }: { name: string }) {
  return (
    <span className="scene-cursor">
      <svg viewBox="0 0 24 24" width="22" height="22">
        <path
          d="M4 2.5l15.5 8.6-6.9 1.6-3.1 6.6z"
          fill="var(--ink-deep)"
          stroke="var(--paper)"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
      </svg>
      <span>{name}</span>
    </span>
  );
}

export function Artwork() {
  return (
    <div
      className="scene"
      role="img"
      aria-label="Scout shares research, Echo proposes publishing the release brief, and a person's cursor approves it."
    >
      <Shape name="cookie12" className="scene-shape one" />
      <Shape name="clover4" className="scene-shape two" />
      <Shape name="puffy" className="scene-shape three" />
      <div className="scene-stack" aria-hidden="true">
        <div className="scene-card scene-message">
          <AgentMessage agent="Scout">
            Three teams asked for an approval step before an agent publishes.
          </AgentMessage>
        </div>
        <div className="scene-card scene-proposal">
          <div className="scene-head">
            <AgentMark agent="Echo" />
            <div>
              <small>Echo proposes</small>
              <strong>Publish release brief</strong>
            </div>
            <span className="scene-status">
              <span className="before">
                <StatusPill status="In review" />
              </span>
              <span className="after">
                <StatusPill status="Approved" />
              </span>
            </span>
          </div>
          <div className="scene-actions">
            <span className="scene-button primary">
              <Check size={14} />
              Approve
            </span>
            <span className="scene-button">
              <X size={14} />
              Decline
            </span>
            <Cursor name="You" />
          </div>
        </div>
      </div>
    </div>
  );
}

/** Header emblem: the three agents and the person, as a presence stack. */
export function HeaderScene() {
  return (
    <span className="header-scene" aria-hidden="true">
      <AgentMark agent="Scout" />
      <AgentMark agent="Echo" />
      <AgentMark agent="Pilot" />
      <span className="header-you">You</span>
    </span>
  );
}
