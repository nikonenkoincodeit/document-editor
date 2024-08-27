import { computed, ref, reactive } from "vue";
import { defineStore } from "pinia";
import { getListOfFiles } from "../api";

export const useDocsStore = defineStore("docs", () => {
  const list = ref([]);
  const docId = ref(null);

  const listDocs = computed(() => list.value);
  const idSelectedDocument = computed(() => docId.value);
  const selectedDocument = computed(() =>
    list.value?.find(({ id }) => id === docId.value)
  );

  const selectDocument = (id) => {
    if (docId.value === id) docId.value = null;
    else docId.value = id;
  };

  const getListDocs = () => {
    return getListOfFiles().then(({ files }) => {
      list.value = files;
      return files;
    });
  };

  return {
    listDocs,
    idSelectedDocument,
    selectedDocument,
    getListDocs,
    selectDocument,
  };
});
