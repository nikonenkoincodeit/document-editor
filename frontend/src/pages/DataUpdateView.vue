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
          <div>
            <button class="btn btn-delete">Delete</button>
            <div class="page-footer">
              <PrevPage />
              <button class="btn" @click="onSave">save to backend</button>
            </div>
          </div>
        </template>
      </ListOfPosAndGroupsApp>
    </div>
  </section>
</template>
  <script setup>
import { computed, toRefs } from "vue";
import { useRouter } from "vue-router";
import { useDocsStore } from "../stores/docs";
import ListOfPosAndGroupsApp from "../components/ListOfPosAndGroupsApp.vue";
import SelectedGroupApp from "../components/SelectedGroupApp.vue";
import PrevPage from "../components/PrevPageApp.vue";
import PdfApp from "../components/PdfApp.vue";
import { updateFileData } from "../api";

const store = useDocsStore();
const router = useRouter();

const filename = computed(() => store.selectedDocument?.filename);

const filterEditedGroups = computed(() => store.filterEditedGroups);
console.log("filterEditedGroups ", filterEditedGroups.value);
// const positions = computed(() => Object.keys(filterEditedGroups.value));

const onSave = async () => {
  // console.log(filename.value);
  try {
    const response = await updateFileData(filename.value, store.docData);
    console.log(response);
  } catch (e) {
    console.log("Error ", e);
  }

  // const a = JSON.parse(JSON.stringify(store.docData));
  // console.log(a);
};
</script>
  <style scoped lang="scss">
.container {
  height: 100vh;
  display: grid;
  grid-template-columns: repeat(2, 1fr);
}
.btn-delete {
  margin: 10px auto;
  display: block;
  background: #404040;
  &:hover {
    background: #2d2d2d;
  }
}
</style>