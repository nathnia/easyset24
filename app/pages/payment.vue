<script setup lang="ts">
definePageMeta({ layout: 'checkout' })
useHead({ title: 'Payment' })

const form = reactive({
    name: '',
    number: '',
    expiry: '',
})

const methods = [
    { name: 'Visa', icon: 'logos:visa' },
    { name: 'American Express', icon: 'logos:amex' },
    { name: 'Mastercard', icon: 'logos:mastercard' },
    { name: 'PayPal', icon: 'logos:paypal' },
]
</script>

<template>
    <div class="bg-background py-8">
        <div class="page-container grid grid-cols-1 gap-6 lg:grid-cols-[280px_1fr]">
            <ProfileSidebar />

            <section class="rounded-md bg-white p-6 lg:p-8">
                <div class="flex items-start justify-between gap-4">
                    <div>
                        <h1 class="text-h6 text-black">Payment</h1>
                        <p class="mt-3 text-body-xs text-gray-500">
                            Securely Add Or Remove Payment Methods To Make It Easier When You Book.
                        </p>
                    </div>
                    <button type="button"
                        class="text-body-xs text-primary-500 transition-colors hover:text-primary-600">
                        Edit
                    </button>
                </div>

                <h2 class="mt-10 text-h6 text-black">Payment Methods</h2>

                <ul class="mt-4 flex flex-wrap gap-4">
                    <li v-for="method in methods" :key="method.name" class="flex h-6 w-18 shrink-0 items-center justify-center rounded-[2px] border border-gray-300 bg-gray-100">
                        <Icon :name="method.icon" mode="svg" :aria-label="method.name"
                            class="h-3.5 w-auto max-w-12" />
                    </li>
                </ul>

                <div class="mt-8 flex w-full max-w-84.25 flex-col gap-6">
                    <label class="flex w-full flex-col gap-1.5">
                        <span class="text-caption-s text-black">
                            Name On The Card<span class="text-error-light">*</span>
                        </span>
                        <input v-model="form.name" type="text" autocomplete="cc-name"
                            class="block h-10 w-full rounded-[2px] border border-gray-300 bg-white px-4 text-caption-s outline-none transition-colors focus:border-primary-500" />
                    </label>

                    <label class="flex w-full flex-col gap-1.5">
                        <span class="text-caption-s text-black">
                            Card Number<span class="text-error-light">*</span>
                        </span>
                        <input v-model="form.number" type="text" inputmode="numeric" autocomplete="cc-number"
                            class="block h-10 w-full rounded-[2px] border border-gray-300 bg-white px-4 text-caption-s outline-none transition-colors focus:border-primary-500" />
                    </label>

                    <label class="flex w-34.5 flex-col gap-1.5">
                        <span class="text-caption-s text-black">
                            Exp Date<span class="text-error-light">*</span>
                        </span>
                        <input v-model="form.expiry" type="text" inputmode="numeric" autocomplete="cc-exp"
                            placeholder="MM/YY"
                            class="block h-10 w-34.5 rounded-[2px] border border-gray-300 bg-white px-6 text-caption-s outline-none transition-colors placeholder:text-gray-400 focus:border-primary-500" />
                    </label>
                </div>
            </section>
        </div>
    </div>
</template>