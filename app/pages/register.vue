<style scoped lang="scss">
.register-page {
   display: flex;
   flex-direction: row;
   justify-content: center;
   align-items: center;
   gap: var(--spacing-4);
   width: 100%;
   height: 100%;

   /* --------- BANNER SECTION --------- */
   &__banner-section {
      flex: 1;
      background: var(--color-isabelline);
      margin: 20px;
      border-radius: var(--radius-md);
      height: calc(100% - 40px);
      display: flex;
      flex-direction: column;
      justify-content: flex-end;
   }

   &__banner-content {
      padding-inline: 62px;
      margin-bottom: 32px;
   }

   &__banner-title {
      font-size: 60px;
      font-weight: 700;
      line-height: 74px;
      margin-bottom: 40px;
   }

   &__banner-desc {
      color: var(--color-quartz);
      font-size: 28px;
      line-height: 38px;
      font-weight: 400;
   }

   &__banner-img {
      width: 790px;
      height: 585px;
      object-fit: contain;
      margin-inline: auto;
   }

   /* --------- FORM SECTION --------- */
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



   &__inputs {
      display: flex;
      flex-direction: column;
      gap: 24px;
      margin-bottom: 154px;
   }

   &__actions {
      display: flex;
      flex-direction: column;
      gap: 32px;
   }

   &__login-link {
      font-size: 18px;
      line-height: 28px;

      a {
         color: var(--color-asparagus);
         font-weight: 700;
      }
   }
}
</style>

<template>
   <div class="register-page">
      <!-- Bagian Kiri (Banner) -->
      <div class="register-page__banner-section">
         <div class="register-page__banner-content">
            <h1 class="register-page__banner-title">Join the World’s Most-Loved Social Storytelling Platform!</h1>
            <p class="register-page__banner-desc">Create an account to explore interesting articles, connect with like-minded people, and share your own stories.</p>
         </div>
         <img class="register-page__banner-img" src="/illustration_register.png" alt="" />
      </div>

      <!-- Bagian Kanan (Form) -->
      <div class="register-page__form-section">
         <div class="register-page__form-container">
            <h1 class="register-page__title">Register</h1>

            <form class="register-page__form">
               <div class="register-page__inputs">
                  <BaseInputText label="Nama" placeholder="Enter your name" />
                  <BaseInputText label="Email" placeholder="Enter your email" />
                  <BaseInputPass label="Password" placeholder="Enter your chosen password" />
                  <BaseInputPass label="Confirm Password" placeholder="Re-enter your chosen password" />
               </div>

               <div class="register-page__actions">
                  <BaseButton label="Register" />
                  <p class="register-page__login-link">
                     Already have an account? <NuxtLink to="/login">Login</NuxtLink>
                  </p>
               </div>
            </form>
         </div>
      </div>
   </div>
</template>

<script setup lang="ts">
definePageMeta({
   layout: "auth",
});
</script>
