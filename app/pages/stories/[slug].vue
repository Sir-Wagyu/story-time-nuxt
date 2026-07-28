<template>
   <div>
      <h1>Ini adalah Halaman Story: {{ slug }}</h1>
      <p>Ini adalah detail untuk cerita dengan ID / Slug {{ slug }}</p>

      <br />
      <NuxtLink to="/stories">Kembali ke Daftar Cerita</NuxtLink>
   </div>
</template>

<script setup lang="ts">
const route = useRoute();
const slug = route.params.slug;
</script>
