// Mock API – mirrors the behaviour described in the course instructions.
// fetchAPI(date) returns available reservation times for the given date.
// submitAPI(formData) returns true if the booking was accepted.

const ALL_TIMES = [
  "17:00", "17:30", "18:00", "18:30", "19:00",
  "19:30", "20:00", "20:30", "21:00", "21:30",
];

export function fetchAPI(date) {
  // Seed the random selection with the date so the same date always gives the
  // same slots (deterministic), while different dates give different results.
  const seed = date instanceof Date
    ? date.getDate() + date.getMonth() * 31
    : 0;
  return ALL_TIMES.filter((_, i) => (i + seed) % 3 !== 0);
}

export function submitAPI(formData) {
  // Simulate an always-successful submission for demo purposes.
  console.log("Booking submitted:", formData);
  return true;
}
