import { liteapi, BOOK_URL } from "../utils/liteapi-proxy";
import { adultCount, bad, roomCount, text } from "../utils/validate";

export default defineEventHandler(async (event) => {
  const body = (await readBody(event)) ?? {};
  const prebookId = text(body.prebookId, 200);
  const transactionId = text(body.transactionId, 200);
  const firstName = text(body.holder?.firstName);
  const lastName = text(body.holder?.lastName);
  const email = text(body.holder?.email, 200);
  const phone = text(body.holder?.phone, 30).replace(/[^\d+]/g, "");
  const remarks = text(body.remarks, 500);

  if (!prebookId || !transactionId) {
    throw bad("prebookId and transactionId are required");
  }
  if (!firstName || !lastName || !/^\S+@\S+\.\S+$/.test(email)) {
    throw bad("Guest name and a valid email are required");
  }

  const guests = Array.from(
    { length: roomCount(adultCount(body.adults)) },
    (_, i) => ({
      occupancyNumber: i + 1,
      firstName,
      lastName,
      email,
      ...(remarks ? { remarks } : {}),
    }),
  );

  return liteapi(
    event,
    "/rates/book",
    {},
    {
      base: BOOK_URL,
      body: {
        prebookId,
        holder: { firstName, lastName, email, ...(phone ? { phone } : {}) },
        payment: { method: "TRANSACTION_ID", transactionId },
        guests,
      },
    },
  );
});