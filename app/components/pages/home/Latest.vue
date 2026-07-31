
<script lang="ts" setup></script>

<template>
   <div class="latest-story">
      <div class="latest-story__header_wrapper">
         <h2 class="latest-story__header-title">Latest Story</h2>
         <NuxtLink to="/stories" class="latest-story__header-button">
            <p>Explore More</p>
            <LucideArrowRight :size="32" />
         </NuxtLink>
      </div>
      <div class="latest-story__slider-wrapper">
         <ClientOnly>
            <swiper-container :slides-per-view="3.25" :space-between="30" :loop="true" :autoplay-delay="3000">
               <!-- Looping dummy data untuk melihat hasilnya -->
               <swiper-slide v-for="i in 5" :key="i">
                  <UiStoryCard
                     :author="{
                        name: 'Author Name',
                        profile_image: 'https://placehold.net/default.png',
                     }"
                     :category="{
                        name: 'Comedy',
                     }"
                     :title="'Gemma'"
                     :content_preview="'GOLDEN Gemma was only five minutes away from her parents hut, but the jungle had already taken on a different personality. It was thicker. The trees had grown taller. The ti plants shaded the green forest a sinister red. There was no doubt about it- the jungle was more dangerous here, and Gemma loved it. As a baby, Gemmas parents had taken her on their expeditions over mountains, deserts, and vast seas. It was exciting, unpredictable, and deeply irresponsible. Now that they had settled down in the tropical rainforest, Gemma had to devise intricate plans just to sneak out for morning adventures.'"
                     :created_at="'12 March 2024'"
                     :cover_image="'https://placehold.net/default.png'"
                  />
               </swiper-slide>
            </swiper-container>
         </ClientOnly>
      </div>
   </div>
</template>


<style scoped lang="scss">
.latest-story {
   display: flex;
   flex-direction: column;
   gap: 40px;
   margin: 0 110px;

   &__header_wrapper {
      display: flex;
      flex-direction: row;
      justify-content: space-between;
      border-bottom: 1px solid var(--color-chinese-silver);
      padding-bottom: 40px;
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
</style>