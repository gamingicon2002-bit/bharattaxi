import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import FloatingContact from "./components/FloatingContact";
import Seo from "./seo/Seo";
import Index from "./pages/Index";
import Terms from "./pages/Terms";
import Privacy from "./pages/Privacy";
import LandingPage from "./pages/LandingPage";
import PhotoCredits from "./pages/PhotoCredits";
import NotFound from "./pages/NotFound";

const App = () => (
  <>
    <Seo />
    <Navbar />
    <main>
      <Routes>
        <Route path="/" element={<Index />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/photo-credits" element={<PhotoCredits />} />
        <Route path="/:slug" element={<LandingPage />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </main>
    <Footer />
    <FloatingContact />
  </>
);

export default App;
