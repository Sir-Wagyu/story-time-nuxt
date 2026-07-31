<template>
   <div class="home-horror">
      <div class="home-horror__header_wrapper">
         <h2 class="home-horror__header-title">Horror</h2>
         <NuxtLink to="/stories" class="home-horror__header-button">
            <p>Explore More</p>
            <LucideArrowRight :size="32" />
         </NuxtLink>
      </div>
      <div class="home-horror__highlight-wrapper">
         <div class="home-horror__highlight">
            <UiStoryCard
               size="large"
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
         <div class="home-horror__side-card-wrapper">
            <UiStoryCard
               size="small"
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
            <UiStoryCard
               size="small"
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
</template>

<style scoped lang="scss">
.home-horror {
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

      cursor: pointer;
   }

   &__highlight-wrapper {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 30px;
   }

   &__highlight {
      grid-column: span 2;
   }
   &__side-card-wrapper {
      grid-column: span 1;
      display: flex;
      flex-direction: column;
      gap: 30px;
   }
}
</style>
