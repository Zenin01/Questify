// =====================================================
// QUESTIFY HTML FRONTEND - Backend Integration Layer
// =====================================================
// This file connects the HTML frontend to your backend API
// Update API_BASE_URL with your backend server URL

// Configuration
const CONFIG = {
    API_BASE_URL: 'http://localhost:3001/api', // Update with your backend URL
    ENDPOINTS: {
        auth: '/auth',
        users: '/users',
        posts: '/posts',
        communities: '/communities',
        chat: '/chat',
        mentors: '/mentors',
        questions: '/questions',
        safeVoice: '/safe-voice',
        prototypes: '/prototypes',
    },
};

// State Management
const appState = {
    user: null,
    isAuthenticated: false,
    currentPage: 'home',
    posts: [],
    communities: [],
    messages: [],
    activeChannel: null,
};

// =====================================================
// API Helper Functions
// =====================================================

async function apiCall(endpoint, options = {}) {
    const url = `${CONFIG.API_BASE_URL}${endpoint}`;
    const defaultHeaders = {
        'Content-Type': 'application/json',
    };

    // Add auth token if available
    const token = localStorage.getItem('authToken');
    if (token) {
        defaultHeaders['Authorization'] = `Bearer ${token}`;
    }

    try {
        const response = await fetch(url, {
            headers: { ...defaultHeaders, ...options.headers },
            ...options,
        });

        if (!response.ok) {
            if (response.status === 401) {
                // Token expired, redirect to login
                logout();
                showPage('login');
            }
            throw new Error(`API Error: ${response.status}`);
        }

        return await response.json();
    } catch (error) {
        console.error('API Call Error:', error);
        throw error;
    }
}

// =====================================================
// Authentication
// =====================================================

async function login(email, password) {
    try {
        const response = await apiCall(`${CONFIG.ENDPOINTS.auth}/login`, {
            method: 'POST',
            body: JSON.stringify({ email, password }),
        });

        if (response.token) {
            localStorage.setItem('authToken', response.token);
            appState.user = response.user;
            appState.isAuthenticated = true;
            updateUserDisplay();
            showPage('home');
        }
    } catch (error) {
        console.error('Login failed:', error);
        showError('Invalid credentials');
    }
}

async function signup(userData) {
    try {
        const response = await apiCall(`${CONFIG.ENDPOINTS.auth}/signup`, {
            method: 'POST',
            body: JSON.stringify(userData),
        });

        if (response.token) {
            localStorage.setItem('authToken', response.token);
            appState.user = response.user;
            appState.isAuthenticated = true;
            updateUserDisplay();
            showPage('home');
        }
    } catch (error) {
        console.error('Signup failed:', error);
        showError('Signup failed. Please try again.');
    }
}

function logout() {
    localStorage.removeItem('authToken');
    appState.user = null;
    appState.isAuthenticated = false;
    showPage('login');
}

async function loginWithSocial(provider) {
    try {
        const response = await apiCall(`${CONFIG.ENDPOINTS.auth}/social/${provider}`, {
            method: 'POST',
        });

        if (response.token) {
            localStorage.setItem('authToken', response.token);
            appState.user = response.user;
            appState.isAuthenticated = true;
            updateUserDisplay();
            showPage('home');
        }
    } catch (error) {
        console.error(`${provider} login failed:`, error);
        showError(`${provider} login failed. Please try again.`);
    }
}

function updateUserDisplay() {
    if (appState.user) {
        document.getElementById('userName').textContent = appState.user.name || 'User';
        document.getElementById('userReputation').textContent = `${appState.user.reputation || 0} reputation`;
        document.getElementById('userAvatar').textContent = appState.user.name?.[0]?.toUpperCase() || 'Q';
        document.getElementById('homeUserName').textContent = appState.user.name || 'User';
        document.getElementById('profileName').textContent = appState.user.name || 'User';
        document.getElementById('profileReputation').textContent = appState.user.reputation || 0;
        document.getElementById('profileAvatar').textContent = appState.user.name?.[0]?.toUpperCase() || 'Q';
    }
}

