import { createWebHistory, createRouter } from "vue-router";

import AuthView from "../pages/AuthView.vue";

const routes = [
  { path: "/", name: "auth", component: AuthView },
  {
    path: "/docs",
    name: "docs",
    component: () => import("../pages/DocsView.vue"),
  },
  {
    path: "/pdf",
    name: "pdf",
    component: () => import("../pages/PdfView.vue"),
  },
  {
    path: "/table",
    name: "table",
    component: () => import("../pages/TableView.vue"),
  },
  {
    path: "/update-data",
    name: "update-data",
    component: () => import("../pages/DataUpdateView.vue"),
  },
];

export const router = createRouter({
  history: createWebHistory(),
  routes,
});
