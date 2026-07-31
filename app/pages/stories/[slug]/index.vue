<script setup lang="ts">
const route = useRoute();
const slug = route.params.slug;
</script>

<template>
   <div class="story-detail-page">
      <div class="story-detail-page__breadcrumb-wrapper">
         <div class="story-detail-page__breadcrumb">
            <NuxtLink to="/">Home</NuxtLink>
            <span>/</span>
            <NuxtLink to="/stories">Stories</NuxtLink>
         </div>
      </div>
      <div class="story-detail-page__main-container">
         <div class="story-detail-page__header-wrapper">
            <div class="story-detail-page__meta-wrapper">
               <p class="story-detail-page__date">15 Maret 2023</p>
               <p class="story-detail-page__category-chip">Comedy</p>
            </div>
            <h1 class="story-detail-page__header">Guardians of the Galaxy Vol. 3</h1>
            <div class="story-detail-page__profile-wrapper">
               <img src="https://placehold.net/avatar.svg" alt="" class="story-detail-page__profile-image" />
               <p class="story-detail-page__profile-name">Juliana Putra</p>
            </div>
         </div>
         <div class="story-detail-page__content-wrapper">
            <img src="https://placehold.net/default.png" alt="" class="story-detail-page__tumbnail" />
            <div class="story-detail-page__content">
               GOLDEN Gemma was only five minutes away from her parents hut, but the jungle had already taken on a different personality. It was thicker. The trees had grown taller. The ti plants shaded the green forest a sinister red.
               There was no doubt about it- the jungle was more dangerous here, and Gemma loved it. As a baby, Gemmas parents had taken her on their expeditions over mountains, deserts, and vast seas. It was exciting, unpredictable, and
               deeply irresponsible. Now that they had settled down in the tropical rainforest, Gemma had to devise intricate plans just to sneak out for morning adventures.
            </div>
         </div>
         <div class="story-detail-page__featured-wrapper">
            <div class="story-detail-page__featured-header">
               <h2 class="story-detail-page__featured-title">Similar Story</h2>
            </div>
            <div class="story-detail-page__card-container">
               <UiStoryCard
                  v-for="i in 3"
                  :key="i"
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
            </div>
         </div>
      </div>
   </div>
</template>

<style scoped lang="scss">
.story-detail-page {
   margin-top: 100px;
   &__breadcrumb-wrapper {
      width: 100%;
      background-color: var(--color-isabelline);
      padding: 28px 110px;
      margin-bottom: 40px;
   }

   &__breadcrumb {
      display: flex;
      gap: 10px;
      color: var(--color-asparagus);
      font-weight: 500;
      font-size: 20px;
      line-height: 26px;
   }

   &__main-container {
      display: flex;
      flex-direction: column;
      margin: 0 110px;
      gap: 60px;
   }
   &__header-wrapper {
      width: 819px;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 50px;
      margin: 0 auto;
   }

   &__meta-wrapper {
      display: flex;
      gap: 20px;
      align-items: center;
   }
   &__date {
      font-size: 24px;
      font-weight: 400;
      line-height: 32px;
   }
   &__category-chip {
      text-align: center;
      display: block;
      padding: 8px 12px;
      background-color: var(--color-isabelline);
      color: var(--color-asparagus);
      font-size: 18px;
      font-weight: 400;
   }
   &__header {
      font-size: 60px;
      line-height: 74px;
      font-weight: 700px;
   }
   &__profile-wrapper {
      display: flex;
      gap: 10px;
      align-items: center;
   }
   &__profile-image {
      width: 50px;
      height: 50px;
      border-radius: 100%;
      object-fit: cover;
   }
   &__profile-name {
      font-size: 20px;
      font-weight: 500;
      line-height: 26px;
      white-space: nowrap;
   }

   &__content-wrapper {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 60px;
   }
   &__tumbnail {
      width: 100%;
      height: auto;
      object-fit: cover;
      border-radius: 8px;
   }
   &__content {
      grid-column: span 2;
      font-size: 18px;
      color: var(--color-raisin);
      line-height: 27px;
      font-weight: 400;
   }
   &__featured-wrapper {
      margin: 200px 0;
   }
   &__featured-header {
      display: flex;
      flex-direction: row;
      justify-content: flex-start;
      border-bottom: 1px solid var(--color-chinese-silver);
      padding-bottom: 40px;
   }
   &__featured-title {
      font-size: 44px;
      font-weight: 400;
      line-height: 58px;
   }
   &__card-container {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 30px;
   }
}
</style>
