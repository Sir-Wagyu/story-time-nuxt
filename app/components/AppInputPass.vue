<style scoped lang="scss">
.app-input {
   display: flex;
   flex-direction: column;
   gap: 10px;
   width: 100%;
   &__label {
      font-size: 18px;
      font-weight: 400;
      color: var(--color-kombu);
      padding-bottom: 20px;
   }
   &__wrapper {
      position: relative;
   }
   &__field {
      width: 100%;
      border: 2px solid var(--color-chinese-silver);
      padding: 24px 30px;
      font-size: 18px;
      border-radius: var(--radius-md);
      &::placeholder {
         font-size: 18px;
      }
   }
   &__icon {
      position: absolute;
      right: 20px;
      top: 50%;
      transform: translateY(-50%);
      color: var(--color-raisin);
      cursor: pointer;
   }
}
</style>

<template>
   <div class="app-input">
      <label class="app-input__label">{{ label }}</label>

      <div class="app-input__wrapper">
         <input class="app-input__field" :type="showPassword ? 'text' : 'password'" :placeholder="placeholder" />

         <LucideEyeOff class="app-input__icon" v-if="showPassword" @click="showPassword = false" :size="24" />
         <LucideEye class="app-input__icon" v-else @click="showPassword = true" :size="24" />
      </div>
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

const showPassword = ref(false);
</script>
