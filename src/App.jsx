import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Retail from "./pages/Retail";
import Luxury from "./pages/Luxury";
import Dining from "./pages/Dining";
import Entertainment from "./pages/Entertainment";
import Events from "./pages/Events";
import Sponsorship from "./pages/Sponsorship";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/retail" element={<Retail />} />
        <Route path="/luxury" element={<Luxury />} />
        <Route path="/dining" element={<Dining />} />
        <Route path="/entertainment" element={<Entertainment />} />
        <Route path="/events" element={<Events />} />
        <Route path="/sponsorship" element={<Sponsorship />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;