// =====================================================
// Page Navigation
// =====================================================

function showPage(pageName) {
    // Hide all pages
    document.querySelectorAll('.page-content').forEach(page => {
        page.classList.remove('active');
    });

    // Show selected page
    const pageElement = document.getElementById(`${pageName}-page`);
    if (pageElement) {
        pageElement.classList.add('active');
        appState.currentPage = pageName;

        // Load page-specific data
        switch (pageName) {
            case 'home':
                loadHomeData();
                break;
            case 'communities':
                loadCommunities();
                break;
            case 'chat':
                loadChatChannels();
                break;
            case 'mentors':
                loadMentors();
                break;
            case 'questions':
                loadQuestions();
                break;
            case 'safe-voice':
                loadSafeVoiceStories();
                break;
            case 'profile':
                loadProfileData();
                break;
        }
    }
}

// =====================================================
// Home Page
// =====================================================

async function loadHomeData() {
    try {
        const response = await apiCall(`${CONFIG.ENDPOINTS.posts}`);
        appState.posts = response.posts || [];
        renderPosts();
    } catch (error) {
        console.error('Failed to load posts:', error);
    }
}

function renderPosts() {
    const container = document.getElementById('posts-container');
    container.innerHTML = '';

    appState.posts.forEach(post => {
        const postEl = document.createElement('div');
        postEl.className = 'rounded-3xl border border-white/5 bg-white/5 p-6 backdrop-blur-xl';
        postEl.innerHTML = `
            <div class="flex items-start justify-between mb-4">
                <div class="flex items-center gap-3">
                    <div class="h-10 w-10 rounded-full bg-white/10 flex items-center justify-center text-sm font-semibold">
                        ${post.author?.[0]?.toUpperCase() || 'U'}
                    </div>
                    <div>
                        <p class="font-semibold text-white">${post.author || 'Anonymous'}</p>
                        <p class="text-xs text-white/50">${post.timestamp || 'Just now'}</p>
                    </div>
                </div>
            </div>
            <h3 class="text-lg font-semibold text-white mb-2">${post.title || 'Post'}</h3>
            <p class="text-white/70 mb-4">${post.content || ''}</p>
            <div class="flex gap-4 text-sm text-white/60">
                <button class="like-btn hover:text-white transition" data-post-id="${post.id}">
                    👍 <span class="like-count">${post.likes || 0}</span>
                </button>
                <button class="comment-btn hover:text-white transition" data-post-id="${post.id}">
                    💬 <span class="comment-count">${post.comments?.length || 0}</span>
                </button>
                <button class="share-btn hover:text-white transition">
                    🔗 Share
                </button>
            </div>
        `;
        container.appendChild(postEl);
    });

    // Add event listeners
    document.querySelectorAll('.like-btn').forEach(btn => {
        btn.addEventListener('click', handleLikePost);
    });
}

async function handleLikePost(e) {
    const postId = e.currentTarget.dataset.postId;
    try {
        await apiCall(`${CONFIG.ENDPOINTS.posts}/${postId}/like`, {
            method: 'POST',
        });
        loadHomeData();
    } catch (error) {
        console.error('Failed to like post:', error);
    }
}

// =====================================================
// Communities Page
// =====================================================

async function loadCommunities() {
    try {
        const response = await apiCall(`${CONFIG.ENDPOINTS.communities}`);
        appState.communities = response.communities || [];
        renderCommunities();
    } catch (error) {
        console.error('Failed to load communities:', error);
    }
}

