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
        <p class="block-list-item-text">Lorem ipsum dolor sit amet.</p>
        <p>0</p>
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
  border: 2px solid rgb(140, 140, 140);
  border-bottom: 0;
}
.block-list-item {
  background: #fff;
  cursor: pointer;
  padding: 10px;
  border-bottom: 2px solid rgb(140, 140, 140);
  &.active {
    background: #235d97;
  }
}
.block-list-item-text {
  text-decoration: underline;
}
</style>