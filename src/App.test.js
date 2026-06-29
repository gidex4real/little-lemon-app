import { render, screen, fireEvent, within } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import BookingForm, {
  initializeTimes,
  updateTimes,
  validate,
  isFormValid,
} from "./components/BookingForm";
import Nav from "./components/Nav";
import CallToAction from "./components/CallToAction";
import Specials from "./components/Specials";
import CustomersSay from "./components/CustomersSay";
import ConfirmedBooking from "./pages/ConfirmedBooking";

// ── Helpers ───────────────────────────────────────────────────────────────────

function withRouter(ui) {
  return render(<BrowserRouter>{ui}</BrowserRouter>);
}

const DEFAULT_TIMES = ["17:00", "18:00", "19:00"];

function renderForm(availableTimes = DEFAULT_TIMES) {
  const dispatch = jest.fn();
  const onSubmit = jest.fn();
  withRouter(
    <BookingForm
      availableTimes={availableTimes}
      dispatch={dispatch}
      onSubmit={onSubmit}
    />
  );
  return { dispatch, onSubmit };
}

/** A complete valid fields object — pass individual overrides to test edge cases */
const VALID_FIELDS = {
  date: "2099-06-01",
  time: "18:00",
  guests: 2,
  firstName: "Maria",
  lastName: "Rossi",
  email: "maria@example.com",
};

// ─────────────────────────────────────────────────────────────────────────────
// 1. BOOKING FORM — HTML5 VALIDATION ATTRIBUTES
// ─────────────────────────────────────────────────────────────────────────────

describe("BookingForm – HTML5 attributes", () => {
  beforeEach(() => renderForm());

  // Date field
  test("date input has type='date'", () => {
    expect(screen.getByLabelText(/^date/i)).toHaveAttribute("type", "date");
  });
  test("date input has a min attribute set to today or earlier", () => {
    const input = screen.getByLabelText(/^date/i);
    expect(input).toHaveAttribute("min");
    // min should be a valid date string
    expect(input.getAttribute("min")).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  });
  test("date input is required", () => {
    expect(screen.getByLabelText(/^date/i)).toHaveAttribute("required");
  });
  test("date input has aria-required='true'", () => {
    expect(screen.getByLabelText(/^date/i)).toHaveAttribute("aria-required", "true");
  });
  test("date input has a name attribute", () => {
    expect(screen.getByLabelText(/^date/i)).toHaveAttribute("name", "date");
  });

  // Time select
  test("time select is required", () => {
    expect(screen.getByLabelText(/select reservation time/i)).toHaveAttribute("required");
  });
  test("time select has aria-required='true'", () => {
    expect(screen.getByLabelText(/select reservation time/i)).toHaveAttribute("aria-required", "true");
  });
  test("time select has name attribute", () => {
    expect(screen.getByLabelText(/select reservation time/i)).toHaveAttribute("name", "time");
  });

  // Guests field
  test("guests input has type='number'", () => {
    expect(screen.getByLabelText(/number of guests/i)).toHaveAttribute("type", "number");
  });
  test("guests input has min='1'", () => {
    expect(screen.getByLabelText(/number of guests/i)).toHaveAttribute("min", "1");
  });
  test("guests input has max='10'", () => {
    expect(screen.getByLabelText(/number of guests/i)).toHaveAttribute("max", "10");
  });
  test("guests input has step='1'", () => {
    expect(screen.getByLabelText(/number of guests/i)).toHaveAttribute("step", "1");
  });
  test("guests input is required", () => {
    expect(screen.getByLabelText(/number of guests/i)).toHaveAttribute("required");
  });
  test("guests input has aria-required='true'", () => {
    expect(screen.getByLabelText(/number of guests/i)).toHaveAttribute("aria-required", "true");
  });

  // First name
  test("first name input has type='text'", () => {
    expect(screen.getByLabelText(/first name/i)).toHaveAttribute("type", "text");
  });
  test("first name input is required", () => {
    expect(screen.getByLabelText(/first name/i)).toHaveAttribute("required");
  });
  test("first name input has aria-required='true'", () => {
    expect(screen.getByLabelText(/first name/i)).toHaveAttribute("aria-required", "true");
  });
  test("first name input has autocomplete='given-name'", () => {
    expect(screen.getByLabelText(/first name/i)).toHaveAttribute("autoComplete", "given-name");
  });
  test("first name input has a pattern attribute", () => {
    expect(screen.getByLabelText(/first name/i)).toHaveAttribute("pattern");
  });

  // Last name
  test("last name input is required", () => {
    expect(screen.getByLabelText(/last name/i)).toHaveAttribute("required");
  });
  test("last name input has aria-required='true'", () => {
    expect(screen.getByLabelText(/last name/i)).toHaveAttribute("aria-required", "true");
  });
  test("last name input has autocomplete='family-name'", () => {
    expect(screen.getByLabelText(/last name/i)).toHaveAttribute("autoComplete", "family-name");
  });

  // Email
  test("email input has type='email'", () => {
    expect(screen.getByLabelText(/email address/i)).toHaveAttribute("type", "email");
  });
  test("email input is required", () => {
    expect(screen.getByLabelText(/email address/i)).toHaveAttribute("required");
  });
  test("email input has aria-required='true'", () => {
    expect(screen.getByLabelText(/email address/i)).toHaveAttribute("aria-required", "true");
  });
  test("email input has autocomplete='email'", () => {
    expect(screen.getByLabelText(/email address/i)).toHaveAttribute("autoComplete", "email");
  });
  test("email input has a placeholder", () => {
    expect(screen.getByLabelText(/email address/i)).toHaveAttribute("placeholder");
  });

  // Special requests textarea
  test("special requests textarea has maxLength of 500", () => {
    expect(screen.getByLabelText(/special requests/i)).toHaveAttribute("maxLength", "500");
  });

  // Submit button
  test("submit button has aria-label='On Click'", () => {
    expect(screen.getByRole("button", { name: /on click/i }))
      .toHaveAttribute("aria-label", "On Click");
  });
});

