import { Routes, Route } from "react-router-dom";
import Home from "./components/Home";
import Dining from "./pages/Dining";
import Office from "./pages/Office";
import LivingRoom from "./pages/LivingRoom";
import BedRoom from "./pages/BedRoom";
import Checkout from "./pages/Checkout";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/living-room" element={<LivingRoom />} />
      <Route path="/dining" element={<Dining />} />
      <Route path="/office" element={<Office />} />
      <Route path="/bed" element={<BedRoom />} />
      <Route path="/checkout" element={<Checkout />} />
    </Routes>
  );
}

export default App;
