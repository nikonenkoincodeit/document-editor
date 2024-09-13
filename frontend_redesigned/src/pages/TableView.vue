<template>
  <section class="page-table_view docs-page">
    <div class="container">
      <PdfApp :pdf="filename" />
      <div class="right-col box">
        <div class="box-main">
          <div class="box-header">
            <p class="box-header-title">Pos. {{ positionData?.position }}</p>
            <p class="box-header-title">
              {{ store.docData.Positions.Title[positionData?.position] }}
            </p>
            <p class="box-header-title">Gruppe: {{ positionData?.group }}</p>
            <p class="box-header-title">{{ gruppenname }}</p>
          </div>
          <div class="box-table">
            <TableApp
              :tableData="tableData"
              :edited="edited"
              @updateValue="updateValue"
            />
          </div>
        </div>

        <div class="page-footer">
          <PrevPage :path="{ name: 'pdf' }" />
          <button class="btn" @click="saveDataLocally">
            Auswahl übernehmen
          </button>
        </div>
      </div>
    </div>
  </section>
</template>
  <script setup>
import { computed, ref } from "vue";
import { useRouter } from "vue-router";
import { useDocsStore } from "../stores/docs";

import PrevPage from "../components/PrevPageApp.vue";
import TableApp from "../components/TableApp.vue";
import PdfApp from "../components/PdfApp.vue";

const store = useDocsStore();
const router = useRouter();

const filename = computed(() => store.selectedDocument?.filename);
const positionData = computed(() => store.selectedPosition);
const { position, group } = positionData.value;

const tableData = computed(() => store.tableData);
const gruppenname = computed(
  () =>
    store?.docData?.Positions_Matched[position]?.Groups_Matched[group]
      ?.Gruppenname
);

const edited = ref({
  ...store.docData.Positions_Matched[position].Groups_Matched[group].Edited,
});

const updateValue = (artikel) => {
  edited.value[artikel] = !edited.value[artikel];
};

const saveDataLocally = () => {
  store.updateTableData({ group, position, edited: edited.value });
  router.push("/pdf");
};
</script>
  <style scoped lang="scss">
@import "../assets/css/vars.scss";
.container {
  height: 100%;
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  overflow: auto;
}
.box-header {
  margin: 15px 0;
  gap: 10px;
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  font-size: 25px;
  color: #fff;
}
.box-header-title {
  background: $main-bg-color;
  border-radius: 16px;
  text-align: center;
  padding: 15px;
  font-size: 25px;
  font-weight: 800;
}
.box-table {
  border-radius: 16px;
  border: 2px solid #fff;
  max-height: calc(100vh - 255px);
  overflow: auto;
  scroll-snap-type: y mandatory;
  scroll-snap-points-y: repeat(50px);
}
.right-col.box {
  justify-content: space-between;
}
</style>
<style>
.top {
  scroll-snap-align: start;
}
</style>