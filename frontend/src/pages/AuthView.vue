<template>
  <div class="page">
    <FormApp />
  </div>
</template>
  <script setup>
import { ref, reactive, computed } from "vue";
import { useCounterStore } from "../stores/auth";
import FormApp from "../components/FormApp.vue";

const store = useCounterStore();

setTimeout(() => {
  store.increment();
}, 1000);

const doubleValue = computed(() => store.doubleCount);
</script>
  <style scoped>
.page {
  display: flex;
  justify-content: center;
  align-items: center;
}
</style>