<template>
  <section>
    <div class="container">
      <h1 class="page-title">Title title title</h1>
      <div class="gallery">
        <div
          class="card"
          v-for="file of store.listDocs"
          :key="file.id"
          @click="onClick(file.id)"
          :class="[file.id === store.idSelectedDocument ? 'active' : '']"
        >
          <div class="card-w-icon">
            <svg height="200" width="200">
              <use :href="icon + `#pdf`" />
            </svg>
          </div>
          <h3 class="card-title">{{ file.filename }}</h3>
        </div>
      </div>
      <div class="page-footer">
        <PrevPage />
        <button
          class="btn"
          :disabled="!store.idSelectedDocument"
          @click="nextPage"
        >
          Text
        </button>
      </div>
    </div>
  </section>
</template>
<script setup>
import { useDocsStore } from "../stores/docs";
import { useRouter } from "vue-router";
import PrevPage from "../components/PrevPageApp.vue";
import icon from "../assets/icons/pdf-icon.svg";

const store = useDocsStore();
const router = useRouter();

const onClick = (id) => {
  store.selectDocument(id);
};

const nextPage = async () => {
  try {
    const filename = store.selectedDocument?.filename;
    await store.setFileData(filename);
    router.push("/pdf");
  } catch (error) {
    console.log("error ", error);
  }
};
</script>
<style scoped lang="scss">
@import "../assets/css/vars.scss";
.page-title {
  margin: 20px auto;
  color: #fff;
  width: max-content;
  text-align: center;
  padding: 10px 20px;
  background: $main-bg-color;
  font-size: 25px;
}
.container {
  height: 100vh;
  display: grid;
  grid-template-rows: 90px auto 70px;
}
.gallery {
  padding: 5px 0;
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  gap: 15px;
  overflow: auto;
}

.card {
  padding-top: 15px;
  &.active {
    background: #00559f7d;
    outline: 3px solid $main-bg-color;
  }
}

.card-w-icon {
  display: grid;
  place-items: center;
}

.card-title {
  text-align: center;
  font-size: 16px;
  font-weight: 600;
  padding: 15px 0;
}
</style>