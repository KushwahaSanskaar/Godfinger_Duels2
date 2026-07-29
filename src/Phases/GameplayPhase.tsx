import type { Agent, PlayerId, RoundLogEntry } from "../types";
import { Card } from "../Components/Card";
import { Button } from "../Components/Button";
import { Pill } from "../Components/Pill";

interface GameplayPhaseProps {
  round: number;
  roundWins: Record<PlayerId, number>;
  rosters: Record<PlayerId, Agent[]>;
  scoreInputs: { p1: string; p2: string };
  onScoreChange: (player: PlayerId, value: string) => void;
  onSubmitRound: () => void;
  pendingRemoval: { player: PlayerId; count: number } | null;
  removalSelection: string[];
  onToggleRemoval: (agentId: string) => void;
  onConfirmRemoval: () => void;
  roundLog: RoundLogEntry[];
  displayName: (p: PlayerId | null) => string;
}

const PLAYER_IDS: PlayerId[] = ["p1", "p2"];

export function GameplayPhase({
  round,
  roundWins,
  rosters,
  scoreInputs,
  onScoreChange,
  onSubmitRound,
  pendingRemoval,
  removalSelection,
  onToggleRemoval,
  onConfirmRemoval,
  roundLog,
  displayName,
}: GameplayPhaseProps): import("react").JSX.Element {
  return (
    <div className="space-y-4">
      <Card className="space-y-3">
        <div className="flex items-center justify-between">
          <p className="text-sm text-neutral-400">Round {round} of 9 (max)</p>
          <p className="text-xs text-neutral-500">
            Round wins — {displayName("p1")}: {roundWins.p1} ·{" "}
            {displayName("p2")}: {roundWins.p2}
          </p>
        </div>
        <p className="text-xs text-neutral-500">
<<<<<<< HEAD
          Host: enter each player's score for this round.
=======
          Enter each player's score for this round.
>>>>>>> cca12ef (v.0.0.1)
        </p>
        <div className="grid grid-cols-2 gap-4">
          {PLAYER_IDS.map((p) => (
            <div key={p}>
              <label className="text-sm text-neutral-400">
                {displayName(p)} score
              </label>
              <input
                type="number"
                className="w-full mt-1 bg-neutral-800 border border-neutral-700 rounded-md px-3 py-2 text-sm"
                value={scoreInputs[p]}
                onChange={(e) => onScoreChange(p, e.target.value)}
              />
            </div>
          ))}
        </div>
        <Button onClick={onSubmitRound} disabled={!!pendingRemoval}>
          Submit round
        </Button>
      </Card>

      {pendingRemoval && (
        <Card className="space-y-3 border-rose-700">
          <p className="text-sm">
            <strong>{displayName(pendingRemoval.player)}</strong> lost the round
            — remove {pendingRemoval.count} agents from their roster.
          </p>
          <div className="grid grid-cols-3 gap-2">
            {rosters[pendingRemoval.player].map((a) => {
              const selected = removalSelection.includes(a.id);
              return (
                <Button
                  key={a.id}
                  variant={selected ? "danger" : "ghost"}
                  onClick={() => onToggleRemoval(a.id)}
                >
                  {a.name}
                </Button>
              );
            })}
          </div>
          <Button
            variant="danger"
            disabled={removalSelection.length !== pendingRemoval.count}
            onClick={onConfirmRemoval}
          >
            Confirm removal ({removalSelection.length}/{pendingRemoval.count})
          </Button>
        </Card>
      )}

      <div className="grid grid-cols-2 gap-4">
        {PLAYER_IDS.map((p) => (
          <Card key={p}>
            <p className="text-sm font-medium mb-2">
              {displayName(p)} — {rosters[p].length} agents remaining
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

      {roundLog.length > 0 && (
        <Card>
          <p className="text-sm font-medium mb-2">Round log</p>
          <div className="text-xs text-neutral-400 space-y-1">
            {roundLog.map((r, i) => (
              <p key={i}>
                Round {r.round}: {displayName("p1")} {r.s1} — {r.s2}{" "}
                {displayName("p2")}
                {r.winner
                  ? ` (${displayName(r.winner)} wins)`
                  : " (tie, no elimination)"}
              </p>
            ))}
          </div>
        </Card>
      )}
    </div>
  );
}
