import { useState } from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import About from './pages/About'
import Services from './pages/Services'
import Courses from './pages/Courses'
import Gallery from './pages/Gallery'
import Contact from './pages/Contacts'
import './App.css'
import Register from './pages/Register'
import TrackBookings from './pages/TrackBookings'

function App(){
 const [currentPage, setCurrentPage] = useState('Home');
  
  const renderPage = () => {
    switch(currentPage) {
      case 'Home': return <Home setCurrentPage={setCurrentPage} />;
      case 'About': return <About />;
      case 'Services': return <Services />;
      case 'Courses': return <Courses />;
      case 'Gallery': return <Gallery />;
      case 'Contact': return <Contact />;
      case 'TrackBookings': return <TrackBookings />;
      case 'Register': return <Register />;
      
      default: return <Home setCurrentPage={setCurrentPage} />;
    }
  };
  
  return (
    <div className="min-h-screen bg-white">
      <Navbar currentPage={currentPage} setCurrentPage={setCurrentPage} />
      {renderPage()}
      <Footer currentPage={currentPage} setCurrentPage={setCurrentPage} />
    </div>
  );
}

export default App
