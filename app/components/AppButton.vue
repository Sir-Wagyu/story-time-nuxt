<script lang="ts" setup>
const NuxtLink = resolveComponent('NuxtLink');

defineProps({
   label: String,
   outlined: Boolean,
   disabled: Boolean,
   asLink: {
      type: Boolean,
      default: false,
   },
   url:String,
});
</script>

<template>
   <component
      :is="asLink ? NuxtLink : 'button'"
      :to="url"
      class="app-button"
      :class="{ 'app-button--outlined': outlined }"
      :disabled="!asLink && disabled"
   >
      {{ label }}
   </component>
</template>

<style scoped lang="scss">
.app-button {
   font-size: 24px;
   font-weight: 500;
   padding-inline: 30px;
   padding-block: 14px;
   background-color: var(--color-asparagus);
   border-radius: var(--radius-md);
   border: none;
   color: var(--color-white);
   cursor: pointer;
   width: fit-content;
   transition: all 0.2s ease-in-out;
   white-space: nowrap;

   &:hover {
      background-color: var(--color-kombu);
   }

   &:active {
      background-color: var(--color-kombu);
      scale: 0.95;
   }

   &:disabled {
      background-color: var(--color-moss);
   }
}

.app-button--outlined {
   background-color: transparent;
   border: 2px solid var(--color-asparagus);
   color: var(--color-asparagus);

   transition: all 0.2s ease-in-out;

   &:hover {
      background-color: transparent;
      border-color: var(--color-raisin);
      color: var(--color-raisin);
   }

   &:active {
      background-color: transparent;
      scale: 0.95;
      border-color: var(--color-raisin);
      color: var(--color-raisin);
   }

   &:disabled {
      background-color: transparent;
      border-color: var(--color-chinese-silver);
      color: var(--color-chinese-silver);
      cursor: not-allowed;
   }
}
</style>
