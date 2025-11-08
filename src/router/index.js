import { createRouter, createWebHistory } from "vue-router";
import Home from "../pages/Home.vue";
import DetailPage from "../pages/DetailPage.vue";

const routes = [
  { path: "/", name: "Home", component: Home },
  { path: "/detail/:id", name: "Detail", component: DetailPage },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});
export default router;
