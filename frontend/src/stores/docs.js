import { computed, ref, reactive } from "vue";
import { defineStore } from "pinia";
import { getListOfFiles } from "../api";

export const useDocsStore = defineStore("docs", () => {
  const list = ref([]);

  const listDocs = computed(() => list.value);

  const getListDocs = () => {
    return getListOfFiles().then(({ files }) => {
      list.value = files;
      return files;
    });
  };

  return { listDocs, getListDocs };
});
