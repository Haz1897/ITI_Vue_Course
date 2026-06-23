<template>
  <div>
    <div class="bg-white rounded shadow-sm overflow-hidden border-0">
      <div class="table-responsive">
        <table class="table table-hover align-middle mb-0">
          <thead class="table-light border-bottom">
            <tr>
              <th class="py-3 px-4">ID</th>
              <th class="py-3">Name</th>
              <th class="py-3">City</th>
            </tr>
          </thead>
          <tbody>
            <tr v-if="students.length === 0">
              <td colspan="3" class="text-center text-muted py-4">
                No students registered yet.
              </td>
            </tr>
            <tr v-for="student in students" :key="student.id">
              <td class="px-4 fw-medium text-secondary">#{{ student.id }}</td>
              <td class="fw-bold">{{ student.name }}</td>
              <td>
                <span class="badge bg-light text-dark border">{{
                  student.city
                }}</span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div
        class="bg-light p-3 border-top d-flex justify-content-between align-items-center"
      >
        <span class="text-muted fw-semibold"
          >Total Students: {{ students.length }}</span
        >
        <button
          class="btn btn-primary px-4 shadow-sm"
          @click="showModal = true"
        >
          + Add Student
        </button>
      </div>
    </div>

    <div v-if="showModal" class="modal-backdrop fade show"></div>

    <div
      v-if="showModal"
      class="modal fade show d-block"
      tabindex="-1"
      @click.self="closeModal"
    >
      <div class="modal-dialog modal-dialog-centered">
        <div class="modal-content border-0 shadow">
          <div class="modal-header bg-light border-bottom-0">
            <h5 class="modal-title fw-bold">Register Student</h5>
            <button
              type="button"
              class="btn-close"
              @click="closeModal"
              aria-label="Close"
            ></button>
          </div>

          <form
            @submit.prevent="validateAndSubmit"
            :class="{ 'was-validated': formSubmitted }"
            novalidate
          >
            <div class="modal-body px-4 pt-2">
              <div v-if="jsError" class="alert alert-danger py-2 mb-3">
                {{ jsError }}
              </div>

              <div class="mb-3">
                <label class="form-label fw-medium text-muted small"
                  >Full Name</label
                >
                <input
                  type="text"
                  class="form-control"
                  v-model.trim="newStudent.name"
                  pattern="[a-zA-Z ]{3,}"
                  required
                  minlength="3"
                />
                <div class="invalid-feedback">
                  A valid name (3+ letters and no numbers) is required.
                </div>
              </div>

              <div class="mb-4">
                <label class="form-label fw-medium text-muted small"
                  >City</label
                >
                <input
                  type="text"
                  class="form-control"
                  v-model.trim="newStudent.city"
                  pattern="[a-zA-Z ]{2,}"
                  minlength="2"
                  required
                />
                <div class="invalid-feedback">
                  City is required and must contain letters only.
                </div>
              </div>
            </div>

            <div class="modal-footer bg-light border-top-0">
              <button
                type="button"
                class="btn btn-outline-secondary"
                @click="closeModal"
              >
                Cancel
              </button>
              <button type="submit" class="btn btn-primary px-4">Save</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "TaskOne",
  data() {
    return {
      // Data context resides exclusively inside Task 1 now
      students: [],
      newStudent: { name: "", city: "" },
      formSubmitted: false,
      jsError: "",
      showModal: false,
    };
  },
  methods: {
    validateAndSubmit(event) {
      this.formSubmitted = true;
      this.jsError = "";

      if (!event.target.checkValidity()) return;
      if (/\d/.test(this.newStudent.name)) {
        this.jsError = "Name cannot contain numbers.";
        return;
      }
      if (/\d/.test(this.newStudent.city)) {
        this.jsError = "City cannot contain numbers.";
        return;
      }

      this.addStudent();
    },
    addStudent() {
      const maxId = this.students.reduce(
        (max, s) => (s.id > max ? s.id : max),
        0,
      );
      this.students.push({
        id: maxId + 1,
        name: this.newStudent.name,
        city: this.newStudent.city,
      });

      this.closeModal();
    },
    closeModal() {
      this.showModal = false;
      this.newStudent.name = "";
      this.newStudent.city = "";
      this.formSubmitted = false;
      this.jsError = "";
    },
  },
};
</script>
