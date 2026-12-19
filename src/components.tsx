import {
  AudioLines,
  Check,
  CircleDot,
  Compass,
  GitPullRequest,
  ScanLine,
  ThumbsDown,
  ThumbsUp,
  X,
} from "lucide-react";

export const agents = {
  Scout: { icon: Compass, role: "Research" },
  Echo: { icon: AudioLines, role: "Synthesis" },
  Pilot: { icon: ScanLine, role: "Coordination" },
};
export type Agent = keyof typeof agents;
export function AgentMark({ agent }: { agent: Agent }) {
  const Icon = agents[agent].icon;
  return (
    <span
      className={"agent-mark " + agent.toLowerCase()}
      role="img"
      aria-label={agent}
    >
      <Icon size={17} strokeWidth={1.8} />
    </span>
  );
}
export type Status = "Ready" | "In review" | "Approved" | "Declined";
export function StatusPill({ status }: { status: Status }) {
  const Icon =
    status === "Approved" ? Check : status === "Declined" ? X : CircleDot;
  return (
    <span className={"status " + status.toLowerCase().replace(" ", "-")}>
      <Icon size={12} />
      {status}
    </span>
  );
}
export function AgentMessage({
  agent,
  children,
}: {
  agent: Agent;
  children: React.ReactNode;
}) {
  return (
    <article className="agent-message">
      <AgentMark agent={agent} />
      <div>
        <strong>{agent}</strong>
        <small>{agents[agent].role}</small>
        <p>{children}</p>
      </div>
    </article>
  );
}
export function ReviewItem({
  title,
  status,
  onDecision,
}: {
  title: string;
  status: Status;
  onDecision?: (status: "Approved" | "Declined") => void;
}) {
  return (
    <article className="review-item">
      <div className="review-line">
        <GitPullRequest size={19} />
        <strong>{title}</strong>
        <StatusPill status={status} />
      </div>
      {status === "In review" && onDecision && (
        <div className="decisions">
          <button onClick={() => onDecision("Approved")}>
            <Check size={14} />
            Approve
          </button>
          <button onClick={() => onDecision("Declined")}>
            <X size={14} />
            Decline
          </button>
        </div>
      )}
    </article>
  );
}
export type Feedback = "Helpful" | "Needs work";
export function FeedbackBar({
  value,
  onRate,
}: {
  value?: Feedback;
  onRate?: (value: Feedback) => void;
}) {
  return (
    <div className="feedback-bar" role="group" aria-label="Response feedback">
      <button
        type="button"
        aria-pressed={value === "Helpful"}
        className={value === "Helpful" ? "selected helpful" : ""}
        onClick={() => onRate?.("Helpful")}
      >
        <ThumbsUp size={13} />
        Helpful
      </button>
      <button
        type="button"
        aria-pressed={value === "Needs work"}
        className={value === "Needs work" ? "selected needs-work" : ""}
        onClick={() => onRate?.("Needs work")}
      >
        <ThumbsDown size={13} />
        Needs work
      </button>
    </div>
  );
}
/** The Relay Kit mark: an R whose leg is a separate stroke, the baton a
 * person hands to an agent. Colours come from tokens so themes follow. */
export function RelayMark({ size = 38 }: { size?: number }) {
  return (
    <svg
      className="relay-mark"
      width={size}
      height={size}
      viewBox="0 0 64 64"
      aria-hidden="true"
    >
      <rect width="64" height="64" rx="18" fill="var(--pine)" />
      <path
        d="M21 47V19h12a8.5 8.5 0 0 1 0 17h-6"
        fill="none"
        stroke="var(--paper)"
        strokeWidth="7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        className="relay-baton"
        d="M36 40l6 7"
        stroke="var(--signal)"
        strokeWidth="7"
        strokeLinecap="round"
      />
    </svg>
  );
}
export function Brand() {
  return (
    <span className="brand">
      <RelayMark />
      Relay Kit
    </span>
  );
}
