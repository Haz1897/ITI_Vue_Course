<template>
  <div id="app-wrapper">
    <Header />
    <router-view />
    <Footer />
  </div>
</template>

<script>
import Header from "./modules/header/header.vue";
import Footer from "./modules/footer/footer.vue";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";

export default {
  name: "App",
  components: {
    Header,
    Footer,
  }
};
</script>

<style>
#app-wrapper {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  background-color: #f8f9fa;
}
</style>