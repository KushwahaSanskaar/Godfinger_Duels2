import { useState, useMemo } from "react";
import type {
  Agent,
  Phase,
  PlayerId,
  Mode,
  DraftQueueItem,
  GameEvent,
  RoundLogEntry,
} from "../types";
import { AGENTS } from "../Data/agents";
import { CLASS_GROUPS, MODES, groupForSpecialty } from "../Data/modes";
import { EVENT_POOL } from "../Data/events";

function other(p: PlayerId): PlayerId {
  return p === "p1" ? "p2" : "p1";
}

function buildDraftQueue(mode: Mode): DraftQueueItem[] {
  const cfg = MODES[mode];
  const queue: DraftQueueItem[] = [];
  for (let i = 0; i < cfg.chunksP1.length; i++) {
    for (let j = 0; j < cfg.chunksP1[i]; j++)
      queue.push({ type: "pick", player: "p1" });
    for (let j = 0; j < cfg.chunksP2[i]; j++)
      queue.push({ type: "pick", player: "p2" });
  }
  const total = queue.length;
  const positions = [0.25, 0.5, 0.75]
    .map((f) => Math.floor(total * f))
    .sort((a, b) => b - a); //
  positions.forEach((pos) => queue.splice(pos, 0, { type: "event" }));
  return queue;
}

