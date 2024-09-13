<template>
  <section class="docs-page">
    <div class="container">
      <h1 class="page-title">Ausschreibungen</h1>

      <div class="toggle-container">
        <div
          class="toggle-option"
          :class="{ active: isActive }"
          @click="toggle(true)"
        >
          <div class="svg-placeholder">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="none"
            >
              <rect
                x="3.60156"
                y="4"
                width="3.65724"
                height="3.71416"
                rx="0.914311"
                :fill="isActive ? '#25425D' : '#E7E6E6'"
              />
              <rect
                x="8.17188"
                y="4"
                width="3.65724"
                height="3.71416"
                rx="0.914311"
                :fill="isActive ? '#25425D' : '#E7E6E6'"
              />
              <rect
                x="12.7422"
                y="4"
                width="3.65724"
                height="3.71416"
                rx="0.914311"
                :fill="isActive ? '#25425D' : '#E7E6E6'"
              />
              <rect
                x="12.7422"
                y="8.64453"
                width="3.65724"
                height="3.71416"
                rx="0.914311"
                :fill="isActive ? '#25425D' : '#E7E6E6'"
              />
              <rect
                x="8.17188"
                y="8.64453"
                width="3.65724"
                height="3.71416"
                rx="0.914311"
                :fill="isActive ? '#25425D' : '#E7E6E6'"
              />
              <rect
                x="3.60156"
                y="8.64453"
                width="3.65724"
                height="3.71416"
                rx="0.914311"
                :fill="isActive ? '#25425D' : '#E7E6E6'"
              />
              <rect
                x="3.60156"
                y="13.2891"
                width="3.65724"
                height="3.71416"
                rx="0.914311"
                :fill="isActive ? '#25425D' : '#E7E6E6'"
              />
              <rect
                x="8.17188"
                y="13.2891"
                width="3.65724"
                height="3.71416"
                rx="0.914311"
                :fill="isActive ? '#25425D' : '#E7E6E6'"
              />
              <rect
                x="12.7422"
                y="13.2852"
                width="3.65724"
                height="3.71416"
                rx="0.914311"
                :fill="isActive ? '#25425D' : '#E7E6E6'"
              />
            </svg>
          </div>
        </div>
        <div
          class="toggle-option"
          :class="{ active: !isActive }"
          @click="toggle(false)"
        >
          <div class="svg-placeholder">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="none"
            >
              <rect
                x="4"
                y="4"
                width="12"
                height="3"
                rx="0.914311"
                :fill="!isActive ? '#25425D' : '#E7E6E6'"
              />
              <rect
                x="4"
                y="9"
                width="12"
                height="3"
                rx="0.914311"
                :fill="!isActive ? '#25425D' : '#E7E6E6'"
              />
              <rect
                x="4"
                y="14"
                width="12"
                height="3"
                rx="0.914311"
                :fill="!isActive ? '#25425D' : '#E7E6E6'"
              />
            </svg>
          </div>
        </div>
      </div>

      <div class="gallery" :class="{ list: !isActive }">
        <div
          class="card"
          v-for="file of store.listDocs"
          :key="file.id"
          @click="onClick(file.id)"
          :class="[file.id === store.idSelectedDocument ? 'active' : '']"
        >
          <div class="card-w-icon">
            <svg :height="isActive ? 170 : 20" :width="isActive ? 150 : 20">
              <use :href="icon + `#pdf`" />
            </svg>
          </div>
          <h3 class="card-title">{{ file.filename }}</h3>
        </div>
      </div>

      <div class="page-footer">
        <PrevPage :path="{ name: 'auth' }" />
        <button
          class="btn hover1"
          :disabled="!store.idSelectedDocument"
          @click="nextPage"
        >
          Bearbeitung starten
        </button>
      </div>
    </div>
    <ModalApp
      :isOpen="isModalOpened"
      @modal-close="closeModal"
      name="first-modal"
    >
      <template #content
        ><h2 class="modal-error-text">{{ errorText }}</h2></template
      >
    </ModalApp>
    <LoaderApp :isLoader="isLoader" />
  </section>
</template>
<script setup>
import { ref } from "vue";
import { useDocsStore } from "../stores/docs";
import { useRouter } from "vue-router";
import PrevPage from "../components/PrevPageApp.vue";
import ModalApp from "../components/ModalApp.vue";
import LoaderApp from "../components/LoaderApp.vue";
import icon from "../assets/icons/pdf-icon.svg";
import { AJAX_ERROR_TEXT } from "../constants";

// State to track the active option
const isActive = ref(true);
const errorText = ref("");
const isLoader = ref(false);

// Function to toggle the active state
const toggle = (state) => {
  isActive.value = state;
};

const store = useDocsStore();
const router = useRouter();

const isModalOpened = ref(false);

const closeModal = () => {
  isModalOpened.value = false;
};

const onClick = (id) => {
  store.selectDocument(id);
};

const nextPage = async () => {
  try {
    isLoader.value = true;
    const filename = store.selectedDocument?.filename;
    await store.setFileData(filename);
    router.push("/pdf");
  } catch (error) {
    errorText.value = error.message;
    isModalOpened.value = true;
    isLoader.value = false;
  }
};
</script>
<style scoped lang="scss">
@import "../assets/css/vars.scss";

.page-title {
  display: grid;
  align-items: center;
  margin: 0 auto 20px;
  color: #fff;
  width: max-content;
  text-align: center;
  padding-top: 60px;
  font-size: 35px;
  font-weight: 800;
}
.container {
  height: 100vh;
  display: grid;
  grid-template-rows: 100px 50px auto 100px;
}
.gallery {
  padding: 5px 0;
  display: grid;
  grid-template-columns: repeat(6, 175px);
  align-items: center;
  justify-content: center;
  gap: 15px;
  overflow: auto;
}

.gallery.list {
  grid-template-columns: auto;
  overflow-y: auto;
}

.gallery.list .card {
  padding: 10px 5px;
  height: fit-content;
  cursor: pointer;
  display: grid;
  gap: 15px;
  grid-template-rows: auto;
  grid-template-columns: auto 1fr;
  align-items: center;
  justify-items: start;
}

.hover1:hover {
  background: #77260a;
}

.card {
  padding: 10px 5px;
  height: fit-content;
  cursor: pointer;
  display: grid;
  gap: 15px;
  grid-template-rows: auto 50px;
  align-content: space-between;
  transition: 0.2s all ease-in-out;

  &:hover {
    padding: 9px 4px;
    transition: 0.2s all ease-in-out;
    border-radius: 16px;
    background: rgba(255, 255, 255, 0.13);
  }

  &.active {
    padding: 9px 4px;

    background: rgba(255, 255, 255, 0.2);
    border-radius: 16px;
    box-shadow: 0 4px 30px rgba(0, 0, 0, 0.1);
    backdrop-filter: blur(5px);
    -webkit-backdrop-filter: blur(5px);
    border: 1px solid rgba(255, 255, 255, 0.3);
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
}

.toggle-container {
  display: flex;
  gap: 5px;
  align-items: center;
  justify-content: space-between;
  width: min-content;
  border-radius: 20px;
  border: 1px solid #e6e6e6;
  padding: 10px;
  background-color: transparent;
  margin-left: auto;
}

.toggle-option {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-grow: 1;
  cursor: pointer;
  border-radius: 10px;
  transition: background-color 0.3s ease;
}

.toggle-option.active {
  background-color: #e8f3ff;
}

.svg-placeholder {
  display: grid;
  align-items: center;
  justify-content: center;
  width: 30px;
  height: 30px;
}
</style>