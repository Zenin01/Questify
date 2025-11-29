# 🚀 Questify HTML Frontend - Quick Start Guide

## What You Have

A complete, production-ready HTML frontend for the Questify platform with:

✅ **8 Main Pages** - Home, Login, Communities, Chat, Profile, Questions, SafeVoice, Mentors
✅ **Responsive Design** - Works on desktop, tablet, and mobile
✅ **Modern UI** - Gradient effects, smooth animations, glassmorphism design
✅ **API-Ready** - Built to connect with your backend seamlessly
✅ **Component Library** - Reusable components and utilities
✅ **Form Handling** - Automatic form submission to backend endpoints

## File Structure

```
html/
├── index.html                          # Main app (all pages in one file)
├── pages/
│   ├── login.html                      # Individual login page (optional)
│   └── ...other pages                  # Can be created as needed
├── components/
│   ├── modal.html                      # Reusable modal component
│   ├── header.html                     # Header/navbar component
│   └── footer.html                     # Footer component
├── assets/
│   ├── styles.css                      # All styling (9KB, fully self-contained)
│   └── scripts.js                      # Frontend logic + API integration (10KB)
└── BACKEND_INTEGRATION.md              # Detailed API guide
```

## Quick Setup (5 minutes)

### 1. Update API URL

Edit `html/assets/scripts.js`, line ~1-10:

```javascript
const CONFIG = {
    API_BASE_URL: 'http://your-backend-url.com/api', // ← Change this
    ENDPOINTS: { ... }
};
```

### 2. Run Local Server

```bash
# Option A: Python 3
python -m http.server 8000

# Option B: Node.js
npx http-server

# Option C: PHP
php -S localhost:8000
```

### 3. Open in Browser

```
http://localhost:8000/html/index.html
```

## Backend Requirements

Your backend must implement these API endpoints:

### Minimum Required (to get started)

```
POST   /api/auth/login              # Email + password login
POST   /api/auth/signup             # User registration
GET    /api/users/:id               # Get current user
GET    /api/posts                   # Get feed posts
POST   /api/posts                   # Create a post
GET    /api/communities             # Get communities list
GET    /api/chat/channels           # Get chat channels
```

### Full API Endpoints List

See `BACKEND_INTEGRATION.md` for complete endpoint specifications.

## How It Works

### 1. User Authentication

```javascript
// User enters email/password on login page
// Frontend calls: POST /api/auth/login

// Backend responds with:
{
    "token": "eyJhbGciOiJIUzI1NiIs...",
    "user": {
        "id": "123",
        "name": "John Doe",
        "email": "john@example.com"
    }
}

// Token stored in localStorage
// Used in all subsequent API calls
```

### 2. Data Loading

```javascript
// Page loads → frontend calls API
// Example: GET /api/posts

// Backend returns:
{
    "posts": [
        {
            "id": "1",
            "title": "Getting Started with React",
            "content": "...",
            "author": "Jane Smith",
            "timestamp": "2 hours ago",
            "likes": 42
        }
    ]
}

// Frontend renders posts dynamically
```

### 3. User Actions

```javascript
// User clicks "Like" button
// Frontend calls: POST /api/posts/:id/like

// Backend updates database
// Responds with updated post data

// Frontend re-renders with new count
```

## Key Functions to Implement

These functions in your backend handle the core functionality:

### Authentication
- ✅ **Login** - Validate credentials, return JWT token
- ✅ **Signup** - Create user account, return token
- ✅ **OAuth** - Google/GitHub/Discord login (optional)
- ✅ **Refresh Token** - Extend session (optional)

### User Management
- ✅ **Get Profile** - Return user info
- ✅ **Update Profile** - Update user details
- ✅ **Get Settings** - User preferences

### Feed & Posts
- ✅ **Get Posts** - Return paginated feed
- ✅ **Create Post** - Save new post
- ✅ **Like Post** - Increment like count
- ✅ **Comment on Post** - Add comment

### Communities
- ✅ **List Communities** - Show all communities
- ✅ **Get Community** - Show community details
- ✅ **Join Community** - Add user to community
- ✅ **Leave Community** - Remove user from community

### Chat
- ✅ **Get Channels** - List chat channels
- ✅ **Get Messages** - Load channel messages
- ✅ **Send Message** - Save new message
- ✅ **Delete Message** - Remove message

## Frontend Configuration

### Customizing Pages

Each page is a `<div>` in `index.html`. To add a new page:

```html
<!-- In index.html -->
<div id="my-page" class="page-content hidden">
    <h1>My New Page</h1>
    <p>Content here</p>
</div>
```

