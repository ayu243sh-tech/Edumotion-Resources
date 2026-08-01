import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "@/components/Navbar";
import ResourcesHome from "@/pages/ResourcesHome";
import McqList from "@/pages/McqList";
import McqPractice from "@/pages/McqPractice";
import Papers from "@/pages/Papers";
import MindMaps from "@/pages/MindMaps";

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-[#FAF9F6]">
        <Navbar />
        <Routes>
          <Route path="/" element={<ResourcesHome />} />
          <Route path="/mcqs" element={<McqList />} />
          <Route path="/mcqs/:setId" element={<McqPractice />} />
          <Route path="/papers" element={<Papers />} />
          <Route path="/mind-maps" element={<MindMaps />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
