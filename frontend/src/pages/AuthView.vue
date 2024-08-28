<template>
  <div class="page">
    <LoaderApp :isLoader="isLoader" />
    <FormApp @goToNextPage="goToNextPage" />
    <ModalApp
      :isOpen="isModalOpened"
      @modal-close="closeModal"
      name="first-modal"
    >
      <template #content
        ><h2 class="modal-error-text">{{ AJAX_ERROR_TEXT }}</h2></template
      >
    </ModalApp>
  </div>
</template>
  <script setup>
import { ref, reactive, computed, watch } from "vue";
import { useRouter } from "vue-router";
import { useAuthStore } from "../stores/auth";
import { useDocsStore } from "../stores/docs";
import LoaderApp from "../components/LoaderApp.vue";
import ModalApp from "../components/ModalApp.vue";
import FormApp from "../components/FormApp.vue";
import { AJAX_ERROR_TEXT } from "../constants";

const isLoader = ref(false);
const isModalOpened = ref(false);

const store = useAuthStore();
const storeDocs = useDocsStore();
const router = useRouter();

const closeModal = () => {
  isModalOpened.value = false;
};

const addLoader = () => {
  isLoader.value = true;
  return new Promise((res) => {
    setTimeout(() => {
      isLoader.value = false;
      res();
    }, 3000);
  });
};

const goToNextPage = async () => {
  try {
    await addLoader();
    await storeDocs.getListDocs();
    router.push("/docs");
  } catch (e) {
    console.log("e ", e);
    isModalOpened.value = true;
  }
};

// watch(
//   () => store.isLogin,
//   (val) => val && goToNextPage()
// );
</script>
  <style scoped>
.page {
  display: flex;
  justify-content: center;
  align-items: center;
}
.modal-error-text {
  color: red;
  font-size: 20px;
}
</style>