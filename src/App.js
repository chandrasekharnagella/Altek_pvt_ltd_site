
import './App.css';
import Home from './Components/Home';
// import Aboutus from './Components/About';
import { BrowserRouter, Routes, Route } from "react-router-dom";
// import Home from './Components/Home';
import ServicesSection from './Components/ServiceSection';
import Contact from './Components/Contact';
// import Navbar from './Components/Nav-bar';


function App() {
  return (
    <div className="App">

      <Home/>     
    
 <BrowserRouter>
      <Routes>
        {/* <Route path="/" element={<Home />} /> Uncomment this line to include the Home route */}
        <Route path="/Contact" element={<Contact />} />
        <Route path="/services" element={<ServicesSection />} />
        {/* <Route path="/careers" element={<Careers />} /> Uncomment this line to include the Careers route */}
      </Routes>
    </BrowserRouter>
    </div>

    
  );
}

export default App;