// ─────────────────────────────────────────────────────────────────────────────
// 2. BOOKING FORM — LABELS AND htmlFor LINKING
// ─────────────────────────────────────────────────────────────────────────────

describe("BookingForm – label / htmlFor associations", () => {
  beforeEach(() => renderForm());

  test("Date label links to date input via htmlFor", () => {
    const input = screen.getByLabelText(/^date/i);
    expect(input.id).toBe("res-date");
  });
  test("Time select is labelled", () => {
    const sel = screen.getByLabelText(/select reservation time/i);
    expect(sel.id).toBe("res-time");
  });
  test("Number of guests label links to guests input", () => {
    const input = screen.getByLabelText(/number of guests/i);
    expect(input.id).toBe("guests");
  });
  test("First name label links to first-name input", () => {
    expect(screen.getByLabelText(/first name/i).id).toBe("first-name");
  });
  test("Last name label links to last-name input", () => {
    expect(screen.getByLabelText(/last name/i).id).toBe("last-name");
  });
  test("Email address label links to email input", () => {
    expect(screen.getByLabelText(/email address/i).id).toBe("res-email");
  });
  test("Special requests label links to textarea", () => {
    expect(screen.getByLabelText(/special requests/i).id).toBe("special-requests");
  });
});

// ─────────────────────────────────────────────────────────────────────────────
// 3. VALIDATE FUNCTION — VALID STATES
// ─────────────────────────────────────────────────────────────────────────────

describe("validate() – valid inputs produce no errors", () => {
  test("returns empty object for fully valid fields", () => {
    expect(validate(VALID_FIELDS)).toEqual({});
  });
  test("accepts guests = 1 (minimum)", () => {
    expect(validate({ ...VALID_FIELDS, guests: 1 }).guests).toBeUndefined();
  });
  test("accepts guests = 10 (maximum)", () => {
    expect(validate({ ...VALID_FIELDS, guests: 10 }).guests).toBeUndefined();
  });
  test("accepts names with hyphens", () => {
    expect(validate({ ...VALID_FIELDS, firstName: "Mary-Jane", lastName: "O'Brien" }).firstName).toBeUndefined();
  });
  test("accepts email with subdomain", () => {
    expect(validate({ ...VALID_FIELDS, email: "user@mail.example.com" }).email).toBeUndefined();
  });
  test("isFormValid returns true for valid fields", () => {
    expect(isFormValid(VALID_FIELDS)).toBe(true);
  });
});

// ─────────────────────────────────────────────────────────────────────────────
// 4. VALIDATE FUNCTION — INVALID STATES
// ─────────────────────────────────────────────────────────────────────────────

