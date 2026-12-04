import { defineStore } from "pinia";
import { toBooking, toCancelInfo, toPrebook } from "~/utils/booking";
import {
  toFlightBooking,
  toFlightCancel,
  toFlightPrebook,
  toFlightQuote,
} from "~/utils/flightBooking";

export const useBookingsStore = defineStore("bookings", {
  actions: {
    async prebookHotel(offerId: string) {
      const res = await $fetch("/api/prebook", {
        method: "POST",
        body: { offerId },
      });
      return toPrebook(res);
    },

    async bookHotel(body: {
      prebookId: string;
      transactionId: string;
      holder: unknown;
      adults: number;
      remarks: string;
    }) {
      const res = await $fetch("/api/book", { method: "POST", body });
      return toBooking(res);
    },

    async getHotelBooking(id: string) {
      const res = await $fetch("/api/booking", { query: { id } });
      return toBooking(res);
    },

    async cancelHotelBooking(id: string) {
      const res = await $fetch("/api/booking", {
        method: "PUT",
        body: { id },
      });
      return toCancelInfo(res);
    },

    async prebookFlight(body: Record<string, unknown>) {
      const res = await $fetch("/api/flight-prebook", {
        method: "POST",
        body,
      });
      return toFlightPrebook(res);
    },

    async bookFlight(prebookId: string, transactionId: string) {
      const res = await $fetch("/api/flight-book", {
        method: "POST",
        body: { prebookId, transactionId },
      });
      return toFlightBooking(res);
    },

    async getFlightBooking(id: string) {
      const res = await $fetch("/api/flight-booking", { query: { id } });
      return toFlightBooking(res);
    },

    async quoteFlightCancel(id: string) {
      const res = await $fetch("/api/flight-cancel", { query: { id } });
      return toFlightQuote(res);
    },

    async cancelFlight(id: string) {
      const res = await $fetch("/api/flight-cancel", {
        method: "POST",
        body: { id },
      });
      return toFlightCancel(res);
    },
  },
});