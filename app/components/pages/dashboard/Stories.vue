<script lang="ts" setup>
// The layout for the stories section
</script>

<template>
   <section class="story-section">
      <header class="story-section__header">
         <p class="story-section__title">My Story</p>
         <!-- Mobile button -->
         <NuxtLink to="/stories/create" class="story-section__mobile-action">
            <p>Write Story</p>
         </NuxtLink>
      </header>

      <div class="story-section__layout">
         <!-- Left Side -->
         <aside class="story-section__sidebar">
            <PagesDashboardPromoCard />
         </aside>

         <!-- Right Side -->
         <main class="story-section__main">
            <!-- Data Dummy untuk Grid Stories -->
            <div class="story-grid">
               <UiStoryCard
                  v-for="i in 4"
                  :key="i"
                  :author="{ name: 'Iswara', profile_image: 'https://placehold.net/avatar.svg' }"
                  :category="{ name: 'Comedy' }"
                  title="Gemma"
                  content_preview="GOLDEN Gemma was only five minutes away from her parents hut, but the jungle had already taken on a different personality."
                  created_at="12 March 2024"
                  cover_image="https://placehold.net/default.png"
                  dashboard-view
               />
            </div>

            <!-- Pagination -->
            <div class="story-section__pagination">
               <UiPagination />
            </div>
         </main>
      </div>
   </section>
</template>

<style scoped lang="scss">
.story-section {
   display: flex;
   flex-direction: column;
   gap: 100px;
   padding: 0 110px;
   margin-bottom: 120px;

   &__header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      width: 100%;
   }

   &__title {
      font-size: 36px;
      font-weight: 700;
      color: var(--color-raisin);
   }

   &__mobile-action {
      display: block; // Default show on mobile

      @media (min-width: 1024px) {
         display: none; // Hide on desktop
      }
   }

   &__layout {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 30px;
      width: 100%;
   }

   &__sidebar {
      grid-column: span 1;
   }

   &__main {
      grid-column: span 2;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
   }

   &__pagination {
      display: flex;
      justify-content: center;
      margin-top: 200px;
   }
}

.story-grid {
   display: grid;
   grid-template-columns: repeat(2, 1fr);
   row-gap: 60px;
   column-gap: 30px;
}
</style>
