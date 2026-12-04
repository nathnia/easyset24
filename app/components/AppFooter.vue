<script setup lang="ts">
defineProps<{ compact?: boolean }>()

type FooterLink = { label: string, to: string }
type FooterColumn = { title: string, to?: string, links: FooterLink[] }

const link = (label: string, to = '#'): FooterLink => ({ label, to })

const columns: FooterColumn[] = [
    {
        title: 'About Us',
        to: '/about',
        links: [link('Our Story', '/about'), link('Work With Us'), link('Press & Media'), link('Privacy & Security')],
    },
    {
        title: 'We Offer',
        links: [link('Trip Sponsorship'), link('Last Minutes Flights'), link('Best Deals'), link('AI-Driven Search')],
    },
    {
        title: 'Headquarters',
        links: [link('England'), link('France'), link('Canada'), link('Iceland')],
    },
    {
        title: 'Travel Blogs',
        links: [link('Bali Travel Guide'), link('Sri Travel Guide'), link('Peru Travel Guide'), link('Swiss Travel Guide')],
    },
    {
        title: 'Activities',
        links: [link('Tour Leading'), link('Cruising & Sailing'), link('Camping'), link('Kayaking')],
    },
    {
        title: 'Service',
        to: '/customer-service',
        links: [
            link('Report Error', '/customer-service'),
            link('Ask Online', '/customer-service'),
            link('Travel Insurance', '/customer-service'),
        ],
    },
]
const payments = ['logos:visa', 'logos:amex', 'logos:mastercard', 'logos:paypal']
const socials = ['linkedin', 'telegram', 'twitter', 'facebook', 'instagram']
const qr = 'https://api.qrserver.com/v1/create-qr-code/?size=120x120&margin=0&data=https://easyset24.example/app'
</script>

