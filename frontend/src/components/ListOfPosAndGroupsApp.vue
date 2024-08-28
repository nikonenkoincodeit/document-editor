<template>
  <div class="box">
    <div class="header-box">
      <h2 class="header-box-title">Lorem ipsum dolor</h2>
      <p class="header-box-subtitle">{{ filename }}</p>
    </div>
    <div class="main-box">
      <div class="list-groups">
        <PosAndGroupsApp
          v-for="position of positions"
          :key="position"
          :position="position"
          :value="positionsMatched[position]"
        />
      </div>
    </div>
    <div class="page-footer">
      <PrevPage />
      <button class="btn" @click="nextPage">Text</button>
    </div>
  </div>
</template>
<script setup>
import { computed } from "vue";
import PosAndGroupsApp from "../components/PosAndGroupsApp.vue";
import PrevPage from "../components/PrevPageApp.vue";

const props = defineProps({
  filename: {
    type: String,
    default: "",
  },
  positionsMatched: {
    type: Object,
  },
});

const positions = computed(() => Object.keys(props?.positionsMatched));

const nextPage = () => {};
</script>
<style scoped lang="scss">
@import "../assets/css/vars.scss";
.box {
  display: flex;
  flex-direction: column;
  max-height: 100vh;
}
.header-box {
  text-align: center;
  color: #fff;
  padding: 15px;
  font-size: 25px;
  font-weight: 500;
  background: $main-bg-color;
}
.header-box-title {
  margin-bottom: 10px;
}

.main-box {
  overflow: auto;
  flex-grow: 2;
  padding: 10px;
}
</style>