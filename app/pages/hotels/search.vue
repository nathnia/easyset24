<script setup lang="ts">
import { filterGroups } from '~/data/hotels'
import { useHotelsStore } from '~/stores/hotels'
import { stayFromQuery } from '~/utils/liteapi'

const route = useRoute()
const city = computed(() => String(route.query.cityName || 'Jakarta'))
const country = computed(() => String(route.query.countryCode || 'ID'))

const stay = computed(() => stayFromQuery(route.query))

const store = useHotelsStore()
const { cards: hotels, loading, loadingMore, error, hasMore, facilities, facilityIds } = storeToRefs(store)

await useAsyncData('hotels', async () => {
    await store.fetchHotels(city.value, country.value, stay.value)
    return true
}, { watch: [city, country, facilityIds, () => stay.value.checkin, () => stay.value.checkout, () => stay.value.adults] })

useLazyAsyncData('prices', async () => {
    const ids = store.items
        .map((h) => h.id)
        .filter((id) => store.prices[id] === undefined || store.prices[id] === 'error')
    await store.fetchPrices(ids, stay.value)
    return true
}, { server: false, watch: [() => store.items] })

useLazyAsyncData('facilities', async () => {
    await store.fetchFacilities()
    return true
}, { server: false })

const otherGroups = filterGroups
    .filter((g) => g.key === 'rating' || g.key === 'stars')
    .map((g) => g.key === 'rating' ? { ...g, options: ['All', 'Outstanding 9+', 'Very Good 8+', 'Good 7+'] } : g)

const mapZoom = 11
const mapTiles = [618, 619, 620].flatMap(y => [1091, 1092, 1093].map(x => ({
    key: `${x}-${y}`,
    src: `https://tile.openstreetmap.org/${mapZoom}/${x}/${y}.png`,
})))



const selected = reactive<Record<string, any>>({
    rating: 'All',
    stars: '',
})

const priceLimit = ref(500)
const range = reactive({ min: 0, max: 500 })


watch(() => store.prices, (p) => {
    const nums = Object.values(p).filter((v): v is number => typeof v === 'number')
    if (!nums.length) return
    const n = Math.max(50, Math.ceil(Math.max(...nums) / 50) * 50)
    if (n === priceLimit.value) return
    const atEnd = range.max >= priceLimit.value
    priceLimit.value = n
    range.max = atEnd ? n : Math.min(range.max, n)
    range.min = Math.min(range.min, range.max)
}, { deep: true })


const priceActive = computed(() => range.min > 0 || range.max < priceLimit.value)
const starsWanted = computed(() => parseInt(selected.stars) || 0)
const ratingWanted = computed(() => Number(/(\d+)\+/.exec(String(selected.rating))?.[1]) || 0)
const filtersActive = computed(() => priceActive.value || !!starsWanted.value || !!ratingWanted.value || facilityIds.value.length > 0)


const sortOptions = [
    { key: 'top', label: 'Our Top Picks For Families' },
    { key: 'priceAsc', label: 'Price: Low To High' },
    { key: 'priceDesc', label: 'Price: High To Low' },
    { key: 'rating', label: 'Guest Rating' },
]
const showAllFacilities = ref(false)
const shownFacilities = computed(() => showAllFacilities.value ? facilities.value : facilities.value.slice(0, 6))
const sortBy = ref('top')
const sortOpen = ref(false)
const sortLabel = computed(() => sortOptions.find((o) => o.key === sortBy.value)!.label)
function pickSort(key: string) {
    sortBy.value = key
    sortOpen.value = false
}
function closeSort(e: FocusEvent) {
    if (!(e.currentTarget as HTMLElement).contains(e.relatedTarget as Node | null)) sortOpen.value = false
}

const filtered = computed(() => hotels.value.filter((h) => {
    if (starsWanted.value && Math.floor(h.starCount) !== starsWanted.value) return false
    if (ratingWanted.value && h.score < ratingWanted.value) return false
    if (priceActive.value && (h.amount === null || h.amount < range.min || h.amount > range.max)) return false
    return true
}))

const shown = computed(() => {
    const list = [...filtered.value]
    if (sortBy.value === 'rating') return list.sort((a, b) => b.score - a.score)
    if (sortBy.value === 'priceAsc' || sortBy.value === 'priceDesc') {
        const dir = sortBy.value === 'priceAsc' ? 1 : -1
        
        return list.sort((a, b) => {
            if (a.amount === null) return b.amount === null ? 0 : 1
            if (b.amount === null) return -1
            return (a.amount - b.amount) * dir
        })
    }
    return list
})

function clearFilters() {
    range.min = 0
    range.max = priceLimit.value
    selected.stars = ''
    selected.rating = 'All'
    facilityIds.value = []
}
</script>

