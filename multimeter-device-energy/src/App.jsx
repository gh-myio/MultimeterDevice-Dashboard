import { BrowserRouter, Routes, Route } from "react-router-dom";
import Device from "./components/Device";
import Menu from "./components/Menu";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Menu />} />
        <Route path="/:deviceName" element={<Device />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
