import {  Routes, Route } from "react-router-dom";
import MainLayout from "./components/layout/mainLayout";
import Home from "./pages/home";
import BusinessProfile from "./pages/businessProfile";
import Signup from "./pages/signup";
import Search from './pages/search';
import Login from "./pages/login";
import Dashboard from "./pages/business/dashboard";
import About from "./pages/about";
import Service from "./pages/service";
import Contact from "./pages/contact";
import FeedPage from "./pages/feed";
import "./App.css";
import TermsAndConditions from "./pages/t&c";

function App() {
  return (
      <MainLayout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/service" element={<Service />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/search" element={<Search />} />
          <Route path="/feed" element={<FeedPage />} />
          <Route path="/business/:id" element={<BusinessProfile />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/login" element={<Login />} />
          <Route path="/t&c" element={<TermsAndConditions />} />
        </Routes>
      </MainLayout> 
  );
}

export default App;