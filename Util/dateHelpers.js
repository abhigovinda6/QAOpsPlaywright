/**
 * Returns a new Date offset from a starting date.
 * @param {Object} offset - { years, months, weeks, days, hours, minutes }
 * @param {Date} [from=new Date()] - Starting date (defaults to now)
 * @returns {Date}
 */
export function getFutureDate(offset = {}, from = new Date()) {
  const {
    years = 0,
    months = 0,
    weeks = 0,
    days = 0,
    hours = 0,
    minutes = 0,
  } = offset;

  const date = new Date(from); // copy, so the original isn't mutated
  date.setFullYear(date.getFullYear() + years);
  date.setMonth(date.getMonth() + months);
  date.setDate(date.getDate() + weeks * 7 + days);
  date.setHours(date.getHours() + hours);
  date.setMinutes(date.getMinutes() + minutes);

  return date;
}

/**
 * Formats a date for <input type="date"> -> "YYYY-MM-DD"
 */
export function formatDate(date, format = "YYYY-MM-DD") {
  const pad = (n) => String(n).padStart(2, "0");
  const map = {
    YYYY: date.getFullYear(),
    MM: pad(date.getMonth() + 1),
    DD: pad(date.getDate()),
  };
  return format.replace(/YYYY|MM|DD/g, (token) => map[token]);
}

/**
 * Formats a date for <input type="datetime-local"> -> "YYYY-MM-DDTHH:mm"
 */
export function formatDateTimeLocal(date) {
  const pad = (n) => String(n).padStart(2, "0");
  return (
    `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}` +
    `T${pad(date.getHours())}:${pad(date.getMinutes())}`
  );
}

/**
 * Optional: adds months without overflow (Jan 31 + 1 month -> Feb 28/29)
 */
function addMonthsClamped(from, months) {
  const date = new Date(from);
  const day = date.getDate();
  date.setDate(1);
  date.setMonth(date.getMonth() + months);
  const lastDay = new Date(
    date.getFullYear(),
    date.getMonth() + 1,
    0,
  ).getDate();
  date.setDate(Math.min(day, lastDay));
  return date;
}
