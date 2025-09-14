import HomePage from "./Components/Home";
import Contact from "./Components/Contact";
import Service from "./Components/Service";

import Navbar from "./Components/Navbar";
import Footer from "./Components/Footer";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import "./css/Home.scss";
import "./css/Header.scss";
import "./css/Footer.scss";
import "./css/App.scss";
import "./css/Contact.scss";
import "./css/Mediaquery.scss";

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/service" element={<Service />} />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;
