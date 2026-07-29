<script setup lang="ts">
import type { PropType } from "vue";
const show = ref(false);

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

defineEmits(["update:modelValue"]);
</script>

<template>
   <div class="app-dropdown">
      <p class="app-dropdown__label">{{ label }}</p>
      <button class="app-dropdown__selected-dropdown" @click="show = !show">
         <!-- should be selected items -->
         <p>Selected Option</p>
         <LucideChevronDown :size="24" />
      </button>
      <div v-if="show" class="app-dropdown__options-wrapper">
         <div class="app-dropdown__option" v-for="option in options" :key="option">
            <input :id="option" type="radio" :name="`dropdown-${label}`" :value="option" hidden />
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
      display: block;
      padding: 16px 20px;
      font-size: 24px;
      font-weight: 500;
      line-height: 32px;
      cursor: pointer;
   }
}
</style>
