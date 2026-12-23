import { BrowserRouter } from "react-router-dom";
import { UIProvider } from "./contexts/UIContext";
import { AppRoutes } from "./routes/AppRoutes";

export function App() {
  return (
    <BrowserRouter>
      <UIProvider>
        <AppRoutes />
      </UIProvider>
    </BrowserRouter>
  );
}

export default App;
