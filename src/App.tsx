import { VanProvider } from "./context/VanContext";
import { Dashboard } from "./view/layout/Dashboard";
import "./App.css";

function App() {
  return (
    <VanProvider>
      <Dashboard />
    </VanProvider>
  );
}

export default App;