describe("validate() – invalid inputs produce errors", () => {
  // Date
  test("errors.date when date is empty", () => {
    expect(validate({ ...VALID_FIELDS, date: "" }).date).toBeTruthy();
  });
  test("errors.date when date is in the past", () => {
    expect(validate({ ...VALID_FIELDS, date: "2000-01-01" }).date).toBeTruthy();
  });

  // Time
  test("errors.time when time is empty", () => {
    expect(validate({ ...VALID_FIELDS, time: "" }).time).toBeTruthy();
  });

  // Guests
  test("errors.guests when guests < 1", () => {
    expect(validate({ ...VALID_FIELDS, guests: 0 }).guests).toBeTruthy();
  });
  test("errors.guests when guests > 10", () => {
    expect(validate({ ...VALID_FIELDS, guests: 11 }).guests).toBeTruthy();
  });

  // First name
  test("errors.firstName when first name is empty", () => {
    expect(validate({ ...VALID_FIELDS, firstName: "" }).firstName).toBeTruthy();
  });
  test("errors.firstName when first name is whitespace only", () => {
    expect(validate({ ...VALID_FIELDS, firstName: "   " }).firstName).toBeTruthy();
  });
  test("errors.firstName when first name contains numbers", () => {
    expect(validate({ ...VALID_FIELDS, firstName: "Mar1a" }).firstName).toBeTruthy();
  });

  // Last name
  test("errors.lastName when last name is empty", () => {
    expect(validate({ ...VALID_FIELDS, lastName: "" }).lastName).toBeTruthy();
  });

  // Email
  test("errors.email when email is empty", () => {
    expect(validate({ ...VALID_FIELDS, email: "" }).email).toBeTruthy();
  });
  test("errors.email when email has no @", () => {
    expect(validate({ ...VALID_FIELDS, email: "notanemail" }).email).toBeTruthy();
  });
  test("errors.email when email has no domain", () => {
    expect(validate({ ...VALID_FIELDS, email: "user@" }).email).toBeTruthy();
  });
  test("errors.email when email has no TLD", () => {
    expect(validate({ ...VALID_FIELDS, email: "user@domain" }).email).toBeTruthy();
  });

  // isFormValid
  test("isFormValid returns false when any field is invalid", () => {
    expect(isFormValid({ ...VALID_FIELDS, email: "bad" })).toBe(false);
  });
  test("isFormValid returns false when multiple fields are invalid", () => {
    expect(isFormValid({ date: "", time: "", guests: 0, firstName: "", lastName: "", email: "" })).toBe(false);
  });
});

// ─────────────────────────────────────────────────────────────────────────────
// 5. BOOKING FORM — INTERACTION / CLIENT-SIDE VALIDATION
// ─────────────────────────────────────────────────────────────────────────────

describe("BookingForm – client-side validation behaviour", () => {
  test("dispatches UPDATE_DATE when date field changes", () => {
    const { dispatch } = renderForm();
    fireEvent.change(screen.getByLabelText(/^date/i), { target: { value: "2099-12-25" } });
    expect(dispatch).toHaveBeenCalledWith({ type: "UPDATE_DATE", date: "2099-12-25" });
  });

  test("shows error for missing date on submit", () => {
    renderForm();
    fireEvent.click(screen.getByRole("button", { name: /on click/i }));
    expect(screen.getByText(/please choose a date/i)).toBeInTheDocument();
  });

  test("shows error for missing first name on submit", () => {
    renderForm();
    fireEvent.click(screen.getByRole("button", { name: /on click/i }));
    expect(screen.getByText(/first name is required/i)).toBeInTheDocument();
  });

  test("shows error for invalid email on submit", () => {
    renderForm();
    fireEvent.change(screen.getByLabelText(/email address/i), { target: { value: "bad-email" } });
    fireEvent.click(screen.getByRole("button", { name: /on click/i }));
    expect(screen.getByText(/valid email/i)).toBeInTheDocument();
  });

  test("does NOT call onSubmit when form is invalid", () => {
    const { onSubmit } = renderForm();
    fireEvent.click(screen.getByRole("button", { name: /on click/i }));
    expect(onSubmit).not.toHaveBeenCalled();
  });

  test("shows inline error after blurring an empty first name field", () => {
    renderForm();
    const input = screen.getByLabelText(/first name/i);
    fireEvent.blur(input);
    expect(screen.getByText(/first name is required/i)).toBeInTheDocument();
  });

  test("sets aria-invalid='true' on date after failed submit", () => {
    renderForm();
    fireEvent.click(screen.getByRole("button", { name: /on click/i }));
    expect(screen.getByLabelText(/^date/i)).toHaveAttribute("aria-invalid", "true");
  });

  test("sets aria-invalid='true' on email when invalid", () => {
    renderForm();
    fireEvent.change(screen.getByLabelText(/email address/i), { target: { value: "x" } });
    fireEvent.blur(screen.getByLabelText(/email address/i));
    expect(screen.getByLabelText(/email address/i)).toHaveAttribute("aria-invalid", "true");
  });

  test("sets aria-invalid='false' on email when corrected", () => {
    renderForm();
    const email = screen.getByLabelText(/email address/i);
    fireEvent.change(email, { target: { value: "x" } });
    fireEvent.blur(email);
    fireEvent.change(email, { target: { value: "good@example.com" } });
    fireEvent.blur(email);
    expect(email).toHaveAttribute("aria-invalid", "false");
  });

  test("submit button has aria-label='On Click'", () => {
    renderForm();
    expect(
      screen.getByRole("button", { name: /on click/i })
    ).toHaveAttribute("aria-label", "On Click");
  });

  test("populates time options from availableTimes prop", () => {
    renderForm(["17:00", "18:30", "20:00"]);
    ["17:00", "18:30", "20:00"].forEach((t) =>
      expect(screen.getByRole("option", { name: t })).toBeInTheDocument()
    );
  });
});

