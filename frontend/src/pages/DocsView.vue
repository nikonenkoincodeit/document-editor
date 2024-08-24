<template>
  <h1>Docs</h1>
</template>
<script setup>
import { useDocsStore } from "../stores/docs";

const store = useDocsStore();
console.log(store.listDocs);
</script>
<style scoped>
</style>