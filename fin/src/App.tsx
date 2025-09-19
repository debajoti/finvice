import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/landing/Navbar';
import Hero from './components/landing/Hero';
import About from './components/landing/About';
import Contact from './components/landing/Contact';
import Footer from './components/landing/Footer';
import { useEffect } from 'react';
// import SignIn from './components/auth/SignIn';
import { SignedIn, SignIn } from '@clerk/clerk-react';
import Frame from './components/dashboard/Frame';

function ScrollToSection() {
  const { hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const element = document.getElementById(hash.replace('#', ''));
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [hash]);

  return null;
}

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-[radial-gradient(circle,rgba(69,90,100,0.2)_1px,transparent_1px)] bg-[length:20px_20px] bg-neutral-900 text-white">
        <Navbar />
        <ScrollToSection />
        <Routes>
          <Route
            path="/"
            element={
              <div className='bg-neutral-900 text-neutral-50'>
                <Hero />
                <About />
                <Contact />
              </div>
            }
          />
          <Route path='/signin' element = {
            <div className='flex justify-center items-center min-h-screen'><SignIn/></div>
          }/>
            <Route path='/dashboard' element={
              <SignedIn>
                <div className='mx-24'>
                <Frame />
                </div>
              </SignedIn>
            } />
        </Routes>
        <div className='relative w-full bottom-0'><Footer /></div>
      </div>
    </Router>
  );
}

export default App;