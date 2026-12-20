// Material 3 Expressive style shapes, drawn as smooth polar curves in a
// 100 x 100 box: r(θ) = R · (1 + amp · cos(lobes · θ)).
// Shape carries identity alongside colour, so an agent stays recognisable
// for people who cannot tell the tints apart.

export type ShapeName = "cookie9" | "clover4" | "flower6" | "cookie12" | "puffy";

const specs: Record<ShapeName, { lobes: number; amp: number; turn: number }> = {
  cookie9: { lobes: 9, amp: 0.07, turn: 0 },
  clover4: { lobes: 4, amp: 0.2, turn: Math.PI / 4 },
  flower6: { lobes: 6, amp: 0.12, turn: 0 },
  cookie12: { lobes: 12, amp: 0.045, turn: 0 },
  puffy: { lobes: 5, amp: 0.1, turn: -Math.PI / 2 },
};

const cache = new Map<ShapeName, string>();

export function shapePath(name: ShapeName): string {
  const hit = cache.get(name);
  if (hit) return hit;
  const { lobes, amp, turn } = specs[name];
  const steps = 240;
  const radius = 50 / (1 + amp);
  const points: string[] = [];
  for (let i = 0; i < steps; i++) {
    const t = (i / steps) * Math.PI * 2;
    const r = radius * (1 + amp * Math.cos(lobes * (t - turn)));
    points.push(
      (50 + r * Math.cos(t)).toFixed(2) + " " + (50 + r * Math.sin(t)).toFixed(2),
    );
  }
  const d = "M" + points.join("L") + "Z";
  cache.set(name, d);
  return d;
}

export function Shape({
  name,
  className,
  fill,
}: {
  name: ShapeName;
  className?: string;
  fill?: string;
}) {
  return (
    <svg
      className={className}
      viewBox="0 0 100 100"
      aria-hidden="true"
      focusable="false"
    >
      <path d={shapePath(name)} fill={fill ?? "currentColor"} />
    </svg>
  );
}
