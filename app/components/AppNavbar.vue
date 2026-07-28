<style lang="scss" scoped>
.container {
   padding-block: 20px;
   padding-inline: 110px;

   &__wrapper {
      display: flex;
      flex-direction: row;
      justify-content: space-between;
      align-items: center;
   }

   &__wrapper__actions {
      display: flex;
      flex-direction: row;
      gap: 10px;
   }
}
</style>

<template>
   <div class="container">
      <div class="container__wrapper">
         <img src="/logo.png" alt="" />
         <div class="container__wrapper__actions">
            <AppButton label="Register" outlined />
            <AppButton label="Login" />
         </div>
      </div>
   </div>
</template>

<script lang="ts" setup>
import AppButton from "./AppButton.vue";
</script>
