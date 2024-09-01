<template>
  <button class="btn" @click="onClick">Zurück</button>
</template>
<script setup>
import { useRouter } from "vue-router";

const router = useRouter();

const onClick = () => {
  router.go(-1);
};
</script>
<style scoped lang="scss">
</style>