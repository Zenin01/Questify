# Questify HTML Frontend - Backend Integration Guide

## Overview

This HTML frontend is designed to work seamlessly with a backend API. All components are structured to communicate with your backend server through REST API endpoints.

## Project Structure

```
html/
├── index.html                 # Main app shell with all pages
├── pages/                     # Individual page components
│   ├── login.html            # Authentication page
│   ├── home.html             # Home/Dashboard page
│   ├── communities.html      # Communities listing
│   ├── chat.html             # Real-time chat interface
│   ├── profile.html          # User profile
│   ├── questions.html        # Q&A section
│   ├── mentors.html          # Mentor network
│   ├── safe-voice.html       # Support stories
│   └── prototype-hub.html    # Prototype sharing
├── components/               # Reusable components
│   ├── header.html
│   ├── footer.html
│   ├── modal.html
│   └── forms.html
└── assets/
    ├── styles.css           # All styling (Tailwind-like)
    └── scripts.js           # Frontend logic & API integration
```

## Backend API Integration

### Configuration

Update the API base URL in `assets/scripts.js`:

```javascript
const CONFIG = {
    API_BASE_URL: 'http://localhost:3001/api', // Change to your backend URL
    ENDPOINTS: { ... }
};
```

### Required API Endpoints

Your backend should implement these endpoints:

#### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/signup` - User registration
- `POST /api/auth/logout` - User logout
- `POST /api/auth/oauth/:provider` - OAuth login (Google, GitHub, Discord)
- `POST /api/auth/refresh` - Refresh auth token

#### Users
- `GET /api/users/:id` - Get user profile
- `PUT /api/users/:id` - Update user profile
- `GET /api/users/:id/settings` - User settings

#### Posts/Feed
- `GET /api/posts` - Get feed posts
- `POST /api/posts` - Create post
- `POST /api/posts/:id/like` - Like a post
- `POST /api/posts/:id/comment` - Add comment

#### Communities
- `GET /api/communities` - Get all communities
- `GET /api/communities/:id` - Get community details
- `POST /api/communities/:id/join` - Join community
- `POST /api/communities/:id/leave` - Leave community

#### Chat
- `GET /api/chat/channels` - Get all chat channels
- `GET /api/chat/channels/:id/messages` - Get channel messages
- `POST /api/chat/channels/:id/messages` - Send message
- `DELETE /api/chat/messages/:id` - Delete message

#### Mentors
- `GET /api/mentors` - Get mentors list
- `GET /api/mentors/:id` - Get mentor profile
- `POST /api/mentors/:id/connect` - Connect with mentor

#### Questions
- `GET /api/questions` - Get questions
- `POST /api/questions` - Post question
- `POST /api/questions/:id/answer` - Answer question

#### SafeVoice (Support)
- `GET /api/safe-voice` - Get support stories
- `POST /api/safe-voice` - Post anonymous story
- `POST /api/safe-voice/:id/support` - Support a story

#### Prototypes
- `GET /api/prototypes` - Get prototypes
- `POST /api/prototypes` - Upload prototype
- `GET /api/prototypes/:id` - Get prototype details

## API Request/Response Format

### Standard Request Format
```javascript
{
    method: 'POST',
    headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer <auth_token>'
    },
    body: JSON.stringify({
        // payload data
    })
}
```

### Standard Response Format
```json
{
    "success": true,
    "data": { /* response data */ },
    "message": "Operation successful"
}
```

### Error Response Format
```json
{
    "success": false,
    "error": "Error message",
    "code": "ERROR_CODE"
}
```

## Authentication Flow

1. **Login Page** → User enters credentials
2. **Backend Login** → `/api/auth/login` returns token
3. **Store Token** → Saved in localStorage
4. **API Calls** → Token included in Authorization header
5. **Token Refresh** → Auto-refresh if expired
6. **Logout** → Token removed, user redirected to login

```javascript
// Token stored in localStorage
localStorage.setItem('authToken', response.token);

// Token used in subsequent requests
const token = localStorage.getItem('authToken');
headers['Authorization'] = `Bearer ${token}`;
```

## Form Handling

### Login Form
```html
<form id="loginForm">
    <input type="email" id="email" required>
    <input type="password" id="password" required>
    <button type="submit">Sign in</button>
</form>
```

**Handler in scripts.js:**
```javascript
async login(email, password) {
    const response = await apiCall('/auth/login', {
        method: 'POST',
        body: JSON.stringify({ email, password })
    });
    // Store token and redirect
}
```

### Dynamic Form Submission
Forms automatically submit to:
- `#loginForm` → `/auth/login`
- `#questionForm` → `/questions`
- `#messageForm` → `/chat/messages`
- `#safeVoiceForm` → `/safe-voice`

## Data Rendering

