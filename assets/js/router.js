// Simple SPA Router for Alpine.js
document.addEventListener('alpine:init', () => {
  Alpine.store('router', {
    currentRoute: '/',
    loading: false,
    
    setRoute(route) {
      // Remove trailing slash except for root
      if (route.length > 1 && route.endsWith('/')) route = route.slice(0, -1);
      this.currentRoute = route;
      this.loading = false;
      // Ensure fade in after route change
      const appContent = document.getElementById('app-content');
      if (appContent) {
        appContent.style.opacity = 1;
      }
    },
    
    // Initialize router
    init() {
      // Handle browser back/forward buttons
      window.addEventListener('popstate', () => {
        this.setRoute(window.location.pathname || '/');
      });
      
      // Load initial route
      const initialRoute = window.location.pathname || '/';
      this.loadRoute(initialRoute);
    },
    
    // Navigate to a new route
    navigate(route) {
      if (this.currentRoute === route) return;
      
      window.history.pushState({}, '', route);
      this.loading = true;
      this.setRoute(route);
      
      // Track page view in Google Analytics (if available)
      if (typeof gtag !== 'undefined') {
        gtag('event', 'page_view', {
          page_path: route,
          page_title: document.title,
          page_location: window.location.href
        });
      }
      
      // Fade out old content
      const appContent = document.getElementById('app-content');
      if (appContent) {
        appContent.style.opacity = 0;
        setTimeout(() => {
          this.loadRoute(route);
          // Fade in new content
          setTimeout(() => {
            appContent.style.opacity = 1;
          }, 60);
        }, 200);
      } else {
        this.loadRoute(route);
      }
      // Scroll to top on navigation
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    
    // Load route content
    async loadRoute(path) {
      this.loading = true;
      this.currentRoute = path;
      
      try {
        const contentArea = document.getElementById('app-content');
        if (!contentArea) return;
        
        // TEMPORARILY DISABLED: Handle blog post routes (e.g., /blog/post-slug)
        // if (path.startsWith('/blog/')) {
        //   const slug = path.replace('/blog/', '');
        //   // Load the post page and pass the slug
        //   const response = await fetch('pages/post.html');
        //   if (!response.ok) {
        //     throw new Error('Post page not found');
        //   }
        //   const html = await response.text();
        //   contentArea.innerHTML = html;
        //   
        //   // Store the current post slug for the post page to use
        //   Alpine.store('blog').currentPostSlug = slug;
        //   
        //   // Re-initialize Alpine components
        //   Alpine.initTree(contentArea);
        //   this.loading = false;
        //   return;
        // }
        
        // For home route, load home.html dynamically
        let pageName;
        if (path === '/') {
          pageName = 'home';
        } else {
          // Map routes to page files
          const routeMap = {
            '/work': 'work',
            // '/blog': 'blog',  // TEMPORARILY DISABLED
            '/services': 'services',
            '/contact': 'contact'
          };
          pageName = routeMap[path];
        }
        if (!pageName) {
          throw new Error('Page not found');
        }
        const response = await fetch(`pages/${pageName}.html`);
        if (!response.ok) {
          throw new Error('Page not found');
        }
        const html = await response.text();
        // Update the content area
        contentArea.innerHTML = html;
        // Re-initialize Alpine components in the new content
        Alpine.initTree(contentArea);
        return;

      } catch (error) {
        console.error('Error loading route:', error);
        const contentArea = document.getElementById('app-content');
        if (contentArea) {
          // Load the dedicated 404 page
          try {
            const response = await fetch('pages/404.html');
            if (response.ok) {
              const html = await response.text();
              contentArea.innerHTML = html;
              Alpine.initTree(contentArea);
            } else {
              // Fallback inline 404 if 404.html doesn't exist
              contentArea.innerHTML = `
                <section class="relative z-10 min-h-screen flex items-center justify-center px-4">
                  <div class="text-center">
                    <h1 class="text-6xl font-bold mb-4 glow-text">404</h1>
                    <p class="text-2xl text-gray-400 mb-8">Page not found</p>
                    <a href="#/" @click.prevent="$store.router.navigate('/')" 
                       class="px-8 py-4 rounded-xl bg-white text-black font-semibold text-lg hover:bg-gray-200">
                      Go Home
                    </a>
                  </div>
                </section>
              `;
              Alpine.initTree(contentArea);
            }
          } catch (e404) {
            console.error('Error loading 404 page:', e404);
          }
        }
      } finally {
        this.loading = false;
      }
    }
  });
});

// Initialize router when Alpine is ready
document.addEventListener('alpine:initialized', () => {
  Alpine.store('router').init();
});
