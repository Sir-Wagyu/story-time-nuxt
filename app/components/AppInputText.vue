<style scoped lang="scss">
.app-input {
   display: flex;
   flex-direction: column;
   gap: 10px;
   width: 100%;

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
}
</style>

<template>
   <div class="app-input">
      <label for="" class="app-input__label">{{ label }}</label>
      <input type="text" :placeholder="placeholder" class="app-input__input" />
   </div>
</template>

<script lang="ts" setup>
defineProps({
   label: String,
   placeholder: String,
   type: {
      type: String,
      default: "text",
   },
});
</script>
