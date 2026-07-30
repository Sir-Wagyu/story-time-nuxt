<script lang="ts" setup></script>

<template>
   <div class="create-story">
      <div class="create-story__header">
         <NuxtLink to="/dashboard">
            <LucideArrowLeft class="create-story__back-button" :size="32" />
         </NuxtLink>
         <h1 class="create-story__title">Create Story Page</h1>
      </div>
      <form class="create-story__form-container" action="">
         <div class="create-story__form-inputs">
            <AppInputText label="Title" :placeholder="'Enter a story title'" />
            <AppDropdown label="Category" :options="['Romance', 'Horror', 'Comedy']" :form="true" placeholder="select a category" />
            <!-- should be WYSWYG editor -->
            <AppInputText label="Content" :placeholder="'Enter a content here'" />
            <!-- should be image input component -->
            <AppInputImage label="Cover Image" />
         </div>
         <div class="create-story__form-buttons">
            <AppButton label="Cancel" outlined :asLink="true" :url="'/dashboard'" />
            <AppButton label="Post Story" />
         </div>
      </form>
   </div>
</template>

<style scoped lang="scss">
.create-story {
   margin: 100px 110px 218px;

   &__header {
      display: flex;
      flex-direction: row;
      justify-content: left;
      align-items: center;
      gap: 84px;
      padding-top: 115px;
      margin-bottom: 60px;
   }
   &__title {
      font-size: 44px;
      font-weight: 600;
      line-height: 58px;
   }
   &__back-button {
      cursor: pointer;
      color: var(--color-raisin);
   }
   &__form-container {
      display: flex;
      flex-direction: column;
      gap: 60px;
      width: 100%;
   }
   &__form-inputs {
      display: flex;
      flex-direction: column;
      gap: 30px;
      width: 100%;
   }
   &__form-buttons {
      display: flex;
      flex-direction: row;
      gap: 30px;
   }
}
</style>
