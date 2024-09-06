<template>
  <button class="btn" @click="onClick">Zurück</button>
</template>
<script setup>
import { useRouter } from "vue-router";

const router = useRouter();

const props = defineProps({
  path: Object,
});

const onClick = () => {
  router.push(props.path);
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

  transition: 0.3s all ease-in-out;
}
.btn:hover {
  background: #77260a;
}
</style>