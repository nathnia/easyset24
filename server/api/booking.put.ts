import { requireUser } from "../utils/auth";
import { liteapi, BOOK_URL } from "../utils/liteapi-proxy";
import { bookingId } from "../utils/validate";

export default defineEventHandler(async (event) => {
  requireUser(event);
  const id = bookingId((await readBody(event))?.id);
  return liteapi(
    event,
    `/bookings/${id}`,
    {},
    { base: BOOK_URL, method: "PUT" },
  );
});