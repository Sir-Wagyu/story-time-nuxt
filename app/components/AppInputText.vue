<style scoped lang="scss">
.app-input {
   display: flex;
   flex-direction: column;
   gap: 10px;
   width: 100%;
   position: relative;

   &__label {
      font-size: 18px;
      font-weight: 400;
      line-height: 24px;
      color: var(--color-kombu);
      padding-bottom: 20px;
   }

   &__input {
      width: 100%;
      border: 2px solid var(--color-chinese-silver);
      padding: 24px 30px;
      font-size: 18px;
      border-radius: var(--radius-md);
   }

   &__icon {
      position: absolute;
      top: 50%;
      right: 20px;
      transform: translateY(-50%);
      color: var(--color-raisin);
   }
}
</style>

<template>
   <div class="app-input">
      <label v-if="!isSearch" for="" class="app-input__label">{{ label }}</label>
      <input type="text" :placeholder="placeholder" class="app-input__input" />

      <LucideSearch v-if="isSearch" class="app-input__icon" :size="24" />
   </div>
</template>

<script lang="ts" setup>
defineProps({
   label: String,
   isSearch: {
      type: Boolean,
      default: false,
   },
   placeholder: String,
   type: {
      type: String,
      default: "text",
   },
});
</script>
