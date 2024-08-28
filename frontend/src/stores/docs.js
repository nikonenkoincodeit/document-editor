import { computed, ref, reactive } from "vue";
import { defineStore } from "pinia";
import { getListOfFiles, getFileData } from "../api";

export const useDocsStore = defineStore("docs", () => {
  const list = ref([]);
  const fileData = ref(null);
  const docId = ref(null);
  const position = ref({});

  const listDocs = computed(() => list.value);
  const selectedPosition = computed(() => position.value);
  const docData = computed(() => fileData.value);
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

  const setFileData = (filename = "") => {
    return getFileData(filename).then((data) => {
      console.log("data ", data);
      fileData.value = data;
      return data;
    });
  };

  const setPosition = (data) => {
    position.value = data;
  };

  return {
    docData,
    listDocs,
    selectedPosition,
    idSelectedDocument,
    selectedDocument,
    getListDocs,
    setFileData,
    setPosition,
    selectDocument,
  };
});
