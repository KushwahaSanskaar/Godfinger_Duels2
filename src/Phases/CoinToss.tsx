import type { PlayerId } from "../types";
import { Card } from "../Components/Card";
import { Button } from "../Components/Button";

interface CoinTossProps {
  coinResult: "heads" | "tails" | null;
  priority: PlayerId | null;
  onToss: () => void;
  onConfirm: () => void;
  displayName: (p: PlayerId | null) => string;
}

export function CoinToss({
  coinResult,
  priority,
  onToss,
  onConfirm,
  displayName,
}: CoinTossProps) {
  return (
    <Card className="space-y-4 text-center">
      <p className="text-neutral-400 text-sm">
        Toss the coin to decide who gets priority.
      </p>
      {!coinResult ? (
        <Button onClick={onToss}>Toss coin</Button>
      ) : (
        <div className="space-y-3">
          <p>
            Coin landed on <strong>{coinResult}</strong>. Priority goes to{" "}
            <strong>{displayName(priority)}</strong>.
          </p>
          <Button onClick={onConfirm}>Begin ban phase</Button>
        </div>
      )}
    </Card>
  );
}