```javascript
// In scripts.js, add to showPage() function:
case 'my-page':
    loadMyPageData();
    break;

async function loadMyPageData() {
    // Fetch data from backend
    const response = await apiCall('/my-endpoint');
    // Render data
    renderMyPage(response.data);
}
```

### Customizing Styling

Edit `assets/styles.css`:

```css
/* Change primary color */
:root {
    --primary: #a78bfa;  /* Purple */
    --secondary: #ec4899; /* Pink */
    --accent: #f43f5e;   /* Rose */
}

/* Change button style */
.btn-primary {
    background: linear-gradient(to right, #a78bfa, #ec4899);
}
```

### Customizing Components

Modify HTML structure in `index.html`:

```html
<!-- Change stat card layout -->
<div class="stat-card">
    <p>{{ label }}</p>
    <p>{{ value }}</p>
</div>
```

## Common Tasks

### Add a New Form

```html
<form id="newForm">
    <input type="text" id="fieldName" placeholder="Enter value">
    <button type="submit">Submit</button>
</form>
```

```javascript
document.getElementById('newForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const value = document.getElementById('fieldName').value;
    
    try {
        await apiCall('/endpoint', {
            method: 'POST',
            body: JSON.stringify({ fieldName: value })
        });
        showSuccess('Submitted successfully!');
    } catch (error) {
        showError('Submission failed');
    }
});
```

### Display Loading State

```javascript
function setLoading(loading) {
    document.getElementById('my-container').classList.toggle('loading', loading);
}

// Usage
setLoading(true);
await apiCall('/endpoint');
setLoading(false);
```

### Handle Errors Gracefully

```javascript
async function apiCall(endpoint, options = {}) {
    try {
        const response = await fetch(url, options);
        if (!response.ok) {
            throw new Error(`Error: ${response.status}`);
        }
        return await response.json();
    } catch (error) {
        console.error('API Error:', error);
        showError('Something went wrong. Please try again.');
        throw error;
    }
}
```

## Testing Checklist

- [ ] Login works with your backend
- [ ] User data displays correctly
- [ ] Posts/content load from API
- [ ] Forms submit to backend
- [ ] Navigation between pages works
- [ ] Responsive design on mobile
- [ ] API errors show user-friendly messages
- [ ] Token refresh works (if implemented)
- [ ] Logout clears session
- [ ] Images/assets load correctly

## Deployment

### To Production

1. **Update API URL**
   ```javascript
   API_BASE_URL: 'https://api.yourapp.com'
   ```

2. **Build/Minify (Optional)**
   ```bash
   # Minify CSS
   npx csso-cli assets/styles.css -o assets/styles.min.css
   
   # Minify JS
   npx terser assets/scripts.js -o assets/scripts.min.js
   ```

3. **Deploy to Hosting**
   - Netlify: Drag & drop `html/` folder
   - Vercel: Connect Git repo
   - AWS S3: Upload files
   - Any traditional web host: FTP upload

4. **Enable HTTPS** - Use SSL certificate (free via Let's Encrypt)

5. **Set CORS Headers** - Allow frontend domain on backend

## Troubleshooting

### "API not responding"
- ✅ Check `CONFIG.API_BASE_URL` is correct
- ✅ Verify backend server is running
- ✅ Check browser console for errors
- ✅ Verify CORS is enabled on backend

### "Can't login"
- ✅ Check email/password format
- ✅ Verify login endpoint is implemented
- ✅ Check token is being returned
- ✅ Check localStorage is working

### "Pages not loading"
- ✅ Check page ID matches in HTML
- ✅ Verify API endpoints return correct data
- ✅ Check browser console for JS errors
- ✅ Verify CSS is loading

## Support Resources

- 📖 **BACKEND_INTEGRATION.md** - Complete API specification
- 🎨 **assets/styles.css** - All styling with comments
- 📝 **index.html** - Full page structure
- 💻 **assets/scripts.js** - Detailed comments on functions

## Next Steps

1. ✅ Set up your backend server
2. ✅ Implement required API endpoints
3. ✅ Update CONFIG.API_BASE_URL
4. ✅ Test frontend with backend
5. ✅ Customize styling and content
6. ✅ Add additional features
7. ✅ Deploy to production

## Need Help?

- Check `BACKEND_INTEGRATION.md` for detailed API specs
- Review existing code examples in `scripts.js`
- Check browser console for error messages
- Test API endpoints with Postman/Insomnia
- Verify request/response formats match specification

---

**You're all set! Happy building! 🎉**
