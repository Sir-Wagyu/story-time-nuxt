<script setup lang="ts">
import { watch, onUnmounted } from "vue";

const props = defineProps({
   isOpen: {
      type: Boolean,
      default: false,
   },
});
// disable vertical scroll on body html
watch(
   () => props.isOpen,
   (newVal) => {
      if (import.meta.client) {
         if (newVal) {
            document.body.style.overflow = "hidden";
         } else {
            document.body.style.overflow = "";
         }
      }
   },
);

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
            <div class="modal-container__header-wrapper">
               <p class="modal-container__header">Edit Profile</p>
               <button @click="emit('cancel')">
                  <LucideX :size="36" />
               </button>
            </div>
            <form class="modal-container__form-wrapper">
               <div class="modal-container__input-wrapper">
                  <div>
                     <div class="modal-container__input-image-wrapper">
                        <img class="modal-container__profile-image" src="https://placehold.net/default.png" alt="" />
                        <BaseButton label="Change Picture" outlined />
                     </div>
                     <div class="modal-container__input-data-wrapper">
                        <BaseInputText label="Name" placeholder="should be user name" />
                        <BaseInputText label="Email" placeholder="should be user email" />
                        <BaseInputText label="About Me" placeholder="should be about text" />
                     </div>
                  </div>
                  <div>
                     <p class="modal-container__header">Change Password</p>
                     <div class="modal-container__input-password-wrapper">
                        <div class="modal-container__input-data-wrapper">
                           <BaseInputPass label="Old Password" placeholder="should be old password text" />
                           <BaseInputPass label="New Password" placeholder="should be new password text" />
                           <BaseInputPass label="Confirm New Password" placeholder="should be confirm password text" />
                        </div>
                     </div>
                  </div>
               </div>
               <div class="modal-container__button-wrapper">
                  <BaseButton label="Cancel" outlined @click="emit('cancel')" />
                  <BaseButton label="Update Profile" />
               </div>
            </form>
         </div>
         <div class="modal-overlay" @click="emit('cancel')"></div>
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
   z-index: 40;
}

.modal-container {
   position: fixed;
   top: 50%;
   left: 50%;
   transform: translate(-50%, -50%);
   background-color: var(--color-white);
   border-radius: 8px;
   padding: 40px;
   z-index: 50;
   width: 1510px;

   &__header-wrapper {
      display: flex;
      flex-direction: row;
      justify-content: space-between;
      align-items: center;
      width: 100%;
      margin-bottom: 40px;
   }

   &__header {
      font-size: 36px;
      font-weight: 700;
      line-height: 46px;
   }

   &__input-wrapper {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 20px;

      & > div {
         display: flex;
         flex-direction: column;
         gap: 30px;
      }
   }

   &__input-image-wrapper {
      display: flex;
      flex-direction: row;
      align-items: center;
      gap: 30px;
   }

   &__profile-image {
      width: 200px;
      height: 200px;
      border-radius: 100%;
      object-fit: cover;
   }

   &__input-data-wrapper {
      display: flex;
      flex-direction: column;
      gap: 30px;
   }

   &__button-wrapper {
      margin-top: 40px;
      display: flex;
      flex-direction: row;
      gap: 44px;
   }
}
</style>
