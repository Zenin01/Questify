// =====================================================
// QUESTIFY BACKEND - Example Node.js/Express Setup
// =====================================================
// This is a template showing how to structure your backend
// to work with the HTML frontend

/*
INSTALLATION:
npm init -y
npm install express cors dotenv jsonwebtoken bcryptjs
npm install -D nodemon

RUNNING:
npm start (or with nodemon for development)
*/

const express = require('express');
const cors = require('cors');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3001;
const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-in-production';

// =====================================================
// Middleware
// =====================================================

app.use(cors({
    origin: ['http://localhost:8000', 'http://localhost:3000'], // Add your frontend URLs
    credentials: true
}));

app.use(express.json());

// JWT Verification Middleware
const authenticateToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1]; // Bearer TOKEN

    if (!token) {
        return res.status(401).json({ 
            success: false, 
            error: 'No token provided' 
        });
    }

    jwt.verify(token, JWT_SECRET, (err, user) => {
        if (err) {
            return res.status(401).json({ 
                success: false, 
                error: 'Invalid token' 
            });
        }
        req.user = user;
        next();
    });
};

// =====================================================
// Database Mock (Replace with real database)
// =====================================================

// In production, use MongoDB, PostgreSQL, MySQL, etc.
const database = {
    users: [
        { 
            id: '1', 
            name: 'John Doe', 
            email: 'john@example.com', 
            password: 'hashedpassword', // In real system, use bcrypt
            reputation: 4820,
            followers: 142,
            following: 318
        }
    ],
    posts: [
        {
            id: '1',
            title: 'Getting Started with React',
            content: 'React is a great library for building UIs...',
            author: 'Jane Smith',
            authorId: '1',
            timestamp: '2 hours ago',
            likes: 42,
            likedBy: [],
            comments: []
        }
    ],
    communities: [
        {
            id: 'web',
            name: 'Web Development',
            members: '15,420',
            description: 'Full-stack discussions, architecture reviews',
            icon: '🕸️',
            joined: false
        }
    ],
    channels: [
        {
            id: 'general',
            name: 'general',
            messages: []
        }
    ]
};

// =====================================================
// AUTHENTICATION ENDPOINTS
// =====================================================

// POST /api/auth/login
app.post('/api/auth/login', (req, res) => {
    const { email, password } = req.body;

    // Validate input
    if (!email || !password) {
        return res.status(400).json({ 
            success: false, 
            error: 'Email and password required' 
        });
    }

    // Find user (in real system, query database)
    const user = database.users.find(u => u.email === email);

    if (!user) {
        return res.status(401).json({ 
            success: false, 
            error: 'Invalid email or password' 
        });
    }

    // In real system, use bcrypt.compare()
    // if (!bcrypt.compareSync(password, user.password)) { ... }

    // Generate JWT token
    const token = jwt.sign(
        { 
            id: user.id, 
            email: user.email, 
            name: user.name 
        },
        JWT_SECRET,
        { expiresIn: '7d' }
    );

    res.json({
        success: true,
        token: token,
        user: {
            id: user.id,
            name: user.name,
            email: user.email,
            reputation: user.reputation,
            followers: user.followers,
            following: user.following
        }
    });
});

// POST /api/auth/signup
app.post('/api/auth/signup', (req, res) => {
    const { name, email, password, role } = req.body;

    // Validate input
    if (!name || !email || !password) {
        return res.status(400).json({ 
            success: false, 
            error: 'Name, email, and password required' 
        });
    }

    // Check if user exists
    if (database.users.some(u => u.email === email)) {
        return res.status(400).json({ 
            success: false, 
            error: 'Email already registered' 
        });
    }

    // Hash password (in real system)
    // const hashedPassword = bcrypt.hashSync(password, 10);

    // Create new user
    const newUser = {
        id: String(database.users.length + 1),
        name,
        email,
        password: 'hashedpassword', // Use bcrypt in real system
        reputation: 0,
        followers: 0,
        following: 0,
        role: role || 'student'
    };

    database.users.push(newUser);

    // Generate token
    const token = jwt.sign(
        { id: newUser.id, email: newUser.email, name: newUser.name },
        JWT_SECRET,
        { expiresIn: '7d' }
    );

    res.status(201).json({
        success: true,
        token: token,
        user: {
            id: newUser.id,
            name: newUser.name,
            email: newUser.email
        }
    });
});

