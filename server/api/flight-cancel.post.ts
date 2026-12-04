import { requireUser } from "../utils/auth";
import { liteapi } from "../utils/liteapi-proxy";
import { bookingId } from "../utils/validate";

export default defineEventHandler(async (event) => {
  requireUser(event);
  const id = bookingId((await readBody(event))?.id);
  return liteapi(
    event,
    `/flights/bookings/${id}/cancellations`,
    {},
    { method: "POST" },
  );
});