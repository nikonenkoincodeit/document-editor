<template>
  <table>
    <thead class="thead">
      <tr>
        <th v-for="key of tableData?.head" :key="key">{{ key }}</th>
      </tr>
    </thead>
    <tbody class="tbody">
      <template v-for="[id, value] in sortByÄhnlichkeitBottom" :key="id">
        <tr
          @click="onClick(value.Artikel.top)"
          :class="[edited[value.Artikel.top] ? 'active' : '']"
        >
          <td v-for="key of tableData?.head" :key="key">
            {{ value[key]?.top }}
          </td>
        </tr>
        <tr
          @click="onClick(value.Artikel.top)"
          :class="[edited[value.Artikel.top] ? 'active' : '']"
        >
          <td v-for="key of tableData?.head" :key="key">
            {{
              key === "Ähnlichkeit"
                ? value[key]?.bottom + "%"
                : value[key]?.bottom
            }}
          </td>
        </tr>
      </template>
    </tbody>
  </table>
</template>
<script setup>
import { computed } from "vue";
const props = defineProps({
  tableData: {
    type: Object,
    required: true,
  },
  edited: {
    type: Object,
    required: true,
  },
});

const emit = defineEmits(["updateValue"]);

const onClick = (id) => {
  emit("updateValue", id);
};

const sortByÄhnlichkeitBottom = computed(() => {
  const entries = Object.entries(props.tableData?.body);
  const result = entries.toSorted(
    (a, b) => b[1].Ähnlichkeit.bottom - a[1].Ähnlichkeit.bottom
  );

  return result;
});
</script>
<style scoped lang="scss">
@import "../assets/css/vars.scss";
table {
  width: 100%;
  border-collapse: collapse;
}

th,
td {
  padding: 10px;
  text-align: center;
  border: 2px solid #fff;
}

tr {
  cursor: pointer;
  background: #e7eaea;
}

tr:nth-child(odd) {
  background: #cbd2d3;
}

tr.active {
  background: #438cd4 !important;
}

th {
  background: $main-bg-color;
  font-weight: 700;
  color: #fff;
}
</style>