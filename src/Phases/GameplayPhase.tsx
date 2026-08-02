import type { Agent, PlayerId, RoundLogEntry } from "../types";
import { AgentCard } from "../Components/AgentCard";
import { AgentPool } from "../Components/AgentPool";
import { Pill } from "../Components/Pill";

interface GameplayPhaseProps {
  pool: Agent[];
  banned: string[];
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
  pool,
  banned,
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
}: GameplayPhaseProps) {
  return (
    <div className="flex gap-4 items-start py-8">

      {/* P1 roster — left */}
      <div className="flex flex-col gap-2 w-48 flex-shrink-0">
        <span className="text-xs font-pixel text-p1">{displayName("p1").toUpperCase()} — {rosters.p1.length}</span>
        <div className="flex flex-wrap gap-1">
          {rosters.p1.map((a) => (
            <AgentCard key={a.id} agent={a} selection="p1" size={48} />
          ))}
        </div>
      </div>

      {/* Center */}
      <div className="flex flex-col items-center gap-6 flex-1 min-w-0" style={{ minHeight: "calc(100vh - 12rem)" }}>

        {/* Round info */}
        <div className="flex items-center gap-6">
          <span className="font-sand text-text-muted text-sm">{displayName("p1")}: <span className="text-p1 font-bold">{roundWins.p1}</span></span>
          <span className="font-pixel text-text-primary text-xl">ROUND {round}</span>
          <span className="font-sand text-text-muted text-sm">{displayName("p2")}: <span className="text-p2 font-bold">{roundWins.p2}</span></span>
        </div>

        {/* Score input */}
        <div className="flex gap-8 items-end">
          <div className="flex flex-col gap-2">
            <label className="text-xs font-pixel text-p1">{displayName("p1").toUpperCase()}</label>
            <input
              type="number"
              className="bg-unavailable border-b-2 border-p1 px-3 py-3 text-lg font-sand text-text-primary outline-none w-32 text-center focus:border-p1-alt2"
              value={scoreInputs.p1}
              onChange={(e) => onScoreChange("p1", e.target.value)}
            />
          </div>

          <button
            onClick={onSubmitRound}
            disabled={!!pendingRemoval}
            className={`px-10 py-3 font-pixel font-bold text-xl text-white tracking-widest transition-opacity bg-accent
              ${pendingRemoval ? "opacity-20 cursor-not-allowed" : "hover:opacity-80"}`}
          >
            SUBMIT
          </button>

          <div className="flex flex-col gap-2">
            <label className="text-xs font-pixel text-p2">{displayName("p2").toUpperCase()}</label>
            <input
              type="number"
              className="bg-unavailable border-b-2 border-p2 px-3 py-3 text-lg font-sand text-text-primary outline-none w-32 text-center focus:border-p2-alt2"
              value={scoreInputs.p2}
              onChange={(e) => onScoreChange("p2", e.target.value)}
            />
          </div>
        </div>

        {/* Agent removal */}
        {pendingRemoval && (
          <div className="flex flex-col items-center gap-4 w-full">
            <p className="font-sand text-text-primary text-lg">
              <span className={pendingRemoval.player === "p1" ? "text-p1 font-bold" : "text-p2 font-bold"}>
                {displayName(pendingRemoval.player)}
              </span>
              {" "}must remove {pendingRemoval.count} agent{pendingRemoval.count > 1 ? "s" : ""}
            </p>
            <div className="flex flex-wrap gap-2 justify-center">
              {rosters[pendingRemoval.player].map((a) => {
                const selected = removalSelection.includes(a.id);
                return (
                  <AgentCard
                    key={a.id}
                    agent={a}
                    selection={selected ? (pendingRemoval.player === "p1" ? "selected-p1" : "selected-p2") : "none"}
                    onClick={() => onToggleRemoval(a.id)}
                    size={72}
                  />
                );
              })}
            </div>
            <button
              disabled={removalSelection.length !== pendingRemoval.count}
              onClick={onConfirmRemoval}
              className={`px-10 py-3 font-pixel font-bold text-xl text-white tracking-widest transition-opacity bg-p2
                ${removalSelection.length !== pendingRemoval.count ? "opacity-20 cursor-not-allowed" : "hover:opacity-80"}`}
            >
              CONFIRM REMOVAL ({removalSelection.length}/{pendingRemoval.count})
            </button>
          </div>
        )}

        {/* Round log */}
        {roundLog.length > 0 && (
          <div className="flex flex-col gap-1 w-full max-w-md">
            <span className="text-xs font-pixel text-text-muted mb-1">ROUND LOG</span>
            {roundLog.map((r, i) => (
              <p key={i} className="text-xs font-sand text-text-muted">
                Round {r.round}: <span className="text-p1">{displayName("p1")}</span> {r.s1} — {r.s2} <span className="text-p2">{displayName("p2")}</span>
                {r.winner ? ` · ${displayName(r.winner)} wins` : " · tie"}
              </p>
            ))}
          </div>
        )}

        {/* Agent pool */}
        <div className="mt-auto w-full">
          <AgentPool
            agents={pool}
            banned={banned}
            showBanOverlay={false}
            cardSize={56}
            showHeaders={false}
            flat={true}
            selection={(a) => {
              const inP1 = rosters.p1.some((x) => x.id === a.id);
              const inP2 = rosters.p2.some((x) => x.id === a.id);
              if (inP1 && inP2) return "mirror";
              if (inP1) return "p1";
              if (inP2) return "p2";
              return "none";
            }}
            onClick={() => { }}
          />
        </div>

      </div>

      {/* P2 roster — right */}
      <div className="flex flex-col gap-2 w-48 flex-shrink-0">
        <span className="text-xs font-pixel text-p2">{displayName("p2").toUpperCase()} — {rosters.p2.length}</span>
        <div className="flex flex-wrap gap-1">
          {rosters.p2.map((a) => (
            <AgentCard key={a.id} agent={a} selection="p2" size={48} />
          ))}
        </div>
      </div>

    </div>
  );
}