function renderCommunities() {
    const container = document.getElementById('communities-grid');
    container.innerHTML = '';

    appState.communities.forEach(community => {
        const communityEl = document.createElement('div');
        communityEl.className = 'rounded-3xl border border-white/5 bg-white/5 p-6 backdrop-blur-xl cursor-pointer hover:bg-white/10 transition';
        communityEl.innerHTML = `
            <div class="text-3xl mb-3">${community.icon || '🏘️'}</div>
            <h3 class="text-lg font-semibold text-white">${community.name}</h3>
            <p class="text-sm text-white/70 mt-2">${community.description}</p>
            <div class="mt-4 flex items-center justify-between">
                <span class="text-xs text-white/50">${community.members} members</span>
                <button class="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-white hover:bg-white/20 transition join-btn" data-community-id="${community.id}">
                    ${community.joined ? 'Joined' : 'Join'}
                </button>
            </div>
        `;
        container.appendChild(communityEl);
    });

    // Add event listeners
    document.querySelectorAll('.join-btn').forEach(btn => {
        btn.addEventListener('click', handleJoinCommunity);
    });
}

async function handleJoinCommunity(e) {
    const communityId = e.currentTarget.dataset.communityId;
    try {
        await apiCall(`${CONFIG.ENDPOINTS.communities}/${communityId}/join`, {
            method: 'POST',
        });
        loadCommunities();
    } catch (error) {
        console.error('Failed to join community:', error);
    }
}

// =====================================================
// Chat Page
// =====================================================

async function loadChatChannels() {
    try {
        const response = await apiCall(`${CONFIG.ENDPOINTS.chat}/channels`);
        const channels = response.channels || [];
        renderChatChannels(channels);
    } catch (error) {
        console.error('Failed to load chat channels:', error);
    }
}

function renderChatChannels(channels) {
    const container = document.getElementById('channels-list');
    container.innerHTML = '';

    channels.forEach(channel => {
        const channelEl = document.createElement('button');
        channelEl.className = 'w-full text-left rounded-2xl px-4 py-2 text-sm text-white/70 hover:bg-white/10 transition channel-btn';
        channelEl.textContent = `# ${channel.name}`;
        channelEl.dataset.channelId = channel.id;
        channelEl.addEventListener('click', () => loadChatMessages(channel.id, channel.name));
        container.appendChild(channelEl);
    });
}

async function loadChatMessages(channelId, channelName) {
    try {
        appState.activeChannel = channelId;
        document.getElementById('activeChannelName').textContent = `# ${channelName}`;

        const response = await apiCall(`${CONFIG.ENDPOINTS.chat}/channels/${channelId}/messages`);
        appState.messages = response.messages || [];
        renderChatMessages();
    } catch (error) {
        console.error('Failed to load messages:', error);
    }
}

function renderChatMessages() {
    const container = document.getElementById('messages-container');
    container.innerHTML = '';

    appState.messages.forEach(message => {
        const messageEl = document.createElement('div');
        messageEl.className = 'flex gap-3 animate-fade-in';
        messageEl.innerHTML = `
            <div class="h-8 w-8 rounded-full bg-white/10 flex items-center justify-center text-xs font-semibold flex-shrink-0">
                ${message.author?.[0]?.toUpperCase() || 'U'}
            </div>
            <div class="flex-1">
                <div class="flex items-center gap-2">
                    <span class="text-sm font-semibold text-white">${message.author || 'Anonymous'}</span>
                    <span class="text-xs text-white/50">${message.timestamp || 'now'}</span>
                </div>
                <p class="text-sm text-white/70 mt-1">${message.content}</p>
            </div>
        `;
        container.appendChild(messageEl);
    });

    container.scrollTop = container.scrollHeight;
}

async function sendMessage(e) {
    e.preventDefault();
    const input = document.getElementById('messageInput');
    const content = input.value.trim();

    if (!content || !appState.activeChannel) return;

    try {
        await apiCall(`${CONFIG.ENDPOINTS.chat}/channels/${appState.activeChannel}/messages`, {
            method: 'POST',
            body: JSON.stringify({ content }),
        });

        input.value = '';
        loadChatMessages(appState.activeChannel, document.getElementById('activeChannelName').textContent.slice(2));
    } catch (error) {
        console.error('Failed to send message:', error);
    }
}

