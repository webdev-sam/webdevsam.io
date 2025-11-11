// blog.js: Alpine.js store for loading and rendering blog posts from /content/blog/
// Requires: Alpine.js and marked.js (CDN)

document.addEventListener('alpine:init', () => {
  Alpine.store('blog', {
    posts: [],
    currentPost: null,
    currentPostSlug: '',
    loading: true,
    error: '',
    
    // Get post by filename slug
    getPostBySlug(slug) {
      return this.posts.find(post => {
        const postSlug = post.filename.replace('.md', '');
        return postSlug === slug;
      });
    },
    
    // Load a single post by slug
    async loadPost(slug) {
      this.loading = true;
      this.error = '';
      this.currentPostSlug = slug;
      
      try {
        // First check if we have posts loaded
        if (this.posts.length === 0) {
          await this.fetchPosts();
        }
        
        // Find the post
        const post = this.getPostBySlug(slug);
        if (!post) {
          throw new Error('Post not found');
        }
        
        this.currentPost = post;
      } catch (e) {
        this.error = e.message;
        this.currentPost = null;
      }
      this.loading = false;
    },
    
    async fetchPosts() {
      this.loading = true;
      this.error = '';
      try {
        const res = await fetch('/content/blog/index.json');
        if (!res.ok) throw new Error('Failed to load blog index');
        const index = await res.json();
        // Fetch each markdown post and parse frontmatter/markdown
        const posts = await Promise.all(index.map(async meta => {
          const mdRes = await fetch(`/content/blog/${meta.filename}`);
          if (!mdRes.ok) throw new Error(`Failed to load ${meta.filename}`);
          const mdText = await mdRes.text();
          // Parse frontmatter (already in meta), parse markdown body
          const body = mdText.split('---').slice(2).join('---').trim();
          return {
            ...meta,
            html: window.marked ? marked.parse(body) : body
          };
        }));
        // Sort by date descending
        this.posts = posts.sort((a, b) => b.date.localeCompare(a.date));
      } catch (e) {
        this.error = e.message;
      }
      this.loading = false;
    }
  });
});
