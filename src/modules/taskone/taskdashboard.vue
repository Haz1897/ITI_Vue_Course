<template>
  <div class="container-fluid flex-grow-1 py-2 px-md-5">
    <div class="row g-4">
      
      <div class="col-md-3 col-lg-2">
        <div class="bg-white p-3 rounded shadow-sm">
          <div class="small fw-bold text-muted text-uppercase mb-2 tracking-wider px-2">Lab 3 Tasks</div>
          <div class="nav flex-column nav-pills gap-1">
            <button @click="active = 1" class="nav-link shadow-sm text-start" :class="{ active: active == 1, 'text-dark': active!=1 }">
              Task 1 (CRUD List)
            </button>
            <button @click="active = 2" class="nav-link shadow-sm text-start" :class="{ active: active == 2, 'text-dark': active!=2 }">
              Task 2 (Form View)
            </button>
          </div>
        </div>
      </div>

      <div class="col-md-9 col-lg-10">
        <TaskOne v-show="active == 1" />
        <TaskTwo v-show="active == 2" />
      </div>

    </div>
  </div>
</template>

<script>
import TaskOne from "./taskone.vue";
import TaskTwo from "../tasktwo/tasktwo.vue";

export default {
  name: "TaskDashboard",
  components: { TaskOne, TaskTwo },
  data() {
    return { active: 1 };
  }
};
</script>