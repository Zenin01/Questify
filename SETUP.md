# 🚀 Questify - Setup & Developer Guide

## Quick Navigation
- 🚀 **Quick Start** - Get running in 2 minutes
- 📖 **Project Structure** - Understand the codebase
- 🎨 **Customization** - Modify colors, content, pages
- 🚢 **Deployment** - Deploy to production
- 🔧 **Troubleshooting** - Fix common issues

---

## 🚀 Quick Start (2 Minutes)

### Step 1: Navigate to Project
```bash
cd "/Users/abhishek/Vscode project/questify"
```

### Step 2: Install Dependencies
```bash
npm install --legacy-peer-deps
```

### Step 3: Start Development Server
```bash
npm start
```

The app will open at `http://localhost:3001` automatically!

### Step 4: Open in Browser
```
http://localhost:3001
```

You should now see the Questify homepage with animated backgrounds! 🎉

---

## 📖 Project Structure Explained

```
questify/
├── 📁 public/
│   └── index.html                 # Single HTML file (React mounts here)
│
├── 📁 src/
│   ├── 📁 components/             # Reusable UI components
│   │   ├── Header.tsx             # Top navigation bar
│   │   └── Footer.tsx             # Bottom footer
│   │
│   ├── 📁 pages/                  # Full page components
│   │   ├── Home.tsx               # 🏠 Main feed (posts, trending)
│   │   ├── Questions.tsx          # ❓ Q&A section
│   │   ├── Communities.tsx        # 👥 Community directory
│   │   ├── Chat.tsx               # 💬 Real-time chat
│   │   └── Profile.tsx            # 👤 User profile
│   │
│   ├── 📁 store/                  # Redux state management
│   │   ├── index.ts               # Redux store setup
│   │   └── userSlice.ts           # User state (auth, reputation)
│   │
│   ├── 📁 utils/                  # Helper functions
│   │   └── api.ts                 # Mock API calls (replace with real API)
│   │
│   ├── 📁 styles/                 # Global CSS
│   │   └── index.css              # Tailwind + custom animations
│   │
│   ├── App.tsx                    # Main app component with routing
│   └── index.tsx                  # React entry point
│
├── 📄 package.json                # Dependencies & scripts
├── 📄 tsconfig.json               # TypeScript config
├── 📄 tailwind.config.js          # Tailwind CSS setup
├── 📄 postcss.config.js           # PostCSS with autoprefixer
├── 📄 vercel.json                 # Vercel deployment config
├── 📄 netlify.toml                # Netlify deployment config
├── 📄 README.md                   # Main documentation
├── 📄 DEPLOYMENT.md               # Deployment guide
└── 📄 SETUP.md                    # This file!
```

---

## 🎨 Customization Guide

### 1. Change Colors

**Edit `src/styles/index.css`:**
```css
:root {
  --primary-color: #6366f1;      /* Indigo */
  --secondary-color: #8b5cf6;    /* Purple */
  --accent-color: #ec4899;       /* Pink */
}
```

Popular color combinations:
- **Blue theme:** `#0066ff`, `#0088ff`, `#00bbff`
- **Green theme:** `#10b981`, `#059669`, `#047857`
- **Red theme:** `#ef4444`, `#dc2626`, `#b91c1c`

### 2. Customize Logo & Branding

**Edit `src/components/Header.tsx`:**
```tsx
// Change this:
<span className="text-2xl font-bold gradient-text">Questify</span>

// To your brand name:
<span className="text-2xl font-bold gradient-text">YourBrand</span>
```

### 3. Add Your Own Content

**Edit pages directly:**

**Example: Home.tsx**
```tsx
// Modify mock data
const [posts, setPosts] = useState<Post[]>([
  {
    id: 1,
    title: "Your custom title",
    content: "Your custom content",
    // ... other fields
  },
]);
```

### 4. Create New Pages

**Step 1:** Create file `src/pages/NewPage.tsx`
```tsx
import React from 'react';
import { motion } from 'framer-motion';

const NewPage: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="page-enter"
    >
      <h1>My New Page</h1>
    </motion.div>
  );
};

export default NewPage;
```

**Step 2:** Add route in `src/App.tsx`
```tsx
import NewPage from './pages/NewPage';

<Route path="/newpage" element={<NewPage />} />
```

**Step 3:** Add link in `src/components/Header.tsx`
```tsx
const navItems = [
  { name: 'New Page', path: '/newpage', icon: YourIcon },
  // ... other items
];
```

---

## 🔗 API Integration

### Current Setup (Mock API)

The app uses mock data by default. API functions are in `src/utils/api.ts`:

```typescript
export const fetchPosts = async () => {
  // Currently returns mock data after 1 second delay
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([{ id: 1, title: 'Mock Post' }]);
    }, 1000);
  });
};
```

### Connect Real Backend

**Option 1: Replace Mock API**

```typescript
// In src/utils/api.ts
export const fetchPosts = async () => {
  const response = await fetch('https://api.questify.com/posts');
  if (!response.ok) throw new Error('Failed to fetch posts');
  return response.json();
};
```

**Option 2: Use Axios**

```bash
npm install axios
```

```typescript
import axios from 'axios';

const API = axios.create({
  baseURL: 'https://api.questify.com',
  headers: {
    'Authorization': `Bearer ${token}`,
  },
});

export const fetchPosts = () => API.get('/posts').then(res => res.data);
```

