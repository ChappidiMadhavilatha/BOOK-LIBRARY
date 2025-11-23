// ============================================
// Book Library Data Structure
// ============================================
let library = JSON.parse(localStorage.getItem('bookLibrary')) || [];
let borrowingHistory = JSON.parse(localStorage.getItem('borrowingHistory')) || [];

// ============================================
// DOM Content Loaded
// ============================================
document.addEventListener('DOMContentLoaded', () => {
  initializeStickyNavbar();
  initializeSwiperSliders();
  initializeSearch();
  initializeNewsletter();
  initializeLibrary();
  initializeNavigation();
  updateLibraryStats();
  renderLibrary();
  renderBorrowingHistory();
});

// ============================================
// Sticky Navbar Functionality
// ============================================
function initializeStickyNavbar() {
  const bottomHeader = document.getElementById('bottom-header');
  const topHeader = document.querySelector('.top-header');
  
  window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
      bottomHeader.classList.add('sticky');
    } else {
      bottomHeader.classList.remove('sticky');
    }
  });

  // Active navigation link on scroll
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      if (window.scrollY >= sectionTop - 200) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  });
}

// ============================================
// Initialize Swiper Sliders
// ============================================
function initializeSwiperSliders() {
  // Home Slider
  const homeSwiper = new Swiper('.home-slider', {
    slidesPerView: 1,
    spaceBetween: 20,
    loop: true,
    autoplay: {
      delay: 3000,
      disableOnInteraction: false,
    },
    pagination: {
      el: '.swiper-pagination',
      clickable: true,
    },
    navigation: {
      nextEl: '.home-slider .swiper-button-next',
      prevEl: '.home-slider .swiper-button-prev',
    },
    breakpoints: {
      640: {
        slidesPerView: 2,
      },
      768: {
        slidesPerView: 3,
      },
      1024: {
        slidesPerView: 4,
      },
    },
  });

  // Featured Slider
  const featuredSwiper = new Swiper('.featured-slider', {
    slidesPerView: 1,
    spaceBetween: 20,
    loop: true,
    autoplay: {
      delay: 3500,
      disableOnInteraction: false,
    },
    pagination: {
      el: '.featured-slider .swiper-pagination',
      clickable: true,
    },
    navigation: {
      nextEl: '.featured-slider .swiper-button-next',
      prevEl: '.featured-slider .swiper-button-prev',
    },
    breakpoints: {
      640: {
        slidesPerView: 2,
      },
      768: {
        slidesPerView: 3,
      },
      1024: {
        slidesPerView: 4,
      },
    },
  });

  // Arrivals Slider
  const arrivalsSwiper = new Swiper('.arrivals-slider', {
    slidesPerView: 1,
    spaceBetween: 20,
    loop: true,
    autoplay: {
      delay: 4000,
      disableOnInteraction: false,
    },
    pagination: {
      el: '.arrivals-slider .swiper-pagination',
      clickable: true,
    },
    navigation: {
      nextEl: '.arrivals-slider .swiper-button-next',
      prevEl: '.arrivals-slider .swiper-button-prev',
    },
    breakpoints: {
      640: {
        slidesPerView: 2,
      },
      768: {
        slidesPerView: 3,
      },
      1024: {
        slidesPerView: 4,
      },
    },
  });

  // Testimonials Slider
  const testimonialsSwiper = new Swiper('.testimonials-slider', {
    slidesPerView: 1,
    spaceBetween: 20,
    loop: true,
    autoplay: {
      delay: 5000,
      disableOnInteraction: false,
    },
    pagination: {
      el: '.testimonials-slider .swiper-pagination',
      clickable: true,
    },
    navigation: {
      nextEl: '.testimonials-slider .swiper-button-next',
      prevEl: '.testimonials-slider .swiper-button-prev',
    },
    breakpoints: {
      640: {
        slidesPerView: 2,
      },
      768: {
        slidesPerView: 2,
      },
      1024: {
        slidesPerView: 3,
      },
    },
  });

  // Blogs Slider
  const blogsSwiper = new Swiper('.blogs-slider', {
    slidesPerView: 1,
    spaceBetween: 20,
    loop: true,
    autoplay: {
      delay: 4500,
      disableOnInteraction: false,
    },
    pagination: {
      el: '.blogs-slider .swiper-pagination',
      clickable: true,
    },
    navigation: {
      nextEl: '.blogs-slider .swiper-button-next',
      prevEl: '.blogs-slider .swiper-button-prev',
    },
    breakpoints: {
      640: {
        slidesPerView: 2,
      },
      768: {
        slidesPerView: 2,
      },
      1024: {
        slidesPerView: 3,
      },
    },
  });
}

