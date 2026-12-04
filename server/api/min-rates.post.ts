import { liteapi } from "../utils/liteapi-proxy";
import { bad, stayRequest } from "../utils/validate";

const MAX_HOTELS = 200;

export default defineEventHandler(async (event) => {
  const body = (await readBody(event)) ?? {};
  const { hotelIds } = body;
  if (
    !Array.isArray(hotelIds) ||
    !hotelIds.length ||
    hotelIds.length > MAX_HOTELS ||
    !hotelIds.every((id) => typeof id === "string")
  ) {
    throw bad("hotelIds is required");
  }
  return liteapi(
    event,
    "/hotels/min-rates",
    {},
    { body: { hotelIds, ...stayRequest(body) } },
  );
});