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
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p>
          Edit <code>src/App.tsx</code> and save to reload.
        </p>
        <a
          className="App-link"
          href="https://reactjs.org"
          target="_blank"
          rel="noopener noreferrer"
        >
          Learn React
        </a>
      </header>
    </div>
  );
}
