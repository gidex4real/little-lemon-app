import { BrowserRouter as Router, Routes, Route, useNavigate } from "react-router-dom";
import { submitAPI } from "./api";
import useScrollToTop from "./hooks/useScrollToTop";
import Nav from "./components/Nav";
import Footer from "./components/Footer";
import Homepage from "./pages/Homepage";
import AboutPage from "./pages/AboutPage";
import MenuPage from "./pages/MenuPage";
import OrderPage from "./pages/OrderPage";
import LoginPage from "./pages/LoginPage";
import BookingPage from "./pages/BookingPage";
import ConfirmedBooking from "./pages/ConfirmedBooking";
import "./App.css";

function ScrollToTop() {
  useScrollToTop();
  return null;
}

function AppRoutes() {
  const navigate = useNavigate();

  function submitForm(formData) {
    const success = submitAPI(formData);
    if (success) {
      navigate("/booking-confirmed");
    }
  }

  return (
    <>
      <ScrollToTop />
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <Nav />
      <Routes>
        <Route path="/"                  element={<Homepage />} />
        <Route path="/about"             element={<AboutPage />} />
        <Route path="/menu"              element={<MenuPage />} />
        <Route path="/order"             element={<OrderPage />} />
        <Route path="/login"             element={<LoginPage />} />
        <Route path="/reservations"      element={<BookingPage onSubmit={submitForm} />} />
        <Route path="/booking-confirmed" element={<ConfirmedBooking />} />
      </Routes>
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <Router>
      <AppRoutes />
    </Router>
  );
}
