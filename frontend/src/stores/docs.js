import { computed, ref, reactive } from "vue";
import { defineStore } from "pinia";
import { getListOfFiles, getFileData } from "../api";

export const useDocsStore = defineStore("docs", () => {
  const list = ref([]);
  const fileData = ref(null);
  const docId = ref(null);
  const position = ref(null);

  const listDocs = computed(() => list.value);
  const selectedPosition = computed(() => position.value);
  const docData = computed(() => fileData.value);
  const idSelectedDocument = computed(() => docId.value);
  const selectedDocument = computed(() =>
    list.value?.find(({ id }) => id === docId.value)
  );

  function updateValue(value) {
    if (value === true) return "Ja";
    if (value === false) return "Nein";
    return "NA";
  }

  const tableData = computed(() => {
    if (!position.value || !fileData.value) return;
    const { group, position: p } = position.value;

    const data =
      fileData.value["Positions_Matched"][p]["Groups_Matched"][group];

    const items = {};

    const keys = Object.keys(data)
      .filter((key) => key.endsWith("_Matched"))
      .map((matchedKey) => matchedKey.replace("_Matched", ""))
      .toSorted((a, b) => a.localeCompare(b));

    for (const id in data.Gruppe) {
      items[id] = {};

      keys.forEach((key) => {
        items[id][key] = {
          top: data[key][id],
          bottom: updateValue(data[key][id]),
        };
      });

      items[id].Similarity = {
        top: "",
        bottom: data.Ähnlichkeit[id] * 100 + "%",
      };
      items[id].Edited = { value: data.Edited[id] };
      items[id].Artikel = { top: id, bottom: "" };
    }

    return { head: ["Artikel", ...keys, "Similarity"], body: items };
  });

  const filterEditedGroups = computed(() => {
    const result = {};
    const data = fileData.value?.Positions_Matched;

    for (const positionKey in data) {
      const groupsMatched = data[positionKey].Groups_Matched;
      const matchedItems = [];

      for (const groupKey in groupsMatched) {
        const group = groupsMatched[groupKey];
        const edited = group.Edited;

        for (const artikelKey in edited) {
          if (edited[artikelKey]) {
            matchedItems.push({
              id: Date.now(),
              Gruppe: parseInt(groupKey),
              Artikel: parseInt(artikelKey),
              Kurztext: group.Kurztext[artikelKey],
            });
          }
        }
      }

      if (matchedItems.length > 0) {
        result[positionKey] = matchedItems;
      }
    }

    return result;
    // const result = {};

    // const data = fileData.value?.Positions_Matched;
    // console.log("data 123", data);
    // for (const topKey in data) {
    //   const groupsMatched = data[topKey].Groups_Matched;
    //   let topLevelAdded = false;

    //   for (const groupKey in groupsMatched) {
    //     const group = groupsMatched[groupKey];
    //     const edited = group.Edited;

    //     const hasEdited = Object.values(edited).includes(true);

    //     if (hasEdited) {
    //       if (!topLevelAdded) {
    //         result[topKey] = { Groups_Matched: {} };
    //         topLevelAdded = true;
    //       }
    //       result[topKey].Groups_Matched[groupKey] = group;
    //     }
    //   }
    // }
    // console.log("result ", result);
    // return result;
  });

  const updateTableData = ({ group, position, edited } = {}) => {
    const data =
      fileData.value["Positions_Matched"][position]["Groups_Matched"][group];
    data.Edited = edited;
  };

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
    tableData,
    selectedDocument,
    selectedPosition,
    filterEditedGroups,
    idSelectedDocument,
    getListDocs,
    setFileData,
    setPosition,
    selectDocument,
    updateTableData,
  };
});
