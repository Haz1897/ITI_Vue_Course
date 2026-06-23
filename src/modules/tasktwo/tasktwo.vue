<template>
  <div class="bg-white rounded shadow-sm p-4 border-0">
    <div v-if="isSubmitted">
      <h4 class="fw-bold mb-4 text-success d-flex align-items-center gap-2">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          fill="currentColor"
          class="bi bi-check-circle-fill"
          viewBox="0 0 16 16"
        >
          <path
            d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0m-3.97-3.03a.75.75 0 0 0-1.08.022L7.477 9.417 5.384 7.323a.75.75 0 0 0-1.06 1.06L6.97 11.03a.75.75 0 0 0 1.079-.02l3.992-4.99a.75.75 0 0 0-.01-1.05z"
          />
        </svg>
        Form Submitted Successfully!
      </h4>

      <div class="table-responsive border rounded mb-4">
        <table class="table table-bordered mb-0">
          <tbody>
            <tr>
              <th class="table-light w-25">Title</th>
              <td>{{ formData.title }}</td>
            </tr>
            <tr>
              <th class="table-light">Content</th>
              <td>{{ formData.content }}</td>
            </tr>
            <tr>
              <th class="table-light">Category</th>
              <td>{{ formData.category }}</td>
            </tr>
            <tr>
              <th class="table-light">Series</th>
              <td>{{ formData.series || "None Selected" }}</td>
            </tr>
            <tr>
              <th class="table-light">Share On</th>
              <td>
                <span v-if="formData.shareOn.length === 0" class="text-muted"
                  >None Selected</span
                >
                <span
                  v-for="platform in formData.shareOn"
                  :key="platform"
                  class="badge bg-primary me-1 px-2.5 py-1.5"
                >
                  {{ platform }}
                </span>
              </td>
            </tr>
            <tr>
              <th class="table-light">Share Immediately</th>
              <td>
                <span
                  :class="
                    formData.shareImmediately
                      ? 'text-success fw-bold'
                      : 'text-danger fw-bold'
                  "
                >
                  {{ formData.shareImmediately ? "Yes" : "No" }}
                </span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <button class="btn btn-outline-secondary px-4" @click="goBack">
        &larr; Back to Form
      </button>
    </div>

    <div v-else>
      <div
        v-if="jsError"
        class="alert alert-danger py-2.5 mb-4 d-flex align-items-center gap-2"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="16"
          height="16"
          fill="currentColor"
          class="bi bi-exclamation-triangle-fill flex-shrink-0"
          viewBox="0 0 16 16"
        >
          <path
            d="M8.982 1.566a1.13 1.13 0 0 0-1.96 0L.165 13.233c-.457.778.091 1.767.98 1.767h13.713c.889 0 1.438-.99.98-1.767zM8 5c.535 0 .954.462.9.995l-.35 3.507a.552.552 0 0 1-1.1 0L7.1 5.995A.905.905 0 0 1 8 5m.002 6a1 1 0 1 1 0 2 1 1 0 0 1 0-2"
          />
        </svg>
        <div>{{ jsError }}</div>
      </div>

      <form @submit.prevent="handleSubmit">
        <div class="mb-3">
          <label class="form-label text-muted small fw-medium mb-1"
            >Title</label
          >
          <input
            type="text"
            class="form-control"
            v-model.trim="formData.title"
          />
        </div>

        <div class="mb-3">
          <label class="form-label text-muted small fw-medium mb-1"
            >Content</label
          >
          <input
            type="text"
            class="form-control"
            v-model.trim="formData.content"
          />
        </div>

        <div class="mb-3">
          <label class="form-label d-block text-muted small fw-medium mb-1"
            >Category</label
          >
          <div class="form-check" v-for="cat in categories" :key="cat">
            <input
              class="form-check-input"
              type="radio"
              :id="cat"
              :value="cat"
              v-model="formData.category"
            />
            <label class="form-check-input-label ms-2 text-dark" :for="cat">{{
              cat
            }}</label>
          </div>
        </div>

        <div class="mb-3">
          <label class="form-label text-muted small fw-medium mb-1"
            >series</label
          >
          <select
            class="form-select w-auto min-w-150"
            v-model="formData.series"
          >
            <option value="">-- Select Series --</option>
            <option v-for="s in seriesOptions" :key="s" :value="s">
              {{ s }}
            </option>
          </select>
        </div>

        <div class="mb-3">
          <label class="form-label d-block text-muted small fw-medium mb-1"
            >shareon</label
          >
          <div class="form-check" v-for="platform in platforms" :key="platform">
            <input
              class="form-check-input"
              type="checkbox"
              :id="platform"
              :value="platform"
              v-model="formData.shareOn"
            />
            <label
              class="form-check-input-label ms-2 text-dark"
              :for="platform"
              >{{ platform }}</label
            >
          </div>
        </div>

        <div class="mb-4">
          <div class="form-check">
            <input
              class="form-check-input"
              type="checkbox"
              id="shareImmediately"
              v-model="formData.shareImmediately"
            />
            <label
              class="form-check-input-label ms-2 text-dark fw-medium"
              :class="{ 'text-primary': formData.shareImmediately }"
              for="shareImmediately"
            >
              ShareImmediatly
            </label>
          </div>
        </div>

        <button
          type="submit"
          class="btn btn-primary w-100 py-2.5 fw-semibold shadow-sm"
        >
          Next
        </button>
      </form>
    </div>
  </div>
</template>

<script>
export default {
  name: "TaskTwo",
  data() {
    return {
      // Configuration lists for looping form components
      categories: ["Testing", "Developing", "Networking", "Designing"],
      seriesOptions: ["Volume 1", "Volume 2", "Volume 3"],
      platforms: ["Facebook", "Twitter", "LinkedIN", "Instagram"],

      // Complete state reactive form tracking
      formData: {
        title: "",
        content: "",
        category: "",
        series: "",
        shareOn: [],
        shareImmediately: false,
      },

      // App view state management flags
      isSubmitted: false,
      jsError: "",
    };
  },
  methods: {
    handleSubmit() {
      this.jsError = "";

      if (!this.formData.title) {
        this.jsError = "The Title field cannot be empty.";
        return;
      }
      if (this.formData.title.length < 5) {
        this.jsError = "The Title must be at least 5 characters long.";
        return;
      }

      if (!this.formData.content) {
        this.jsError = "The Content field cannot be empty.";
        return;
      }

      if (!this.formData.category) {
        this.jsError = "Please select a Category.";
        return;
      }

      if (!this.formData.series) {
        this.jsError = "Please select a valid series option from the dropdown.";
        return;
      }

      if (this.formData.shareOn.length === 0) {
        this.jsError = "You must choose at least one platform under 'shareon'.";
        return;
      }

      // If all JS functions return valid:
      this.isSubmitted = true;
    },
    goBack() {
      this.isSubmitted = false;
      this.resetForm();
    },
    resetForm() {
      this.formData = {
        title: "",
        content: "",
        category: "",
        series: "",
        shareOn: [],
        shareImmediately: false,
      };
      this.jsError = "";
    },
  },
};
</script>

<style scoped>
.min-w-150 {
  min-width: 180px;
}
.px-2\.5 {
  padding-left: 0.65rem;
  padding-right: 0.65rem;
}
.py-1\.5 {
  padding-top: 0.35rem;
  padding-bottom: 0.35rem;
}
</style>
