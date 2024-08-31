<template>
  <div class="block">
    <div class="block-header">
      <div class="left-col">
        <svg width="24" height="24" class="icon">
          <use :href="`${icon}#arrow`" />
        </svg>
        Pos. {{ position }}
      </div>
    </div>
    <ul class="block-list">
      <li class="block-list-item" v-for="item of values" :key="item.id">
        <label>
          <input
            type="checkbox"
            @change="onChange"
            :value="item.id"
            :checked="articles.includes(item.id)"
          />
          <span class="custom-checkbox"></span>
        </label>

        <p>Artikel: {{ item.Artikel }}</p>
        <p class="block-list-item-text">{{ item.Kurztext }}</p>
        <p></p>
      </li>
    </ul>
  </div>
</template>
  <script setup>
import { computed, ref } from "vue";
import { useRouter } from "vue-router";
import { useDocsStore } from "../stores/docs";
import icon from "../assets/icons/arrow.svg";

const emit = defineEmits(["updateArray"]);

const props = defineProps({
  position: {
    type: String,
  },
  values: {
    type: Object,
  },
  articles: {
    type: Array,
  },
});

const store = useDocsStore();
const router = useRouter();

// const selectedOptions = computed(()=> props.);

const onChange = (event) => {
  emit("updateArray", event.target.value);
  // console.log("group ", group);
  // store.setPosition({ group, position: props.position });
  // router.push("/table");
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
}
.block-list-item-text {
  text-decoration: underline;
}

input[type="checkbox"] {
  display: none;
}

.custom-checkbox {
  display: inline-block;
  position: relative;
  width: 24px;
  height: 24px;
  border: 2px solid rgb(140, 140, 140);
  border-radius: 4px;
  cursor: pointer;
}

input[type="checkbox"]:checked + .custom-checkbox::after {
  content: "";
  position: absolute;
  left: 7px;
  top: 0;
  width: 8px;
  height: 16px;
  border: solid rgb(37, 37, 37);
  border-width: 0 2px 2px 0;
  transform: rotate(45deg);
}

.custom-checkbox:hover {
  background-color: #f0f0f0;
}
</style>