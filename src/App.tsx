import { observer } from "mobx-react-lite";
import { bypassStore } from "./BypassStore";

// `observer` makes a component a *reaction*: MobX records which observables it
// reads during render and re-renders it only when one of those changes.
// This component reads only bypassedCount/totalMiles, so it re-renders only when
// those (i.e. the trucks' `bypassed`/`miles`) change.
const Summary = observer(function Summary() {
  return (
    <p>
      Bypassed: {bypassStore.bypassedCount} · Total miles: {bypassStore.totalMiles}
    </p>
  );
});

const App = observer(function App() {
  const store = bypassStore;

  return (
    <div style={{ fontFamily: "system-ui", padding: 24 }}>
      <h1>Bypass Dashboard</h1>
      <Summary />
      <button onClick={() => store.refreshTrucks()}>
        {store.loading ? "Refreshing…" : "Refresh"}
      </button>
      <ul>
        {store.trucks.map((t) => (
          <li key={t.id}>
            {t.plate} — {t.bypassed ? "BYPASS" : "STOP"}{" "}
            <button onClick={() => store.toggleBypass(t.id)}>toggle</button>
          </li>
        ))}
      </ul>
    </div>
  );
});

export default App;
