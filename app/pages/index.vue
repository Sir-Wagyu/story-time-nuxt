<style lang="scss" scoped>
.home {
   display: flex;
   flex-direction: column;
   gap: 120px;
   margin-bottom: 120px;
}
</style>

<template>
   <div class="home">
      <PagesHomeHero />
      <PagesHomeLatest />
      <PagesHomeComedy />
      <PagesHomeRomance />
      <PagesHomeHorror />
      <PagesHomeCategory />
   </div>
</template>

<script lang="ts" setup>
useHead({
   title: "Home",
   meta: [{ name: "description", content: "This is the home page" }],
});
</script>
