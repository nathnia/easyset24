<script setup lang="ts">
const logo = '/images/logo.svg'
const { isLoggedIn } = useAuth()

const tabs = [
    { label: 'Trip', to: '/' },
    { label: '%Deals' },
    { label: 'Hotel', to: '/hotels' },
    { label: 'Flight', to: '/flights' },
    { label: 'Apartment' },
    { label: 'Camper' },
]

const route = useRoute()

const scrolled = ref(false)
const open = ref(false)

const onScroll = () => { scrolled.value = window.scrollY > 4 }
const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') open.value = false }
const onResize = () => { if (window.innerWidth >= 768) open.value = false }

onMounted(() => {
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('keydown', onKey)
    window.addEventListener('resize', onResize)
})
onBeforeUnmount(() => {
    window.removeEventListener('scroll', onScroll)
    window.removeEventListener('keydown', onKey)
    window.removeEventListener('resize', onResize)
    document.body.style.overflow = ''
})

watch(open, (v) => { document.body.style.overflow = v ? 'hidden' : '' })
watch(() => route.fullPath, () => { open.value = false })

const active = computed(() => {
    if (route.path === '/') return 'Trip'
    if (route.path.startsWith('/hotels')) return 'Hotel'
    if (route.path.startsWith('/flights')) return 'Flight'
    return ''
})

const iconBox = 'inline-flex h-6 w-6 shrink-0 items-center justify-center'
const tabBase = 'w-[78px] shrink-0 rounded-full border py-1.5 text-center text-caption-s xl:w-[90px]'
const tabActive = 'border-primary-500 bg-primary-500 text-white'
const tabIdle = 'border-gray-300 bg-white text-gray-400 hover:border-primary-400'
const tabOff = 'cursor-not-allowed border-gray-300 bg-white text-gray-400 opacity-60'
const drawerTab = 'block rounded-full border px-4 py-2 text-caption-s'
const authBase =
    'whitespace-nowrap rounded-sm border border-primary-400 bg-white py-2 text-center text-primary-500 hover:bg-primary-500 hover:text-white'
const authBtn = `${authBase} w-24 text-button-xl lg:w-[120px]`
const authBtnDrawer = `${authBase} flex-1 text-caption-s`
const drawerLink = 'flex items-center gap-3 rounded-sm px-2 py-2.5 text-caption-s text-black hover:bg-gray-100'
</script>

