import { MODES } from "../Data/modes";
import type { Mode, PlayerId } from "../types";
import { Card } from "../Components/Card";
import { Button } from "../Components/Button";

interface SetupScreenProps {
  mode: Mode;
  names: { p1: string; p2: string };
  onModeChange: (m: Mode) => void;
  onNameChange: (player: PlayerId, value: string) => void;
  onStart: () => void;
}

export function SetupScreen({
  mode,
  names,
  onModeChange,
  onNameChange,
  onStart,
}: SetupScreenProps) {
  return (
    <Card className="space-y-4">
      <div>
        <label className="text-sm text-neutral-400">Game mode</label>
        <div className="flex gap-2 mt-1">
          {(Object.keys(MODES) as Mode[]).map((key) => (
            <Button
              key={key}
              variant={mode === key ? "primary" : "ghost"}
              onClick={() => onModeChange(key)}
            >
              {MODES[key].label}
            </Button>
          ))}
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="text-sm text-neutral-400">Player 1 name</label>
          <input
            className="w-full mt-1 bg-neutral-800 border border-neutral-700 rounded-md px-3 py-2 text-sm"
            value={names.p1}
            onChange={(e) => onNameChange("p1", e.target.value)}
            placeholder="Player 1"
          />
        </div>
        <div>
          <label className="text-sm text-neutral-400">Player 2 name</label>
          <input
            className="w-full mt-1 bg-neutral-800 border border-neutral-700 rounded-md px-3 py-2 text-sm"
            value={names.p2}
            onChange={(e) => onNameChange("p2", e.target.value)}
            placeholder="Player 2"
          />
        </div>
      </div>
      <Button onClick={onStart}>Start match</Button>
    </Card>
  );
}
