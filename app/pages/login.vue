<style scoped lang="scss">
.login-page {
   display: flex;
   flex-direction: row;
   justify-content: center;
   align-items: center;
   gap: var(--spacing-4);
   width: 100%;
   height: 100%;

   &__form-section {
      flex: 1;
      background: var(--color-white);
      height: 100%;
      display: flex;
      flex-direction: column;
      justify-content: center;
   }
   &__form-container {
      width: 577px;
      margin-inline: auto;
   }
   &__title {
      font-size: 44px;
      font-weight: 700;
      line-height: 54px;
      color: var(--color-raisin);
      margin-bottom: 50px;
   }
   &__form {
   }
   &__inputs {
      display: flex;
      flex-direction: column;
      gap: 24px;
      margin-bottom: 24px;
   }
   &__actions {
      display: flex;
      flex-direction: column;
      gap: 32px;
   }
   &__register-link {
      font-size: 18px;
      line-height: 28px;
      a {
         color: var(--color-asparagus);
         font-weight: 700;
      }
   }
   /* --------- BANNER SECTION --------- */
   &__banner-section {
      flex: 1;
      background: var(--color-isabelline);
      margin: 20px;
      border-radius: var(--radius-md);
      height: calc(100% - 40px);
      display: flex;
      flex-direction: column;
      justify-content: flex-end; // 'end' diganti ke 'flex-end' (best practice standard)
   }
   &__banner-content {
      padding-inline: 127px;
      margin-bottom: 62px;
   }
   &__banner-title {
      font-size: 60px;
      width: 549px;
      font-weight: 700;
      line-height: 74px;
      margin-bottom: 40px;
   }
   &__banner-desc {
      color: var(--color-quartz);
      font-size: 28px;
      line-height: 38px;
   }
   &__banner-img {
      width: 917px;
      height: 600px;
      object-fit: cover;
      margin-inline: auto;
   }
}
</style>

<template>
   <div class="login-page">
      <!-- Bagian Kiri (Form) -->
      <div class="login-page__form-section">
         <div class="login-page__form-container">
            <h1 class="login-page__title">Login</h1>

            <form class="login-page__form">
               <div class="login-page__inputs">
                  <BaseInputText label="Email" placeholder="Enter your email" />
                  <BaseInputPass label="Password" placeholder="Enter your chosen password" />
               </div>

               <div class="login-page__actions">
                  <BaseButton label="Login" />
                  <p class="login-page__register-link">Don’t have an account? <NuxtLink to="/register">Register</NuxtLink></p>
               </div>
            </form>
         </div>
      </div>
      <!-- Bagian Kanan (Banner) -->
      <div class="login-page__banner-section">
         <div class="login-page__banner-content">
            <h2 class="login-page__banner-title">Welcome Back to Story Time!</h2>
            <p class="login-page__banner-desc">Dive back into captivating stories, follow your favorite authors, and continue sharing your own tales.</p>
         </div>
         <img class="login-page__banner-img" src="/illustration_login.png" alt="" />
      </div>
   </div>
</template>

<script setup lang="ts">
definePageMeta({
   layout: "auth",
});
</script>
