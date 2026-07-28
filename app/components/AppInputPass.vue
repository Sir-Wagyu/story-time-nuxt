<style scoped lang="scss">
.app-input {
   display: flex;
   flex-direction: column;
   gap: 10px;
   width: 100%;

   label {
      font-size: 18px;
      font-weight: 400;
      line-height: 24px;
      color: var(--color-kombu);
      padding-bottom: 20px;
   }

   .input-wrapper {
      position: relative;

      input {
         width: 100%;
         border: 2px solid var(--color-chinese-silver);
         padding: 24px 30px;
         font-size: 18px;
         border-radius: var(--radius-md);

         &::placeholder {
            font-size: 18px;
         }
      }

      svg {
         position: absolute;
         right: 20px;
         top: 50%;
         transform: translateY(-50%);
         color: var(--color-raisin);
         cursor: pointer; /* Agar user tahu icon ini bisa diklik */
      }
   }
}
</style>

<template>
   <div class="app-input">
      <label for="">{{ label }}</label>
      <div class="input-wrapper">
         <input :type="showPassword ? 'text' : 'password'" :placeholder="placeholder" />
         <LucideEyeOff v-if="showPassword" @click="showPassword = false" :size="24" />
         <LucideEye v-else @click="showPassword = true" :size="24" />
      </div>
   </div>
</template>

<script lang="tsx" setup>
defineProps({
   label: String,
   placeholder: String,
   type: {
      type: String,
      default: "text",
   },
});

const showPassword = useState("password", () => false);
</script>