export function useGameState() {
  const [mode, setModeState] = useState<Mode>("standard");
  const [phase, setPhase] = useState<Phase>("setup");
  const [names, setNames] = useState<{ p1: string; p2: string }>({
    p1: "",
    p2: "",
  });

  const [priority, setPriority] = useState<PlayerId | null>(null);
  const [coinResult, setCoinResult] = useState<"heads" | "tails" | null>(null);

  const [banned, setBanned] = useState<string[]>([]);
  const [banIndex, setBanIndex] = useState(0);

  const [draftQueue, setDraftQueue] = useState<DraftQueueItem[]>([]);
  const [draftPointer, setDraftPointer] = useState(0);
  const [rosters, setRosters] = useState<Record<PlayerId, Agent[]>>({
    p1: [],
    p2: [],
  });
  const [activeEvent, setActiveEvent] = useState<GameEvent | null>(null);
  const [eventLog, setEventLog] = useState<GameEvent[]>([]);

  const [round, setRound] = useState(1);
  const [roundWins, setRoundWins] = useState<Record<PlayerId, number>>({
    p1: 0,
    p2: 0,
  });
  const [scoreInputs, setScoreInputsState] = useState<{
    p1: string;
    p2: string;
  }>({
    p1: "",
    p2: "",
  });
  const [pendingRemoval, setPendingRemoval] = useState<{
    player: PlayerId;
    count: number;
  } | null>(null);
  const [removalSelection, setRemovalSelection] = useState<string[]>([]);
  const [roundLog, setRoundLog] = useState<RoundLogEntry[]>([]);
  const [winner, setWinner] = useState<PlayerId | null>(null);

  const cfg = MODES[mode];
  const banTurn: PlayerId | null = priority
    ? banIndex % 2 === 0
      ? priority
      : other(priority)
    : null;
  const draftItem = draftQueue[draftPointer];

  const bannedGroups = useMemo(
    () =>
      banned
        .map((id) => AGENTS.find((a) => a.id === id)?.specialty)
        .filter((s): s is string => Boolean(s))
        .map(groupForSpecialty),
    [banned],
  );

  const pool = useMemo(
    () => AGENTS.filter((a) => !banned.includes(a.id)),
    [banned],
  );

  function displayName(p: PlayerId | null): string {
    if (!p) return "";
    return names[p] || (p === "p1" ? "Player 1" : "Player 2");
  }

  function setMode(m: Mode) {
    setModeState(m);
  }

  function setName(player: PlayerId, value: string) {
    setNames((n) => ({ ...n, [player]: value }));
  }

  function startGame() {
    setPhase("coin");
  }

  function tossCoin() {
    setCoinResult(Math.random() < 0.5 ? "heads" : "tails");
    setPriority(Math.random() < 0.5 ? "p1" : "p2");
  }

  function confirmPriorityAndBegin() {
    setDraftQueue(buildDraftQueue(mode));
    setPhase("ban");
  }

  function banAgent(agent: Agent) {
    const group = groupForSpecialty(agent.specialty);
    if (bannedGroups.includes(group)) return; // group already locked out
    setBanned((b) => [...b, agent.id]);
    if (banIndex + 1 >= CLASS_GROUPS.length) {
      setPhase("draft");
    } else {
      setBanIndex((i) => i + 1);
    }
  }

  function draftAgent(agent: Agent) {
    if (!draftItem || draftItem.type !== "pick" || !draftItem.player) return;
    const p = draftItem.player;
    setRosters((r) => ({ ...r, [p]: [...r[p], agent] }));
    advanceDraft();
  }

  function advanceDraft() {
    const next = draftPointer + 1;
    setDraftPointer(next);
    if (draftQueue[next]?.type === "event") {
      setActiveEvent(EVENT_POOL[Math.floor(Math.random() * EVENT_POOL.length)]);
    }
    if (next >= draftQueue.length) {
      setPhase("gameplay");
    }
  }

  function resolveEvent() {
    if (activeEvent) setEventLog((log) => [...log, activeEvent]);
    setActiveEvent(null);
    advanceDraft();
  }

  function setScoreInput(player: PlayerId, value: string) {
    setScoreInputsState((s) => ({ ...s, [player]: value }));
  }

  function proceedAfterRound() {
    if (round >= 9) {
      const p1w = roundWins.p1;
      const p2w = roundWins.p2;
      let final: PlayerId;
      if (p1w !== p2w) final = p1w > p2w ? "p1" : "p2";
      else final = rosters.p1.length >= rosters.p2.length ? "p1" : "p2";
      setWinner(final);
      setPhase("gameover");
    } else {
      setRound((r) => r + 1);
    }
  }

  function submitRound() {
    const s1 = Number(scoreInputs.p1);
    const s2 = Number(scoreInputs.p2);
    if (
      scoreInputs.p1 === "" ||
      scoreInputs.p2 === "" ||
      Number.isNaN(s1) ||
      Number.isNaN(s2)
    )
      return;

    const loser: PlayerId | null = s1 === s2 ? null : s1 > s2 ? "p2" : "p1";
    const winnerOfRound = loser ? other(loser) : null;

    setRoundLog((log) => [...log, { round, s1, s2, winner: winnerOfRound }]);
    if (winnerOfRound) {
      setRoundWins((w) => ({ ...w, [winnerOfRound]: w[winnerOfRound] + 1 }));
    }
    setScoreInputsState({ p1: "", p2: "" });

    if (loser) {
      if (rosters[loser].length <= cfg.minRoster) {
        setWinner(other(loser));
        setPhase("gameover");
        return;
      }
      setPendingRemoval({ player: loser, count: 2 });
      setRemovalSelection([]);
      return;
    }

    proceedAfterRound();
  }

  function toggleRemoval(agentId: string) {
    setRemovalSelection((sel) =>
      sel.includes(agentId)
        ? sel.filter((id) => id !== agentId)
        : [...sel, agentId],
    );
  }

  function confirmRemoval() {
    if (!pendingRemoval || removalSelection.length !== pendingRemoval.count)
      return;
    const { player } = pendingRemoval;
    setRosters((r) => ({
      ...r,
      [player]: r[player].filter((a) => !removalSelection.includes(a.id)),
    }));
    setPendingRemoval(null);
    setRemovalSelection([]);
    proceedAfterRound();
  }

  function resetGame() {
    setPhase("setup");
    setNames({ p1: "", p2: "" });
    setPriority(null);
    setCoinResult(null);
    setBanned([]);
    setBanIndex(0);
    setDraftQueue([]);
    setDraftPointer(0);
    setRosters({ p1: [], p2: [] });
    setActiveEvent(null);
    setEventLog([]);
    setRound(1);
    setRoundWins({ p1: 0, p2: 0 });
    setScoreInputsState({ p1: "", p2: "" });
    setPendingRemoval(null);
    setRemovalSelection([]);
    setRoundLog([]);
    setWinner(null);
  }

  return {
    mode,
    phase,
    names,
    priority,
    coinResult,
    banned,
    banIndex,
    draftQueue,
    draftPointer,
    rosters,
    activeEvent,
    eventLog,
    round,
    roundWins,
    scoreInputs,
    pendingRemoval,
    removalSelection,
    roundLog,
    winner,

    cfg,
    banTurn,
    draftItem,
    bannedGroups,
    pool,
    displayName,

    setMode,
    setName,
    startGame,
    tossCoin,
    confirmPriorityAndBegin,
    banAgent,
    draftAgent,
    resolveEvent,
    setScoreInput,
    submitRound,
    toggleRemoval,
    confirmRemoval,
    resetGame,
  };
}
