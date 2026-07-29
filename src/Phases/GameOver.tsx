import type { Agent, PlayerId } from "../types";
import { Card } from "../Components/Card";
import { Button } from "../Components/Button";

interface GameOverProps {
  winner: PlayerId | null;
  rosters: Record<PlayerId, Agent[]>;
  displayName: (p: PlayerId | null) => string;
  onReset: () => void;
}

export function GameOver({
  winner,
  rosters,
  displayName,
  onReset,
}: GameOverProps) {
  return (
    <Card className="text-center space-y-4">
      <h2 className="text-xl font-semibold">
        {displayName(winner)} wins the match!
      </h2>
      <p className="text-sm text-neutral-400">
        Final rosters — {displayName("p1")}: {rosters.p1.length} ·{" "}
        {displayName("p2")}: {rosters.p2.length}
      </p>
      <Button onClick={onReset}>Start a new match</Button>
    </Card>
  );
}
