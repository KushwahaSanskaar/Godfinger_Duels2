import type { Agent, DraftQueueItem, GameEvent, PlayerId } from "../types";
import { Card } from "../Components/Card";
import { Button } from "../Components/Button";
import { Pill } from "../Components/Pill";
import { AgentPool } from "../Components/AgentPool";
import { useState } from "react";
import { EventOverlay } from "../Components/EventOverlay";

interface DraftPhaseProps {
  pool: Agent[];
  banned: string[];
  draftItem: DraftQueueItem | undefined;
  activeEvent: GameEvent | null;
  rosters: Record<PlayerId, Agent[]>;
  picksPerPlayer: number;
  displayName: (p: PlayerId | null) => string;
  onDraft: (agent: Agent) => void;
  onResolveEvent: () => void;
  selectedAgent: Agent | null;
  onAgentSelect: (agent: Agent | null) => void;
}

const PLAYER_IDS: PlayerId[] = ["p1", "p2"];

export function DraftPhase({
  pool,
  draftItem,
  activeEvent,
  rosters,
  banned,
  picksPerPlayer,
  displayName,
  onDraft,
  onResolveEvent,
  selectedAgent,
  onAgentSelect,
}: DraftPhaseProps) {

  return (
    <div className="space-y-4">
      {activeEvent ? (
        <EventOverlay event={activeEvent} onAcknowledge={onResolveEvent} />
      ) : draftItem && draftItem.type === "pick" && draftItem.player ? (
        <Card className="space-y-3">
          <div className="flex items-center justify-between">
            <p className="text-sm text-neutral-400">On the clock:</p>
            <Pill tone={draftItem.player}>{displayName(draftItem.player)}</Pill>
          </div>
          <AgentPool
            agents={pool}
            banned={banned}
            showBanOverlay={false}
            unavailable={(a) =>
              (draftItem.player
                ? rosters[draftItem.player as PlayerId]
                : []
              ).some((agent) => agent.id === a.id)
            }
            selection={(a) => {
              if (a.id === selectedAgent?.id) return draftItem.player === "p2" ? "selected-p2" : "selected-p1";
              const inP1 = rosters.p1.some((agent) => agent.id === a.id);
              const inP2 = rosters.p2.some((agent) => agent.id === a.id);
              if (inP1 && inP2) return "mirror";
              if (inP1) return "p1";
              if (inP2) return "p2";
              return "none";
            }}
            onClick={onAgentSelect}
            onConfirm={(a) => { onDraft(a); onAgentSelect(null); }}
            confirmLabel="PICK"
            confirmColor="#3A8EF6"
          />
        </Card>
      ) : null}
    </div>
  );
}