// =====================================================
// Mentors Page
// =====================================================

async function loadMentors() {
    try {
        const response = await apiCall(`${CONFIG.ENDPOINTS.mentors}`);
        const mentors = response.mentors || [];
        renderMentors(mentors);
    } catch (error) {
        console.error('Failed to load mentors:', error);
    }
}

function renderMentors(mentors) {
    const container = document.getElementById('mentors-grid');
    container.innerHTML = '';

    mentors.forEach(mentor => {
        const mentorEl = document.createElement('div');
        mentorEl.className = 'rounded-3xl border border-white/5 bg-white/5 p-6 backdrop-blur-xl';
        mentorEl.innerHTML = `
            <div class="text-3xl mb-3">${mentor.avatar || '👤'}</div>
            <h3 class="text-lg font-semibold text-white">${mentor.name}</h3>
            <p class="text-sm text-white/70 mt-1">${mentor.title || 'Mentor'}</p>
            <p class="text-xs text-white/60 mt-2">${mentor.bio || ''}</p>
            <div class="mt-4">
                <button class="w-full rounded-2xl bg-gradient-to-r from-purple-500 to-pink-500 py-2 text-sm font-semibold text-white hover:translate-y-[-2px] transition">
                    Connect
                </button>
            </div>
        `;
        container.appendChild(mentorEl);
    });
}

// =====================================================
// Questions Page
// =====================================================

async function loadQuestions() {
    try {
        const response = await apiCall(`${CONFIG.ENDPOINTS.questions}`);
        const questions = response.questions || [];
        renderQuestions(questions);
    } catch (error) {
        console.error('Failed to load questions:', error);
    }
}

function renderQuestions(questions) {
    const container = document.getElementById('questions-list');
    container.innerHTML = '';

    questions.forEach(question => {
        const questionEl = document.createElement('div');
        questionEl.className = 'rounded-3xl border border-white/5 bg-white/5 p-6 backdrop-blur-xl';
        questionEl.innerHTML = `
            <h3 class="text-lg font-semibold text-white mb-2">${question.title}</h3>
            <p class="text-white/70 text-sm mb-4">${question.description}</p>
            <div class="flex items-center justify-between">
                <span class="text-xs text-white/50">Asked by ${question.askedBy} • ${question.timestamp}</span>
                <span class="text-xs bg-white/10 px-3 py-1 rounded-full text-white/70">${question.answers || 0} answers</span>
            </div>
        `;
        container.appendChild(questionEl);
    });
}

async function submitQuestion(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const titleInput = form.querySelector('input[placeholder="What\'s your question?"]');
    const descriptionInput = form.querySelector('textarea');

    try {
        await apiCall(`${CONFIG.ENDPOINTS.questions}`, {
            method: 'POST',
            body: JSON.stringify({
                title: titleInput.value,
                description: descriptionInput.value,
            }),
        });

        form.reset();
        showSuccess('Question posted successfully!');
        loadQuestions();
    } catch (error) {
        console.error('Failed to post question:', error);
        showError('Failed to post question');
    }
}

// =====================================================
// SafeVoice Page
// =====================================================

async function loadSafeVoiceStories() {
    try {
        const response = await apiCall(`${CONFIG.ENDPOINTS.safeVoice}`);
        const stories = response.stories || [];
        renderSafeVoiceStories(stories);
    } catch (error) {
        console.error('Failed to load stories:', error);
    }
}

function renderSafeVoiceStories(stories) {
    const container = document.getElementById('stories-list');
    container.innerHTML = '';

    stories.forEach(story => {
        const storyEl = document.createElement('div');
        storyEl.className = 'rounded-3xl border border-white/5 bg-white/5 p-6 backdrop-blur-xl';
        storyEl.innerHTML = `
            <p class="text-white/70">${story.content}</p>
            <div class="mt-4 flex items-center justify-between">
                <span class="text-xs text-white/50">Anonymous • ${story.timestamp}</span>
                <div class="flex gap-2">
                    <button class="text-xs text-white/60 hover:text-white transition">❤️ Support</button>
                    <button class="text-xs text-white/60 hover:text-white transition">💬 Reply</button>
                </div>
            </div>
        `;
        container.appendChild(storyEl);
    });
}

