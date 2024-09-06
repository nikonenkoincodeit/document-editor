<template>
  <section class="page-pdf">
    <div class="container">
      <PdfApp :pdf="filename" v-show="filename" />
      <ListOfPosAndGroupsApp :filename="filename" @callback="nextPage">
        <template #list>
          <PosAndGroupsApp
            v-for="position of positions"
            :key="position"
            :position="position"
            :value="positionsMatched[position]"
          />
        </template>
        <template #footer>
          <div class="page-footer">
            <PrevPage />
            <button class="btn" @click="nextPage">Zusammenfassen</button>
          </div>
        </template>
      </ListOfPosAndGroupsApp>
    </div>
  </section>
</template>
  <script setup>
import { computed } from "vue";
import { useRouter } from "vue-router";
import { useDocsStore } from "../stores/docs";
import ListOfPosAndGroupsApp from "../components/ListOfPosAndGroupsApp.vue";
import PosAndGroupsApp from "../components/PosAndGroupsApp.vue";
import PrevPage from "../components/PrevPageApp.vue";
import PdfApp from "../components/PdfApp.vue";

const store = useDocsStore();
const router = useRouter();

const filename = computed(() => store.selectedDocument?.filename);
const positionsMatched = computed(() => store.docData?.Positions_Matched || {});
const positions = computed(() => Object.keys(positionsMatched.value));

const nextPage = () => {
  router.push("/update-data");
};
</script>
<style scoped lang="scss">
.page-pdf {
  position: relative;
  background: url("../assets/images/bg-pdf.png") no-repeat center / cover;
  height: 100vh;
  width: 100vw;
}
.container {
  height: 100vh;
  display: grid;
  grid-template-columns: repeat(2, 1fr);
}
</style>