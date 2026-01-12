/**
 * E-Commerce Website - Main JavaScript
 * Clean and efficient code for interactive features
 */

document.addEventListener('DOMContentLoaded', function() {
  
  // ========================================
  // COUNTDOWN TIMER
  // ========================================
  const countdownElements = {
    days: document.getElementById('days'),
    hours: document.getElementById('hours'),
    minutes: document.getElementById('minutes'),
    seconds: document.getElementById('seconds')
  };

  // Set countdown end date (4 days from now for demo)
  const countdownDate = new Date();
  countdownDate.setDate(countdownDate.getDate() + 4);
  countdownDate.setHours(countdownDate.getHours() + 10);
  countdownDate.setMinutes(countdownDate.getMinutes() + 27);

  function updateCountdown() {
    const now = new Date().getTime();
    const distance = countdownDate - now;

    if (distance > 0) {
      const days = Math.floor(distance / (1000 * 60 * 60 * 24));
      const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((distance % (1000 * 60)) / 1000);

      if (countdownElements.days) countdownElements.days.textContent = String(days).padStart(2, '0');
      if (countdownElements.hours) countdownElements.hours.textContent = String(hours).padStart(2, '0');
      if (countdownElements.minutes) countdownElements.minutes.textContent = String(minutes).padStart(2, '0');
      if (countdownElements.seconds) countdownElements.seconds.textContent = String(seconds).padStart(2, '0');
    }
  }

  // Initial call and interval
  updateCountdown();
  setInterval(updateCountdown, 1000);

  // ========================================
  // SEARCH FUNCTIONALITY
  // ========================================
  const searchBtn = document.getElementById('searchBtn');
  const searchInput = document.getElementById('searchInput');
  const categorySelect = document.getElementById('categorySelect');

  if (searchBtn) {
    searchBtn.addEventListener('click', function() {
      const query = searchInput.value.trim();
      const category = categorySelect.value;
      
      if (query) {
        console.log(`Searching for "${query}" in category: ${category}`);
        // Implement actual search functionality here
        alert(`Searching for "${query}" in ${category}`);
      }
    });
  }

  // Search on Enter key
  if (searchInput) {
    searchInput.addEventListener('keypress', function(e) {
      if (e.key === 'Enter') {
        searchBtn.click();
      }
    });
  }

  // ========================================
  // BUTTON INTERACTIONS
  // ========================================
  
  // Shop Now button
  const shopNowBtn = document.getElementById('shopNowBtn');
  if (shopNowBtn) {
    shopNowBtn.addEventListener('click', function() {
      console.log('Shop Now clicked');
      // Navigate to electronics section or page
      document.querySelector('.products-section')?.scrollIntoView({ behavior: 'smooth' });
    });
  }

  // Join Now button
  const joinNowBtn = document.getElementById('joinNowBtn');
  if (joinNowBtn) {
    joinNowBtn.addEventListener('click', function() {
      console.log('Join Now clicked');
      alert('Join Now - Registration modal would open here');
    });
  }

  // Sign In button
  const signInBtn = document.getElementById('signInBtn');
  if (signInBtn) {
    signInBtn.addEventListener('click', function() {
      console.log('Sign In clicked');
      alert('Sign In - Login modal would open here');
    });
  }

  // ========================================
  // SUPPLIER INQUIRY FORM
  // ========================================
  const sendInquiryBtn = document.getElementById('sendInquiryBtn');
  
  if (sendInquiryBtn) {
    sendInquiryBtn.addEventListener('click', function(e) {
      e.preventDefault();
      
      const product = document.getElementById('productInquiry')?.value;
      const details = document.getElementById('inquiryDetails')?.value;
      const quantity = document.getElementById('inquiryQuantity')?.value;
      const unit = document.getElementById('inquiryUnit')?.value;

      if (details && quantity) {
        console.log('Inquiry submitted:', { product, details, quantity, unit });
        alert('Your inquiry has been sent to suppliers!');
        
        // Clear form
        if (document.getElementById('inquiryDetails')) document.getElementById('inquiryDetails').value = '';
        if (document.getElementById('inquiryQuantity')) document.getElementById('inquiryQuantity').value = '';
      } else {
        alert('Please fill in the required fields');
      }
    });
  }

  // ========================================
  // PRODUCT CARD INTERACTIONS
  // ========================================
  const productCards = document.querySelectorAll('.product-card, .recommended-card, .deal-item');
  
  productCards.forEach(card => {
    card.style.cursor = 'pointer';
    card.addEventListener('click', function() {
      const productName = this.querySelector('h4')?.textContent || 'Product';
      console.log(`Clicked on: ${productName}`);
      // Navigate to product detail page
    });
  });

  // ========================================
  // CATEGORY SIDEBAR INTERACTIONS
  // ========================================
  const categoryItems = document.querySelectorAll('.category-item');
  
  categoryItems.forEach(item => {
    item.addEventListener('click', function(e) {
      e.preventDefault();
      const categoryName = this.textContent.trim();
      console.log(`Category selected: ${categoryName}`);
      // Filter products by category or navigate to category page
    });
  });

  // ========================================
  // HEADER ICON INTERACTIONS
  // ========================================
  const headerIcons = {
    profile: document.getElementById('profileLink'),
    message: document.getElementById('messageLink'),
    orders: document.getElementById('ordersLink'),
    cart: document.getElementById('cartLink')
  };

  Object.entries(headerIcons).forEach(([name, element]) => {
    if (element) {
      element.addEventListener('click', function(e) {
        e.preventDefault();
        console.log(`${name} clicked`);
        // Navigate to respective page or open modal
      });
    }
  });

  console.log('E-Commerce website initialized successfully!');
});