// ============================================
// Search Functionality
// ============================================
function initializeSearch() {
  const searchForm = document.getElementById('search-form');
  const searchInput = document.getElementById('search-input');

  searchForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const query = searchInput.value.trim().toLowerCase();
    
    if (query) {
      // Search in library
      const librarySection = document.getElementById('library');
      if (librarySection) {
        librarySection.scrollIntoView({ behavior: 'smooth' });
        // Filter library by search query
        filterLibraryBySearch(query);
      } else {
        alert(`Searching for: ${query}\n\nThis would search through all books in the store.`);
      }
    } else {
      alert('Please enter a search query');
    }
  });

  // Real-time search in library
  const librarySearch = document.getElementById('library-search');
  if (librarySearch) {
    librarySearch.addEventListener('input', (e) => {
      const query = e.target.value.trim().toLowerCase();
      filterLibraryBySearch(query);
    });
  }
}

function filterLibraryBySearch(query) {
  const libraryGrid = document.getElementById('library-grid');
  if (!libraryGrid) return;

  const cards = libraryGrid.querySelectorAll('.library-book-card');
  const categoryFilter = document.getElementById('category-filter');
  const selectedCategory = categoryFilter ? categoryFilter.value : 'all';

  cards.forEach(card => {
    const title = card.querySelector('h4').textContent.toLowerCase();
    const author = card.querySelector('.book-author').textContent.toLowerCase();
    const category = card.dataset.category;

    const matchesSearch = !query || title.includes(query) || author.includes(query);
    const matchesCategory = selectedCategory === 'all' || category === selectedCategory;

    if (matchesSearch && matchesCategory) {
      card.style.display = 'block';
    } else {
      card.style.display = 'none';
    }
  });
}

// ============================================
// Newsletter Functionality
// ============================================
function initializeNewsletter() {
  const newsletterForm = document.getElementById('newsletter-form');
  
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = newsletterForm.querySelector('input[type="email"]').value;
      
      if (email) {
        alert(`Thank you for subscribing! We'll send updates to ${email}`);
        newsletterForm.reset();
      }
    });
  }
}