// POST /api/auth/logout
app.post('/api/auth/logout', (req, res) => {
    // In real system with refresh tokens, invalidate the token
    res.json({ 
        success: true, 
        message: 'Logged out successfully' 
    });
});

// =====================================================
// USER ENDPOINTS
// =====================================================

// GET /api/users/:id
app.get('/api/users/:id', authenticateToken, (req, res) => {
    const user = database.users.find(u => u.id === req.params.id);

    if (!user) {
        return res.status(404).json({ 
            success: false, 
            error: 'User not found' 
        });
    }

    res.json({
        success: true,
        user: {
            id: user.id,
            name: user.name,
            email: user.email,
            reputation: user.reputation,
            followers: user.followers,
            following: user.following
        }
    });
});

// PUT /api/users/:id
app.put('/api/users/:id', authenticateToken, (req, res) => {
    const { name, bio, avatar } = req.body;
    const user = database.users.find(u => u.id === req.params.id);

    if (!user) {
        return res.status(404).json({ 
            success: false, 
            error: 'User not found' 
        });
    }

    if (user.id !== req.user.id && req.user.role !== 'admin') {
        return res.status(403).json({ 
            success: false, 
            error: 'Unauthorized' 
        });
    }

    if (name) user.name = name;
    if (bio) user.bio = bio;
    if (avatar) user.avatar = avatar;

    res.json({
        success: true,
        user: user
    });
});

// =====================================================
// POSTS ENDPOINTS
// =====================================================

// GET /api/posts
app.get('/api/posts', (req, res) => {
    res.json({
        success: true,
        posts: database.posts
    });
});

// POST /api/posts
app.post('/api/posts', authenticateToken, (req, res) => {
    const { title, content } = req.body;

    if (!title || !content) {
        return res.status(400).json({ 
            success: false, 
            error: 'Title and content required' 
        });
    }

    const newPost = {
        id: String(database.posts.length + 1),
        title,
        content,
        author: req.user.name,
        authorId: req.user.id,
        timestamp: 'just now',
        likes: 0,
        likedBy: [],
        comments: []
    };

    database.posts.push(newPost);

    res.status(201).json({
        success: true,
        post: newPost
    });
});

// POST /api/posts/:id/like
app.post('/api/posts/:id/like', authenticateToken, (req, res) => {
    const post = database.posts.find(p => p.id === req.params.id);

    if (!post) {
        return res.status(404).json({ 
            success: false, 
            error: 'Post not found' 
        });
    }

    if (post.likedBy.includes(req.user.id)) {
        post.likedBy = post.likedBy.filter(id => id !== req.user.id);
        post.likes--;
    } else {
        post.likedBy.push(req.user.id);
        post.likes++;
    }

    res.json({
        success: true,
        post: post
    });
});

// =====================================================
// COMMUNITIES ENDPOINTS
// =====================================================

// GET /api/communities
app.get('/api/communities', (req, res) => {
    res.json({
        success: true,
        communities: database.communities
    });
});

// POST /api/communities/:id/join
app.post('/api/communities/:id/join', authenticateToken, (req, res) => {
    const community = database.communities.find(c => c.id === req.params.id);

    if (!community) {
        return res.status(404).json({ 
            success: false, 
            error: 'Community not found' 
        });
    }

    community.joined = true;

    res.json({
        success: true,
        community: community
    });
});

// =====================================================
// CHAT ENDPOINTS
// =====================================================

