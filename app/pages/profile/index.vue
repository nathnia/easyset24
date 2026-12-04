<script setup lang="ts">
definePageMeta({ layout: 'checkout' })
useHead({ title: 'Profile' })

const basicInfo = [
    { label: 'Full Name', value: 'Anna Carolina' },
    { label: 'Date Of Birth', value: '' },
    { label: 'Bio', value: '' },
    { label: 'Disability', value: 'None' },
    { label: 'Accessibility Needs', value: '' },
    { label: 'Gender', value: '' },
]

const contact = [
    { label: 'Mobile Number', value: '' },
    { label: 'Email', value: 'Annacarolina@Gmail.Com' },
    { label: 'Emergency Contact', value: '' },
    { label: 'Address', value: '' },
]
</script>

<template>
    <div class="bg-background py-4 lg:py-8">
        <div class="page-container grid grid-cols-1 gap-6 lg:grid-cols-[280px_1fr]">
            <ProfileSidebar />

            <section class="rounded-md bg-white p-4 sm:p-6 lg:p-8">
                <div class="flex items-start justify-between gap-3 sm:gap-4">
                    <div>
                        <h2 class="text-h6 text-black">Basic Information</h2>
                        <p class="mt-3 text-body-xs text-gray-500">
                            Make Sure This Information Matches Your Travel ID, Like Your Passport Or License.
                        </p>
                    </div>
                    <NuxtLink to="/profile/basic-information"
                        class="shrink-0 py-1 text-body-xs text-primary-500 transition-colors hover:text-primary-600">
                        Edit
                    </NuxtLink>
                </div>

                <dl class="mt-5 grid grid-cols-2 gap-x-4 gap-y-5 sm:mt-6 sm:grid-cols-3 sm:gap-x-6 sm:gap-y-6">
                    <div v-for="item in basicInfo" :key="item.label">
                        <dt class="text-caption-s font-semibold! text-black">{{ item.label }}</dt>
                        <dd class="mt-1 break-words text-caption-s" :class="item.value ? 'text-black' : 'text-gray-500'">
                            {{ item.value || 'Not Provided' }}
                        </dd>
                    </div>
                </dl>

                <div class="mt-8 flex items-start justify-between gap-3 sm:gap-4 lg:mt-10">
                    <div>
                        <h2 class="text-h6 text-black">Contact</h2>
                        <p class="mt-3 text-body-xs text-gray-500">
                            Receive Account Activity Alerts And Trip Updates By Sharing This Information.
                        </p>
                    </div>
                    <button type="button"
                        class="shrink-0 py-1 text-body-xs text-primary-500 transition-colors hover:text-primary-600">
                        Edit
                    </button>
                </div>

                <dl class="mt-5 grid grid-cols-1 gap-x-4 gap-y-5 sm:mt-6 sm:grid-cols-2 sm:gap-x-6 sm:gap-y-6">
                    <div v-for="item in contact" :key="item.label">
                        <dt class="text-caption-s font-semibold! text-black">{{ item.label }}</dt>
                        <dd class="mt-1 break-words text-caption-s" :class="item.value ? 'text-black' : 'text-gray-500'">
                            {{ item.value || 'Not Provided' }}
                        </dd>
                    </div>
                </dl>
            </section>
        </div>
    </div>
</template>