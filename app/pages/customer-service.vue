<script setup lang="ts">
useHead({ title: 'Customer Service' })

const contacts = [
    {
        icon: 'icon-park-outline:phone-telephone',
        title: 'Call Us',
        text: 'For Anything Urgent, You Can Call Us 24/7 At A Local Or International Phone Number.',
    },
    {
        icon: 'icon-park-outline:message',
        title: 'Send Us A Message',
        text: "Contact Our Agents About Your Booking, And We'll Reply As Soon As Possible.",
    },
    {
        icon: 'icon-park-outline:building-one',
        title: 'Contact The Property',
        text: 'For Details About Your Stay, They Usually Know Best.',
    },
]

const helpCenter = [
    { title: 'Tailor-made Customer Service', text: "Tell Us What's Happening And We'll Guide You Through What To Do Next." },
    { title: 'Contact us anytime', text: 'Send Us A Message Or Pick Up The Phone – Our Agents Are Always Available' },
    { title: 'All the important things in one place', text: 'Call Or Message The Property, And See All The Essential Information About Your Stay.' },
]

const placeholder = "If you have a free cancellation booking, you won't pay a cancellation fee. If your booking is no longer free to cancel or is non-refundable, you may incur a cancellation fee. Any cancellation fees are determined by the property. You will pay any additional costs to the property."

const faqs = [
    { q: 'Can I Cancel My Booking?', a: placeholder },
    { q: 'If I Need To Cancel My Booking, Will I Pay A Fee?', a: placeholder },
    { q: "Who's Going To Charge My Credit Card And When?", a: placeholder },
    { q: 'Can I Make Changes To My Booking (I.E. Change Dates)?', a: placeholder },
    { q: "I Can't Find My Confirmation Email. What Should I Do?", a: placeholder },
    { q: 'Can I Make A Reservation Without A Credit Card?', a: placeholder },
    { q: 'Why Was I Charged?', a: placeholder },
    { q: 'How Do I Find Out If Properties Allow Pets?', a: placeholder },
]

const openItems = ref<number[]>([4])
const isOpen = (i: number) => openItems.value.includes(i)
const toggle = (i: number) => {
    openItems.value = isOpen(i)
        ? openItems.value.filter(n => n !== i)
        : [...openItems.value, i]
}
</script>

<template>
    <div>
        <div class="flex flex-col gap-16 py-12">
            <section class="page-container flex flex-col gap-5 md:px-3">
                <div class="flex flex-col gap-1">
                    <h1 class="text-h3">Customer Service</h1>
                    <p class="text-body-s">How Can We Help? We're Available 24 Hours A Day.</p>
                </div>

                <div class="grid gap-4 md:grid-cols-3">
                    <div v-for="c in contacts" :key="c.title"
                        class="flex items-center gap-4 rounded-md bg-white px-5 py-6 shadow-sm md:gap-6 md:px-8 md:py-8">
                        <Icon :name="c.icon" size="32" class="shrink-0" />
                        <div class="flex flex-col gap-2">
                            <h2 class="text-label-m">{{ c.title }}</h2>
                            <p class="text-body-xs">{{ c.text }}</p>
                        </div>
                    </div>
                </div>

                <a href="#help-center"
                    class="self-start rounded-sm bg-primary-500 px-4 py-3 text-button-m text-white hover:bg-primary-600">
                    Go To The Help Center
                </a>
            </section>

            <section id="help-center" class="page-container flex scroll-mt-6 flex-col gap-5">
                <h2 class="text-h3">Our Help Center</h2>
                <div class="flex flex-col gap-5 rounded-md bg-white px-4 py-4">
                    <div v-for="h in helpCenter" :key="h.title" class="flex flex-col gap-2">
                        <h3 class="text-h5">{{ h.title }}</h3>
                        <p class="text-body-s">{{ h.text }}</p>
                    </div>
                </div>
            </section>

            <section class="page-container flex flex-col gap-5">
                <h2 class="text-h3">Frequently Asked Questions</h2>
                <div class="bg-white">
                    <div v-for="(f, i) in faqs" :key="f.q" class="border-b border-gray-200">
                        <button type="button" :id="`faq-btn-${i}`" :aria-expanded="isOpen(i)"
                            :aria-controls="`faq-panel-${i}`"
                            class="flex w-full items-center justify-between gap-4 px-4 py-4 text-left md:px-6 md:py-6 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary-500"
                            @click="toggle(i)">
                            <span class="text-label-m transition-colors" :class="isOpen(i) ? 'text-gray-500' : ''">{{
                                f.q }}</span>
                            <Icon name="icon-park-outline:down" size="18"
                                class="shrink-0 text-gray-400 transition-transform duration-300 motion-reduce:transition-none"
                                :class="isOpen(i) ? 'rotate-180' : ''" />
                        </button>
                        <div :id="`faq-panel-${i}`" role="region" :aria-labelledby="`faq-btn-${i}`"
                            :inert="isOpen(i) ? undefined : true"
                            class="grid transition-[grid-template-rows] duration-300 ease-in-out motion-reduce:transition-none"
                            :class="isOpen(i) ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'">
                            <div class="overflow-hidden transition-opacity duration-300 motion-reduce:transition-none"
                                :class="isOpen(i) ? 'opacity-100' : 'opacity-0'">
                                <p class="px-4 pb-4 text-body-xs md:px-10 md:pb-6">{{ f.a }}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    </div>
</template>