async function submitSafeVoiceStory(e) {
    e.preventDefault();
    const textarea = e.currentTarget.querySelector('textarea');
    const content = textarea.value.trim();

    if (!content) return;

    try {
        await apiCall(`${CONFIG.ENDPOINTS.safeVoice}`, {
            method: 'POST',
            body: JSON.stringify({ content }),
        });

        textarea.value = '';
        showSuccess('Story shared successfully!');
        loadSafeVoiceStories();
    } catch (error) {
        console.error('Failed to share story:', error);
        showError('Failed to share story');
    }
}

// =====================================================
// Profile Page
// =====================================================

async function loadProfileData() {
    if (appState.user) {
        updateUserDisplay();
    }
}

// =====================================================
// UI Helper Functions
// =====================================================

function showError(message) {
    const errorDiv = document.createElement('div');
    errorDiv.className = 'error-message fixed top-4 right-4 bg-red-500/20 border border-red-500 text-red-300 px-4 py-2 rounded-lg';
    errorDiv.textContent = message;
    document.body.appendChild(errorDiv);

    setTimeout(() => errorDiv.remove(), 3000);
}

function showSuccess(message) {
    const successDiv = document.createElement('div');
    successDiv.className = 'success-message fixed top-4 right-4 bg-green-500/20 border border-green-500 text-green-300 px-4 py-2 rounded-lg';
    successDiv.textContent = message;
    document.body.appendChild(successDiv);

    setTimeout(() => successDiv.remove(), 3000);
}

// =====================================================
// Event Listeners
// =====================================================

document.addEventListener('DOMContentLoaded', () => {
    // Check if user is logged in
    const token = localStorage.getItem('authToken');
    if (token) {
        appState.isAuthenticated = true;
        // Load user profile from token or API
        showPage('home');
    } else {
        showPage('login');
    }

    // Navigation Links
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const href = link.getAttribute('href');
            const pageName = href.slice(1);
            showPage(pageName);
        });
    });

    // Login Form
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;
            login(email, password);
        });
    }

    // Logout Button
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', logout);
    }

    // Password visibility toggle
    const togglePasswordBtn = document.getElementById('togglePassword');
    if (togglePasswordBtn) {
        togglePasswordBtn.addEventListener('click', () => {
            const passwordInput = document.getElementById('password');
            passwordInput.type = passwordInput.type === 'password' ? 'text' : 'password';
        });
    }

    // Chat message form
    const messageForm = document.getElementById('messageForm');
    if (messageForm) {
        messageForm.addEventListener('submit', sendMessage);
    }

    // Question form
    const questionForm = document.getElementById('questionForm');
    if (questionForm) {
        questionForm.addEventListener('submit', submitQuestion);
    }

    // SafeVoice form
    const safeVoiceForm = document.getElementById('safeVoiceForm');
    if (safeVoiceForm) {
        safeVoiceForm.addEventListener('submit', submitSafeVoiceStory);
    }

    // Profile tabs
    document.querySelectorAll('.profile-tab').forEach(tab => {
        tab.addEventListener('click', (e) => {
            document.querySelectorAll('.profile-tab').forEach(t => t.classList.remove('active'));
            e.currentTarget.classList.add('active');
            // Load tab content based on data-tab attribute
        });
    });

    // Mobile menu
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', () => {
            const mainNav = document.getElementById('mainNav');
            mainNav.style.display = mainNav.style.display === 'flex' ? 'none' : 'flex';
        });
    }
});

console.log('✅ Questify Frontend Initialized');
console.log('📡 API Base URL:', CONFIG.API_BASE_URL);
console.log('⚠️ Update CONFIG.API_BASE_URL in scripts.js to point to your backend server');