---

## 🔐 Environment Variables

**Create `.env.local`:**
```
REACT_APP_API_URL=https://api.questify.com
REACT_APP_GA_ID=G-XXXXXX
REACT_APP_ENVIRONMENT=development
```

**Use in code:**
```typescript
const API_URL = process.env.REACT_APP_API_URL;
```

---

## 🚢 Build for Production

### Create Optimized Build
```bash
npm run build
```

This creates:
- `build/` folder with optimized files
- JavaScript minified and split into chunks
- CSS optimized and tree-shaken
- Images optimized

### Check Build Size
```bash
npm install -g serve
serve -s build
```

Visit `http://localhost:3000` to preview production build.

---

## 🌐 Deploy in 1 Click

### Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Netlify
```bash
netlify deploy --prod --dir=build
```

### GitHub Pages
```bash
npm run build
npm install -g gh-pages
npm run deploy
```

See `DEPLOYMENT.md` for detailed instructions.

---

## 🧪 Development Tips

### Useful Commands

```bash
# Start dev server
npm start

# Build for production
npm run build

# Run tests
npm test

# Check for TypeScript errors (without rebuilding)
npx tsc --noEmit

# Format code
npx prettier --write .

# Lint code
npx eslint src --fix

# Clear cache
npm cache clean --force
```

### React DevTools

Download browser extension:
- [Chrome](https://chrome.google.com/webstore)
- [Firefox](https://addons.mozilla.org/en-US/)

Features:
- Inspect component tree
- View props & state
- Track re-renders

### Redux DevTools

```bash
npm install redux-devtools-extension
```

Then in `src/store/index.ts`:
```typescript
import { composeWithDevTools } from 'redux-devtools-extension';

const store = configureStore({
  reducer: { /* ... */ },
  enhancers: [composeWithDevTools()],
});
```

---

## 🐛 Troubleshooting

### Issue: Port 3000 already in use
```bash
# Use different port
PORT=3002 npm start

# Or kill process using port
lsof -i :3000
kill -9 <PID>
```

### Issue: Module not found error
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm cache clean --force
npm install --legacy-peer-deps
```

### Issue: TypeScript errors but app runs
```bash
# Verify type definitions
npm install --save-dev @types/react @types/react-dom
npm install --save-dev @types/react-router-dom
```

### Issue: Build size too large
```bash
# Analyze bundle
npm install -g webpack-bundle-analyzer
# Check what's taking space
```

### Issue: Styling not appearing
```bash
# Make sure Tailwind CSS is processing
# Check if tailwind.config.js has correct paths
# Rebuild: rm -rf node_modules/.cache && npm start
```

---

## 📚 Learning Resources

### React
- [React Official Docs](https://react.dev)
- [React Router Docs](https://reactrouter.com/)
- [React Hooks Guide](https://react.dev/reference/react)

### TypeScript
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [React + TypeScript](https://react-typescript-cheatsheet.netlify.app/)

### Styling
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [Tailwind Components](https://tailwindui.com/)

### Animations
- [Framer Motion Docs](https://www.framer.com/motion/)
- [Animation Examples](https://www.framer.com/motion/)

### State Management
- [Redux Toolkit Docs](https://redux-toolkit.js.org/)
- [Redux Essentials](https://redux.js.org/tutorials/essentials)

---

## 🎯 Performance Checklist

- [ ] No console.log in production code
- [ ] All images optimized
- [ ] CSS < 50KB (Tailwind tree-shake)
- [ ] JavaScript < 150KB gzipped
- [ ] Lighthouse score > 90
- [ ] No unused dependencies
- [ ] Lazy load components
- [ ] Memoize expensive computations

---

## 🔒 Security Checklist

- [ ] No API keys in code (use .env)
- [ ] Validate user input
- [ ] Use HTTPS only
- [ ] Set security headers
- [ ] Keep dependencies updated
- [ ] Never store passwords plaintext
- [ ] Sanitize user-generated content
- [ ] Use secure authentication

---

## 📊 SEO Checklist

- [ ] Meta descriptions added
- [ ] Open Graph tags
- [ ] Structured data markup
- [ ] Mobile-friendly
- [ ] Fast load times
- [ ] Sitemap.xml
- [ ] robots.txt
- [ ] Semantic HTML

---

## 🚀 Next Steps

1. **Customize branding** - Change logo, colors, content
2. **Connect real API** - Replace mock data with backend
3. **Add authentication** - User login/signup
4. **Setup database** - Store user data
5. **Deploy to production** - Use Vercel or Netlify
6. **Monitor performance** - Setup Sentry or New Relic
7. **Add analytics** - Google Analytics or Mixpanel

---

## 📞 Need Help?

### Common Questions

**Q: How do I change the theme colors?**
A: Edit `src/styles/index.css` root CSS variables.

**Q: How do I add more pages?**
A: Create file in `src/pages/`, add route in `App.tsx`, add link in `Header.tsx`.

**Q: How do I connect to my API?**
A: Update functions in `src/utils/api.ts` to call your backend.

**Q: How do I deploy?**
A: See `DEPLOYMENT.md` or run `npm run build && vercel`.

---

## 🎉 You're All Set!

**You now have a production-ready React website!**

Next: Customize it, add your content, connect your API, and deploy! 🚀

---

Made with ❤️ for developers. Happy coding! 💻✨
