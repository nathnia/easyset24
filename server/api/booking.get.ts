import { requireUser } from "../utils/auth";
import { liteapi, BOOK_URL } from "../utils/liteapi-proxy";
import { bookingId } from "../utils/validate";

export default defineEventHandler((event) => {
  requireUser(event);
  const id = bookingId(getQuery(event).id);
  return liteapi(event, `/bookings/${id}`, {}, { base: BOOK_URL });
});