<template>
    <header class="contents">
        <div class="sticky top-0 z-40 bg-background transition-shadow duration-200"
            :class="scrolled ? 'shadow-md' : ''">
            <div class="page-container flex items-center gap-3 py-4 md:gap-4 md:py-5">
                <NuxtLink to="/" class="shrink-0">
                    <img :src="logo" alt="EasySet 24" class="h-9 text-label-m text-primary-500 md:h-11" />
                </NuxtLink>

                <template v-if="!isLoggedIn">
                    <NuxtLink to="/help" aria-label="Help" class="hidden shrink-0 md:block">
                        <Icon name="icon-park-outline:help" size="22" class="text-primary-500" />
                    </NuxtLink>
                    <Icon name="circle-flags:uk" size="24" class="hidden shrink-0 md:block" aria-label="English" />
                </template>

                <div class="relative hidden min-w-0 flex-1 md:mx-2 md:block lg:mx-4 xl:mx-16">
                    <input type="text" placeholder="Search"
                        class="w-full min-w-0 rounded-sm border border-gray-300 bg-white px-4 py-2.5 pr-10 text-caption-s outline-none placeholder:text-gray-400 focus:border-primary-400" />
                    <Icon name="icon-park-outline:search" size="18"
                        class="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" />
                </div>

                <div class="ml-auto flex shrink-0 items-center gap-3 md:ml-0">
                    <div v-if="!isLoggedIn" class="hidden gap-3 md:flex">
                        <NuxtLink to="/login" :class="authBtn">Sign In</NuxtLink>
                        <NuxtLink to="/register" :class="authBtn">Register</NuxtLink>
                    </div>

                    <template v-else>
                        <div class="hidden items-center gap-3 md:flex">
                            <span :class="iconBox">
                                <Icon name="circle-flags:uk" size="18" aria-label="English" />
                            </span>
                            <span :class="iconBox">
                                <Icon name="icon-park-outline:dollar" size="20" class="text-primary-500"
                                    aria-label="Currency" />
                            </span>
                            <NuxtLink to="/help" aria-label="Help" :class="iconBox">
                                <Icon name="icon-park-outline:help" size="20" class="text-primary-500" />
                            </NuxtLink>
                            <NuxtLink to="/favourites" aria-label="Favourites" :class="iconBox">
                                <Icon name="icon-park-outline:like" size="20" class="text-primary-500" />
                            </NuxtLink>
                            <NuxtLink to="/customer-service" aria-label="Customer service" :class="iconBox">
                                <Icon name="icon-park-outline:phone-call" size="20" class="text-primary-500" />
                            </NuxtLink>
                        </div>
                        <AccountMenu />
                    </template>

                    <button type="button" aria-label="Open menu" :aria-expanded="open"
                        class="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-gray-300 bg-white md:hidden"
                        @click="open = true">
                        <Icon name="icon-park-outline:hamburger-button" size="22" class="text-primary-500" />
                    </button>
                </div>
            </div>
        </div>

        <nav
            class="page-container hidden justify-center gap-3 pb-7 md:flex">
            <template v-for="tab in tabs" :key="tab.label">
                <NuxtLink v-if="tab.to" :to="tab.to"
                    :class="[tabBase, active === tab.label ? tabActive : tabIdle]">
                    {{ tab.label }}
                </NuxtLink>
                <span v-else :class="[tabBase, active === tab.label ? tabActive : tabOff]">
                    {{ tab.label }}
                </span>
            </template>
        </nav>

        <Teleport to="body">
            <div class="fixed inset-0 z-50 md:hidden" :class="open ? '' : 'pointer-events-none'"
                :aria-hidden="!open">
                <div class="absolute inset-0 bg-black/50 transition-opacity duration-300"
                    :class="open ? 'opacity-100' : 'opacity-0'" @click="open = false" />

                <aside
                    class="absolute inset-y-0 right-0 flex w-72 max-w-[85vw] flex-col gap-5 overflow-y-auto bg-white p-4 shadow-xl transition-transform duration-300 ease-in-out"
                    :class="open ? 'translate-x-0' : 'translate-x-full'">
                    <div class="flex items-center justify-between">
                        <NuxtLink to="/" class="shrink-0">
                            <img :src="logo" alt="EasySet 24" class="h-9" />
                        </NuxtLink>
                        <button type="button" aria-label="Close menu"
                            class="inline-flex h-10 w-10 items-center justify-center rounded-sm hover:bg-gray-100"
                            @click="open = false">
                            <Icon name="icon-park-outline:close" size="22" class="text-primary-500" />
                        </button>
                    </div>

                    <div class="relative">
                        <input type="text" placeholder="Search"
                            class="w-full rounded-sm border border-gray-300 bg-white px-4 py-2.5 pr-10 text-caption-s outline-none placeholder:text-gray-400 focus:border-primary-400" />
                        <Icon name="icon-park-outline:search" size="18"
                            class="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" />
                    </div>

                    <nav class="flex flex-col gap-2">
                        <template v-for="tab in tabs" :key="tab.label">
                            <NuxtLink v-if="tab.to" :to="tab.to"
                                :class="[drawerTab, active === tab.label ? tabActive : tabIdle]">
                                {{ tab.label }}
                            </NuxtLink>
                            <span v-else :class="[drawerTab, tabOff]">{{ tab.label }}</span>
                        </template>
                    </nav>

                    <div class="flex flex-col border-t border-gray-300 pt-3">
                        <NuxtLink to="/help" :class="drawerLink">
                            <Icon name="icon-park-outline:help" size="20" class="text-primary-500" />
                            Help
                        </NuxtLink>
                        <template v-if="isLoggedIn">
                            <NuxtLink to="/favourites" :class="drawerLink">
                                <Icon name="icon-park-outline:like" size="20" class="text-primary-500" />
                                Favourites
                            </NuxtLink>
                            <NuxtLink to="/customer-service" :class="drawerLink">
                                <Icon name="icon-park-outline:phone-call" size="20" class="text-primary-500" />
                                Customer Service
                            </NuxtLink>
                            <span :class="drawerLink">
                                <Icon name="icon-park-outline:dollar" size="20" class="text-primary-500" />
                                Currency
                            </span>
                        </template>
                        <span :class="drawerLink">
                            <Icon name="circle-flags:uk" size="20" />
                            English
                        </span>
                    </div>

                    <div v-if="!isLoggedIn" class="mt-auto flex gap-3">
                        <NuxtLink to="/login" :class="authBtnDrawer">Sign In</NuxtLink>
                        <NuxtLink to="/register" :class="authBtnDrawer">Register</NuxtLink>
                    </div>
                </aside>
            </div>
        </Teleport>
    </header>
</template>