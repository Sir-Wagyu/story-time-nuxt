<template>
   <div class="stories-page">
      <h1 class="stories-page__header">All Story</h1>
      <div class="stories-page__breadcrumb-wrapper">
         <div class="stories-page__breadcrumb">
            <NuxtLink to="/">Home</NuxtLink>
            <span>/</span>
            <NuxtLink to="/stories">Stories</NuxtLink>
         </div>
      </div>
      <div class="stories-page__toolbar-wrapper">
         <div class="stories-page__filters-wrapper">
            <!-- sort by (should be component) -->
            <AppDropdown label="Sort by" :options="['Latest', 'Oldest']" />

            <!-- category (should be component) -->
            <AppDropdown label="Category by" :options="['All Category', 'Romance', 'Horror']" />
         </div>
         <div class="stories-page__search-wrapper">
            <AppInputText :placeholder="'Search Story'" isSearch />
         </div>
      </div>
      <div class="stories-page__archive-container">
         <div class="stories-page__archive-wrapper">
            <StoryCard
               v-for="i in 12"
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
         <div class="stories-page__pagination-wrapper">
            <!-- should be component -->
            <div>
               <p>Previous</p>
            </div>
            <div v-for="i in 5" :key="i">
               <p>{{ i }}</p>
            </div>
            <div>
               <p>Next</p>
            </div>
         </div>
      </div>
   </div>
</template>

<style scoped lang="scss">
.stories-page {
   padding: 70px 0 200px;

   &__header {
      font-size: 44px;
      font-weight: 600;
      line-height: 58px;
      margin-bottom: 40px;
      padding-left: 110px;
   }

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

   &__toolbar-wrapper {
      display: flex;
      flex-direction: row;
      justify-content: space-between;
      align-items: center;
      padding-inline: 110px;
   }
   &__filters-wrapper {
      display: flex;
      gap: 30px;
   }
   &__search-wrapper {
      width: 547px;
   }
   &__archive-wrapper {
      padding-inline: 110px;
      margin-top: 40px;
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      row-gap: 60px;
      column-gap: 30px;
      margin-bottom: 200px;
   }
   &__pagination-wrapper {
      display: flex;
      flex-direction: row;
      justify-content: center;
      align-items: center;
      gap: 20px;
   }
   &__pagination-wrapper > div {
      padding: 16px 30px;
      background-color: var(--color-isabelline);
      border-radius: 8px;
      font-size: 28px;
      font-weight: 700;
   }
}
</style>
