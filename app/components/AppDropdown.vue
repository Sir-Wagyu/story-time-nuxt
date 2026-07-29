<script setup lang="ts">
import type { PropType } from "vue";
defineProps({
   label: {
      type: String,
      required: true,
   },
   options: {
      type: Array as PropType<string[]>,
      required: true,
   },
});

const show = ref(false);
const selectedValue = ref("");
const selectedLabel = ref("");
const dropdownRef = ref<HTMLElement | null>(null);

const selectedOption = (option: string) => {
   selectedValue.value = option;
   selectedLabel.value = option;
   show.value = false;
};

const handleClickOutside = (event: MouseEvent) => {
   if (dropdownRef.value && !event.composedPath().includes(dropdownRef.value)) {
      show.value = false;
   }
};

onMounted(() => {
   document.addEventListener("click", handleClickOutside);
});

onUnmounted(() => {
   document.removeEventListener("click", handleClickOutside);
});

defineEmits(["update:modelValue"]);
</script>

<template>
   <div class="app-dropdown" ref="dropdownRef">
      <p class="app-dropdown__label">{{ label }}</p>
      <button class="app-dropdown__selected-dropdown" @click="show = !show">
         {{ selectedLabel || "placeholder" }}
         <LucideChevronDown :size="24" class="app-dropdown__chevron" :class="{ 'app-dropdown__chevron--open': show }" />
      </button>
      <div v-if="show" class="app-dropdown__options-wrapper">
         <div class="app-dropdown__option" v-for="option in options" :key="option" @click="selectedOption(option)">
            <input :id="option" type="radio" :name="`dropdown-${label}`" :value="option" hidden />

            <!-- penanda jika option yang terpilih -->
            <div v-if="option == selectedValue" class="app-dropdown__option-selected"></div>
            <label :for="option">{{ option }}</label>
         </div>
      </div>
   </div>
</template>

<style scoped lang="scss">
.app-dropdown {
   position: relative;
   width: fit-content;
   display: flex;
   flex-direction: row;
   align-items: center;
   gap: 10px;

   &__label {
      font-size: 24px;
      font-weight: 400;
      color: var(--color-quartz);
   }
   &__selected-dropdown {
      display: flex;
      flex-direction: row;
      justify-content: space-between;
      align-items: center;
      gap: 14px;
      background-color: var(--color-white);
      padding: 30px;
      border-radius: 8px;
      font-size: 24px;
      font-weight: 500;
      line-height: 32px;
      cursor: pointer;
   }
   &__chevron {
      transition: all 0.2s ease-in-out;
      &--open {
         transform: rotate(180deg);
      }
   }

   &__options-wrapper {
      position: absolute;
      background-color: white;
      display: flex;
      flex-direction: column;
      top: 100%;
      right: 0;
      width: fit-content;
      border-radius: 8px;
      min-width: 190px;
   }
   &__option {
      position: relative;
      display: block;
      padding: 16px 20px;
      font-size: 24px;
      font-weight: 500;
      line-height: 32px;
      cursor: pointer;

      &-selected {
         position: absolute;
         width: 3px;
         height: 100%;
         background-color: var(--color-asparagus);
         left: 0;
         top: 0;
      }
   }
}
</style>
