/**
 * SEO Helper for SPA
 * Enhances SEO for Single Page Applications by managing meta tags and providing
 * prerendering hints
 */

// Add noscript fallback content
document.addEventListener('DOMContentLoaded', () => {
  // Check if JavaScript is disabled (this won't run if JS is off)
  // Add a noscript tag dynamically for crawlers
  const noscript = document.createElement('noscript');
  noscript.innerHTML = `
    <div style="padding: 40px; text-align: center; font-family: system-ui;">
      <h1>Sam - Web Developer</h1>
      <p>Professional web developer specializing in modern web technologies.</p>
      <p>Please enable JavaScript to view this website.</p>
      <nav>
        <a href="/">Home</a> |
        <a href="/work">Work</a> |
        <a href="/services">Services</a> |
        <a href="/contact">Contact</a>
      </nav>
    </div>
  `;
  document.body.insertBefore(noscript, document.body.firstChild);
});

// Add structured data for breadcrumbs dynamically
function addBreadcrumbSchema(route) {
  // Remove existing breadcrumb schema
  const existingSchema = document.querySelector('script[data-breadcrumb-schema]');
  if (existingSchema) {
    existingSchema.remove();
  }
  
  const breadcrumbMap = {
    '/': [
      { name: 'Home', url: 'https://webdevsam.io/' }
    ],
    '/work': [
      { name: 'Home', url: 'https://webdevsam.io/' },
      { name: 'Work', url: 'https://webdevsam.io/work' }
    ],
    '/services': [
      { name: 'Home', url: 'https://webdevsam.io/' },
      { name: 'Services', url: 'https://webdevsam.io/services' }
    ],
    '/contact': [
      { name: 'Home', url: 'https://webdevsam.io/' },
      { name: 'Contact', url: 'https://webdevsam.io/contact' }
    ],
    '/blog': [
      { name: 'Home', url: 'https://webdevsam.io/' },
      { name: 'Blog', url: 'https://webdevsam.io/blog' }
    ]
  };
  
  const breadcrumbs = breadcrumbMap[route] || breadcrumbMap['/'];
  
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": breadcrumbs.map((item, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "name": item.name,
      "item": item.url
    }))
  };
  
  const script = document.createElement('script');
  script.type = 'application/ld+json';
  script.setAttribute('data-breadcrumb-schema', 'true');
  script.textContent = JSON.stringify(schema);
  document.head.appendChild(script);
}

// Listen for route changes and update breadcrumbs
document.addEventListener('alpine:init', () => {
  Alpine.effect(() => {
    const route = Alpine.store('router')?.currentRoute || '/';
    addBreadcrumbSchema(route);
  });
});

// Add prerender hints for crawlers
if (typeof window !== 'undefined') {
  // Signal to crawlers that this is a SPA
  window.addEventListener('load', () => {
    // Add meta tag for prerendering services
    const meta = document.createElement('meta');
    meta.name = 'fragment';
    meta.content = '!';
    document.head.appendChild(meta);
  });
}

// Export for use in other scripts
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { addBreadcrumbSchema };
}
