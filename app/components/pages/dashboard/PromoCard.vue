<script lang="ts" setup>
// Promo Card for writing stories
</script>

<template>
   <div class="promo-card">
      <div class="promo-card__content">
         <p class="promo-card__title">Write your story</p>
         <p class="promo-card__description">Share your unique voice with the world – start writing your story today!</p>
      </div>
      <div class="promo-card__actions">
         <NuxtLink to="/stories/create">
            <BaseButton label="Write Story" />
         </NuxtLink>
      </div>
   </div>
</template>

<style scoped lang="scss">
.promo-card {
   position: sticky;
   top: 96px;
   padding: 80px 76px 110px;
   border: 1px solid var(--color-chinese-silver);
   border-radius: 16px;
   display: flex;
   flex-direction: column;
   gap: 30px;

   &__content {
      display: flex;
      flex-direction: column;
      gap: 20px;
      text-align: center;
   }

   &__title {
      font-size: 36px;
      font-weight: 700;
      line-height: 46px;
   }

   &__description {
      font-size: 18px;
      line-height: 27px;
   }

   &__actions {
      display: flex;
      justify-content: center;
      margin-top: 30px;
   }
}
</style>
