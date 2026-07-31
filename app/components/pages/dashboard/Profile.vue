<script lang="ts" setup>
const isOpen = ref(false);
// Profile Section
</script>

<template>
   <section class="profile">
      <div class="profile__container">
         <div class="profile__info">
            <img class="profile__avatar" src="https://placehold.net/avatar.svg" alt="User Avatar" />
            <div class="profile__text">
               <p class="profile__name">Iswara</p>
               <p class="profile__email">dewiratnaiswara99@gmail.com</p>
               <p class="profile__bio">Avid reader and aspiring writer. Lover of mysteries, thrillers, and sci-fi. Coffee enthusiast and nature explorer. Always on the lookout for new stories and adventures.</p>
            </div>
         </div>
         <BaseButton label="Edit Profile" @click="isOpen = true" />
      </div>
   </section>

   <UiProfileModal :isOpen="isOpen" @cancel="isOpen = false" />
</template>

<style scoped lang="scss">
.profile {
   background-color: var(--color-isabelline);
   padding: 100px 240px;

   &__container {
      display: flex;
      flex-direction: row;
      justify-content: space-between;
      align-items: center;
      gap: 40px;
   }

   &__info {
      display: flex;
      flex-direction: row;
      align-items: center;
      gap: 40px;
   }

   &__avatar {
      width: 200px;
      height: 200px;
      border-radius: 100%;
      object-fit: cover;
   }

   &__name {
      font-size: 36px;
      font-weight: 700;
      line-height: 46px;
      margin-bottom: 10px;
   }

   &__email {
      font-size: 24px;
      font-weight: 400;
      line-height: 32px;
      margin-bottom: 30px;
      color: var(--color-quartz);
   }

   &__bio {
      font-size: 24px;
      font-weight: 400;
      line-height: 32px;
      margin-bottom: 30px;
      color: var(--color-quartz);
   }
}
</style>
