<template>
   <div class="home-hero">
      <div class="home-hero__content-wrapper">
         <h1 class="home-hero__title">Welcome to Storytime</h1>
         <p class="home-hero__desc">The world's most-loved social storytelling platform. Story time connects a global community of 90 million readers and writers through the power of story.</p>
      </div>
      <div class="home-hero__search-wrapper">
         <BaseInputText placeholder="Search Story" :isSearch="true" />
      </div>
      <img class="home-hero__img" src="/illustration_hero.png" alt="" />
   </div>
</template>

<style lang="scss" scoped>
.home-hero {
   display: flex;
   flex-direction: column;
   justify-content: center;
   align-items: center;
   gap: 40px;
   width: 1412px;
   padding: 70px 0 0;
   margin: 0 auto;
   margin-top: 100px;

   @media (max-width: 768px) {
      margin-top: 100px;
   }

   @media (max-width: 425px) {
      margin-top: 200px;
   }

   &__content-wrapper {
      display: flex;
      flex-direction: column;
      gap: 30px;
   }

   &__title {
      text-align: center;
      font-size: 60px;
      font-weight: 600;
      line-height: 74px;
      filter: drop-shadow(0px 4px 4px #00000040);
   }

   &__desc {
      text-align: center;
      font-size: 24px;
      font-weight: 400;
      line-height: 32px;
   }

   &__search-wrapper {
      width: 1062px;
   }

   &__img {
      width: 802px;
      height: 396px;
      object-fit: contain;
   }
}
</style>
