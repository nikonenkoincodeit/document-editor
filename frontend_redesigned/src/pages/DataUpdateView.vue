<template>
  <section class="page-data_update_view">
    <div class="container">
      <PdfApp :pdf="filename" v-show="filename" />
      <ListOfPosAndGroupsApp :filename="filename">
        <template #list>
          <SelectedGroupApp
            v-for="(item, key) of filterEditedGroups"
            @updateArray="updateArrayOfArticles"
            :key="item.id"
            :position="key"
            :values="item"
            :articles="articles"
          />
        </template>
        <template #footer>
          <div>
            <button class="btn btn-delete" @click="removeArticle">
              Auswahl löschen
            </button>
            <div class="page-footer">
              <PrevPage />
              <button class="btn" @click="onSave">Angebot erstellen</button>
            </div>
          </div>
        </template>
      </ListOfPosAndGroupsApp>
    </div>
    <ModalApp
      :isOpen="isModalOpened"
      @modal-close="closeModal"
      name="first-modal"
    >
      <template #content
        ><h2 class="modal-title">{{ modalText }}</h2></template
      >
    </ModalApp>
  </section>
</template>
  <script setup>
import { computed, toRefs, ref } from "vue";
import { useRouter } from "vue-router";
import { useDocsStore } from "../stores/docs";
import ListOfPosAndGroupsApp from "../components/ListOfPosAndGroupsApp.vue";
import SelectedGroupApp from "../components/SelectedGroupApp.vue";
import PrevPage from "../components/PrevPageApp.vue";
import ModalApp from "../components/ModalApp.vue";
import PdfApp from "../components/PdfApp.vue";
import { updateFileData } from "../api";

const store = useDocsStore();
const router = useRouter();

const isModalOpened = ref(false);
const modalText = ref("");
const articles = ref([]);

const filename = computed(() => store.selectedDocument?.filename);

const filterEditedGroups = computed(() => store.filterEditedGroups);

const updateArrayOfArticles = (id) => {
  if (articles.value.includes(id)) {
    articles.value = articles.value.filter((elId) => elId !== id);
  } else {
    articles.value = [...articles.value, id];
  }
};

const closeModal = () => {
  isModalOpened.value = false;
};

const onSave = async () => {
  try {
    const { message } = await updateFileData(filename.value, store.docData);
    modalText.value = message;
    setTimeout(() => router.push("/docs"), 3000);
  } catch (e) {
    modalText.value = "Request error";
  } finally {
    isModalOpened.value = true;
  }
};

const removeArticle = () => {
  if (!articles.value.length) return;
  store.deleteArticleData(articles.value);
};
</script>
<style scoped lang="scss">
.page-data_update_view {
  position: relative;
  background: url("../assets/images/bg-data_update_view.png") no-repeat center / cover;
  height: 100vh;
  width: 100vw;
}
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