# 🚀 Quick Start Guide - Questify

## Getting Started (60 seconds)

### 1. Start the Development Server
```bash
cd /Users/abhishek/Vscode\ project/questify
npm start
```

App opens automatically on `http://localhost:3001`

---

## 🧪 Test Scenarios

### Scenario 1: Sign Up & Explore (2 minutes)
1. Click **"Don't have an account?"** link
2. Fill signup form:
   - Name: `Test User`
   - Email: `test@example.com`
   - Password: `Password123`
   - Confirm: `Password123`
3. Check terms checkbox
4. Click **"Sign Up"**
5. ✅ Should redirect to Home page

### Scenario 2: Navigation Tour (2 minutes)
On Home page, test all navigation:
- Click **Chat** → 4 chat rooms visible
- Click **Communities** → 6 communities shown
- Click **Profile** → User achievements displayed
- Click **Home** → Back to dashboard
- ✅ All pages should load smoothly with animations

### Scenario 3: Chat Features (2 minutes)
On Chat page:
1. Click different chat rooms (#general, #tech-discussion, Direct)
2. Type message in input field
3. Press Enter or click Send button
4. ✅ Message appears with timestamp
5. Hover over message → 😊 emoji button appears
6. Click emoji button → emoji reactions show up
7. Click emoji reaction → your reaction added

### Scenario 4: Social Login (1 minute)
On Login page:
1. Click any social button (Google, Apple, Facebook, X)
2. Wait 1.5 seconds for simulated auth
3. ✅ Should redirect to Home page
4. ✅ User session created

### Scenario 5: Logout & Login (1 minute)
1. From any page, click **logout** in header
2. ✅ Redirected to Login page
3. Session cleared
4. Enter any email and password (6+ chars)
5. Click **Log In**
6. ✅ Redirected back to Home

### Scenario 6: Form Validation (1 minute)
On Signup page, test validation:
- Leave email empty → "Email is required" error
- Enter invalid email → "Invalid email format" error
- Enter weak password → "Password must be 8+ chars, 1 uppercase, 1 number" error
- Enter mismatched passwords → "Passwords don't match" error
- ✅ Real-time error feedback

---

## 📋 Feature Checklist

### Authentication ✅
- [x] Login page with email/password
- [x] Sign up page with validation
- [x] Forgot password page
- [x] Social auth (Google, Apple, Facebook, X)
- [x] Protected routes (auto-redirect to login)
- [x] Logout functionality
- [x] Form error messages

### Navigation ✅
- [x] All pages linked together
- [x] Smooth page transitions
- [x] Mobile hamburger menu
- [x] Header on all pages
- [x] Footer on all pages

### Home Page ✅
- [x] User welcome message
- [x] Statistics cards
- [x] Featured posts
- [x] Post interactions

### Chat Page ✅
- [x] Multiple chat rooms
- [x] Message sending
- [x] Real-time updates
- [x] Emoji reactions
- [x] Member list with status
- [x] Chat room categories
- [x] Unread badges
- [x] Attachment framework

### Communities Page ✅
- [x] Community grid (6 communities)
- [x] Join/leave buttons
- [x] Member counts
- [x] Trending badges

### Profile Page ✅
- [x] User avatar
- [x] Statistics
- [x] About tab (skills, contact)
- [x] Achievements tab (8 badges)
- [x] Activity tab (timeline)
- [x] Tab switching animation

### Design ✅
- [x] Dark gradient theme
- [x] Glassmorphic components
- [x] Smooth animations
- [x] Responsive layout
- [x] Hover effects
- [x] Button interactions

---

## 🎨 Visual Elements to Notice

### Animations
- Page entrance: Slide from right (0.6s)
- Page exit: Slide to left (0.4s)
- Message entrance: Fade + slide up
- Button hover: Scale 1.05 + glow effect
- Menu transitions: Smooth stagger animation

### Theme
- **Colors**: Purple (#A855F7) → Pink (#EC4899) gradient
- **Background**: Dark slate (950) with animated orbs
- **Text**: White/gray with gradient accents
- **Glass effect**: Backdrop blur with white opacity

### Responsive Breakpoints
- **Mobile** (< 640px): Full width, hamburger menu, vertical layout
- **Tablet** (640-1024px): Adjusted padding, readable text size
- **Desktop** (> 1024px): Sidebar layout, optimized spacing

---

## 🐛 Troubleshooting

### Issue: Port 3001 already in use
```bash
# Kill existing process
lsof -ti:3001 | xargs kill -9

# Try again
npm start
```

### Issue: Page not loading
1. Check console (F12) for errors
2. Refresh page (⌘R)
3. Clear browser cache (⌘⇧Delete)
4. Restart dev server (Ctrl+C then npm start)

### Issue: Animations not smooth
- Try a different browser (Chrome, Safari)
- Check GPU acceleration in browser settings
- Reduce background app load

### Issue: Chat messages not appearing
- Refresh the page
- Check browser console for errors
- Verify you're on http://localhost:3001 (not https)

---

## 📱 Mobile Testing

To test on mobile:
1. Get your computer IP: `ifconfig | grep inet`
2. On mobile, visit: `http://<YOUR_IP>:3001`
3. Test hamburger menu on small screens
4. Verify responsive layout

---

## 💡 Tips

- **Quick Test**: Signup → Browse all pages → Test chat → Logout
- **Theme Testing**: Page background animates continuously
- **Chat Demo**: Switch rooms and send messages to see real-time updates
- **Social Test**: Try different social buttons for varied user names
- **Error Testing**: Leave form fields empty to see validation

---

## ✅ Success Criteria

App is working perfectly when:
- ✅ All pages load without console errors
- ✅ Navigation between pages is smooth
- ✅ Chat messages send and display instantly
- ✅ Forms validate and show helpful errors
- ✅ Animations run at 60 FPS
- ✅ Layout responds to window resize
- ✅ No broken links or missing images

---

## 🎯 Time Estimates

| Task | Time |
|------|------|
| Complete signup flow | 1 min |
| Navigate all pages | 2 min |
| Test chat features | 3 min |
| Test social login | 1 min |
| Full validation check | 2 min |
| **Total** | **~10 minutes** |

---

**Enjoy your fully functional Questify app!** 🚀
