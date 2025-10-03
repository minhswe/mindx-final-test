import React from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Teachers from "./pages/Teacher";
import Positions from "./pages/Position";

const App: React.FC = () => {
  return (
    <Router>
      <Routes>
        <Route path="/teachers" element={<Teachers />} />
        <Route path="/positions" element={<Positions />} />
      </Routes>
    </Router>
  );
};

export default App;
