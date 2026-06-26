<template>
  <div class="container-fluid flex-grow-1 p-0">
    <div class="d-flex justify-content-between align-items-center mb-5 bg-white p-3 rounded shadow-sm">
      <h4 class="mb-0 fw-bold text-secondary">
        {{ isHomePage ? 'Global Book Catalog' : 'Your Selected Reading List' }}
      </h4>
      <div class="d-flex gap-2">
        <button 
          class="btn d-flex align-items-center gap-2 position-relative"
          :class="isHomePage ? 'btn-outline-primary' : 'btn-primary'"
          @click="isHomePage = !isHomePage"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-list-check" viewBox="0 0 16 16">
            <path fill-rule="evenodd" d="M5 11.5a.5.5 0 0 1 .5-.5h9a.5.5 0 0 1 0 1h-9a.5.5 0 0 1-.5-.5m0-4a.5.5 0 0 1 .5-.5h9a.5.5 0 0 1 0 1h-9a.5.5 0 0 1-.5-.5m0-4a.5.5 0 0 1 .5-.5h9a.5.5 0 0 1 0 1h-9a.5.5 0 0 1-.5-.5M3.854 2.146a.5.5 0 0 1 .5-.708l-1.5 1.5a.5.5 0 0 1-.708 0l-.5-.5a.5.5 0 1 1 .708-.708L2 3.293l1.146-1.147a.5.5 0 0 1 .708 0m0 4a.5.5 0 0 1 0 .708l-1.5 1.5a.5.5 0 0 1-.708 0l-.5-.5a.5.5 0 1 1 .708-.708L2 7.293l1.146-1.147a.5.5 0 0 1 .708 0m0 4a.5.5 0 0 1 0 .708l-1.5 1.5a.5.5 0 0 1-.708 0l-.5-.5a.5.5 0 0 1 .708-.708l.146.147 1.146-1.147a.5.5 0 0 1 .708 0"/>
          </svg>
          {{ isHomePage ? 'Show List' : 'Go Back to Books' }}
          
          <span v-if="addedBooks.length > 0" class="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
            {{ addedBooks.length }}
          </span>
        </button>
      </div>
    </div>

    <div v-show="!isHomePage" class="p-4 bg-white rounded shadow-sm mb-4">
      <table class="table table-hover align-middle mb-0">
        <thead class="table-light">
          <tr>
            <th scope="col" class="py-3 px-4">Book Name</th>
            <th scope="col" class="py-3 text-end" style="width: 150px">Price</th>
            <th scope="col" class="py-3 text-center" style="width: 100px">Action</th>
          </tr>
        </thead>
        <tbody>
          <tr v-if="addedBooks.length === 0">
            <td colspan="3" class="text-center text-muted py-4">
              No books added to your list yet.
            </td>
          </tr>
          <tr v-for="(book, index) in addedBooks" :key="book.ISBN">
            <td class="px-4 fw-semibold text-dark">{{ book.Name }}</td>
            <td class="text-end fw-bold text-success">{{ formatSAR(book.price) }}</td>
            <td class="text-center">
              <button @click="removeBook(index)" class="btn btn-sm btn-outline-danger d-inline-flex align-items-center justify-content-center p-2 rounded-circle" title="Remove book">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-trash3" viewBox="0 0 16 16">
                  <path d="M6.5 1h3a.5.5 0 0 1 .5.5v1H6v-1a.5.5 0 0 1 .5-.5M11 2.5v-1A1.5 1.5 0 0 0 9.5 0h-3A1.5 1.5 0 0 0 5 1.5v1H1.5a.5.5 0 0 0 0 1h.538l.853 10.66A2 2 0 0 0 4.885 16h6.23a2 2 0 0 0 1.994-1.84l.853-10.66h.538a.5.5 0 0 0 0-1zm1.958 1-.846 10.58a1 1 0 0 1-.997.92h-6.23a1 1 0 0 1-.997-.92L3.042 3.5zm-7.487 1a.5.5 0 0 1 .528.47l.5 8.5a.5.5 0 0 1-.998.06L5 5.03a.5.5 0 0 1 .47-.53Zm5.058 0a.5.5 0 0 1 .47.53l-.5 8.5a.5.5 0 1 1-.998-.06l.5-8.5a.5.5 0 0 1 .528-.47M8 4.5a.5.5 0 0 1 .5.5v8.5a.5.5 0 0 1-1 0V5a.5.5 0 0 1 .5-.5"/>
                </svg>
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <div v-show="isHomePage" class="row row-cols-1 row-cols-md-2 row-cols-xl-3 g-4">
      <div class="col" v-for="book in allBooks" :key="book.ISBN">
        <div class="card h-100 border-0 shadow-sm overflow-hidden position-relative">
          <span class="badge bg-primary position-absolute top-0 start-0 m-3 z-1 px-3 py-2 rounded-pill fs-7 fw-semibold">
            {{ book.Category }}
          </span>
          
          <div class="d-flex align-items-center justify-content-center overflow-hidden" :style="{ backgroundColor: book.coverColor || '#eaeaea', height: '240px' }">
            <img :src="book.Image" class="img-fluid max-h-200 object-fit-contain shadow-sm rounded" alt="Book Cover" />
          </div>

          <div class="card-body p-4 d-flex flex-column">
            <span class="text-uppercase text-muted fs-7 fw-bold mb-1">By {{ book.author }}</span>
            <h5 class="card-title text-dark fw-bold mb-2">{{ book.Name }}</h5>
            <p class="card-text text-secondary small line-clamp-3 mb-4 flex-grow-1">{{ book.description }}</p>
            
            <div class="border-top border-bottom py-2 my-3">
              <div class="row text-center g-0">
                <div class="col-6 border-end">
                  <div class="text-muted small fs-7">Pages</div>
                  <div class="fw-bold" :class="{ 'more-pages': book.numberOfPages >= 400, 'less-pages': book.numberOfPages < 400 }">
                    {{ book.numberOfPages }}
                  </div>
                </div>
                <div class="col-6">
                  <div class="text-muted small fs-7">Available Copies</div>
                  <div class="fw-semibold text-dark fs-7">{{ book.availableCopies }}</div>
                </div>
              </div>
            </div>

            <div class="d-flex align-items-center justify-content-between mt-auto pt-2">
              <div>
                <span class="text-muted small d-block">Price</span>
                <span class="fs-4 fw-bold text-success">{{ formatSAR(book.price) }}</span>
              </div>
              
              <button 
                class="btn btn-outline-primary px-3 py-2 fw-semibold"
                @click="addBook(book)"
                :disabled="isAdded(book)"
              >
                {{ isAdded(book) ? 'Added to List' : 'Add to List' }}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import books from "./books.js"
export default {
  name: "BookCatalog",
  data() {
    return {
      isHomePage: true,
      addedBooks: [],
      allBooks: books
    };
  },
  methods: {
    addBook(book) {
      if (!this.isAdded(book)) {
        this.addedBooks.push(book);
      }
    },
    isAdded(book) {
      return this.addedBooks.some((b) => b.ISBN === book.ISBN);
    },
    removeBook(index) {
      this.addedBooks.splice(index, 1);
    },
    formatSAR(value) {
      return new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "SAR",
      }).format(value);
    }
  }
};
</script>

<style scoped>
.max-h-200 {
  max-height: 200px;
}
.fs-7 {
  font-size: 0.85rem;
}
.more-pages {
  color: green;
}
.less-pages {
  color: red;
}
.line-clamp-3 {
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;  
  overflow: hidden;
}
</style>