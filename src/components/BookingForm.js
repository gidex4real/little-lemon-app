import { useState, useEffect } from "react";
import "./BookingForm.css";

// ── Reducer helpers (exported for unit testing) ──────────────────────────────

export function initializeTimes() {
  try {
    const { fetchAPI } = require("../api"); // eslint-disable-line
    return fetchAPI(new Date());
  } catch {
    return ["17:00", "18:00", "19:00", "20:00", "21:00"];
  }
}

export function updateTimes(state, action) {
  if (action.type === "UPDATE_DATE") {
    try {
      const { fetchAPI } = require("../api"); // eslint-disable-line
      return fetchAPI(new Date(action.date));
    } catch {
      return state;
    }
  }
  return state;
}

// ── Validation (exported for unit testing) ────────────────────────────────────
//
// Returns an object whose keys are field names and values are error strings.
// An empty object means the form is valid.

export function validate({ date, time, guests, firstName, lastName, email }) {
  const errors = {};
  const today = new Date().toISOString().split("T")[0];

  // Date: required, must not be in the past
  if (!date) {
    errors.date = "Please choose a date.";
  } else if (date < today) {
    errors.date = "Date must be today or in the future.";
  }

  // Time: required (select must have a value)
  if (!time) {
    errors.time = "Please choose a time.";
  }

  // Guests: required, min 1, max 10
  const guestsNum = Number(guests);
  if (!guests && guests !== 0) {
    errors.guests = "Number of guests is required.";
  } else if (guestsNum < 1) {
    errors.guests = "At least 1 guest is required.";
  } else if (guestsNum > 10) {
    errors.guests = "Maximum 10 guests per booking.";
  }

  // First name: required, letters only
  if (!firstName || !firstName.trim()) {
    errors.firstName = "First name is required.";
  } else if (!/^[A-Za-zÀ-ÖØ-öø-ÿ' -]+$/.test(firstName.trim())) {
    errors.firstName = "First name may only contain letters.";
  }

  // Last name: required, letters only
  if (!lastName || !lastName.trim()) {
    errors.lastName = "Last name is required.";
  } else if (!/^[A-Za-zÀ-ÖØ-öø-ÿ' -]+$/.test(lastName.trim())) {
    errors.lastName = "Last name may only contain letters.";
  }

  // Email: required, valid format
  if (!email || !email.trim()) {
    errors.email = "Email address is required.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
    errors.email = "Please enter a valid email address.";
  }

  return errors;
}

// ── isFormValid helper (exported for unit testing) ────────────────────────────

export function isFormValid(fields) {
  return Object.keys(validate(fields)).length === 0;
}

// ── Field-level id mapper ─────────────────────────────────────────────────────

const FIELD_IDS = {
  date: "res-date",
  time: "res-time",
  guests: "guests",
  firstName: "first-name",
  lastName: "last-name",
  email: "res-email",
};

// ── Sub-component: labelled field wrapper ─────────────────────────────────────

function Field({ id, label, error, required, hint, children }) {
  return (
    <div
      className={"bf__field" + (error ? " bf__field--error" : "")}
      role={error ? "group" : undefined}
    >
      <label className="bf__label" htmlFor={id}>
        {label}
        {required && (
          <span className="bf__required" aria-hidden="true"> *</span>
        )}
      </label>
      {hint && (
        <span className="bf__hint" id={id + "-hint"}>
          {hint}
        </span>
      )}
      {children}
      {error && (
        <p
          className="bf__error"
          role="alert"
          aria-live="polite"
          id={id + "-error"}
        >
          <span aria-hidden="true">⚠ </span>
          {error}
        </p>
      )}
    </div>
  );
}

// ── Main component ────────────────────────────────────────────────────────────

export default function BookingForm({ availableTimes, dispatch, onSubmit }) {
  const today = new Date().toISOString().split("T")[0];

  const [fields, setFields] = useState({
    date: "",
    time: availableTimes[0] || "",
    guests: 2,
    occasion: "Birthday",
    firstName: "",
    lastName: "",
    email: "",
    specialRequests: "",
  });
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [submitted, setSubmitted] = useState(false);

  // Keep time in sync when available times change
  useEffect(() => {
    if (availableTimes.length > 0 && !availableTimes.includes(fields.time)) {
      setFields((f) => ({ ...f, time: availableTimes[0] }));
    }
  }, [availableTimes]); // eslint-disable-line

  // Re-run validation whenever fields change (drives disabled state)
  const currentErrors = validate(fields);
  const formIsValid = Object.keys(currentErrors).length === 0;

  const set = (key) => (e) => {
    const val = key === "guests" ? Number(e.target.value) : e.target.value;
    const updated = { ...fields, [key]: val };
    setFields(updated);
    if (key === "date") dispatch({ type: "UPDATE_DATE", date: e.target.value });
    // Clear error for this field if it's now valid
    if (touched[key] || submitted) {
      const errs = validate(updated);
      setErrors((prev) => {
        const next = { ...prev };
        if (errs[key]) next[key] = errs[key];
        else delete next[key];
        return next;
      });
    }
  };

  const blur = (key) => () => {
    setTouched((t) => ({ ...t, [key]: true }));
    const errs = validate(fields);
    setErrors((prev) => {
      const next = { ...prev };
      if (errs[key]) next[key] = errs[key];
      else delete next[key];
      return next;
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    const errs = validate(fields);
    setErrors(errs);
    if (Object.keys(errs).length === 0) {
      onSubmit(fields);
    } else {
      // Focus the first invalid field
      const firstKey = Object.keys(errs)[0];
      const focusId = FIELD_IDS[firstKey] || "res-date";
      document.getElementById(focusId)?.focus();
    }
  };

  // aria-describedby: combine hint + error ids when both exist
  const describedBy = (id, hasHint, hasError) => {
    const ids = [];
    if (hasHint) ids.push(id + "-hint");
    if (hasError) ids.push(id + "-error");
    return ids.length ? ids.join(" ") : undefined;
  };

  return (
    <form
      className="bf"
      onSubmit={handleSubmit}
      aria-label="Table reservation form"
      noValidate
    >
      {/* Legend / required note */}
      <p className="bf__required-note">
        <span aria-hidden="true">*</span> Required fields
      </p>

      {/* ── Row 1: Date & Time ── */}
      <div className="bf__row" role="group" aria-label="Booking date and time">
        <Field
          id="res-date"
          label="Date"
          error={errors.date}
          required
          hint="Select a date from today onwards"
        >
          <input
            className="bf__input"
            type="date"
            id="res-date"
            name="date"
            value={fields.date}
            onChange={set("date")}
            onBlur={blur("date")}
            min={today}
            required
            aria-required="true"
            aria-invalid={!!errors.date}
            aria-describedby={describedBy("res-date", true, !!errors.date)}
          />
        </Field>

        <Field id="res-time" label="Time" error={errors.time} required>
          <select
            className="bf__input"
            id="res-time"
            name="time"
            value={fields.time}
            onChange={set("time")}
            onBlur={blur("time")}
            required
            aria-required="true"
            aria-invalid={!!errors.time}
            aria-describedby={describedBy("res-time", false, !!errors.time)}
            aria-label="Select reservation time"
          >
            {availableTimes.length === 0 && (
              <option value="">No times available</option>
            )}
            {availableTimes.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </Field>
      </div>

      {/* ── Row 2: Guests & Occasion ── */}
      <div className="bf__row" role="group" aria-label="Party details">
        <Field
          id="guests"
          label="Number of guests"
          error={errors.guests}
          required
          hint="Between 1 and 10 guests"
        >
          <input
            className="bf__input"
            type="number"
            id="guests"
            name="guests"
            value={fields.guests}
            min={1}
            max={10}
            step={1}
            onChange={set("guests")}
            onBlur={blur("guests")}
            required
            aria-required="true"
            aria-invalid={!!errors.guests}
            aria-describedby={describedBy("guests", true, !!errors.guests)}
            aria-label="Number of guests (1 to 10)"
          />
        </Field>

        <Field id="occasion" label="Occasion">
          <select
            className="bf__input"
            id="occasion"
            name="occasion"
            value={fields.occasion}
            onChange={set("occasion")}
            aria-label="Select occasion"
          >
            <option value="Birthday">Birthday</option>
            <option value="Anniversary">Anniversary</option>
            <option value="Business">Business dinner</option>
            <option value="Date night">Date night</option>
            <option value="Other">Other</option>
          </select>
        </Field>
      </div>

      <div className="bf__divider" role="separator" />

      {/* ── Row 3: Name ── */}
      <div className="bf__row" role="group" aria-label="Your contact details">
        <Field
          id="first-name"
          label="First name"
          error={errors.firstName}
          required
        >
          <input
            className="bf__input"
            type="text"
            id="first-name"
            name="firstName"
            value={fields.firstName}
            onChange={set("firstName")}
            onBlur={blur("firstName")}
            autoComplete="given-name"
            required
            aria-required="true"
            aria-invalid={!!errors.firstName}
            aria-describedby={describedBy("first-name", false, !!errors.firstName)}
            pattern="[A-Za-zÀ-ÖØ-öø-ÿ' \-]+"
            title="First name may only contain letters"
          />
        </Field>

        <Field
          id="last-name"
          label="Last name"
          error={errors.lastName}
          required
        >
          <input
            className="bf__input"
            type="text"
            id="last-name"
            name="lastName"
            value={fields.lastName}
            onChange={set("lastName")}
            onBlur={blur("lastName")}
            autoComplete="family-name"
            required
            aria-required="true"
            aria-invalid={!!errors.lastName}
            aria-describedby={describedBy("last-name", false, !!errors.lastName)}
            pattern="[A-Za-zÀ-ÖØ-öø-ÿ' \-]+"
            title="Last name may only contain letters"
          />
        </Field>
      </div>

      {/* ── Email ── */}
      <Field
        id="res-email"
        label="Email address"
        error={errors.email}
        required
        hint="We'll send your confirmation here"
      >
        <input
          className="bf__input"
          type="email"
          id="res-email"
          name="email"
          value={fields.email}
          onChange={set("email")}
          onBlur={blur("email")}
          autoComplete="email"
          required
          aria-required="true"
          aria-invalid={!!errors.email}
          aria-describedby={describedBy("res-email", true, !!errors.email)}
          placeholder="name@example.com"
        />
      </Field>

      {/* ── Special requests ── */}
      <Field id="special-requests" label="Special requests">
        <textarea
          className="bf__input bf__textarea"
          id="special-requests"
          name="specialRequests"
          value={fields.specialRequests}
          onChange={set("specialRequests")}
          placeholder="Allergies, dietary needs, seating preferences…"
          rows={3}
          maxLength={500}
          aria-label="Special requests or dietary needs"
        />
      </Field>

      {/* ── Submit — disabled until the form is valid ── */}
      <button
        className="bf__submit"
        type="submit"
        disabled={submitted && !formIsValid}
        aria-label="On Click"
        aria-disabled={submitted && !formIsValid}
      >
        Make Your Reservation
      </button>

      {/* Screen-reader live region for form-level status */}
      <div aria-live="assertive" aria-atomic="true" className="bf__sr-only">
        {submitted && !formIsValid
          ? `Please fix ${Object.keys(currentErrors).length} error${
              Object.keys(currentErrors).length > 1 ? "s" : ""
            } before submitting.`
          : ""}
      </div>
    </form>
  );
}
