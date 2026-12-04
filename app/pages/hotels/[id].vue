<script setup lang="ts">
import { useFavouritesStore } from '~/stores/favourites'
import { useHotelsStore } from '~/stores/hotels'
import { formatPrice, stayFromQuery } from '~/utils/liteapi'

const route = useRoute()
const store = useHotelsStore()
const { detail: hotel, detailLoading, detailError, detailPrice, reviews, rates, rooms, roomsLoading, roomsError } = storeToRefs(store)
const stay = computed(() => stayFromQuery(route.query))

await useAsyncData(`hotel-${route.params.id}`, async () => {
    await store.fetchHotel(String(route.params.id))
    return true
}, { watch: [() => route.params.id] })

useLazyAsyncData('hotel-extra', async () => {
    const id = String(route.params.id)
    const p = store.prices[id]
    await Promise.all([
        store.fetchReviews(id),
        p === undefined || p === 'error' ? store.fetchPrices([id], stay.value) : Promise.resolve(),
    ])
    return true
}, { server: false, watch: [() => route.params.id] })

useHead({ title: computed(() => hotel.value?.name ?? 'Hotel Information') })

const tabs = ['Place Details', 'Info & Prices', 'Rooms & Beds', 'Place Rules']
const activeTab = ref(tabs[0])


const fav = useFavouritesStore()
const liked = computed(() => !!hotel.value && fav.hasHotel(hotel.value.id))
function toggleLiked() {
    const h = hotel.value
    if (!h) return
    fav.toggleHotel({
        id: h.id,
        name: h.name,
        image: h.images[0] ?? '',
        location: h.address,
        rating: h.rating,
        ratingLabel: h.ratingLabel,
        price: String(detailPrice.value ?? ''),
    })
}

watch(activeTab, (t) => {
    if (t === 'Rooms & Beds' || t === 'Info & Prices') store.fetchRooms(String(route.params.id), stay.value)
})


