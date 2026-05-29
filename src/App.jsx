import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Toast from './components/Toast';
import Home from './pages/Home';
import Attractions from './pages/Attractions';
import Emergency from './pages/Emergency';
import Report from './pages/Report';
import Contact from './pages/Contact';
import Admin from './pages/Admin';
import Rentals from './pages/Rentals';
import Activities from './pages/Activities';
import Hotels from './pages/Hotels';
import Travel from './pages/Travel';
import { ToastProvider } from './context/ToastContext';

function App() {
  return (
    <ToastProvider>
      <Router>
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/attractions" element={<Attractions />} />
            <Route path="/activities" element={<Activities />} />
            <Route path="/hotels" element={<Hotels />} />
            <Route path="/rentals" element={<Rentals />} />
            <Route path="/travel" element={<Travel />} />
            <Route path="/emergency" element={<Emergency />} />
            <Route path="/report" element={<Report />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/admin" element={<Admin />} />
          </Routes>
        </main>
        <Footer />
        <Toast />
      </Router>
    </ToastProvider>
  );
}

export default App;
