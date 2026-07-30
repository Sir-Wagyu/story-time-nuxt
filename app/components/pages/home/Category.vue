<template>
   <div class="home-category">
      <div class="home-category__header-wrapper">
         <h2 class="home-category__header-title">Category</h2>
      </div>
      <div class="home-category__slider-wrapper">
         <ClientOnly>
            <swiper-container :slides-per-view="'auto'" :space-between="30">
               <!-- Looping dummy data untuk melihat hasilnya -->
               <swiper-slide class="home-category__category-card" v-for="i in 10" :key="i">
                  <p>Adventure</p>
               </swiper-slide>
            </swiper-container>
         </ClientOnly>
      </div>
   </div>
</template>

<style scoped lang="scss">
.home-category {
   display: flex;
   flex-direction: column;
   gap: 40px;
   margin: 0 110px;

   &__header_wrapper {
      display: flex;
      flex-direction: row;
      justify-content: flex-start;
      border-bottom: 1px solid var(--color-chinese-silver);
      padding-bottom: 40px;
   }

   &__header-title {
      font-size: 44px;
      font-weight: 600;
      line-height: 58px;
      filter: drop-shadow(0px 4px 4px #00000040);
   }

   &__category-card {
      font-size: 28px;
      font-weight: medium;
      line-height: 38px;
      padding: 60px;
      border-radius: 8px;
      background-color: var(--color-isabelline);
      color: var(--color-asparagus);
      width: fit-content;
      height: fit-content;
      transition: all 0.3s ease-in-out;

      &:hover {
         background-color: var(--color-kombu);
         color: var(--color-isabelline);
      }
   }
}
</style>
