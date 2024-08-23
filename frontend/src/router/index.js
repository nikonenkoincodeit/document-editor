import { createWebHistory, createRouter } from "vue-router";

// import DocsView from "../pages/DocsView.vue";
import AuthView from "../pages/AuthView.vue";
import PdfView from "../pages/PdfView.vue";
import TableView from "../pages/TableView.vue";
import SaveDataView from "../pages/SaveDataView.vue";

const routes = [
  { path: "/", name: "auth", component: AuthView },
  { path: "/docs", name: "docs", component: import("../pages/DocsView.vue") },
  { path: "/pdf", name: "pdf", component: import("../pages/PdfView.vue") },
  {
    path: "/table",
    name: "table",
    component: import("../pages/TableView.vue"),
  },
  {
    path: "/save-data",
    name: "save-data",
    component: import("../pages/SaveDataView.vue"),
  },
];

export const router = createRouter({
  history: createWebHistory(),
  routes,
});
