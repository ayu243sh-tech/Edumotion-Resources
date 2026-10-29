import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "@/components/Navbar";
import LoginGate from "@/components/LoginGate";
import ClassPicker from "@/pages/ClassPicker";
import SubjectPicker from "@/pages/SubjectPicker";
import ChapterList from "@/pages/ChapterList";
import ChapterDetail from "@/pages/ChapterDetail";
import Papers from "@/pages/Papers";
import PremiumBooks from "@/pages/PremiumBooks";
import DocReader from "@/pages/DocReader";
import SamplePapersHome from "@/pages/SamplePapersHome";
import SamplePapersSubjects from "@/pages/SamplePapersSubjects";
import SamplePapersList from "@/pages/SamplePapersList";
import NoteReader from "@/pages/NoteReader";

export default function App() {
  return (
    <LoginGate>
      <BrowserRouter>
        <div className="min-h-screen bg-[#FAF9F6]">
          <Navbar />
          <Routes>
            <Route path="/" element={<ClassPicker />} />
            <Route path="/subjects/:classLevel" element={<SubjectPicker />} />
            <Route path="/chapters/:classLevel/:subject" element={<ChapterList />} />
            <Route path="/chapter/:chapterId" element={<ChapterDetail />} />
            <Route path="/papers" element={<Papers />} />
            <Route path="/premium-books" element={<PremiumBooks />} />
            <Route path="/doc/:docId" element={<DocReader />} />
            <Route path="/sample-papers" element={<SamplePapersHome />} />
            <Route path="/sample-papers/:classLevel" element={<SamplePapersSubjects />} />
            <Route path="/sample-papers/:classLevel/:subject" element={<SamplePapersList />} />
            <Route path="/notes/:chapterId" element={<NoteReader />} />
          </Routes>
        </div>
      </BrowserRouter>
    </LoginGate>
  );
}