### Posts Rendering Example
```javascript
function renderPosts() {
    const container = document.getElementById('posts-container');
    appState.posts.forEach(post => {
        const postEl = document.createElement('div');
        postEl.innerHTML = `
            <h3>${post.title}</h3>
            <p>${post.content}</p>
            <button onclick="likePost(${post.id})">Like</button>
        `;
        container.appendChild(postEl);
    });
}
```

### Dynamic Data Loading
```javascript
async function loadCommunities() {
    const response = await apiCall('/communities');
    appState.communities = response.communities;
    renderCommunities();
}
```

## Real-time Features (WebSocket - Optional)

For real-time chat and notifications, implement WebSocket connection:

```javascript
const ws = new WebSocket('ws://localhost:3001/chat');

ws.onmessage = (event) => {
    const message = JSON.parse(event.data);
    appState.messages.push(message);
    renderChatMessages();
};

ws.send(JSON.stringify({
    type: 'message',
    content: userMessage
}));
```

## State Management

The app uses a simple state object in `scripts.js`:

```javascript
const appState = {
    user: null,
    isAuthenticated: false,
    currentPage: 'home',
    posts: [],
    communities: [],
    messages: [],
    activeChannel: null,
};
```

**Update state and re-render:**
```javascript
appState.posts = newPosts;
renderPosts(); // Re-render UI with new data
```

## Error Handling

Global error handler for API calls:

```javascript
async apiCall(endpoint, options = {}) {
    try {
        const response = await fetch(url, options);
        if (!response.ok) {
            throw new Error(`API Error: ${response.status}`);
        }
        return await response.json();
    } catch (error) {
        showError(error.message);
        throw error;
    }
}
```

**Show user-friendly error messages:**
```javascript
function showError(message) {
    const errorDiv = document.createElement('div');
    errorDiv.className = 'error-message';
    errorDiv.textContent = message;
    document.body.appendChild(errorDiv);
    setTimeout(() => errorDiv.remove(), 3000);
}
```

## User Session Management

### Checking Authentication
```javascript
const token = localStorage.getItem('authToken');
if (!token) {
    showPage('login');
} else {
    showPage('home');
}
```

### Automatic Logout on Token Expiry
```javascript
if (response.status === 401) {
    logout();
    showPage('login');
}
```

### Persistent Login
Token is preserved in localStorage until explicitly logged out.

## Customization Points

### Update Navigation Links
```html
<a href="#home" class="nav-link">Home</a>
<!-- href value should match page ID -->
```

### Add New Pages
1. Create new `<div id="page-name" class="page-content"></div>` in index.html
2. Add corresponding `loadPageData()` function in scripts.js
3. Add route to `showPage()` switch statement

### Modify Styling
All styles are in `assets/styles.css`. Customize colors, spacing, and effects.

### Add New API Endpoints
1. Update `CONFIG.ENDPOINTS` in scripts.js
2. Add corresponding API call function
3. Create UI handlers and rendering functions

## Deployment Checklist

- [ ] Update `CONFIG.API_BASE_URL` to production server
- [ ] Enable HTTPS for production
- [ ] Configure CORS headers on backend
- [ ] Test all API endpoints
- [ ] Verify token refresh mechanism
- [ ] Test error handling
- [ ] Test on multiple browsers
- [ ] Minify CSS and JS for production
- [ ] Set up proper logging
- [ ] Configure error tracking (Sentry, etc.)

## Development Server

To test locally with a simple HTTP server:

```bash
# Python 3
python -m http.server 8000

# Node.js
npx http-server

# Then visit: http://localhost:8000/html/index.html
```

## Backend Server Example (Node.js/Express)

Basic setup to handle HTML frontend requests:

```javascript
const express = require('express');
const cors = require('cors');
const app = express();

// Enable CORS for HTML frontend
app.use(cors({
    origin: 'http://localhost:8000',
    credentials: true
}));

app.use(express.json());

// Auth endpoints
app.post('/api/auth/login', (req, res) => {
    const { email, password } = req.body;
    // Validate credentials
    res.json({ token: 'jwt_token', user: { name, email } });
});

// Posts endpoints
app.get('/api/posts', (req, res) => {
    res.json({ posts: [] });
});

app.listen(3001, () => console.log('Server running on :3001'));
```

## Support & Troubleshooting

### CORS Errors
If you see CORS errors, make sure your backend:
1. Has CORS enabled
2. Accepts requests from your frontend URL
3. Includes proper headers in response

### API Not Responding
1. Check `CONFIG.API_BASE_URL` is correct
2. Verify backend server is running
3. Check network tab in browser DevTools
4. Verify request headers and payload

### Authentication Issues
1. Ensure token is being stored in localStorage
2. Check token format matches backend expectations
3. Verify Authorization header format: `Bearer <token>`

## Next Steps

1. **Backend Development**: Implement all required API endpoints
2. **Database Schema**: Design database structure for all entities
3. **Testing**: Write tests for API endpoints
4. **Security**: Implement rate limiting, input validation, HTTPS
5. **Scaling**: Plan for performance optimization

---

**Happy Building! 🚀**
