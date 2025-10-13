import { api } from './utils/api.js';

// DOM Elements
const app = document.getElementById('app');

// Your social links and info
const authorInfo = {
  name: 'Raymond ProGuy',
  tagline: 'Backend Developer • Creator of VerseForDevs',
  bio: 'Writing about my coding journey, backend development, and building in public. Currently building VerseForDevs and exploring new technologies.',
  photo: '/src/assets/raymond-photo.jpg', // You'll add this image
  socialLinks: [
    { name: 'GitHub', url: 'https://github.com/raymondproguy', icon: '💻' },
    { name: 'Twitter', url: 'https://twitter.com/raymondproguy', icon: '🐦' },
    { name: 'LinkedIn', url: 'https://linkedin.com/in/raymondproguy', icon: '💼' },
    { name: 'Instagram', url: 'https://instagram.com/raymondproguy', icon: '📷' },
    { name: 'TikTok', url: 'https://tiktok.com/@raymondproguy', icon: '🎵' }
  ]
};

// Render homepage
const renderHomepage = async () => {
  try {
    const response = await api.getPosts();
    const posts = response.data || [];

    app.innerHTML = `
      <div class="container">
        <!-- Header with your info -->
        <header class="header">
          <div class="author-card">
            <img src="${authorInfo.photo}" alt="${authorInfo.name}" class="author-photo" 
                 onerror="this.style.display='none'">
            <div class="author-details">
              <h1>${authorInfo.name}</h1>
              <p class="author-tagline">${authorInfo.tagline}</p>
              <p class="author-bio">${authorInfo.bio}</p>
              
              <div class="social-links">
                ${authorInfo.socialLinks.map(link => `
                  <a href="${link.url}" target="_blank" class="social-link">
                    <span>${link.icon} ${link.name}</span>
                  </a>
                `).join('')}
              </div>
            </div>
          </div>
        </header>

        <!-- Latest Posts -->
        <section class="posts-section">
          <h2 class="section-title">📝 Latest Posts</h2>
          
          ${posts.length > 0 ? `
            <div class="posts-grid">
              ${posts.map(post => `
                <article class="post-card" onclick="loadPost('${post.slug}')" style="cursor: pointer;">
                  <h3><a href="#post-${post.slug}">${post.title}</a></h3>
                  <div class="post-meta">
                    <span>${new Date(post.createdAt).toLocaleDateString()}</span>
                    <span class="read-time">${post.readTime} min read</span>
                  </div>
                  <p class="post-excerpt">${post.excerpt}</p>
                  ${post.categories && post.categories.length > 0 ? `
                    <div class="post-categories">
                      ${post.categories.map(cat => `
                        <span class="category-tag">${cat}</span>
                      `).join('')}
                    </div>
                  ` : ''}
                </article>
              `).join('')}
            </div>
          ` : `
            <div class="loading">
              <p>No posts yet. Check back soon!</p>
            </div>
          `}
        </section>

        <!-- Admin Panel (you can remove this in production) -->
        <div class="admin-panel">
          <a href="/admin.html" class="new-post-btn">✏️ Write New Post</a>
        </div>

        <footer class="footer">
          <p>Built with 💜 and too much coffee by ${authorInfo.name}</p>
        </footer>
      </div>
    `;
  } catch (error) {
    console.error('Error loading posts:', error);
    app.innerHTML = `
      <div class="container">
        <div class="error-message">
          <h3>😅 Oops! Something went wrong</h3>
          <p>Couldn't load posts. Make sure your backend is running on port 3001.</p>
          <p><small>Error: ${error.message}</small></p>
        </div>
      </div>
    `;
  }
};

// Load single post
window.loadPost = async (slug) => {
  try {
    const response = await api.getPostBySlug(slug);
    const post = response.data;

    if (!post) {
      throw new Error('Post not found');
    }

    app.innerHTML = `
      <div class="container">
        <header class="header">
          <a href="/" style="color: var(--secondary); text-decoration: none;">← Back to Home</a>
        </header>

        <article class="post-content">
          <h1 class="post-title">${post.title}</h1>
          <div class="post-meta">
            <span>${new Date(post.createdAt).toLocaleDateString()}</span>
            <span class="read-time">${post.readTime} min read</span>
            ${post.categories && post.categories.length > 0 ? `
              <div style="display: flex; gap: 0.5rem; margin-left: auto;">
                ${post.categories.map(cat => `
                  <span class="category-tag">${cat}</span>
                `).join('')}
              </div>
            ` : ''}
          </div>

          <div class="post-body">
            ${post.content.split('\n').map(paragraph => `
              <p>${paragraph}</p>
            `).join('')}
          </div>
        </article>

        <!-- Comments Section (Giscus) -->
        <div class="post-content">
          <h3>💬 Discussion</h3>
          <script src="https://giscus.app/client.js"
            data-repo="raymondproguy/your-blog-repo"
            data-repo-id="YOUR_REPO_ID"
            data-category="Comments"
            data-category-id="YOUR_CATEGORY_ID"
            data-mapping="pathname"
            data-strict="0"
            data-reactions-enabled="1"
            data-emit-metadata="0"
            data-input-position="bottom"
            data-theme="dark"
            data-lang="en"
            crossorigin="anonymous"
            async>
          </script>
        </div>

        <footer class="footer">
          <p>Written by ${post.author}</p>
        </footer>
      </div>
    `;
  } catch (error) {
    console.error('Error loading post:', error);
    app.innerHTML = `
      <div class="container">
        <div class="error-message">
          <h3>Post not found</h3>
          <p>${error.message}</p>
          <button onclick="renderHomepage()" style="
            background: var(--primary); 
            color: white; 
            border: none; 
            padding: 0.7rem 1.5rem; 
            border-radius: 8px; 
            cursor: pointer;
            margin-top: 1rem;
          ">← Back to Home</button>
        </div>
      </div>
    `;
  }
};

// Initialize the app
renderHomepage();
