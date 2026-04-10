import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Home from './pages/home';
import Footer from './components/Footer';
import CounterSection from './pages/CounterSection';
import Opportunities from './pages/Opportunities';
import FeatureSection from './pages/FeatureSection';
import ContactUs from './pages/ContactUs';
import About from './pages/About';
import Scholarships from './pages/Scholarships';
import Programs from './pages/Programs';
import Login from './pages/Login';
import Apply from './pages/apply';

function App() {
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/" element={
          <div className="App">
            <Home />
            <CounterSection />
            <div id="about">
              <Opportunities />
            </div>
            <FeatureSection />
            <div id="contact">
              <ContactUs />
            </div>
          </div>
        } />
        <Route path="/scholarships" element={<Scholarships />} />
        <Route path="/programs" element={<Programs />} />
        <Route path="/about" element={<About />} />
        <Route path="/apply" element={<Apply />} />
        <Route path="/login" element={<Login />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App;
