import { createApp } from "vue";
import "./style.css";
import App from "./App.vue";
import router from "./router";
import { createPinia } from "pinia";
import { makeServer } from "./mock/server";

const app = createApp(App);
const pinia = createPinia();
if (import.meta.env.DEV) {
  makeServer();
}

app.use(router);
app.use(pinia);
app.mount("#app");