// GET /api/chat/channels
app.get('/api/chat/channels', authenticateToken, (req, res) => {
    res.json({
        success: true,
        channels: database.channels
    });
});

// GET /api/chat/channels/:id/messages
app.get('/api/chat/channels/:id/messages', authenticateToken, (req, res) => {
    const channel = database.channels.find(c => c.id === req.params.id);

    if (!channel) {
        return res.status(404).json({ 
            success: false, 
            error: 'Channel not found' 
        });
    }

    res.json({
        success: true,
        messages: channel.messages
    });
});

// POST /api/chat/channels/:id/messages
app.post('/api/chat/channels/:id/messages', authenticateToken, (req, res) => {
    const { content } = req.body;
    const channel = database.channels.find(c => c.id === req.params.id);

    if (!channel) {
        return res.status(404).json({ 
            success: false, 
            error: 'Channel not found' 
        });
    }

    if (!content) {
        return res.status(400).json({ 
            success: false, 
            error: 'Message content required' 
        });
    }

    const newMessage = {
        id: String(channel.messages.length + 1),
        content,
        author: req.user.name,
        authorId: req.user.id,
        timestamp: 'now'
    };

    channel.messages.push(newMessage);

    res.status(201).json({
        success: true,
        message: newMessage
    });
});

// =====================================================
// QUESTIONS ENDPOINTS
// =====================================================

app.get('/api/questions', (req, res) => {
    res.json({
        success: true,
        questions: [
            {
                id: '1',
                title: 'How to learn React?',
                description: 'I want to start learning React...',
                askedBy: 'John Doe',
                timestamp: '2 hours ago',
                answers: 3
            }
        ]
    });
});

app.post('/api/questions', authenticateToken, (req, res) => {
    const { title, description } = req.body;

    if (!title) {
        return res.status(400).json({ 
            success: false, 
            error: 'Title required' 
        });
    }

    res.status(201).json({
        success: true,
        question: {
            id: '2',
            title,
            description,
            askedBy: req.user.name,
            timestamp: 'just now',
            answers: 0
        }
    });
});

// =====================================================
// ERROR HANDLING
// =====================================================

app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({
        success: false,
        error: 'Internal server error'
    });
});

app.use((req, res) => {
    res.status(404).json({
        success: false,
        error: 'Endpoint not found'
    });
});

// =====================================================
// START SERVER
// =====================================================

app.listen(PORT, () => {
    console.log(`✅ Questify Backend running on http://localhost:${PORT}`);
    console.log(`📡 API Base: http://localhost:${PORT}/api`);
    console.log(`⚠️  This is a template. Connect to a real database in production.`);
});

// =====================================================
// NEXT STEPS FOR PRODUCTION
// =====================================================
/*
1. Database Setup
   - Use MongoDB, PostgreSQL, MySQL, or Firebase
   - Create collections/tables for users, posts, communities, messages
   - Set up proper indexes for performance

2. Authentication
   - Implement bcrypt for password hashing
   - Add refresh token mechanism
   - Implement OAuth (Google, GitHub, Discord)
   - Add email verification

3. Validation
   - Use joi or express-validator for input validation
   - Sanitize inputs to prevent SQL injection
   - Implement rate limiting

4. Security
   - Use HTTPS/TLS in production
   - Implement CORS properly
   - Add helmet.js for security headers
   - Use environment variables for secrets

5. Testing
   - Write unit tests with Jest
   - Write integration tests
   - Test all API endpoints
   - Load test with k6 or Artillery

6. Deployment
   - Use Docker for containerization
   - Deploy to AWS, Heroku, DigitalOcean, etc.
   - Set up CI/CD pipeline
   - Monitor with tools like New Relic or DataDog

7. Scaling
   - Implement caching with Redis
   - Use CDN for static files
   - Optimize database queries
   - Implement pagination for large datasets
*/