<template>
    <footer class="bg-background">
        <div v-if="!compact" class="border-b border-gray-200">
            <div class="page-container flex flex-col justify-between gap-6 py-6 md:flex-row md:py-10">
                <div>
                    <h2 class="text-h6 text-primary-500">Go Further With The EasySet24 App</h2>
                    <p class="mt-2 max-w-md text-body-xs">
                        Enjoy Savings On Chosen Hotels And Flights When You Book Through The EasySet24 Website.
                        Additionally, Earn One Key Cash For Every Booking Made Through The App.
                    </p>
                    <p class="mt-2 text-body-xs text-gray-500">Secured By Europe GTP</p>
                </div>

                <div class="flex flex-col gap-4">
                    <div class="flex items-center gap-4">
                        <a href="#"
                            class="flex h-10 w-30 items-center justify-center gap-2 rounded-md bg-black text-white">
                            <Icon name="simple-icons:apple" size="20" />
                            <span class="leading-none">
                                <span class="block text-[8px]">Download on the</span>
                                <span class="block text-label-m">App Store</span>
                            </span>
                        </a>
                        <img :src="qr" alt="App Store QR" class="h-10 w-10" />
                    </div>
                    <div class="flex items-center gap-4">
                        <a href="#"
                            class="flex h-10 w-30 items-center justify-center gap-2 rounded-md border border-gray-300 bg-white">
                            <Icon name="logos:google-play-icon" size="20" />
                            <span class="leading-none">
                                <span class="block text-[8px] text-gray-500">GET IT ON</span>
                                <span class="block text-label-m">Google Play</span>
                            </span>
                        </a>
                        <img :src="qr" alt="Google Play QR" class="h-10 w-10" />
                    </div>
                </div>
            </div>
        </div>

        <div class="page-container" :class="compact ? 'py-6' : 'py-6 md:py-10'">
            <div class="grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-3 md:flex md:justify-between md:gap-8">
                <div v-for="col in columns" :key="col.title">
                    <NuxtLink v-if="col.to" :to="col.to"
                        :class="[compact ? 'text-caption-s' : 'text-label-m', 'hover:text-primary-500']">
                        {{ col.title }}
                    </NuxtLink>
                    <h3 v-else :class="compact ? 'text-caption-s' : 'text-label-m'">{{ col.title }}</h3>
                    <ul :class="compact ? 'mt-2 space-y-2' : 'mt-3 space-y-3 md:mt-4 md:space-y-4'">
                        <li v-for="l in col.links" :key="l.label">
                            <NuxtLink :to="l.to"
                                :class="[compact ? 'text-subtitle-xs' : 'text-body-s', 'text-gray-500 hover:text-primary-500']">
                                {{ l.label }}
                            </NuxtLink>
                        </li>
                    </ul>
                </div>
            </div>

            <div
                :class="compact ? 'mt-6 flex flex-col gap-6 md:flex-row md:items-end md:justify-between' : 'mt-8 flex flex-col gap-6 md:mt-12 lg:flex-row lg:items-end lg:justify-between lg:gap-8'">
                <div class="flex flex-wrap gap-3">
                    <div v-for="p in payments" :key="p"
                        :class="['flex items-center justify-center rounded-md border border-gray-300 bg-white', compact ? 'h-8 w-15' : 'h-10 w-18']">
                        <Icon :name="p" :size="compact ? '24' : '30'" />
                    </div>
                </div>

                <div :class="['flex flex-wrap text-primary-500', compact ? 'gap-4' : 'gap-5 md:gap-6']">
                    <a v-for="s in socials" :key="s" href="#" :aria-label="s">
                        <Icon :name="`simple-icons:${s}`" :size="compact ? '16' : '20'" />
                    </a>
                </div>

                <form class="w-full lg:w-auto">
                    <label for="newsletter"
                        :class="['mb-1 block', compact ? 'text-body-xxs' : 'text-caption-s']">Email</label>
                    <div class="flex">
                        <div
                            :class="['flex w-full items-center rounded-l-sm border border-gray-300 bg-white',
                                compact ? 'gap-2 px-2 sm:w-52' : 'gap-3 px-3 sm:w-72']">
                            <Icon name="icon-park-outline:mail" :size="compact ? '14' : '18'" class="text-gray-400" />
                            <input id="newsletter" type="email" placeholder="Enter Your Email"
                                :class="['w-full min-w-0 outline-none placeholder:text-gray-400',
                                    compact ? 'py-1.5 text-body-xxs' : 'py-2.5 text-body-xs']" />
                        </div>
                        <button
                            :class="['shrink-0 rounded-r-sm bg-primary-500 text-white hover:bg-primary-600',
                                compact ? 'px-3 py-1 text-button-s' : 'px-5 text-button-l']">
                            Subscribe
                        </button>
                    </div>
                </form>
            </div>
        </div>

        <div class="bg-gray-300">
            <div
                class="page-container flex flex-col gap-3 text-body-xs md:flex-row md:items-center md:justify-between"
                :class="compact ? 'py-2 text-body-xxs' : 'py-4'">
                <span class="flex items-center gap-2">
                    <Icon name="icon-park-outline:copyright" size="14" class="text-primary-500" /> Copyright EasySet24
                </span>
                <span class="flex items-center gap-2">
                    <Icon name="icon-park-outline:mail" size="14" class="text-primary-500" /> Easyset24@Gmail.Com
                </span>
                <span :class="compact ? 'text-body-xxs' : 'text-label-m'">
                    "EasySet24: Seamless Journeys, Unrivalled Travel Wisdom!"
                </span>
                <span class="flex items-center gap-2">
                    <Icon name="icon-park-outline:local-two" size="14" class="text-primary-500" /> 123 Oxford
                    Street,London
                </span>
                <span class="flex items-center gap-2">
                    <Icon name="icon-park-outline:phone-telephone" size="14" class="text-primary-500" /> +44 20 7123
                    4567
                </span>
            </div>
        </div>
    </footer>
</template>