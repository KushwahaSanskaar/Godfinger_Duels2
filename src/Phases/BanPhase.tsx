import type { Agent, ClassGroup, PlayerId } from "../types";
import { Card } from "../Components/Card";
import { Button } from "../Components/Button";
import { Pill } from "../Components/Pill";

interface BanPhaseProps {
  pool: Agent[];
  classGroups: ClassGroup[];
  bannedGroups: string[];
  banIndex: number;
  banTurn: PlayerId | null;
  displayName: (p: PlayerId | null) => string;
  onBan: (agent: Agent) => void;
}

export function BanPhase({
  pool,
  classGroups,
  bannedGroups,
  banIndex,
  banTurn,
  displayName,
  onBan,
}: BanPhaseProps) {
  return (
    <Card>
      <div>
        <p>
          Ban {banIndex + 1} of {classGroups.length} — choose any group
        </p>
        <Pill tone={banTurn ?? "neutral"}>{displayName(banTurn)}'s ban</Pill>
      </div>
      <div>
        {classGroups.map((group) => {
          const locked = bannedGroups.includes(group.label);
          return (
            <div
              key={group.label}
              className={`rounded-md border p-3 transition ${
                locked
                  ? "border-neutral-800 bg-neutral-900/40 opacity-40"
                  : "border-neutral-700"
              }`}
            >
              <p
                className={`text-xs mb-2 ${locked ? "text-neutral-600" : "text-neutral-400"}`}
              >
                {group.label}
                {locked && " — banned, locked out"}
              </p>
              <div>
                {pool
                  .filter((a) => group.specialties.includes(a.specialty))
                  .map((a) => (
                    <Button
                      key={a.id}
                      variant="ghost"
                      disabled={locked}
                      onClick={() => onBan(a)}
                      className={locked ? "grayscale" : ""}
                    >
                      {a.name}
                    </Button>
                  ))}
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
}
