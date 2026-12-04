<script setup lang="ts">
const route = useRoute()
const nav = ref<HTMLElement | null>(null)

onMounted(() => {
    nav.value?.querySelector<HTMLElement>('[aria-current="page"]')?.scrollIntoView({ inline: 'center', block: 'nearest' })
})

const user = {
    name: 'Anna',
    email: 'Annacarlinna@Gmail.Com',
}

const menus = [
    { label: 'Profile', icon: 'icon-park-outline:user', to: '/profile' },
    { label: 'My Bookings', icon: 'icon-park-outline:list-checkbox', to: '/profile/bookings' },
    { label: 'Preferences', icon: 'icon-park-outline:list-checkbox', to: '/preferences' },
    { label: 'Payment', icon: 'icon-park-outline:wallet', to: '/payment' },
    { label: 'Help', icon: 'icon-park-outline:help', to: '/help' },
    { label: 'Setting', icon: 'icon-park-outline:setting', to: '/setting' },
]

const isActive = (to: string) =>
    to === '/profile' ? route.path === '/profile' : route.path.startsWith(to)
</script>

<template>
    <aside class="flex flex-col gap-3">
        <div class="rounded-md bg-white p-4">
            <p class="text-label-m text-black">Hi, {{ user.name }}</p>
            <p class="text-caption-s text-gray-500">{{ user.email }}</p>
            <p class="mt-4 hidden text-caption-s text-gray-500 lg:block">
                Manage your profile, rewards, and preferences for all our brands in one place.
            </p>
        </div>

        <nav ref="nav" class="flex gap-2 overflow-x-auto scrollbar-none lg:flex-col lg:overflow-visible [&::-webkit-scrollbar]:hidden">
            <NuxtLink v-for="menu in menus" :key="menu.label" :to="menu.to"
                class="flex shrink-0 items-center gap-3 whitespace-nowrap rounded-md bg-white px-4 py-3 text-body-xs transition-colors hover:bg-gray-100 lg:w-full"
                :class="isActive(menu.to) ? 'text-primary-500' : 'text-black'">
                <Icon :name="menu.icon" size="16" />
                <span class="flex-1 text-left">{{ menu.label }}</span>
                <Icon name="icon-park-outline:right" size="14" class="max-lg:hidden"
                    :class="isActive(menu.to) ? 'text-primary-500' : 'text-gray-500'" />
            </NuxtLink>
        </nav>

        <NuxtLink to="/login"
            class="rounded-md bg-white px-4 py-3 text-left text-body-xs font-semibold! text-primary-500 transition-colors hover:bg-gray-100">
            Sign Out
        </NuxtLink>
    </aside>
</template>