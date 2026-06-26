import { createRouter, createWebHistory } from 'vue-router';
// Import matching your exact folder structures
import TaskDashboard from '../modules/taskone/taskdashboard.vue';
import BookCatalog from '../modules/books/bookcatalog.vue'; 

const routes = [
  {
    path: '/',
    redirect: '/students'
  },
  {
    path: '/students',
    name: 'Students',
    component: TaskDashboard
  },
  {
    path: '/books',
    name: 'Books',
    component: BookCatalog
  }
];

const router = createRouter({
  history: createWebHistory(),
  routes
});

export default router;