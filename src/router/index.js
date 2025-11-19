import { createRouter, createWebHistory } from "vue-router";

const routes = [
  {
    path: "/",
    name: "HomePage",
    component: () => import("@/views/HomePage.vue"),
  },
  {
    path: "/second",
    name: "SecondPage",
    component: () => import("@/views/SecondPage.vue"),
  },
  {
    path: "/third",
    name: "ThirdPage",
    component: () => import("@/views/ThirdPage.vue"),
  },
  {
    path: "/fourth",
    name: "FourthPage",
    component: () => import("@/views/FourthPage.vue"),
  },
];

const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),
  routes,
});

export default router;