// ============================================
// Navigation Smooth Scroll
// ============================================
function initializeNavigation() {
  const navLinks = document.querySelectorAll('.nav-link');
  
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = link.getAttribute('href');
      const targetSection = document.querySelector(targetId);
      
      if (targetSection) {
        targetSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
}

// ============================================
// Library Management Functions
// ============================================
function initializeLibrary() {
  // Add Book Modal
  const addBookBtn = document.getElementById('add-book-btn');
  const modal = document.getElementById('add-book-modal');
  const closeModal = document.querySelector('.close-modal');
  const addBookForm = document.getElementById('add-book-form');

  if (addBookBtn) {
    addBookBtn.addEventListener('click', () => {
      if (modal) modal.style.display = 'block';
    });
  }

  if (closeModal) {
    closeModal.addEventListener('click', () => {
      if (modal) modal.style.display = 'none';
    });
  }

  window.addEventListener('click', (e) => {
    if (e.target === modal) {
      modal.style.display = 'none';
    }
  });

  if (addBookForm) {
    addBookForm.addEventListener('submit', (e) => {
      e.preventDefault();
      addBookToLibrary();
    });
  }

  // Category Filter
  const categoryFilter = document.getElementById('category-filter');
  if (categoryFilter) {
    categoryFilter.addEventListener('change', () => {
      filterLibraryByCategory();
    });
  }
}

function addBookToLibrary() {
  const title = document.getElementById('book-title').value.trim();
  const author = document.getElementById('book-author').value.trim();
  const category = document.getElementById('book-category').value;
  const isbn = document.getElementById('book-isbn').value.trim();

  if (!title || !author || !category) {
    alert('Please fill in all required fields');
    return;
  }

  const newBook = {
    id: Date.now().toString(),
    title,
    author,
    category,
    isbn: isbn || 'N/A',
    borrowed: false,
    borrowedDate: null,
    returnDate: null,
    addedDate: new Date().toISOString()
  };

  library.push(newBook);
  saveLibrary();
  renderLibrary();
  updateLibraryStats();
  
  // Close modal and reset form
  document.getElementById('add-book-modal').style.display = 'none';
  document.getElementById('add-book-form').reset();
  
  alert('Book added to library successfully!');
}

function removeBookFromLibrary(bookId) {
  if (confirm('Are you sure you want to remove this book from your library?')) {
    library = library.filter(book => book.id !== bookId);
    saveLibrary();
    renderLibrary();
    updateLibraryStats();
  }
}

function borrowBook(bookId) {
  const book = library.find(b => b.id === bookId);
  if (book && !book.borrowed) {
    book.borrowed = true;
    book.borrowedDate = new Date().toISOString();
    
    // Add to history
    borrowingHistory.push({
      id: Date.now().toString(),
      bookId: book.id,
      bookTitle: book.title,
      bookAuthor: book.author,
      action: 'borrowed',
      date: book.borrowedDate
    });
    
    saveLibrary();
    saveHistory();
    renderLibrary();
    renderBorrowingHistory();
    updateLibraryStats();
    alert(`"${book.title}" has been marked as borrowed.`);
  }
}

function returnBook(bookId) {
  const book = library.find(b => b.id === bookId);
  if (book && book.borrowed) {
    book.borrowed = false;
    book.returnDate = new Date().toISOString();
    
    // Add to history
    borrowingHistory.push({
      id: Date.now().toString(),
      bookId: book.id,
      bookTitle: book.title,
      bookAuthor: book.author,
      action: 'returned',
      date: book.returnDate
    });
    
    saveLibrary();
    saveHistory();
    renderLibrary();
    renderBorrowingHistory();
    updateLibraryStats();
    alert(`"${book.title}" has been returned.`);
  }
}

function filterLibraryByCategory() {
  const categoryFilter = document.getElementById('category-filter');
  const librarySearch = document.getElementById('library-search');
  const query = librarySearch ? librarySearch.value.trim().toLowerCase() : '';
  const selectedCategory = categoryFilter ? categoryFilter.value : 'all';

  const libraryGrid = document.getElementById('library-grid');
  if (!libraryGrid) return;

  const cards = libraryGrid.querySelectorAll('.library-book-card');

  cards.forEach(card => {
    const category = card.dataset.category;
    const title = card.querySelector('h4').textContent.toLowerCase();
    const author = card.querySelector('.book-author').textContent.toLowerCase();

    const matchesCategory = selectedCategory === 'all' || category === selectedCategory;
    const matchesSearch = !query || title.includes(query) || author.includes(query);

    if (matchesCategory && matchesSearch) {
      card.style.display = 'block';
    } else {
      card.style.display = 'none';
    }
  });
}

function renderLibrary() {
  const libraryGrid = document.getElementById('library-grid');
  if (!libraryGrid) return;

  if (library.length === 0) {
    libraryGrid.innerHTML = `
      <div style="grid-column: 1 / -1; text-align: center; padding: 3rem; color: var(--gray-medium);">
        <h3>Your library is empty</h3>
        <p>Click "Add Book" to start building your collection!</p>
      </div>
    `;
    return;
  }

  libraryGrid.innerHTML = library.map(book => `
    <div class="library-book-card ${book.borrowed ? 'borrowed' : ''}" data-category="${book.category}">
      <h4>${escapeHtml(book.title)}</h4>
      <p class="book-author">by ${escapeHtml(book.author)}</p>
      <p class="book-isbn">ISBN: ${escapeHtml(book.isbn)}</p>
      <span class="book-category">${book.category}</span>
      <div class="book-actions">
        ${book.borrowed 
          ? `<button class="btn-return" onclick="returnBook('${book.id}')">Return</button>`
          : `<button class="btn-borrow" onclick="borrowBook('${book.id}')">Borrow</button>`
        }
        <button class="btn-remove" onclick="removeBookFromLibrary('${book.id}')">Remove</button>
      </div>
    </div>
  `).join('');
}

function renderBorrowingHistory() {
  const historyList = document.getElementById('history-list');
  if (!historyList) return;

  if (borrowingHistory.length === 0) {
    historyList.innerHTML = `
      <div style="text-align: center; padding: 2rem; color: var(--gray-medium);">
        <p>No borrowing history yet. Borrow a book to see it here!</p>
      </div>
    `;
    return;
  }

  // Sort by date (newest first)
  const sortedHistory = [...borrowingHistory].sort((a, b) => new Date(b.date) - new Date(a.date));

  historyList.innerHTML = sortedHistory.slice(0, 10).map(item => {
    const date = new Date(item.date);
    const formattedDate = date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });

    return `
      <div class="history-item">
        <div class="history-item-info">
          <h4>${escapeHtml(item.bookTitle)}</h4>
          <p>by ${escapeHtml(item.bookAuthor)} • ${formattedDate}</p>
        </div>
        <span class="history-item-status ${item.action === 'borrowed' ? 'status-borrowed' : 'status-returned'}">
          ${item.action === 'borrowed' ? 'Borrowed' : 'Returned'}
        </span>
      </div>
    `;
  }).join('');
}

