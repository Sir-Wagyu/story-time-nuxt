<script setup lang="ts">
import { watch, onUnmounted } from "vue";

const props = defineProps({
   title: String,
   description: String,
   textConfirm: {
      type: String,
      default: "Confirm",
   },
   textCancel: {
      type: String,
      default: "Cancel",
   },
   isOpen: {
      type: Boolean,
      default: false,
   },
});

// disable vertical scroll on body html
watch(() => props.isOpen, (newVal) => {
   if (import.meta.client) {
      if (newVal) {
         document.body.style.overflow = "hidden";
      } else {
         document.body.style.overflow = ""; 
      }
   }
});

// Pastikan scroll nyala kembali jika komponen modal dihancurkan paksa (unmounted)
onUnmounted(() => {
   if (import.meta.client) {
      document.body.style.overflow = "";
   }
});

const emit = defineEmits(["confirm", "cancel"]);
</script>

<template>
   <ClientOnly>
      <Teleport v-if="isOpen" to="body">
         <div class="modal-container">
            <div class="modal-container__content-wrapper">
               <p class="modal-container__header">{{ title }}</p>
               <p class="modal-container__description">{{ description }}</p>
            </div>
            <div class="modal-container__button-wrapper">
               <BaseButton :label="textCancel" outlined @click="emit('cancel')" />
               <BaseButton :label="textConfirm" @click="emit('confirm')" />
            </div>
         </div>
         <div v-if="isOpen" class="modal-overlay" @click="emit('cancel')"></div>
      </Teleport>
   </ClientOnly>
</template>

<style scoped lang="scss">
.modal-overlay {
   position: fixed;
   top: 0;
   left: 0;
   width: 100%;
   height: 100%;
   background-color: var(--color-quartz);
   opacity: 0.5;
   z-index: 30;
}

.modal-container {
   position: fixed;
   top: 50%;
   left: 50%;
   transform: translate(-50%, -50%);
   background-color: var(--color-white);
   border-radius: 8px;
   padding: 40px;
   z-index: 40;

   &__content-wrapper {
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      gap: 20px;
      margin-bottom: 30px;
   }

   &__header {
      font-size: 36px;
      font-weight: 700;
      line-height: 46px;
   }

   &__description {
      font-size: 18px;
      font-weight: 400;
      line-height: 27px;
   }

   &__button-wrapper {
      display: flex;
      flex-direction: row;
      justify-content: center;
      align-items: center;
      gap: 44px;
   }
}
</style>
