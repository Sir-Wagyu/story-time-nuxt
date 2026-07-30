<script lang="ts" setup>
const isOpen = ref(false);
</script>

<template>
   <div class="container">
      <div class="container__wrapper">
         <NuxtLink to="/">
            <img src="/logo.png" alt="" />
         </NuxtLink>
         <div class="container__wrapper__actions">
            <BaseButton label="Register" outlined as-link url="/register" />
            <BaseButton label="Login" as-link url="/login" />
            <BaseButton label="Modal" @click="isOpen = true" />
         </div>
      </div>
   </div>

   <UiModal title="Logout" description="Are you sure want to logout?" acceptButton="Logout" :isOpen="isOpen" @cancel="isOpen = false" />
</template>

<style lang="scss" scoped>
.container {
   padding-block: 20px;
   padding-inline: 110px;
   position: fixed;
   left: 0;
   right: 0;
   top: 0;
   z-index: 30;
   background-color: var(--color-white);
   border-bottom: 1px solid var(--color-quartz);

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