const tabsEl = ref<HTMLElement | null>(null)
async function bookNow() {
    activeTab.value = 'Rooms & Beds'
    await store.fetchRooms(String(route.params.id), stay.value)
    if (rooms.value.length === 1 && !roomsError.value) {
        await navigateTo(bookLink(rooms.value[0]!.offerId))
        return
    }
    await nextTick()
    tabsEl.value?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

const priceOptions = computed(() => {
    const best = new Map<string, (typeof rooms.value)[number]>()
    for (const o of rooms.value) {
        const key = o.board + '|' + o.refundable
        if (!best.has(key)) best.set(key, o)
    }
    return [...best.entries()].map(([key, o]) => ({
        key,
        board: o.board,
        price: o.price,
        refundable: o.refundable,
        cancelUntil: o.cancelUntil,
    }))
})

const cancelText = (o: { refundable: boolean; cancelUntil: string }) => {
    if (!o.refundable) return 'Non-refundable'
    return o.cancelUntil ? 'Free cancellation until ' + o.cancelUntil : 'Free cancellation'
}
const roomTitle = (o: { rooms: number; name: string }) =>
    o.rooms > 1 ? o.rooms + ' x ' + o.name : o.name

const bookLink = (offerId: string) =>
    `/hotels/payment?hotelId=${route.params.id}&offerId=${encodeURIComponent(offerId)}&checkin=${stay.value.checkin}&checkout=${stay.value.checkout}&adults=${stay.value.adults}`

const faqs = [
    { question: 'How And When Do I Pay?', answer: 'Since this option is a non-refundable reservation and there is no cancellation opportunity, payment is usually processed at the time of booking or shortly thereafter.' },
    { question: 'Is There Anti-Allergic Meal?', answer: 'Special meals, such as allergen-free options, can be requested from the hotel before arrival. Contact the property after booking to confirm your needs.' },
    { question: 'Does The Hotel Have A Pool?', answer: 'Facilities differ for each property. See the Amenities list in Place Details to check if a pool is available.' },
    { question: 'Any Identification Documents Is Necessary', answer: 'A valid photo ID or passport is normally required at check-in. International guests are usually asked for a passport.' },
    { question: 'What Are The Check-In And Check-Out Times?', answer: 'Times differ for each property and are confirmed in your booking details. Check-in is usually in the afternoon and check-out is usually before noon.' },
    { question: 'Why Was I Charged?', answer: 'The charge is the room rate plus any taxes and fees shown at checkout. Your booking confirmation has the full breakdown.' },
    { question: 'Is There A Spa?', answer: 'Facilities differ for each property. See the Amenities list in Place Details to check if a spa is available.' },
]
const openFaq = ref<number[]>([0])
const toggleFaq = (i: number) => {
    openFaq.value = openFaq.value.includes(i)
        ? openFaq.value.filter((n) => n !== i)
        : [...openFaq.value, i]
}

const track = ref<HTMLElement | null>(null)
const scroll = (dir: 1 | -1) =>
    track.value?.scrollBy({ left: dir * (track.value.clientWidth + 16), behavior: 'smooth' })
</script>

<template>
    <div>
        <p v-if="detailLoading" class="page-container py-10 text-body-s text-gray-500">Loading hotel...</p>
        <p v-else-if="detailError" class="page-container py-10 text-body-s text-error-light">{{ detailError }}</p>
        <div v-else-if="hotel" class="page-container space-y-12 pb-12">
            <div class="grid h-72 grid-cols-4 grid-rows-[minmax(0,2fr)_minmax(0,1fr)] gap-3 sm:h-96 sm:grid-rows-2 lg:h-120">
                <img :src="hotel.images[0]" :alt="hotel.name"
                    class="col-span-4 h-full w-full rounded-t-md object-cover sm:col-span-2 sm:row-span-2 sm:rounded-l-md sm:rounded-tr-none" />
                <img :src="hotel.images[1]" :alt="hotel.name" class="h-full w-full rounded-bl-md object-cover sm:rounded-none" />
                <img :src="hotel.images[2]" :alt="hotel.name" class="h-full w-full object-cover sm:rounded-tr-md" />
                <img :src="hotel.images[3]" :alt="hotel.name" class="h-full w-full object-cover" />
                <button type="button" class="relative overflow-hidden rounded-br-md">
                    <img :src="hotel.images[4]" :alt="hotel.name" class="h-full w-full object-cover" />
                    <span
                        class="absolute inset-0 flex items-center justify-center gap-2 bg-black/40 p-2 text-label-m text-white sm:items-end sm:justify-start sm:bg-linear-to-t sm:from-black/60 sm:via-transparent sm:to-transparent sm:p-4">
                        <Icon name="icon-park-outline:pic" size="18" />
                        <span class="hidden sm:inline">See More Photos</span>
                        <span class="hidden sm:inline-flex"><Icon name="icon-park-outline:right" size="16" /></span>
                    </span>
                </button>
            </div>

            <div ref="tabsEl" class="scroll-mt-24">
                <div class="flex overflow-x-auto scrollbar-none">
                    <button v-for="tab in tabs" :key="tab" type="button"
                        class="shrink-0 whitespace-nowrap rounded-t-md px-4 py-3 text-label-m text-primary-500 transition-colors md:px-10"
                        :class="activeTab === tab ? 'bg-white' : 'hover:bg-white/60'" @click="activeTab = tab">
                        {{ tab }}
                    </button>
                </div>

                <div class="rounded-b-md rounded-tr-md bg-white p-6">
                    <template v-if="activeTab === 'Place Details'">
                        <div class="grid gap-8 md:grid-cols-2">
                            <div class="space-y-4 text-body-xs">
                                <p v-for="text in hotel.descriptionCols[0]" :key="text">{{ text }}</p>
                            </div>
                            <div class="space-y-4 text-body-xs">
                                <p v-for="text in hotel.descriptionCols[1]" :key="text">{{ text }}</p>
                            </div>
                        </div>

                        <div class="mt-10 grid gap-8 md:grid-cols-2">
                            <div>
                                <h3 class="mb-4 text-label-m">Amenities</h3>
                                <ul class="grid grid-cols-2 gap-x-6 gap-y-4 text-body-xs text-gray-500">
                                    <li v-for="item in hotel.amenities" :key="item.label"
                                        class="flex items-center gap-3">
                                        <Icon :name="item.icon" size="18" />
                                        {{ item.label }}
                                    </li>
                                </ul>
                            </div>

                            <div class="flex flex-col gap-3">
                                <p class="text-body-xs">
                                    <b class="text-label-m">{{ stay.adults }} {{ stay.adults === 1 ? 'Adult' : 'Adults'
                                    }} ,{{ stay.nights }} {{ stay.nights === 1 ? 'Night' : 'Nights' }}</b> | Two
                                    Rooms ,Double Bed
                                </p>
                                <p class="flex items-center gap-2 text-body-xs">
                                    <Icon name="icon-park-outline:local" size="18" class="text-primary-500" />
                                    {{ hotel.address }}
                                </p>
                                <p class="mt-auto md:text-right">
                                    <span class="text-h6 text-success-dark">{{ detailPrice }}</span>
                                    <span class="ml-1 text-label-m">Total</span>
                                </p>
                                <div class="flex gap-3 md:justify-end">
                                    <button type="button" aria-label="Add to favourites"
                                        class="flex h-10 w-10 items-center justify-center rounded-sm border border-primary-400 text-primary-500 hover:bg-primary-500 hover:text-white"
                                        @click="toggleLiked">
                                        <Icon name="icon-park-outline:like" size="18"
                                            :class="liked ? 'text-error-light' : 'text-black'" />
                                    </button>
                                    <button type="button" :disabled="roomsLoading"
                                        class="flex h-10 flex-1 items-center justify-center rounded-sm bg-primary-500 px-8 text-button-l text-white hover:bg-primary-600 disabled:opacity-60 md:w-56 md:flex-none"
                                        @click="bookNow">
                                        Book Now
                                    </button>
                                </div>
                            </div>
                        </div>
                    </template>

                    <template v-else-if="activeTab === 'Info & Prices'">
                        <p v-if="roomsLoading" class="py-10 text-center text-body-s text-gray-500">Loading prices...</p>
                        <p v-else-if="roomsError" class="py-10 text-center text-body-s text-error-light">{{ roomsError
                        }}</p>
                        <p v-else-if="!rooms.length" class="py-10 text-center text-body-s text-gray-500">
                            No prices available for these dates.
                        </p>
                        <div v-else class="grid gap-8 md:grid-cols-2">
                            <div>
                                <h3 class="mb-4 text-label-m">Price Summary</h3>
                                <ul class="space-y-3 text-body-xs text-gray-500">
                                    <li class="flex items-center gap-3">
                                        <Icon name="icon-park-outline:calendar" size="18" />
                                        {{ stay.checkin }} to {{ stay.checkout }}
                                        ({{ stay.nights }} {{ stay.nights === 1 ? 'Night' : 'Nights' }})
                                    </li>
                                    <li class="flex items-center gap-3">
                                        <Icon name="icon-park-outline:user" size="18" />
                                        {{ stay.adults }} {{ stay.adults === 1 ? 'Adult' : 'Adults' }}
                                    </li>
                                </ul>
                                <p class="mt-6">
                                    <span class="text-h6 text-success-dark">{{ formatPrice(rooms[0]!.price) }}</span>
                                    <span class="ml-1 text-label-m">Total, from</span>
                                </p>
                                <p class="mt-1 text-body-xs text-gray-500">
                                    About {{ formatPrice(rooms[0]!.price / stay.nights) }} per night.
                                    Includes taxes and charges.
                                </p>
                            </div>

                            <div>
                                <h3 class="mb-4 text-label-m">Price Options</h3>
                                <ul class="space-y-3 text-body-xs">
                                    <li v-for="opt in priceOptions" :key="opt.key"
                                        class="flex items-center justify-between gap-4 border-b border-gray-300 pb-3">
                                        <span class="text-gray-500">{{ opt.board }} | {{ cancelText(opt) }}</span>
                                        <b class="shrink-0 text-label-m text-success-dark">{{ formatPrice(opt.price)
                                            }}</b>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </template>

                    <template v-else-if="activeTab === 'Rooms & Beds'">
                        <p v-if="roomsLoading" class="py-10 text-center text-body-s text-gray-500">Loading rooms...</p>
                        <p v-else-if="roomsError" class="py-10 text-center text-body-s text-error-light">{{ roomsError
                        }}</p>
                        <p v-else-if="!rooms.length" class="py-10 text-center text-body-s text-gray-500">
                            No rooms available for these dates.
                        </p>
                        <ul v-else class="space-y-4">
                            <li v-for="o in rooms" :key="o.offerId"
                                class="flex flex-col gap-4 rounded-md border border-gray-300 p-4 sm:flex-row">
                                <img v-if="o.image" :src="o.image" :alt="o.name"
                                    class="h-40 w-full shrink-0 rounded-sm object-cover sm:w-56 sm:self-center" />
                                <div class="flex flex-1 flex-col gap-1.5 text-body-xs">
                                    <h3 class="text-label-m">{{ roomTitle(o) }}</h3>
                                    <p v-if="o.rateName && o.rateName !== o.name" class="text-gray-500">{{ o.rateName }}
                                    </p>
                                    <p v-if="o.description" class="line-clamp-2 text-gray-500">{{ o.description }}</p>
                                    <p v-if="o.beds || o.size" class="text-gray-500">
                                        {{ [o.beds, o.size].filter(Boolean).join(' | ') }}
                                    </p>
                                    <p class="flex items-center gap-2">
                                        <Icon name="icon-park-outline:cup" size="16" />{{ o.board }}
                                    </p>
                                    <p v-if="o.maxOccupancy" class="flex items-center gap-2">
                                        <Icon name="icon-park-outline:user" size="16" />Up to {{ o.maxOccupancy }}
                                        guests
                                    </p>
                                    <p class="flex items-center gap-2"
                                        :class="o.refundable ? 'text-success-dark' : 'text-error-light'">
                                        <Icon
                                            :name="o.refundable ? 'icon-park-outline:check-one' : 'icon-park-outline:attention'"
                                            size="16" />
                                        {{ cancelText(o) }}
                                    </p>
                                </div>
                                <div class="flex flex-col justify-end gap-2 sm:w-44 sm:text-right">
                                    <p>
                                        <span class="text-h6 text-success-dark">{{ formatPrice(o.price) }}</span>
                                        <span class="ml-1 text-label-m">Total</span>
                                    </p>
                                    <NuxtLink :to="bookLink(o.offerId)"
                                        class="flex h-10 items-center justify-center rounded-sm bg-primary-500 px-6 text-button-l text-white hover:bg-primary-600">
                                        Select
                                    </NuxtLink>
                                </div>
                            </li>
                        </ul>
                    </template>

                    <template v-else-if="activeTab === 'Place Rules'">
                        <div class="grid gap-8 md:grid-cols-2">
                            <div>
                                <h3 class="mb-4 text-label-m">Check-in And Check-out</h3>
                                <ul v-if="hotel.rules.checkin || hotel.rules.checkout"
                                    class="space-y-3 text-body-xs text-gray-500">
                                    <li v-if="hotel.rules.checkin" class="flex items-center gap-3">
                                        <Icon name="icon-park-outline:time" size="18" />
                                        Check-in from {{ hotel.rules.checkin }}
                                    </li>
                                    <li v-if="hotel.rules.checkout" class="flex items-center gap-3">
                                        <Icon name="icon-park-outline:time" size="18" />
                                        Check-out until {{ hotel.rules.checkout }}
                                    </li>
                                </ul>
                                <p v-else class="text-body-xs text-gray-500">
                                    The property has not shared its check-in and check-out times.
                                </p>
                            </div>

                            <div>
                                <h3 class="mb-4 text-label-m">Important Information</h3>
                                <div v-if="hotel.rules.notes.length"
                                    class="max-h-96 space-y-3 overflow-y-auto text-body-xs text-gray-500">
                                    <p v-for="(note, i) in hotel.rules.notes" :key="i">{{ note }}</p>
                                </div>
                                <p v-else class="text-body-xs text-gray-500">
                                    The property has not shared any extra information.
                                </p>
                            </div>
                        </div>
                    </template>
                </div>
            </div>

            <section>
                <h2 class="mb-4 text-h6">The Most Frequented Questions Asked By Travellers</h2>
                <div>
                    <div v-for="(faq, i) in faqs" :key="faq.question" class="border-b border-gray-300 bg-white">
                        <button type="button" :aria-expanded="openFaq.includes(i)"
                            class="flex w-full items-center justify-between px-6 py-4 text-left text-label-m hover:bg-gray-100"
                            @click="toggleFaq(i)">
                            {{ faq.question }}
                            <Icon :name="openFaq.includes(i) ? 'icon-park-outline:up' : 'icon-park-outline:down'"
                                size="18" class="text-gray-400" />
                        </button>
                        <p v-if="openFaq.includes(i) && faq.answer" class="px-6 pb-4 text-body-xs">{{ faq.answer }}</p>
                    </div>
                </div>
            </section>

            <div v-if="reviews.length" class="flex items-center gap-2">
                <button type="button" class="text-primary-500" aria-label="Previous reviews" @click="scroll(-1)">
                    <Icon name="icon-park-outline:left" size="20" />
                </button>

                <div ref="track" class="flex flex-1 snap-x gap-4 overflow-x-auto pb-2 pt-14 scrollbar-none">
                    <article v-for="(review, i) in reviews" :key="i"
                        class="relative shrink-0 grow-0 basis-full snap-start rounded-md bg-white px-4 pb-4 pt-12 transition-shadow hover:shadow-md sm:basis-[calc((100%-1rem)/2)] md:basis-[calc((100%-2rem)/3)] lg:basis-[calc((100%-4rem)/5)]">
                        <img :src="review.avatar" :alt="review.name"
                            class="absolute -top-12 left-1/2 h-24 w-24 -translate-x-1/2 rounded-full object-cover" />
                        <p class="mb-2 flex items-center gap-2 text-label-m">
                            <Icon v-if="review.country" :name="`circle-flags:${review.country}`" size="16" />
                            {{ review.name }}
                            <span v-if="review.score" class="ml-auto text-caption-s text-gray-500">{{ review.score
                            }}</span>
                        </p>
                        <p class="line-clamp-4 text-body-xs">"{{ review.text }}"</p>
                        <NuxtLink to="#" class="text-caption-s text-primary-500">Read More ...</NuxtLink>
                    </article>
                </div>

                <button type="button" class="text-primary-500" aria-label="Next reviews" @click="scroll(1)">
                    <Icon name="icon-park-outline:right" size="20" />
                </button>
            </div>

            <section v-if="rates.length">
                <h2 class="mb-4 text-h6">Review Rates:</h2>
                <div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
                    <div v-for="rate in rates" :key="rate.label">
                        <div class="mb-2 flex items-center justify-between text-body-s text-gray-500">
                            <span>{{ rate.label }}</span>
                            <b class="text-label-m text-gray-500">{{ rate.score }}</b>
                        </div>
                        <div class="h-1.5 rounded-full bg-gray-300">
                            <div class="h-full rounded-full bg-primary-500" :style="{ width: `${rate.score * 10}%` }" />
                        </div>
                    </div>
                </div>
            </section>
        </div>
    </div>
</template>