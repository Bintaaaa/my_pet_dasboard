import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import PetListPage from "./pages/PetListPage";
import PetDetailPage from "./pages/PetDetailPage";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<PetListPage />} />
        <Route path="/pet/:id" element={<PetDetailPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