function updateLibraryStats() {
  const totalBooks = library.length;
  const borrowedBooks = library.filter(book => book.borrowed).length;
  const availableBooks = totalBooks - borrowedBooks;

  const totalBooksEl = document.getElementById('total-books');
  const borrowedBooksEl = document.getElementById('borrowed-books');
  const availableBooksEl = document.getElementById('available-books');

  if (totalBooksEl) totalBooksEl.textContent = totalBooks;
  if (borrowedBooksEl) borrowedBooksEl.textContent = borrowedBooks;
  if (availableBooksEl) availableBooksEl.textContent = availableBooks;
}

function saveLibrary() {
  localStorage.setItem('bookLibrary', JSON.stringify(library));
}

function saveHistory() {
  localStorage.setItem('borrowingHistory', JSON.stringify(borrowingHistory));
}

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

// ============================================
// Add to Cart Functionality (for demo)
// ============================================
document.addEventListener('click', (e) => {
  if (e.target.classList.contains('btn-add')) {
    const bookCard = e.target.closest('.book-card, .featured-card, .arrival-card');
    if (bookCard) {
      const title = bookCard.querySelector('h3').textContent;
      alert(`"${title}" has been added to your cart!`);
    }
  }
});

// ============================================
// Parallax Effect for Newsletter
// ============================================
window.addEventListener('scroll', () => {
  const newsletterSection = document.querySelector('.newsletter-section');
  if (newsletterSection) {
    const scrolled = window.pageYOffset;
    const rate = scrolled * 0.5;
    newsletterSection.style.backgroundPositionY = `${rate}px`;
  }
});

// ============================================
// Make functions globally available
// ============================================
window.borrowBook = borrowBook;
window.returnBook = returnBook;
window.removeBookFromLibrary = removeBookFromLibrary;