// ─────────────────────────────────────────────────────────────────────────────
// 6. initializeTimes
// ─────────────────────────────────────────────────────────────────────────────

describe("initializeTimes", () => {
  test("returns a non-empty array", () => {
    const times = initializeTimes();
    expect(Array.isArray(times)).toBe(true);
    expect(times.length).toBeGreaterThan(0);
  });
  test("returns strings in HH:MM format", () => {
    initializeTimes().forEach((t) => expect(t).toMatch(/^\d{2}:\d{2}$/));
  });
  test("returns times between 17:00 and 21:30", () => {
    initializeTimes().forEach((t) => {
      const hour = parseInt(t.split(":")[0], 10);
      expect(hour).toBeGreaterThanOrEqual(17);
      expect(hour).toBeLessThanOrEqual(21);
    });
  });
});

// ─────────────────────────────────────────────────────────────────────────────
// 7. updateTimes
// ─────────────────────────────────────────────────────────────────────────────

describe("updateTimes", () => {
  test("returns non-empty array for UPDATE_DATE with a pre-selected date", () => {
    const result = updateTimes([], { type: "UPDATE_DATE", date: "2025-12-25" });
    expect(Array.isArray(result)).toBe(true);
    expect(result.length).toBeGreaterThan(0);
  });
  test("returns original state for unknown action", () => {
    const state = ["17:00", "18:00"];
    expect(updateTimes(state, { type: "NOOP" })).toEqual(state);
  });
  test("results are in HH:MM format", () => {
    updateTimes([], { type: "UPDATE_DATE", date: "2025-06-15" }).forEach((t) =>
      expect(t).toMatch(/^\d{2}:\d{2}$/)
    );
  });
  test("different dates may produce different slot sets", () => {
    const a = updateTimes([], { type: "UPDATE_DATE", date: "2025-01-01" });
    const b = updateTimes([], { type: "UPDATE_DATE", date: "2025-01-03" });
    expect(Array.isArray(a) && Array.isArray(b)).toBe(true);
  });
});

// ─────────────────────────────────────────────────────────────────────────────
// 8. NAV
// ─────────────────────────────────────────────────────────────────────────────

describe("Nav", () => {
  test("renders brand name", () => {
    withRouter(<Nav />);
    expect(screen.getByText("Little Lemon")).toBeInTheDocument();
  });
  test("renders all six nav links", () => {
    withRouter(<Nav />);
    ["Home", "About", "Menu", "Reservations", "Order online", "Login"].forEach(
      (label) => expect(screen.getAllByText(label).length).toBeGreaterThan(0)
    );
  });
  test("hamburger button exists", () => {
    withRouter(<Nav />);
    expect(screen.getByRole("button", { name: /open menu/i })).toBeInTheDocument();
  });
  test("hamburger toggles aria-expanded", () => {
    withRouter(<Nav />);
    const btn = screen.getByRole("button", { name: /open menu/i });
    expect(btn).toHaveAttribute("aria-expanded", "false");
    fireEvent.click(btn);
    expect(screen.getByRole("button", { name: /close menu/i })).toHaveAttribute("aria-expanded", "true");
  });
  test("hamburger has aria-controls pointing at mobile menu", () => {
    withRouter(<Nav />);
    expect(screen.getByRole("button", { name: /open menu/i }))
      .toHaveAttribute("aria-controls", "mobile-menu");
  });
});

