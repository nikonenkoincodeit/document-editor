<template>
  <vue-pdf-app
    class="vue-pdf"
    :page-number="1"
    :pdf="`../../public/pdf_files/${pdf}`"
    :config="config"
  >
  </vue-pdf-app>
</template>
<script setup>
import { ref } from "vue";
import VuePdfApp from "vue3-pdf-app";
import "vue3-pdf-app/dist/icons/main.css";

defineProps({
  pdf: {
    type: String,
    require: true,
  },
});

const config = ref({
  sidebar: false,
  secondaryToolbar: false,
  toolbar: {
    toolbarViewerRight: false,
    toolbarViewerMiddle: false,
  },
});
//@pages-rendered="pagesRendered"
// const pagesRendered = (pdfApp) => {
//   //PDFFindBar
//   console.log("pdfApp ", pdfApp);
// pdfApp.eventBus.dispatch("find", {
//   query: "30",
// });

// pdfApp.eventBus.dispatch("pagenumberchanged", {
//   value: 2,
// });

// this.eventBus.dispatch("find", {
//     source: this,
//     type,
//     query: this.findField.value,
//     caseSensitive: this.caseSensitive.checked,
//     entireWord: this.entireWord.checked,
//     highlightAll: this.highlightAll.checked,
//     findPrevious: findPrev,
//     matchDiacritics: this.matchDiacritics.checked,
//   });
// };
</script>
<style scoped lang="scss">
.vue-pdf {
  padding: 10px;
  height: calc(100vh - 20px);
  margin: 10px;
  border-radius: 16px;
  border: 1px solid rgba(255, 255, 255, 0.3);
}
</style>
