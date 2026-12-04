export const DATE = /^\d{4}-\d{2}-\d{2}$/;
export const PER_ROOM = 2;
export const MAX_ADULTS = 9;
export const CURRENCY = "USD";
export const NATIONALITY = "ID";

const BOOKING_ID = /^[\w-]{3,64}$/;

export const bad = (message: string) =>
  createError({ statusCode: 400, statusMessage: message });

export const text = (v: unknown, max = 100) =>
  typeof v === "string" ? v.trim().slice(0, max) : "";

export const clampInt = (
  v: unknown,
  min: number,
  max: number,
  fallback: number,
) => {
  const n = Number(v);
  return Number.isInteger(n) ? Math.min(Math.max(n, min), max) : fallback;
};

export const roomCount = (guests: number) => Math.ceil(guests / PER_ROOM);

export const occupancies = (guests: number) => {
  const rooms = roomCount(guests);
  return Array.from({ length: rooms }, (_, i) => ({
    adults: i < rooms - 1 ? PER_ROOM : guests - PER_ROOM * (rooms - 1),
  }));
};

export const bookingId = (v: unknown) => {
  const id = String(v ?? "");
  if (!BOOKING_ID.test(id)) throw bad("Invalid booking id");
  return id;
};

export const adultCount = (v: unknown) => {
  const n = Number(v);
  if (!Number.isInteger(n) || n < 1 || n > MAX_ADULTS) {
    throw bad(`adults must be 1 to ${MAX_ADULTS}`);
  }
  return n;
};

export const stayDates = (body: any) => {
  const checkin = String(body?.checkin);
  const checkout = String(body?.checkout);
  if (!DATE.test(checkin) || !DATE.test(checkout)) {
    throw bad("checkin and checkout must be YYYY-MM-DD");
  }
  return { checkin, checkout };
};

export const stayRequest = (body: any) => {
  const { checkin, checkout } = stayDates(body);
  const adults = adultCount(body?.adults);
  return {
    checkin,
    checkout,
    occupancies: occupancies(adults),
    currency: CURRENCY,
    guestNationality: NATIONALITY,
    timeout: 8,
  };
};