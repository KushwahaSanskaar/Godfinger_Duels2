import { useGameState } from "./Hooks/useGameState";
import { CLASS_GROUPS } from "./Data/modes";
import { SetupScreen } from "./Phases/SetupScreen";
import { CoinToss } from "./Phases/CoinToss";
import { BanPhase } from "./Phases/BanPhase";
import { DraftPhase } from "./Phases/DraftPhase";
import { GameplayPhase } from "./Phases/GameplayPhase";
import { GameOver } from "./Phases/GameOver";

export default function App() {
  const game = useGameState(); // one call — everything comes back in `game`

  return (
    <div className="min-h-screen w-full bg-neutral-950 text-neutral-100 p-6">
      <div className="max-w-3xl mx-auto space-y-4">
        <header className="flex items-center justify-between">
          <h1 className="text-lg font-semibold tracking-tight">
            Host Console — Draft &amp; Duel
          </h1>
        </header>

        {game.phase === "setup" && (
          <SetupScreen
            mode={game.mode}
            names={game.names}
            onModeChange={game.setMode}
            onNameChange={game.setName}
            onStart={game.startGame}
          />
        )}

        {game.phase === "coin" && (
          <CoinToss
            coinResult={game.coinResult}
            priority={game.priority}
            onToss={game.tossCoin}
            onConfirm={game.confirmPriorityAndBegin}
            displayName={game.displayName}
          />
        )}

        {game.phase === "ban" && (
          <BanPhase
            pool={game.pool}
            classGroups={CLASS_GROUPS}
            bannedGroups={game.bannedGroups}
            banIndex={game.banIndex}
            banTurn={game.banTurn}
            displayName={game.displayName}
            onBan={game.banAgent}
          />
        )}

        {game.phase === "draft" && (
          <DraftPhase
            pool={game.pool}
            draftItem={game.draftItem}
            activeEvent={game.activeEvent}
            rosters={game.rosters}
            picksPerPlayer={game.cfg.picksPerPlayer}
            displayName={game.displayName}
            onDraft={game.draftAgent}
            onResolveEvent={game.resolveEvent}
          />
        )}

        {game.phase === "gameplay" && (
          <GameplayPhase
            round={game.round}
            roundWins={game.roundWins}
            rosters={game.rosters}
            scoreInputs={game.scoreInputs}
            onScoreChange={game.setScoreInput}
            onSubmitRound={game.submitRound}
            pendingRemoval={game.pendingRemoval}
            removalSelection={game.removalSelection}
            onToggleRemoval={game.toggleRemoval}
            onConfirmRemoval={game.confirmRemoval}
            roundLog={game.roundLog}
            displayName={game.displayName}
          />
        )}

        {game.phase === "gameover" && (
          <GameOver
            winner={game.winner}
            rosters={game.rosters}
            displayName={game.displayName}
            onReset={game.resetGame}
          />
        )}
      </div>
    </div>
  );
}
