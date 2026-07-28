<template>
   <h1>This is Home Page</h1>
   <NuxtLink to="/stories">Stories</NuxtLink>
</template>

<script lang="ts" setup>
useHead({
   title: "Home",
   meta: [{ name: "description", content: "This is the home page" }],
});
</script>
