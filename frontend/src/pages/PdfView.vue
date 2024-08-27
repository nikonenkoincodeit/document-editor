<template>
  <section>
    <div class="container">
      <div class="read-doc">
        <PdfApp :pdf="store.selectedDocument?.filename" />
      </div>
      <div class="select-options"></div>
    </div>
  </section>
</template>
  <script setup>
import { useDocsStore } from "../stores/docs";
import { useRouter } from "vue-router";
import PrevPage from "../components/PrevPageApp.vue";
import PdfApp from "../components/PdfApp.vue";

const store = useDocsStore();
const router = useRouter();

console.log(store.selectedDocument?.filename);
</script>
  <style scoped>
.container {
  height: 100vh;
  display: grid;
  grid-template-columns: repeat(2, 1fr);
}
</style>