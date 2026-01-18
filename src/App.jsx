import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import NavbarEnhanced from './components/layout/NavbarEnhanced';
import Footer from './components/layout/Footer';
import Home from './pages/Home';
import Features from './pages/Features';
import Loans from './pages/Loans';
import About from './pages/About';
import AboutVision from './pages/AboutVision';
import BoardOfDirectors from './pages/BoardOfDirectors';
import ExecutiveManagement from './pages/ExecutiveManagement';
import FAQ from './pages/FAQ';
import Contact from './pages/Contact';
import Download from './pages/Download';

function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <NavbarEnhanced />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/features" element={<Features />} />
            <Route path="/loans" element={<Loans />} />
            <Route path="/about" element={<About />} />
            <Route path="/about/vision" element={<AboutVision />} />
            <Route path="/about/board" element={<BoardOfDirectors />} />
            <Route path="/about/management" element={<ExecutiveManagement />} />
            <Route path="/about/structure" element={<About />} />
            <Route path="/about/founders" element={<About />} />
            <Route path="/services/credit" element={<Features />} />
            <Route path="/services/savings" element={<Features />} />
            <Route path="/services/digital" element={<Features />} />
            <Route path="/services/agent" element={<Features />} />
            <Route path="/faq" element={<FAQ />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/download" element={<Download />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
