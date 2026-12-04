<script setup lang="ts">
import { useFavouritesStore, type FavHotelCard } from '~/stores/favourites'
import type { HotelCardData } from '~/types/hotel'

const props = withDefaults(defineProps<{
    hotel: HotelCardData
    to?: string
}>(), { to: '#' })

const fav = useFavouritesStore()
const isFav = computed(() => !!props.hotel.id && fav.hasHotel(props.hotel.id))
function toggleFav() {
    if (props.hotel.id) fav.toggleHotel(props.hotel as FavHotelCard)
}
</script>

<template>
    <article
        class="group relative flex flex-col gap-4 rounded-md border border-gray-300 bg-white p-3 shadow-sm transition duration-300 hover:shadow-lg sm:min-h-75 sm:flex-row sm:gap-6">
        <HotelVipRibbon v-if="hotel.vip" />

        <div class="relative h-56 w-full shrink-0 overflow-hidden rounded-sm bg-gray-300 sm:h-auto sm:min-h-69 sm:w-57.5">
            <img :src="hotel.image" :alt="hotel.name" loading="lazy"
                class="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
            <FavButton class="absolute left-3 top-3 z-10" size="lg" :active="isFav" @click="toggleFav" />
            <div class="absolute inset-x-0 bottom-0 flex h-11 items-center justify-between bg-black/50 px-3">
                <div class="flex gap-0.5 text-white/80">
                    <Icon v-for="n in 4" :key="n" name="icon-park-outline:sun-one" size="20" />
                </div>
                <span class="rounded-sm border-2 border-white/80 px-1.5 text-label-m text-white/90">{{ hotel.rating }}</span>
            </div>
        </div>

        <div class="flex flex-1 flex-col justify-between gap-5 py-3 pr-3 md:flex-row">
            <div class="flex flex-col justify-between gap-4">
                <div>
                    <h3 class="text-h5 sm:text-h4">{{ hotel.name }}</h3>
                    <ul class="mt-4 space-y-3 text-body-s text-gray-500">
                        <li class="flex items-center gap-2">
                            <Icon name="icon-park-outline:local-pin" size="20" />{{ hotel.location }}
                        </li>
                        <li class="flex items-center gap-2">
                            <Icon name="icon-park-outline:cup" size="20" />Breakfast Included
                        </li>
                        <li v-if="hotel.guests || hotel.nights" class="flex items-center gap-4">
                            <span v-if="hotel.guests" class="flex items-center gap-2">
                                <Icon name="icon-park-outline:user" size="20" />{{ hotel.guests }}
                            </span>
                            <span v-if="hotel.nights" class="flex items-center gap-2">
                                <Icon name="icon-park-outline:time" size="20" />{{ hotel.nights }}
                            </span>
                        </li>
                    </ul>
                </div>
                <div>
                    <p class="text-body-s text-gray-400">{{ hotel.tagline }}</p>
                    <p class="text-body-s">{{ hotel.room }}</p>
                    <p class="mt-2 flex items-center gap-1 text-h6">
                        {{ hotel.ratingLabel }}
                        <span class="text-body-xs font-normal text-gray-500">, {{ hotel.reviews }}</span>
                        <Icon name="icon-park-outline:down" size="18" />
                    </p>
                </div>
            </div>

            <div class="flex flex-col justify-end gap-1 md:w-67.5 md:text-right">
                <p class="flex items-baseline gap-6 md:justify-end">
                    <span v-if="hotel.discount" class="text-body-s text-error-light">{{ hotel.discount }}</span>
                    <span class="text-h3 text-success-dark">{{ hotel.price }}</span>
                </p>
                <p class="text-body-s text-gray-500">Includes taxes and charges</p>
                <p class="flex items-center gap-1.5 text-body-xs text-success-dark md:justify-end">
                    <Icon name="icon-park-outline:leaf" size="16" />Trip Sustainable Level, 5
                </p>
                <p v-if="hotel.left" class="flex items-center gap-1.5 text-body-xs text-error-light md:justify-end">
                    <Icon name="icon-park-outline:attention" size="16" />{{ hotel.left }}
                </p>
                <NuxtLink :to="to"
                    class="mt-2 flex items-center gap-1 text-button-xl font-bold text-primary-500 after:absolute after:inset-0 hover:underline md:justify-end">
                    See Availability
                    <Icon name="icon-park-outline:right" size="18" />
                </NuxtLink>
            </div>
        </div>
    </article>
</template>