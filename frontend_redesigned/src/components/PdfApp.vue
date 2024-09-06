<template>
  <vue-pdf-app
    class="vue-pdf"
    :page-number="1"
    :pdf="`/pdf_files/${pdf}`"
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
