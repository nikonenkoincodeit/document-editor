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
.btn {
  display: block;

  cursor: pointer;
  font-style: normal;
  font-weight: 600;
  font-size: 19px;
  text-align: center;
  color: #fff;
  background: #963a2f;
  border-radius: 10px;
  border: none;
  max-width: 250px;
  width: 100%;

  transition: .3s all ease-in-out;
}
.btn:hover {
  background: #77260a;
}
</style>