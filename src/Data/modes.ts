<<<<<<< HEAD
import type { ClassGroup, ModeConfig } from "../types";
=======
import type { ClassGroup, ModeConfig } from "../types.ts";
>>>>>>> cca12ef (v.0.0.1)

export const CLASS_GROUPS: ClassGroup[] = [
  { label: "Attack", specialties: ["Attack"] },
  { label: "Stunner", specialties: ["Stunner"] },
  { label: "Anomaly", specialties: ["Anomaly"] },
  { label: "Rupture", specialties: ["Rupture"] },
  { label: "Support / Defense", specialties: ["Support", "Defense"] },
];

export function groupForSpecialty(specialty: string): string {
  return (
    CLASS_GROUPS.find((g) => g.specialties.includes(specialty))?.label ??
    specialty
  );
}

export const MODES: Record<"standard" | "swiftplay", ModeConfig> = {
  standard: {
    label: "Standard (11 agents)",
    picksPerPlayer: 11,
    chunksP1: [1, 2, 2, 2, 2, 2],
    chunksP2: [2, 2, 2, 2, 2, 1],
    minRoster: 3,
  },
  swiftplay: {
    label: "Swiftplay (7 agents)",
    picksPerPlayer: 7,
    chunksP1: [1, 2, 2, 2],
    chunksP2: [2, 2, 2, 1],
    minRoster: 3,
  },
};
