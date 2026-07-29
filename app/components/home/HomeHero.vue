<style lang="scss" scoped>
.container {
   display: flex;
   flex-direction: column;
   justify-content: center;
   align-items: center;
   gap: 40px;
   &__wrapper {
      display: flex;
      flex-direction: column;
      gap: 30px;
   }
}
</style>

<template>
   <div class="container">
      <div class="container__wrapper">
         <h1>Testing Header</h1>
         <p>Testing Paragraf</p>
      </div>
      <AppInputText />
   </div>
</template>
