import { BrowserRouter, Routes, Route, NavLink } from "react-router-dom";
import Home from "./Pages/Home";
import MemoryMatch from "./Pages/MemoryMatch";
import TypingTest from "./Pages/TypingTest";
import LeaderBoard from "./Pages/LeaderBoard";

function App() {
  return (
    <BrowserRouter>
      <nav style={{ display: "flex", gap: "20px", justifyContent: "center", padding: "20px" }}>
        <NavLink to="/">Home</NavLink> |{" "}
        <NavLink to="/memorymatch">Memory Match</NavLink> |{" "}
        <NavLink to="/typingtest">Typing Test</NavLink> |{" "}
        <NavLink to="/leaderboard">Leaderboard</NavLink>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/memorymatch" element={<MemoryMatch />} />
        <Route path="/typingtest" element={<TypingTest />} />
        <Route path="/leaderboard" element={<LeaderBoard />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;