// Initialize Bootstrap tooltips
document.addEventListener('DOMContentLoaded', function() {
  var tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
  var tooltipList = tooltipTriggerList.map(function (tooltipTriggerEl) {
    return new bootstrap.Tooltip(tooltipTriggerEl);
  });
});

// Back to top button
document.addEventListener('DOMContentLoaded', function() {
  const backToTopButton = document.getElementById('back-to-top');

  window.addEventListener('scroll', function() {
    if (window.scrollY > 300) {
      backToTopButton.classList.add('show');
    } else {
      backToTopButton.classList.remove('show');
    }
  });

  backToTopButton.addEventListener('click', function() {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
});

// Fetch and render README.md from GitHub
document.addEventListener('DOMContentLoaded', function() {
  const aboutContentDiv = document.getElementById('about-content');
  const markdownUrl = 'https://raw.githubusercontent.com/andypiper/andypiper/main/README.md';
  const fallbackContent = `<p>Check out my <a href="https://github.com/andypiper">profile on GitHub</a>.</p>`;
  const cacheKey = 'github-readme-cache';
  const cacheTimeKey = 'github-readme-cache-time';
  const cacheExpiryHours = 4; // Refresh every 4 hours

  // Check if we have cached content and if it's still valid
  const cachedContent = localStorage.getItem(cacheKey);
  const cacheTime = localStorage.getItem(cacheTimeKey);
  const now = new Date().getTime();
  const cacheAge = cacheTime ? (now - parseInt(cacheTime)) / (1000 * 60 * 60) : cacheExpiryHours + 1;

  if (cachedContent && cacheAge < cacheExpiryHours) {
    // Use cached content
    aboutContentDiv.innerHTML = cachedContent;
  } else {
    // Fetch fresh content
    fetch(markdownUrl)
      .then(response => {
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        return response.text();
      })
      .then(markdownText => {
        const converter = new showdown.Converter();
        const htmlContent = converter.makeHtml(markdownText);
        aboutContentDiv.innerHTML = htmlContent;

        // Cache the content
        localStorage.setItem(cacheKey, htmlContent);
        localStorage.setItem(cacheTimeKey, now.toString());
      })
      .catch(error => {
        console.error('Error fetching Markdown file:', error);
        aboutContentDiv.innerHTML = fallbackContent;
      });
  }
});
