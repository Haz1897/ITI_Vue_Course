<template>
  <div id="app-wrapper">
    <AppHeader />

    <div class="container-fluid main-content py-5 px-md-5">
      <div class="row g-4">
        <div class="col-md-3 col-lg-2">
          <div class="bg-white p-3 rounded shadow-sm">
            <div class="nav flex-column nav-pills gap-1">
              <button
                @click="active = 1"
                class="nav-link shadow-sm"
                :class="{ active: active == 1, 'text-dark': active != 1 }"
              >
                Task 1
              </button>
              <button
                @click="active = 2"
                class="nav-link"
                :class="{ active: active == 2, 'text-dark': active != 2 }"
              >
                Task 2
              </button>
            </div>
          </div>
        </div>

        <div class="col-md-9 col-lg-10">
          <TaskOne v-show="active == 1" />

          <div v-show="active == 2">
            <TaskTwo />
          </div>
        </div>
      </div>
    </div>

    <AppFooter />
  </div>
</template>

<script>
import AppHeader from "./modules/header/header.vue";
import AppFooter from "./modules/footer/footer.vue";
import TaskOne from "./modules/taskone/taskone.vue";
import TaskTwo from "./modules/tasktwo/tasktwo";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
export default {
  name: "App",
  components: {
    AppHeader,
    AppFooter,
    TaskOne,
    TaskTwo,
  },
  data() {
    return {
      active: 1,
    };
  },
};
</script>

<style>
#app-wrapper {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  background-color: #f8f9fa;
}
.main-content {
  flex: 1;
}
.modal-backdrop {
  z-index: 1040;
}
.modal {
  z-index: 1055;
}
</style>
