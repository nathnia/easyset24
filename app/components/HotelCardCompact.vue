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
        class="group relative flex flex-col gap-4 rounded-md border border-gray-300 bg-white p-3 shadow-sm transition duration-300 hover:shadow-lg sm:flex-row sm:p-2">
        <HotelVipRibbon v-if="hotel.vip" />

        <div class="relative h-56 w-full shrink-0 overflow-hidden rounded-sm bg-gray-300 sm:h-58 sm:w-44">
            <img :src="hotel.image" :alt="hotel.name" loading="lazy"
                class="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
            <FavButton class="absolute left-3 top-3 z-10" size="sm" :active="isFav" @click="toggleFav" />
            <div class="absolute inset-x-0 bottom-0 flex h-9 items-center justify-between bg-black/50 px-3">
                <div class="flex gap-0.5 text-white/80">
                    <Icon v-for="n in 4" :key="n" name="icon-park-outline:sun-one" size="14" />
                </div>
                <div class="flex items-center gap-1.5 text-white/90">
                    <span class="rounded-sm border-2 border-white/80 px-1.5 text-label-s">{{ hotel.rating }}</span>
                    <Icon name="icon-park-outline:thumbs-up" size="16" />
                </div>
            </div>
        </div>

        <div class="flex flex-1 flex-col justify-between gap-5 py-3 pr-3 md:py-2 md:pr-2">
            <div class="flex flex-col justify-between gap-4">
                <div>
                    <h3 class="text-h6">{{ hotel.name }}</h3>
                    <ul class="mt-1 text-body-s text-gray-500">
                        <li class="flex items-center gap-2">
                            <Icon name="icon-park-outline:local-pin" size="14" />{{ hotel.location }}
                        </li>
                    </ul>
                </div>
            </div>

            <div class="flex flex-col justify-end gap-1">
                <p class="flex items-baseline gap-2">
                    <span v-if="hotel.discount" class="order-2 text-body-xxs text-error-light">{{ hotel.discount }}</span>
                    <span class="text-h6 text-black">{{ hotel.price }}</span>
                </p>
                <p class="text-body-s text-black">Includes taxes and charges</p>
                <p class="flex items-center gap-1.5 text-body-xs text-success-dark">
                    <Icon name="icon-park-outline:leaf" size="16" />Trip Sustainable Level, 5
                </p>
                <p v-if="hotel.left" class="flex items-center gap-1.5 text-body-xs text-error-light">
                    <Icon name="icon-park-outline:attention" size="16" />{{ hotel.left }}
                </p>
                <NuxtLink :to="to"
                    class="mt-2 flex items-center gap-1 text-label-m font-bold text-primary-500 after:absolute after:inset-0 hover:underline">
                    See Availability
                    <Icon name="icon-park-outline:right" size="14" />
                </NuxtLink>
            </div>
        </div>
    </article>
</template>