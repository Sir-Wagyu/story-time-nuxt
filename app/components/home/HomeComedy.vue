<style scoped lang="scss">
.home-comedy {
   display: flex;
   flex-direction: column;
   gap: 80px;
   margin: 0 110px;

   &__header_wrapper {
      display: flex;
      flex-direction: row;
      justify-content: space-between;
   }

   &__header-title {
      font-size: 44px;
      font-weight: 600;
      line-height: 58px;
      filter: drop-shadow(0px 4px 4px #00000040);
   }

   &__header-button {
      display: flex;
      flex-direction: row;
      align-items: center;
      gap: 4px;

      font-size: 24px;
      font-weight: 400;
      line-height: 32px;
   }
}

swiper-slide {
   display: flex;
   justify-content: center;
   align-items: center;
   font-size: 18px;
   height: 20vh;
   font-size: 4rem;
   font-weight: bold;
   font-family: "Roboto", sans-serif;
}
</style>

<template>
   <div class="home-comedy">
      <div class="home-comedy__header_wrapper">
         <h2 class="home-comedy__header-title">Comedy</h2>
         <div class="home-comedy__header-button">
            <p>Explore More</p>
            <LucideArrowRight :size="32" />
         </div>
      </div>
      <div class="home-comedy__slider-wrapper">
         <ClientOnly>
            <swiper-container :slides-per-view="3" :space-between="30" :loop="true" :autoplay-delay="3000" :autoplay-disable-on-interaction="false" :pagination="true" pagination-clickable="true">
               <!-- Looping dummy data untuk melihat hasilnya -->
               <swiper-slide v-for="i in 5" :key="i">
                  <div style="height: 200px; width: 100%; background-color: var(--color-gainsboro); display: flex; align-items: center; justify-content: center; border-radius: 12px; font-size: 24px; font-weight: bold">
                     Slide Comedy {{ i }}
                  </div>
               </swiper-slide>
            </swiper-container>
         </ClientOnly>
      </div>
   </div>
</template>

<script lang="ts" setup></script>
