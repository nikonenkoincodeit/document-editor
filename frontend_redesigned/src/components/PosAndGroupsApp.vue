<template>
  <div class="block">
    <div class="block-header">
      <div class="left-col">
        <svg width="24" height="24" class="icon">
          <use :href="`${icon}#arrow`" />
        </svg>
        Pos. {{ position }}
      </div>
      <div class="right-col">Score</div>
    </div>
    <ul class="block-list">
      <li
        class="block-list-item"
        v-for="group of groups"
        :key="group"
        @click="onClick(group)"
        :class="[getClass(group) ? 'active' : '']"
      >
        <p>Gruppe: {{ group }}</p>
        <p class="block-list-item-text">geeignete Artikel anzeigen</p>
        <p>{{ value?.Groups_Matched[group].Score }}</p>
      </li>
    </ul>
  </div>
</template>
<script setup>
import { computed } from "vue";
import { useRouter } from "vue-router";
import { useDocsStore } from "../stores/docs";
import icon from "../assets/icons/arrow.svg";

const props = defineProps({
  position: {
    type: String,
  },
  value: {
    type: Object,
  },
});

const store = useDocsStore();
const router = useRouter();

const groups = computed(() => Object.keys(props?.value?.Groups_Matched));

const onClick = (group) => {
  store.setPosition({ group, position: props.position });
  router.push("/table");
};

const getClass = (group) => {
  return Object.values(props?.value?.Groups_Matched[group].Edited).some(
    (el) => el
  );
};
</script>
<style scoped lang="scss">
.block + .block {
  margin-top: 1px;
}
.left-col,
.block-header,
.block-list-item {
  gap: 10px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.block-header {
  padding: 10px;
}
.icon {
  transform: rotate(180deg);
}
.block-list {
  border-bottom: 0;
}
.block-list-item:hover {
  background: #b76b4f;
  transition: 0.2s all ease-in-out;
  border: 1px solid #b76b4f;
}
.block-list-item {
  transition: 0.2s all ease-in-out;
  margin-bottom: 3px;
  border-radius: 16px;
  border: 1px solid rgba(255, 255, 255, 0.3);

  background: #fffbf8ba;
  cursor: pointer;
  padding: 10px;
  &.active {
    background: #e3ab7b;
  }
}
.block-list-item-text {
  text-decoration: underline;
}
</style>