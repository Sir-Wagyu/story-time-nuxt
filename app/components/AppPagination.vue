<script setup lang="ts"></script>

<template>
   <div class="app-pagination">
      <div>
         <p>Previous</p>
      </div>
      <div v-for="i in 5" :key="i">
         <p>{{ i }}</p>
      </div>
      <div>
         <p>Next</p>
      </div>
   </div>
</template>

<style scoped lang="scss">
.app-pagination {
   display: flex;
   flex-direction: row;
   justify-content: center;
   align-items: center;
   gap: 20px;
   & > div {
      padding: 16px 30px;
      background-color: var(--color-isabelline);
      border-radius: 8px;
      font-size: 28px;
      font-weight: 700;
   }
}
</style>
