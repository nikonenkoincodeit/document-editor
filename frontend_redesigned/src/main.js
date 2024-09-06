import { createApp } from "vue";
import { createPinia } from "pinia";
import { router } from "./router/index";
import App from "./App.vue";

import "@fontsource/roboto/400.css";
import "@fontsource/roboto/500.css";
import "@fontsource/roboto/700.css";
import "./assets/css/main.scss";

const pinia = createPinia();

const app = createApp(App);

app.use(router);
app.use(pinia);
app.mount("#app");
