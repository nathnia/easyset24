import { useFavouritesStore } from "~/stores/favourites";


export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.hook("app:mounted", () => {
    useFavouritesStore().load();
  });
});
