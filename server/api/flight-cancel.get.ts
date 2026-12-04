import { requireUser } from "../utils/auth";
import { liteapi } from "../utils/liteapi-proxy";
import { bookingId } from "../utils/validate";

export default defineEventHandler((event) => {
  requireUser(event);
  const id = bookingId(getQuery(event).id);
  return liteapi(event, `/flights/bookings/${id}/cancellations`);
});