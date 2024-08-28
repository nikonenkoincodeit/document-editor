<template>
  <div class="box">
    <div class="header-box">
      <h2 class="header-box-title">Lorem ipsum dolor</h2>
      <p class="header-box-subtitle">{{ filename }}</p>
    </div>
    <div class="main-box">
      <div class="list-groups">
        <div v-for="i in 30" :key="i">Hello {{ i }}</div>
      </div>
    </div>
    <div class="page-footer">
      <PrevPage />
      <button class="btn" @click="nextPage">Text</button>
    </div>
  </div>
</template>
<script setup>
import PrevPage from "../components/PrevPageApp.vue";

defineProps({
  filename: {
    type: String,
    default: "",
  },
});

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
  border: 1px solid red;
  overflow: auto;
  flex-grow: 2;
  padding: 10px;
}
.footer-box {
}
</style>