// ─────────────────────────────────────────────────────────────────────────────
// 9. CALL TO ACTION
// ─────────────────────────────────────────────────────────────────────────────

describe("CallToAction", () => {
  test("renders h1 with restaurant name", () => {
    withRouter(<CallToAction />);
    expect(screen.getByRole("heading", { level: 1, name: /little lemon/i }))
      .toBeInTheDocument();
  });
  test("Reserve link points to /reservations", () => {
    withRouter(<CallToAction />);
    expect(
      screen.getByRole("link", { name: /reserve a table at little lemon/i })
    ).toHaveAttribute("href", "/reservations");
  });
  test("hero section has aria-labelledby", () => {
    const { container } = withRouter(<CallToAction />);
    const section = container.querySelector("section");
    expect(section).toHaveAttribute("aria-labelledby", "cta-heading");
  });
});

// ─────────────────────────────────────────────────────────────────────────────
// 10. SPECIALS
// ─────────────────────────────────────────────────────────────────────────────

describe("Specials", () => {
  test("renders 'Our Specials' heading", () => {
    withRouter(<Specials />);
    expect(screen.getByRole("heading", { name: /our specials/i })).toBeInTheDocument();
  });
  test("renders 3 special cards as articles", () => {
    withRouter(<Specials />);
    expect(screen.getAllByRole("article")).toHaveLength(3);
  });
  test("each dish name is rendered", () => {
    withRouter(<Specials />);
    ["Greek Salad", "Bruschetta", "Lemon Dessert"].forEach((n) =>
      expect(screen.getByText(n)).toBeInTheDocument()
    );
  });
  test("section has aria-labelledby", () => {
    const { container } = withRouter(<Specials />);
    expect(container.querySelector("section")).toHaveAttribute("aria-labelledby", "specials-heading");
  });
  test("'Order a delivery' links have descriptive aria-labels", () => {
    withRouter(<Specials />);
    const links = screen.getAllByRole("link", { name: /order .+ for delivery/i });
    expect(links.length).toBe(3);
  });
});

// ─────────────────────────────────────────────────────────────────────────────
// 11. CUSTOMERS SAY
// ─────────────────────────────────────────────────────────────────────────────

describe("CustomersSay", () => {
  test("renders Testimonials heading", () => {
    withRouter(<CustomersSay />);
    expect(screen.getByRole("heading", { name: /testimonials/i })).toBeInTheDocument();
  });
  test("renders 4 testimonial articles", () => {
    withRouter(<CustomersSay />);
    expect(screen.getAllByRole("article")).toHaveLength(4);
  });
  test("each testimonial card has an aria-label with reviewer name", () => {
    withRouter(<CustomersSay />);
    expect(screen.getByRole("article", { name: /review by sarah m/i })).toBeInTheDocument();
  });
  test("star ratings use role='img' with aria-label", () => {
    withRouter(<CustomersSay />);
    const ratings = screen.getAllByRole("img", { name: /rated \d out of 5 stars/i });
    expect(ratings.length).toBe(4);
  });
  test("reviews are wrapped in blockquote elements", () => {
    const { container } = withRouter(<CustomersSay />);
    expect(container.querySelectorAll("blockquote").length).toBe(4);
  });
  test("reviewer names are in cite elements", () => {
    const { container } = withRouter(<CustomersSay />);
    expect(container.querySelectorAll("cite").length).toBe(4);
  });
});

// ─────────────────────────────────────────────────────────────────────────────
// 12. CONFIRMED BOOKING
// ─────────────────────────────────────────────────────────────────────────────

describe("ConfirmedBooking", () => {
  test("renders 'Booking Confirmed!' heading", () => {
    withRouter(<ConfirmedBooking />);
    expect(screen.getByRole("heading", { name: /booking confirmed/i })).toBeInTheDocument();
  });
  test("renders link back to home", () => {
    withRouter(<ConfirmedBooking />);
    expect(screen.getByRole("link", { name: /return to the little lemon home page/i }))
      .toBeInTheDocument();
  });
  test("has a live region for screen reader announcement", () => {
    const { container } = withRouter(<ConfirmedBooking />);
    const live = container.querySelector("[role='status']");
    expect(live).toBeInTheDocument();
    expect(live).toHaveAttribute("aria-live", "polite");
  });
});
