// src/App.jsx
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';

// Pages
import HeroPage from './pages/HeroPage';
import AboutPage from './pages/AboutPage'; 
import Contact from './components/Home/Contact'; 
import TestimonialsPage from './pages/TestimonialsPage';
import FAQPage from './pages/FAQPage';
import TeamPage from './pages/TeamPage';
import HomeLoan from './pages/services/HomeLoan';
import CarLoan from './pages/services/CarLoan';
import PersonalLoan from './pages/services/PersonalLoan';
import BusinessLoan from './pages/services/BusinessLoan';
import LoanAgainstProperty from './pages/services/LoanAgainstProperty';
import InstitutionalLoan from './pages/services/InstitutionalLoan';
import CommercialIndustrialLoan from './pages/services/CommercialIndustrialLoan';
import CorporateFunding from './pages/services/CorporateFunding';
import ScrollToTop from './components/ScrollToTop';
import ScrollToTopButton from './components/ScrollToTopButton';

const App = () => {
  return (
    <Router>
      <Header />
      <ScrollToTop />
      
      <main className="min-h-screen">
        <Routes>
          {/* Home Page Route */}
          <Route path="/" element={<HeroPage />} />
          
          {/* About Page Route */}
          <Route path="/about" element={<AboutPage />} />
          
          {/* Contact Page Route */}
          <Route path="/contact" element={<Contact />} />
          <Route path="/team" element={<TeamPage />} />
          <Route path="/testimonials" element={<TestimonialsPage />} />
          <Route path="/faq" element={<FAQPage />} />
          <Route path="/home-loan" element={<HomeLoan />} />
          <Route path="/car-loan" element={<CarLoan />} />
          <Route path="/personal-loan" element={<PersonalLoan />} />
          <Route path="/business-loan" element={<BusinessLoan />} />
          <Route path="/loan-against-property" element={<LoanAgainstProperty />} />
          <Route path="/school-hospital-loan" element={<InstitutionalLoan />} />
          <Route path="/industrial-commercial-loan" element={<CommercialIndustrialLoan />} />
          <Route path="/corporate-funding" element={<CorporateFunding />} />
          {/* 404 Page (Optional) */}
          <Route path="*" element={<div className="py-20 text-center">Page Not Found</div>} />
        </Routes>
      </main>

      <Footer />
      <ScrollToTopButton />
    </Router>
  );
};

export default App;