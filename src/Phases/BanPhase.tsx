import type { Agent, ClassGroup, PlayerId } from "../types";
import { Card } from "../Components/Card";
import { AgentPool } from "../Components/AgentPool";
import { Pill } from "../Components/Pill";
import { useState } from "react";

interface BanPhaseProps {
  pool: Agent[];
  classGroups: ClassGroup[];
  banned: string[];
  bannedGroups: string[];
  banIndex: number;
  banTurn: PlayerId | null;
  displayName: (p: PlayerId | null) => string;
  onBan: (agent: Agent) => void;
}

export function BanPhase({
  pool,
  classGroups,
  banned,
  bannedGroups,
  banIndex,
  banTurn,
  displayName,
  onBan,
}: BanPhaseProps) {
  const [selectedAgent, setSelectedAgent] = useState<Agent | null>(null);
  return (
    <Card>
      <div>
        <p>
          Ban {banIndex + 1} of {classGroups.length} — choose any group
        </p>
        <Pill tone={banTurn ?? "neutral"}>{displayName(banTurn)}'s ban</Pill>
      </div>
      <div>
        <AgentPool
          agents={pool}
          banned={banned}
          showBanOverlay={true}
          unavailableGroups={bannedGroups}
          selection={(a) => a.id === selectedAgent?.id ? (banTurn === "p2" ? "selected-p2" : "selected-p1") : "none"}
          onClick={setSelectedAgent}
          onConfirm={(a) => { onBan(a); setSelectedAgent(null); }}
          confirmLabel="BAN"
          confirmColor="#E63946"
        />
      </div>
    </Card>
  );
}