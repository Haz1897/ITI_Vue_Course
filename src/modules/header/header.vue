<template>
  <nav class="navbar navbar-expand-lg navbar-dark bg-dark shadow-sm py-3 mb-5">
    <div class="container-fluid px-md-5">
        <span class="navbar-brand fw-bold text-uppercase tracking-wider d-flex align-items-center gap-2">Lab 3</span>

      <div class="ms-auto d-flex align-items-center gap-2">
        <router-link 
          to="/students" 
          class="btn px-4 transition-all"
          :class="$route.path === '/students' ? 'btn-primary shadow-sm' : 'btn-outline-light border-0'"
        >
          Show Students
        </router-link>
        
        <router-link 
          to="/books" 
          class="btn px-4 transition-all"
          :class="$route.path === '/books' ? 'btn-primary shadow-sm' : 'btn-outline-light border-0'"
        >
          Show Books
        </router-link>
      </div>
    </div>
  </nav>
</template>

<script>
export default {
  name: "AppHeader"
}
</script>

<style scoped>
.transition-all {
  transition: all 0.25s ease-in-out;
}
</style>