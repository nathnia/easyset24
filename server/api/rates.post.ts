import { liteapi } from "../utils/liteapi-proxy";
import { bad, stayRequest } from "../utils/validate";

export default defineEventHandler(async (event) => {
  const body = (await readBody(event)) ?? {};
  if (typeof body.hotelId !== "string" || !body.hotelId) {
    throw bad("hotelId is required");
  }
  return liteapi(
    event,
    "/hotels/rates",
    {},
    {
      body: {
        hotelIds: [body.hotelId],
        roomMapping: true,
        ...stayRequest(body),
      },
    },
  );
});