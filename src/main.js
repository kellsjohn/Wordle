import { createApp } from "vue";
import { createPinia } from "pinia";
import App from "./App.vue";
import { router } from "./router";
import { installGuards } from "./router-guard";
import "./assets/tailwind.css";

const app = createApp(App);
app.use(createPinia());
app.use(router);
installGuards(router);
app.mount("#app");
