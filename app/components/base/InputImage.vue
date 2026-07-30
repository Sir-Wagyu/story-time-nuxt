<script setup lang="ts">
import { ref, onBeforeUnmount } from "vue";

defineProps({
   label: String,
});

const image_preview = ref<File | null>(null);
const preview_url = ref<string | null>(null);

const onFileChange = (event: Event) => {
   const target = event.target as HTMLInputElement;
   const file = target.files?.[0];

   if (file) {
      image_preview.value = file;

      // Bersihkan URL lama jika ada (mencegah memory leak)
      if (preview_url.value) {
         URL.revokeObjectURL(preview_url.value);
      }

      // Buat URL baru untuk preview
      preview_url.value = URL.createObjectURL(file);
   }
};

// Bersihkan memory saat komponen dihapus dari DOM
onBeforeUnmount(() => {
   if (preview_url.value) {
      URL.revokeObjectURL(preview_url.value);
   }
});
</script>

<template>
   <div class="app-input-image">
      <div class="app-input-image__label">
         <p>{{ label }}</p>
      </div>
      <label for="cover-image" class="app-input-image__input-card">
         <div v-if="!preview_url" class="app-input-image__input-placeholder-wrapper">
            <img src="/image_placeholder.png" alt="" />
            <p class="app-input-image__placeholder-label">Choose Image</p>
         </div>

         <!-- display input file image -->
         <img v-if="preview_url" class="app-input-image__image-preview" :src="preview_url" alt="" />

         <input type="file" name="cover-image" accept="image/*" id="cover-image" class="hidden" @change="onFileChange" />
      </label>
   </div>
</template>

<style scoped lang="scss">
.app-input-image {
   display: flex;
   flex-direction: column;
   gap: 20px;
   width: 100%;
   position: relative;

   &__label {
      font-size: 18px;
      font-weight: 400;
      line-height: 24px;
      color: var(--color-kombu);
   }

   &__input-card {
      width: 500px;
      height: 400px;
      background-color: var(--color-white);
      border: 2px solid var(--color-chinese-silver);
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      border-radius: 8px;
      overflow: hidden;
   }

   &__image-preview {
      width: 100%;
      height: 100%;
      object-fit: cover;
   }
}
</style>
