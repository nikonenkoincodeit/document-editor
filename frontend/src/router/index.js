import { createWebHistory, createRouter } from "vue-router";
import { useAuthStore } from "../stores/auth";

import AuthView from "../pages/AuthView.vue";

const routes = [
  { path: "/", name: "auth", component: AuthView },
  {
    path: "/docs",
    name: "docs",
    component: () => import("../pages/DocsView.vue"),
    meta: { requiresAuth: true },
  },
  {
    path: "/pdf",
    name: "pdf",
    component: () => import("../pages/PdfView.vue"),
    meta: { requiresAuth: true },
  },
  {
    path: "/table",
    name: "table",
    component: () => import("../pages/TableView.vue"),
    meta: { requiresAuth: true },
  },
  {
    path: "/update-data",
    name: "update-data",
    component: () => import("../pages/DataUpdateView.vue"),
    meta: { requiresAuth: true },
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

router.beforeEach((to, from, next) => {
  const authStore = useAuthStore();

  if (to.meta.requiresAuth && !authStore.isLogin) {
    next("/");
  } else {
    next();
  }
});

export { router };