<template>
    <div>
        <SearchForm :place="city" vip="Loyalty Gifts" />

        <section class="page-container mt-10 flex flex-col gap-6 md:flex-row md:items-stretch">
            <div
                class="relative h-45 w-full shrink-0 overflow-hidden rounded-sm border border-primary-400 bg-gray-200 md:h-auto md:min-h-45 md:w-60">
                <div class="pointer-events-none absolute left-1/2 top-1/2 grid w-3xl grid-cols-3"
                    style="transform: translate(-287px, -499px)">
                    <img v-for="t in mapTiles" :key="t.key" :src="t.src" alt="" width="256" height="256"
                        class="block h-64 w-[256px] max-w-none" loading="lazy" />
                </div>
                <Icon name="icon-park-outline:local-pin" size="28"
                    class="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-full text-primary-500" />
                <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener"
                    class="absolute bottom-0 right-0 bg-white/80 px-1 text-[8px] text-gray-500">© OpenStreetMap</a>
            </div>

            <div class="flex flex-col">
                <div class="relative w-full max-w-62.5" @focusout="closeSort">
                    <button type="button" :aria-expanded="sortOpen"
                        class="flex w-full items-center justify-between rounded-sm border border-gray-300 bg-white px-3 py-2 text-left"
                        @click="sortOpen = !sortOpen">
                        <span class="text-body-xs"><b class="text-label-m">Sort By</b> : {{ sortLabel }}</span>
                        <Icon name="icon-park-outline:sort-two" size="18" />
                    </button>
                    <ul v-if="sortOpen"
                        class="absolute left-0 top-full z-20 mt-1 w-full rounded-sm border border-gray-300 bg-white py-1 shadow-md">
                        <li v-for="o in sortOptions" :key="o.key">
                            <button type="button" class="w-full px-3 py-2 text-left text-body-xs hover:bg-gray-100"
                                :class="sortBy === o.key ? 'font-bold text-primary-500' : ''" @click="pickSort(o.key)">
                                {{ o.label }}
                            </button>
                        </li>
                    </ul>
                </div>
                <h2 class="mt-5 text-h4 text-gray-500">{{ city }}</h2>
                <p class="mt-1 text-body-xxs">{{ shown.length }}{{ hasMore ? '+' : '' }} Properties Found</p>
                <p class="mt-4 max-w-xl text-body-s text-gray-500">
                    Travel Professionals Dedicated To Simplifying Your Travel Experience By Curating Flight And
                    Accommodation
                    Services On A User-Friendly Platform. Committed To Quality And Assurance.
                    <NuxtLink to="#" class="text-caption-s font-bold text-primary-500">Find More Here ...</NuxtLink>
                </p>
            </div>
        </section>

        <section class="page-container mt-10 flex flex-col gap-8 lg:grid lg:grid-cols-[300px_1fr]">
            <FilterSidebar :groups="otherGroups" :selected="selected" :active="filtersActive" @clear="clearFilters">
                <template #top>
                    <p class="mt-4 text-body-s">Your Budget For The Stay</p>

                    <PriceRangeSlider v-model:min="range.min" v-model:max="range.max" :limit="priceLimit" />

                    <div v-if="facilities.length" class="mt-6">
                        <h3 class="text-label-m">Facilities</h3>
                        <ul class="mt-2 space-y-2" :class="{ 'max-h-72 overflow-y-auto': showAllFacilities }">
                            <li v-for="f in shownFacilities" :key="f.id">
                                <label class="flex cursor-pointer items-center gap-2 text-body-xs text-gray-500">
                                    <input v-model="facilityIds" type="checkbox" :value="f.id" class="filter-check" />
                                    {{ f.name }}
                                </label>
                            </li>
                        </ul>
                        <button type="button" class="mt-1 flex items-center gap-1 text-body-xxs text-primary-500"
                            @click="showAllFacilities = !showAllFacilities">
                            {{ showAllFacilities ? 'Show Less' : 'Show More' }}
                            <Icon :name="showAllFacilities ? 'icon-park-outline:up' : 'icon-park-outline:down'" size="12" />
                        </button>
                    </div>
                </template>
            </FilterSidebar>

            <div>
                <p v-if="loading" class="text-body-s text-gray-500">Loading hotels...</p>
                <p v-else-if="error" class="text-body-s text-error-light">{{ error }}</p>
                <p v-else-if="!hotels.length" class="text-body-s text-gray-500">
                    No hotels found for "{{ city }}" ({{ country }}).
                </p>
                <p v-else-if="!shown.length" class="text-body-s text-gray-500">
                    No loaded hotels match your filters.
                    <button type="button" class="ml-1 text-primary-500 underline" @click="clearFilters">Clear
                        all</button>
                </p>
                <div v-else class="space-y-6">
                    <HotelCard v-for="h in shown" :key="h.id" :hotel="h"
                        :to="`/hotels/${h.id}?checkin=${stay.checkin}&checkout=${stay.checkout}&adults=${stay.adults}`" />
                </div>

                <div class="mt-8 flex flex-col justify-between gap-4 sm:flex-row">
                    <NuxtLink to="/favourites?tab=hotels"
                        class="flex items-center justify-center gap-2 rounded-sm border border-primary-500 bg-white px-8 py-3 text-button-xxl text-primary-500 hover:bg-primary-500 hover:text-white">
                        List Your Favourite Places
                        <Icon name="icon-park-outline:like" size="18" />
                    </NuxtLink>
                    <button v-if="hasMore" type="button" :disabled="loadingMore" @click="store.loadMore(city, country)"
                        class="flex items-center justify-center gap-2 rounded-sm bg-primary-500 px-8 py-3 text-button-xxl text-white hover:bg-primary-600 disabled:opacity-60">
                        {{ loadingMore ? 'Loading...' : 'See More Search Results' }}
                        <Icon name="icon-park-outline:right" size="16" />
                    </button>
                </div>
            </div>
        </section>
    </div>
</template>