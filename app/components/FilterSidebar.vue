<script setup lang="ts">
type FilterGroup = { key: string; title: string; type: string; options: string[]; more?: string }

withDefaults(defineProps<{
    groups?: FilterGroup[]
    selected: Record<string, any>
    active?: boolean
    heading?: boolean
}>(), { groups: () => [], active: false, heading: true })

const emit = defineEmits<{ clear: []; more: [key: string] }>()

const open = ref(false)
</script>

<template>
    <aside
        class="sticky top-17 z-30 max-h-[calc(100dvh-5.5rem)] overflow-y-auto bg-background py-2 md:top-21 lg:top-24 lg:z-auto lg:-mx-3 lg:max-h-[calc(100vh-7rem)] lg:self-start lg:bg-transparent lg:px-3 lg:pb-4 lg:pt-0 lg:scrollbar-thin">
        <button type="button" :aria-expanded="open"
            class="flex w-full items-center justify-between rounded-sm border border-gray-300 bg-white px-4 py-3 text-label-m lg:hidden"
            @click="open = !open">
            Filter By
            <Icon :name="open ? 'icon-park-outline:up' : 'icon-park-outline:down'" size="18" />
        </button>
        <div :class="open ? 'mt-4' : 'hidden lg:block'">
            <div v-if="heading || active" class="flex items-baseline justify-between">
                <h2 v-if="heading" class="hidden text-h4 text-gray-500 lg:block">Filter By</h2>
                <button v-if="active" type="button" class="ml-auto text-body-xxs text-primary-500 underline"
                    @click="emit('clear')">Clear all</button>
            </div>

            <slot name="top" />

            <div v-for="g in groups" :key="g.key" class="mt-6">
                <h3 class="text-label-m">{{ g.title }}</h3>
                <ul class="mt-2 space-y-2">
                    <li v-for="o in g.options" :key="o">
                        <label class="flex cursor-pointer items-center gap-2 text-body-xs text-gray-500">
                            <input v-if="g.type === 'check'" v-model="selected[g.key]" type="checkbox" :value="o"
                                class="filter-check" />
                            <input v-else v-model="selected[g.key]" type="radio" :value="o"
                                class="h-4 w-4 accent-primary-500" />
                            {{ o }}
                        </label>
                    </li>
                </ul>
                <button v-if="g.more" type="button" class="mt-1 flex items-center gap-1 text-body-xxs text-primary-500"
                    @click="emit('more', g.key)">
                    {{ g.more }}
                    <Icon :name="g.more === 'Show Less' ? 'icon-park-outline:up' : 'icon-park-outline:down'" size="12" />
                </button>
            </div>

            <slot name="bottom" />
        </div>
    </aside>
</template>

<style>
.filter-check {
    appearance: none;
    -webkit-appearance: none;
    flex-shrink: 0;
    width: 20px;
    height: 20px;
    margin: 0;
    cursor: pointer;
    background-color: #fff;
    border: 1px solid #d9d9d9;
    border-radius: 4px;
    background-repeat: no-repeat;
    background-position: center;
    background-size: 70%;
    transition: border-color 0.15s;
}

.filter-check:checked {
    border-color: #07689f;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%2307689f' stroke-width='3.2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M4 12.5l5 5L20 6.5'/%3E%3C/svg%3E");
}

.filter-check:focus-visible {
    outline: 2px solid rgba(7, 104, 159, 0.35);
    outline-offset: 2px;
}
</style>