<style lang="scss" scoped>
.home {
   display: flex;
   flex-direction: column;
   gap: 120px;
}
</style>

<template>
   <div class="home">
      <HomeHero />
      <HomeLatest />
      <HomeComedy />
      <HomeRomance />
      <HomeHorror />
   </div>
</template>

<script lang="ts" setup>
useHead({
   title: "Home",
   meta: [{ name: "description", content: "This is the home page" }],
});
</script>
