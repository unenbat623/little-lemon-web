export const RESERVATION_TIMES = ['17:00', '18:00', '19:00', '20:00', '21:00', '22:00'];

/** The restaurant's local date (YYYY-MM-DD) and time (HH:mm), wherever this runs. */
export function restaurantNow() {
  const [date, time] = new Date().toLocaleString('sv-SE', { timeZone: 'Asia/Ulaanbaatar' }).split(' ');
  return { date, time: time.slice(0, 5) };
}
