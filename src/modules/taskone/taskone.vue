<template>
  <div>
    <div class="bg-white rounded shadow-sm overflow-hidden border-0">
      <div class="table-responsive">
        <table class="table table-hover align-middle mb-0 text-center">
          <thead class="table-light border-bottom">
            <tr>
              <th class="py-3">ID</th>
              <th class="py-3">Name</th>
              <th class="py-3">City</th>
              <th class="py-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr v-if="students.length === 0">
              <td colspan="4" class="text-center text-muted py-4">No records found inside server database.</td>
            </tr>
            <tr v-for="student in students" :key="student.id">
              <td class="fw-medium text-secondary">#{{ student.id }}</td>
              <td class="fw-bold">{{ student.name }}</td>
              <td><span class="badge bg-light text-dark border">{{ student.city }}</span></td>
              <td>
                <div class="d-flex justify-content-center gap-2">
                  <button class="btn btn-sm btn-outline-warning" @click="openEditModal(student)">Edit</button>
                  <button class="btn btn-sm btn-outline-danger" @click="deleteStudent(student.id)">Delete</button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="bg-light p-3 border-top d-flex justify-content-between align-items-center">
        <span class="text-muted fw-semibold">Total Records: {{ students.length }}</span>
        <button class="btn btn-primary px-4 shadow-sm" @click="showModal = true; isEditMode = false">
          + Add Student
        </button>
      </div>
    </div>

    <div v-if="showModal" class="modal-backdrop fade show"></div>
    <div v-if="showModal" class="modal fade show d-block" tabindex="-1" @click.self="closeModal">
      <div class="modal-dialog modal-dialog-centered">
        <div class="modal-content border-0 shadow">
          <div class="modal-header bg-light border-bottom-0">
            <h5 class="modal-title fw-bold">{{ isEditMode ? 'Modify Entry' : 'Register Student' }}</h5>
            <button type="button" class="btn-close" @click="closeModal"></button>
          </div>

          <form @submit.prevent="validateAndSubmit" :class="{ 'was-validated': formSubmitted }" novalidate>
            <div class="modal-body px-4 pt-2">
              <div v-if="jsError" class="alert alert-danger py-2 mb-3">{{ jsError }}</div>
              <div class="mb-3">
                <label class="form-label fw-medium text-muted small">Full Name</label>
                <input type="text" class="form-control" v-model.trim="currentStudent.name" pattern="[a-zA-Z ]{3,}" required minlength="3" />
              </div>
              <div class="mb-4">
                <label class="form-label fw-medium text-muted small">City</label>
                <input type="text" class="form-control" v-model.trim="currentStudent.city" pattern="[a-zA-Z ]{2,}" minlength="2" required />
              </div>
            </div>
            <div class="modal-footer bg-light border-top-0">
              <button type="button" class="btn btn-outline-secondary" @click="closeModal">Cancel</button>
              <button type="submit" class="btn btn-primary px-4">Save Changes</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import axios from 'axios';

const API_URL = "http://localhost:3000/students";

export default {
  name: "TaskOne",
  data() {
    return {
      students: [],
      currentStudent: { id: null, name: "", city: "" },
      formSubmitted: false,
      jsError: "",
      showModal: false,
      isEditMode: false
    };
  },
  mounted() {
    this.fetchStudents();
  },
  methods: {
    async fetchStudents() {
      try {
        const response = await axios.get(API_URL);
        this.students = response.data;
      } catch (err) {
        this.jsError = "Failed to load database records.";
      }
    },
    validateAndSubmit(event) {
      this.formSubmitted = true;
      this.jsError = "";
      if (!event.target.checkValidity()) return;
      if (/\d/.test(this.currentStudent.name) || /\d/.test(this.currentStudent.city)) {
        this.jsError = "Numerical inputs are forbidden.";
        return;
      }
      this.isEditMode ? this.updateStudent() : this.createStudent();
    },
    async createStudent() {
      try {
        const payload = {
          name: this.currentStudent.name,
          city: this.currentStudent.city
        };
        await axios.post(API_URL, payload);
        this.fetchStudents();
        this.closeModal();
      } catch (err) {
        this.jsError = "Error creating record server-side.";
      }
    },
    openEditModal(student) {
      this.isEditMode = true;
      this.currentStudent = { ...student }; // Break reference via cloning object properties
      this.showModal = true;
    },
    async updateStudent() {
      try {
        await axios.put(`${API_URL}/${this.currentStudent.id}`, this.currentStudent);
        this.fetchStudents();
        this.closeModal();
      } catch (err) {
        this.jsError = "Error updating entry.";
      }
    },
    async deleteStudent(id) {
      if (!confirm("Are you sure you want to drop this entry?")) return;
      try {
        await axios.delete(`${API_URL}/${id}`);
        this.fetchStudents();
      } catch (err) {
        this.jsError = "Failed to erase target database row.";
      }
    },
    closeModal() {
      this.showModal = false;
      this.currentStudent = { id: null, name: "", city: "" };
      this.formSubmitted = false;
      this.jsError = "";
    }
  }
};
</script>