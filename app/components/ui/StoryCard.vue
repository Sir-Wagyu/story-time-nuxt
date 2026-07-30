<script setup lang="ts">
import type { PropType } from "vue";

const isOpen = ref(false);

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
   dashboardView: {
      type: Boolean,
      default: false,
   },
});
</script>

<template>
   <div :class="['card-container', `card-container--${size}`]">
      <UiModal title="Delete Story" description="Are you sure want to delete this story?" acceptButton="Logout" text-confirm="Delete" :isOpen="isOpen" @cancel="isOpen = false" />
      <div class="card-container__tumbnail-container">
         <img class="card-container__tumbnail" :src="cover_image || 'https://placehold.net/default.png'" :alt="title" />
         <div v-if="dashboardView" class="card-container__action-buttons">
            <BaseButton :rounded="true" as-link :url="`/stories/${id}/edit`">
               <svg width="52" height="52" viewBox="0 0 52 52" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path
                     d="M41.3617 31.2888V40.9088C41.3611 42.27 40.8202 43.5752 39.8577 44.5377C38.8952 45.5001 37.59 46.0411 36.2289 46.0417H11.0934C10.4168 46.0414 9.74703 45.9074 9.12243 45.6475C8.49783 45.3875 7.93076 45.0067 7.45379 44.5269C6.97682 44.0472 6.59936 43.4779 6.3431 42.8517C6.08684 42.2256 5.95683 41.555 5.96054 40.8785V15.7712C5.95651 15.0957 6.08659 14.4262 6.34322 13.8013C6.59985 13.1765 6.97794 12.6088 7.45557 12.1312C7.9332 11.6536 8.50088 11.2755 9.12571 11.0188C9.75053 10.7622 10.4201 10.6321 11.0955 10.6362H20.7134"
                     stroke="white"
                     stroke-width="1.5"
                     stroke-linecap="round"
                     stroke-linejoin="round"
                  />
                  <path
                     d="M41.3616 19.4892L32.5107 10.6362M14.8091 34.2398V29.549C14.8134 28.7755 15.1211 28.0323 15.6649 27.4842L36.3176 6.8315C36.5919 6.55492 36.9183 6.33539 37.2779 6.18558C37.6375 6.03577 38.0232 5.95864 38.4127 5.95864C38.8023 5.95864 39.188 6.03577 39.5476 6.18558C39.9072 6.33539 40.2336 6.55492 40.5079 6.8315L45.1684 11.492C45.4455 11.766 45.6655 12.0923 45.8157 12.452C45.9658 12.8116 46.0431 13.1974 46.0431 13.5872C46.0431 13.9769 45.9658 14.3627 45.8157 14.7224C45.6655 15.082 45.4455 15.4083 45.1684 15.6823L24.5157 36.335C23.9664 36.8802 23.2248 37.1876 22.4509 37.1908H17.7601C16.9774 37.1908 16.2268 36.8799 15.6734 36.3265C15.12 35.7731 14.8091 35.0225 14.8091 34.2398Z"
                     stroke="white"
                     stroke-width="1.5"
                     stroke-linecap="round"
                     stroke-linejoin="round"
                  />
               </svg>
            </BaseButton>
            <BaseButton :rounded="true" @click="isOpen = true">
               <svg width="52" height="52" viewBox="0 0 52 52" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path
                     fill-rule="evenodd"
                     clip-rule="evenodd"
                     d="M14.6772 13.8667L16.4365 43.4373C16.463 43.878 16.6566 44.292 16.978 44.5948C17.2993 44.8976 17.724 45.0664 18.1655 45.0667H33.8348C34.2763 45.0664 34.7011 44.8976 35.0224 44.5948C35.3437 44.292 35.5373 43.878 35.5638 43.4373L37.3232 13.8667H14.6772ZM39.9297 13.8667L38.1595 43.5912C38.0938 44.6937 37.6096 45.7295 36.8058 46.487C36.002 47.2444 34.9393 47.6664 33.8348 47.6667H18.1655C17.061 47.6664 15.9983 47.2444 15.1946 46.487C14.3908 45.7295 13.9065 44.6937 13.8408 43.5912L12.0707 13.8667H7.5835V12.35C7.5835 12.0627 7.69763 11.7871 7.9008 11.584C8.10396 11.3808 8.37951 11.2667 8.66683 11.2667H43.3335C43.6208 11.2667 43.8964 11.3808 44.0995 11.584C44.3027 11.7871 44.4168 12.0627 44.4168 12.35V13.8667H39.9297ZM30.3335 6.5C30.6208 6.5 30.8964 6.61414 31.0995 6.8173C31.3027 7.02047 31.4168 7.29602 31.4168 7.58333V9.1H20.5835V7.58333C20.5835 7.29602 20.6976 7.02047 20.9008 6.8173C21.104 6.61414 21.3795 6.5 21.6668 6.5H30.3335ZM20.5835 19.5H23.1835L24.2668 39H21.6668L20.5835 19.5ZM28.8168 19.5H31.4168L30.3335 39H27.7335L28.8168 19.5Z"
                     fill="white"
                  />
               </svg>
            </BaseButton>
         </div>
      </div>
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

   &__tumbnail-container {
      position: relative;
      overflow: hidden;
      border-radius: 8px;
      width: 100%;
      height: 500px;
   }

   &__tumbnail {
      width: 100%;
      height: 100%;
      object-fit: cover;
   }
   &__action-buttons {
      position: absolute;
      bottom: 40px;
      right: 40px;
      display: flex;
      flex-direction: row;
      gap: 30px;
   }
   &--large {
      .card-container__tumbnail-container {
         width: 1123px;
         height: 1066px;
      }
   }
   &--small {
      .card-container__tumbnail-container {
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
