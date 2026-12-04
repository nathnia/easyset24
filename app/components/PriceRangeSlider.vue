<script setup lang="ts">
const props = defineProps<{ limit: number }>()
const min = defineModel<number>('min', { required: true })
const max = defineModel<number>('max', { required: true })

const minText = ref('')
const maxText = ref('')

watch(min, (v) => {
    if (v > max.value) min.value = max.value
    minText.value = String(min.value)
})
watch(max, (v) => {
    if (v < min.value) max.value = min.value
    maxText.value = String(max.value)
})

const clamp = (n: number, a: number, b: number) => Math.min(Math.max(n, a), b)
function setMin(e: Event) {
    const n = Number((e.target as HTMLInputElement).value)
    if (!Number.isNaN(n)) min.value = clamp(n, 0, max.value)
    minText.value = String(min.value)
}
function setMax(e: Event) {
    const n = Number((e.target as HTMLInputElement).value)
    if (!Number.isNaN(n)) max.value = clamp(n, min.value, props.limit)
    maxText.value = String(max.value)
}

const fillStyle = computed(() => ({
    left: `${(min.value / props.limit) * 100}%`,
    width: `${((max.value - min.value) / props.limit) * 100}%`,
}))
</script>

<template>
    <div>
        <div class="relative mt-3 h-6 w-full">
            <div class="pointer-events-none absolute inset-x-2.75 top-1/2 h-1 -translate-y-1/2 rounded-full bg-gray-400">
                <div class="absolute h-full bg-primary-500" :style="fillStyle" />
            </div>
            <input v-model.number="min" type="range" min="0" :max="limit" step="5" aria-label="Minimum price"
                class="range-input range-min" :style="{ zIndex: min > limit / 2 ? 5 : 3 }" />
            <input v-model.number="max" type="range" min="0" :max="limit" step="5" aria-label="Maximum price"
                class="range-input range-max" style="z-index: 4" />
        </div>

        <div class="mt-3 grid grid-cols-2 gap-3">
            <label
                class="flex items-center justify-between rounded-sm border border-gray-400 px-3 py-2 text-gray-400 focus-within:border-primary-500">
                <input :value="minText" type="number" min="0" placeholder="Min Price"
                    class="w-full bg-transparent text-body-s text-black outline-none placeholder:text-gray-400"
                    @change="setMin" />
                <Icon name="icon-park-outline:dollar" size="18" class="shrink-0" />
            </label>
            <label
                class="flex items-center justify-between rounded-sm border border-gray-400 px-3 py-2 text-gray-400 focus-within:border-primary-500">
                <input :value="maxText" type="number" min="0" placeholder="Max Price"
                    class="w-full bg-transparent text-body-s text-black outline-none placeholder:text-gray-400"
                    @change="setMax" />
                <Icon name="icon-park-outline:dollar" size="18" class="shrink-0" />
            </label>
        </div>
    </div>
</template>

<style scoped>
.range-input {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    margin: 0;
    background: transparent;
    appearance: none;
    -webkit-appearance: none;
    pointer-events: none;
}

.range-input::-webkit-slider-runnable-track {
    height: 24px;
    background: transparent;
}

.range-input::-moz-range-track {
    height: 24px;
    background: transparent;
}

.range-input::-webkit-slider-thumb {
    -webkit-appearance: none;
    appearance: none;
    pointer-events: auto;
    width: 22px;
    height: 22px;
    margin-top: 1px;
    border-radius: 9999px;
    cursor: pointer;
    transition: box-shadow 0.15s;
}

.range-input::-moz-range-thumb {
    pointer-events: auto;
    width: 18px;
    height: 18px;
    border-radius: 9999px;
    cursor: pointer;
    transition: box-shadow 0.15s;
}

.range-min::-webkit-slider-thumb {
    background: #efefef;
    border: 2px solid #07689f;
}

.range-min::-moz-range-thumb {
    background: #efefef;
    border: 2px solid #07689f;
}

.range-max::-webkit-slider-thumb {
    background: #07689f;
    border: 2px solid #07689f;
}

.range-max::-moz-range-thumb {
    background: #07689f;
    border: 2px solid #07689f;
}

.range-input:hover::-webkit-slider-thumb,
.range-input:active::-webkit-slider-thumb,
.range-input:focus-visible::-webkit-slider-thumb {
    box-shadow: 0 0 0 12px rgba(7, 104, 159, 0.18);
}

.range-input:hover::-moz-range-thumb,
.range-input:active::-moz-range-thumb,
.range-input:focus-visible::-moz-range-thumb {
    box-shadow: 0 0 0 12px rgba(7, 104, 159, 0.18);
}
</style>