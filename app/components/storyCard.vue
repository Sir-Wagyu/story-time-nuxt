<script setup lang="ts">
import type { PropType } from "vue";

defineProps({
   id: Number,
   title: String,
   cover_image: String,
   created_at: String,
   content_preview: String,
   author: {
      type: Object as PropType<{ name: string; profile_image: string }>,
      required: true,
   },
   category: {
      type: Object as PropType<{
         name: string;
      }>,
      required: true,
   },
   size: {
      type: String,
      default: "normal",
   },
});
</script>

<template>
   <div :class="['card-container', `card-container--${size}`]">
      <img class="card-container__tumbnail" :src="cover_image || 'https://placehold.net/default.png'" :alt="title" />
      <div class="card-container__content-wrapper">
         <p class="card-container__title">{{ title }}</p>
         <p class="card-container__content-preview">{{ content_preview }}</p>
         <div class="card-container__meta-wrapper">
            <div class="card-container__profile-wrapper">
               <img class="card-container__profile-image" :src="author.profile_image || 'https://placehold.net/avatar.svg'" :alt="author.name" />
               <p class="card-container__author-name">{{ author.name }}</p>
            </div>
            <div class="card-container__metas">
               <p class="card-container__created-at">{{ created_at }}</p>
               <p class="card-container__category">{{ category.name }}</p>
            </div>
         </div>
      </div>
   </div>
</template>

<style lang="scss" scoped>
.card-container {
   width: 100%;
   display: flex;
   flex-direction: column;
   gap: 20px;

   &__tumbnail {
      object-fit: cover;
      border-radius: 8px;
      width: 547px;
      height: 500px;
   }
   &--large {
      .card-container__tumbnail {
         width: 1123px;
         height: 1066px;
      }
   }
   &--small {
      .card-container__tumbnail {
         width: 547px;
         height: 400px;
      }
   }

   &__content-wrapper {
      display: flex;
      flex-direction: column;
      gap: 20px;
   }
   &__title {
      font-size: 36px;
      font-weight: 700;
      line-height: 46px;
   }
   &__content-preview {
      font-size: 18px;
      font-weight: 400;
      line-height: 27px;
      overflow: hidden;
      display: -webkit-box;
      -webkit-box-orient: vertical;
      -webkit-line-clamp: 3;
   }
   &__meta-wrapper {
      display: flex;
      flex-direction: row;
      justify-content: space-between;
      justify-items: center;
   }
   &__profile-wrapper {
      display: flex;
      flex-direction: row;
      justify-content: space-between;
      align-items: center;
      gap: 10px;
   }
   &__profile-image {
      width: 50px;
      height: 50px;
      border-radius: 100%;
      object-fit: cover;
   }
   &__author-name {
      font-size: 20px;
      font-weight: 500;
      line-height: 26px;
      white-space: nowrap;
      overflow: hidden;
      overflow: hidden;
      display: -webkit-box;
      -webkit-box-orient: vertical;
      -webkit-line-clamp: 1;
   }
   &__metas {
      display: flex;
      flex-direction: row;
      justify-content: center;
      align-items: center;
      gap: 20px;
   }

   &__created_at {
   }
   &__category {
      display: block;
      padding: 8px 12px;
      background-color: var(--color-isabelline);
      color: var(--color-asparagus);
      font-size: 18px;
      font-weight: 400;
   }
}
</style>
