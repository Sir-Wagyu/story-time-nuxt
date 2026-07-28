<style scoped lang="scss">
.container {
   display: flex;
   flex-direction: row;
   justify-content: center;
   align-items: center;
   gap: var(--spacing-4);
   width: 100%;
   height: 100%;
}

.form-wrapper {
   flex: 1;
   background: var(--color-white);
   height: 100%;
   width: 100%;
   display: flex;
   flex-direction: column;
   justify-content: center;
   margin-inline: auto;

   &__container {
      width: 577px;
      margin-inline: auto;

      &__header {
         font-size: 44px;
         font-weight: 700;
         line-height: 54px;
         color: var(--color-raisin);
         margin-bottom: 50px;
      }

      &__form {
         &__input-wrapper {
            display: flex;
            flex-direction: column;
            gap: 24px;
            margin-bottom: 24px;
         }

         &__submit-wrapper {
            display: flex;
            flex-direction: column;
            gap: 32px;

            &__register-link {
               font-size: 18px;
               line-height: 28px;

               a {
                  color: var(--color-asparagus);
                  font-weight: 700;
                  cursor: pointer;
               }
            }
         }
      }
   }
}

.banner-wrapper {
   flex: 1;
   background: var(--color-isabelline);
   margin: 20px;
   border-radius: var(--radius-md);
   height: calc(100% - 40px);
   display: flex;
   flex-direction: column;
   justify-content: end;

   &__container {
      padding-inline: 127px;
      margin-bottom: 62px;
      &__header {
         font-size: 60px;
         width: 549px;
         font-weight: 700;
         line-height: 74px;
         margin-bottom: 40px;
      }
      &__description {
         color: var(--color-quartz);
         font-size: 28px;
         line-height: 38px;
         font-weight: 400;
      }
   }

   &__img {
      width: 917px;
      height: 600px;
      object-fit: cover;
      margin-left: auto;
      margin-right: auto;
   }
}
</style>

<template>
   <div class="container">
      <div class="form-wrapper">
         <div class="form-wrapper__container">
            <p class="form-wrapper__container__header">Login</p>
            <form action="" class="form-wrapper__container__form">
               <div class="form-wrapper__container__form__input-wrapper">
                  <AppInputText label="Email" placeholder="Enter your email" />
                  <AppInputPass label="Password" placeholder="Enter your chosen password" />
               </div>
               <div class="form-wrapper__container__form__submit-wrapper">
                  <AppButton label="Login" />
                  <p class="form-wrapper__container__form__submit-wrapper__register-link">
                     Don’t have an account?
                     <NuxtLink to="/register">Register</NuxtLink>
                  </p>
               </div>
            </form>
         </div>
      </div>
      <div class="banner-wrapper">
         <div class="banner-wrapper__container">
            <h1 class="banner-wrapper__container__header">Welcome Back to Story Time!</h1>
            <p class="banner-wrapper__container__description">Dive back into captivating stories, follow your favorite authors, and continue sharing your own tales.</p>
         </div>
         <div>
            <img class="banner-wrapper__img" src="/illustration_login.png" alt="" />
         </div>
      </div>
   </div>
</template>

<script setup lang="ts">
definePageMeta({
   layout: "auth",
});
</script>
