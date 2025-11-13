import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./components/Login";
import Dashboard from "./components/Dashboard";
import Feed from "./components/Feed";
import PastHistory from "./components/PastHistory";
import HotspotAreas from "./components/HotspotAreas";
import Settings from "./components/Settings";

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/feed" element={<Feed />} />
        <Route path="/history" element={<PastHistory />} />
        <Route path="/hotspot" element={<HotspotAreas />} />
        <Route path="/settings" element={<Settings />} />
      </Routes>
    </Router>
  );
};

export default App;
