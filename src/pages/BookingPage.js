import { useReducer } from "react";
import BookingForm, { initializeTimes, updateTimes } from "../components/BookingForm";
import "./BookingPage.css";

export default function BookingPage({ onSubmit }) {
  const [availableTimes, dispatch] = useReducer(updateTimes, [], initializeTimes);

  return (
    <main className="booking-page" id="main-content">
      <div className="booking-page__inner">
        <div className="booking-page__hero">
          <p className="booking-page__eyebrow">Book your spot</p>
          <h1 className="booking-page__title">Reserve a Table</h1>
          <p className="booking-page__subtitle">
            Join us for an unforgettable Mediterranean dining experience.
            Fill in the form below and we'll hold your table.
          </p>
        </div>
        <div className="booking-page__form-wrap">
          <BookingForm
            availableTimes={availableTimes}
            dispatch={dispatch}
            onSubmit={onSubmit}
          />
        </div>
      </div>
    </main>
  );
}
