<template>
  <section>
    <div class="container">
      <PdfApp :pdf="filename" />
      <ListOfPosAndGroupsApp
        :filename="filename"
        :positionsMatched="positionsMatched"
      />
    </div>
  </section>
</template>
  <script setup>
import { computed } from "vue";
import { useRouter } from "vue-router";
import { useDocsStore } from "../stores/docs";
import ListOfPosAndGroupsApp from "../components/ListOfPosAndGroupsApp.vue";
import PrevPage from "../components/PrevPageApp.vue";
import PdfApp from "../components/PdfApp.vue";

const store = useDocsStore();
const router = useRouter();

const filename = computed(() => store.selectedDocument?.filename);
const positionsMatched = computed(() => store.docData?.Positions_Matched || {});
</script>
  <style scoped lang="scss">
.container {
  height: 100vh;
  display: grid;
  grid-template-columns: repeat(2, 1fr);
}
</style>