import { Link } from "react-router-dom";
import "./ConfirmedBooking.css";

export default function ConfirmedBooking() {
  return (
    <main className="confirmed" id="main-content">
      {/* Announce confirmation to screen readers immediately */}
      <div role="status" aria-live="polite" aria-atomic="true" className="confirmed__sr-announcement">
        Your table has been booked. A confirmation email will be sent to you shortly.
      </div>

      <div
        className="confirmed__card"
        role="region"
        aria-label="Booking confirmation details"
      >
        <div
          className="confirmed__icon"
          role="img"
          aria-label="Booking confirmed checkmark"
        >
          ✅
        </div>
        <h1 className="confirmed__title">Booking Confirmed!</h1>
        <p className="confirmed__body">
          Thank you for your reservation at Little Lemon. We're looking forward
          to welcoming you. A confirmation email has been sent to your inbox.
        </p>
        <Link
          to="/"
          className="confirmed__btn"
          aria-label="Return to the Little Lemon home page"
        >
          Back to Home
        </Link>
      </div>
    </main>
  );
}
