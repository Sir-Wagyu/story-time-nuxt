<template>
   <div class="auth-layout">
      <NuxtLink to="/">
         <img class="auth-layout__img" src="/logo.png" alt="" />
      </NuxtLink>
      <slot />
   </div>
</template>

<style lang="scss" scoped>
.auth-layout {
   position: relative;
   height: 100dvh;
   display: flex;
   align-items: center;
   justify-content: center;
   background-color: var(--color-white);

   &__img {
      position: absolute;
      top: 50px;
      left: 78px;
   }
}
</style>
