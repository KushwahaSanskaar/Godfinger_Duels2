import type { Agent, DraftQueueItem, GameEvent, PlayerId } from "../types";
import { Card } from "../Components/Card";
import { Button } from "../Components/Button";
import { Pill } from "../Components/Pill";

interface DraftPhaseProps {
  pool: Agent[];
  draftItem: DraftQueueItem | undefined;
  activeEvent: GameEvent | null;
  rosters: Record<PlayerId, Agent[]>;
  picksPerPlayer: number;
  displayName: (p: PlayerId | null) => string;
  onDraft: (agent: Agent) => void;
  onResolveEvent: () => void;
}

const PLAYER_IDS: PlayerId[] = ["p1", "p2"];

export function DraftPhase({
  pool,
  draftItem,
  activeEvent,
  rosters,
  picksPerPlayer,
  displayName,
  onDraft,
  onResolveEvent,
}: DraftPhaseProps) {
  return (
    <div className="space-y-4">
      {activeEvent ? (
        <Card className="space-y-3 border-indigo-700">
          <Pill>Draft event</Pill>
          <h3 className="font-semibold">{activeEvent.title}</h3>
          <p className="text-sm text-neutral-400">{activeEvent.desc}</p>
          <Button onClick={onResolveEvent}>
            Acknowledge &amp; continue draft
          </Button>
        </Card>
      ) : draftItem && draftItem.type === "pick" && draftItem.player ? (
        <Card className="space-y-3">
          <div className="flex items-center justify-between">
            <p className="text-sm text-neutral-400">On the clock:</p>
            <Pill tone={draftItem.player}>{displayName(draftItem.player)}</Pill>
          </div>
          <div className="grid grid-cols-3 gap-2 max-h-72 overflow-y-auto">
            {pool.map((a) => {
              // Both players may draft the same agent — an agent is only
              // disabled if the CURRENT player already has it themselves.
              const ownedByCurrentPlayer = rosters[
                draftItem.player as PlayerId
              ].some((x) => x.id === a.id);
              return (
                <Button
                  key={a.id}
                  variant="ghost"
                  disabled={ownedByCurrentPlayer}
                  onClick={() => onDraft(a)}
                  className="text-left"
                >
                  <div>{a.name}</div>
                  <div className="text-[10px] text-neutral-500">
                    {a.specialty}
                  </div>
                </Button>
              );
            })}
          </div>
        </Card>
      ) : null}

      <div className="grid grid-cols-2 gap-4">
        {PLAYER_IDS.map((p) => (
          <Card key={p}>
            <p className="text-sm font-medium mb-2">
              {displayName(p)} roster ({rosters[p].length}/{picksPerPlayer})
            </p>
            <div className="flex flex-wrap gap-1">
              {rosters[p].map((a) => (
                <Pill key={a.id} tone={p}>
                  {a.name}
                </Pill>
              ))}
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
