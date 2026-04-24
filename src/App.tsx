import { Route, Routes } from "react-router-dom";
import AppShell from "./components/AppShell";
import Dashboard from "./views/Dashboard";
import LivingRoom from "./views/LivingRoom";
import Bedroom from "./views/Bedroom";
import Kitchen from "./views/Kitchen";
import Cameras from "./views/Cameras";
import Climate from "./views/Climate";
import Lights from "./views/Lights";
import Energy from "./views/Energy";
import Settings from "./views/Settings";

export default function App() {
  return (
    <AppShell>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/living-room" element={<LivingRoom />} />
        <Route path="/bedroom" element={<Bedroom />} />
        <Route path="/kitchen" element={<Kitchen />} />
        <Route path="/cameras" element={<Cameras />} />
        <Route path="/climate" element={<Climate />} />
        <Route path="/lights" element={<Lights />} />
        <Route path="/energy" element={<Energy />} />
        <Route path="/settings" element={<Settings />} />
      </Routes>
    </AppShell>
  );
}
