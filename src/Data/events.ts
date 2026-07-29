<<<<<<< HEAD
import type { GameEvent } from "../types";
=======
import type { GameEvent } from "../types.ts";
>>>>>>> cca12ef (v.0.0.1)

export const EVENT_POOL: GameEvent[] = [
  {
    title: "Universal Support Invitation",
    desc: "Both players gain a free Universal Support slot, usable to swap in any Support agent that hasn't been eliminated.",
  },
  {
    title: "Double Ban Echo",
    desc: "Both players may retroactively ban one previously-picked agent from the opponent's roster (host adjudicates).",
  },
  {
    title: "Priority Reversal",
    desc: "Turn order for the remainder of the draft is reversed.",
  },
  {
    title: "Wildcard Reveal",
    desc: "One random unpicked agent is revealed as 'boosted' for the rest of the match (flavor only in this demo).",
  },
  {
    title: "Mirror Match",
    desc: "Both players may duplicate one already-drafted agent from the opponent's roster onto their own bench.",
  },
];
