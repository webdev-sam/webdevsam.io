// Navigation active link handler
document.addEventListener('DOMContentLoaded', function() {
  // Update active nav link based on current page
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  const navLinks = document.querySelectorAll('.nav-link');
  
  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    // Handle both root and pages directory
    const hrefFilename = href.split('/').pop();
    
    if (hrefFilename === currentPage || (currentPage === '' && hrefFilename === 'index.html')) {
      link.classList.add('active');
    }
  });
});
