<template>
  <div class="box">
    <div class="header-box">
      <h2 class="header-box-title">Lorem ipsum dolor</h2>
      <p class="header-box-subtitle">{{ filename }}</p>
    </div>
    <div class="main-box">
      <div class="list-groups">
        <slot name="list"></slot>
      </div>
    </div>
    <slot name="footer"></slot>
    <!-- <div class="page-footer">
      <PrevPage />
      <button class="btn" @click="nextPage">Text</button>
    </div> -->
  </div>
</template>
<script setup>
// import { computed } from "vue";
// import { useRouter } from "vue-router";
import PosAndGroupsApp from "../components/PosAndGroupsApp.vue";
// import PrevPage from "../components/PrevPageApp.vue";

// const router = useRouter();

const props = defineProps({
  filename: {
    type: String,
    default: "",
  },
});

// const emit = defineEmits(["callback"]);

// const nextPage = () => {
//   emit('callback')
// };
</script>
<style scoped lang="scss">
@import "../assets/css/vars.scss";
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