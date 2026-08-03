import { useState } from "react";
import "./css/app.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Services from "./pages/Services";
/* import ApiIntegration from "./pages/ApiIntegration";*/
import Gestock from "./pages/Gestock";
import VillaMercedes from "./pages/Villamercedes";
import Team from "./pages/Team";
import About from "./pages/About";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<Services />} />
        {/*         <Route path="/api-integration" element={<ApiIntegration />} />\*/}
        <Route path="/gestock" element={<Gestock />} />
        <Route path="/villa-mercedes" element={<VillaMercedes />} />
        <Route path="/team" element={<Team />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
