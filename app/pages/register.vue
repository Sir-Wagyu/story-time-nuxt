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
      padding-inline: 62px;
      margin-bottom: 32px;
      &__header {
         font-size: 60px;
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
      width: 790px;
      height: 585px;
      object-fit: contain;
      margin-left: auto;
      margin-right: auto;
   }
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
            margin-bottom: 154px;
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
</style>

<template>
   <div class="container">
      <div class="banner-wrapper">
         <div class="banner-wrapper__container">
            <h1 class="banner-wrapper__container__header">Join the World’s Most-Loved Social Storytelling Platform!</h1>
            <p class="banner-wrapper__container__description">Create an account to explore interesting articles, connect with like-minded people, and share your own stories.</p>
         </div>
         <div>
            <img class="banner-wrapper__img" src="/illustration_register.png" alt="" />
         </div>
      </div>
      <div class="form-wrapper">
         <div class="form-wrapper__container">
            <p class="form-wrapper__container__header">Register</p>
            <form action="" class="form-wrapper__container__form">
               <div class="form-wrapper__container__form__input-wrapper">
                  <AppInputText label="Nama" placeholder="Enter your name" />
                  <AppInputText label="Email" placeholder="Enter your email" />
                  <AppInputPass label="Password" placeholder="Enter your chosen password" />
                  <AppInputPass label="Confirm Password" placeholder="Re-enter your chosen password" />
               </div>
               <div class="form-wrapper__container__form__submit-wrapper">
                  <AppButton label="Register" />
                  <p class="form-wrapper__container__form__submit-wrapper__register-link">
                     Already have an account?
                     <NuxtLink to="/login">Login</NuxtLink>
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
