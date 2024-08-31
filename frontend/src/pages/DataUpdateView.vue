<template>
  <section>
    <div class="container">
      <PdfApp :pdf="filename" />
      <ListOfPosAndGroupsApp :filename="filename">
        <template #list>
          <SelectedGroupApp
            v-for="(item, key) of filterEditedGroups"
            :key="item.id"
            :position="key"
            :values="item"
          />
        </template>
        <template #footer>
          <div class="page-footer">
            <PrevPage />
            <button class="btn" @click="onSave">Save</button>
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
import SelectedGroupApp from "../components/SelectedGroupApp.vue";
import PrevPage from "../components/PrevPageApp.vue";
import PdfApp from "../components/PdfApp.vue";

const store = useDocsStore();
const router = useRouter();

const filename = computed(() => store.selectedDocument?.filename);

const filterEditedGroups = computed(() => store.filterEditedGroups);
console.log("filterEditedGroups ", filterEditedGroups.value);
// const positions = computed(() => Object.keys(filterEditedGroups.value));

const onSave = () => {
  console.log(123456);
};
</script>
  <style scoped lang="scss">
.container {
  height: 100vh;
  display: grid;
  grid-template-columns: repeat(2, 1fr);
}
</style>