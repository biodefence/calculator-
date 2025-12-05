# Scientific Calculator PWA

A Progressive Web App scientific calculator that works offline and can be installed on your phone.

## Features
- Scientific functions (sin, cos, tan, sqrt, log, ln)
- Mathematical constants (π, e)
- Keyboard support
- Works offline
- Installable on mobile devices

## Installation on Phone

### Android (Chrome/Edge):
1. Open `index.html` in Chrome or Edge browser
2. Tap the menu (⋮) and select "Install app" or "Add to Home screen"
3. The calculator will be installed like a native app

### iPhone (Safari):
1. Open `index.html` in Safari
2. Tap the Share button (square with arrow)
3. Scroll down and tap "Add to Home Screen"
4. Tap "Add" to install

### Desktop:
1. Open `index.html` in Chrome, Edge, or other PWA-compatible browser
2. Look for the install icon in the address bar
3. Click to install as a desktop app

## Hosting Options

To use on your phone, you need to host these files. Options:

1. **GitHub Pages** (Free):
   - Create a GitHub repository
   - Upload all files
   - Enable GitHub Pages in repository settings
   - Access via: `https://yourusername.github.io/repository-name`

2. **Netlify/Vercel** (Free):
   - Drag and drop the folder to their website
   - Get instant hosting with HTTPS

3. **Local Network**:
   - Run a local server: `python -m http.server 8000`
   - Access from phone using your computer's IP: `http://192.168.x.x:8000`

## Keyboard Shortcuts
- Numbers: 0-9
- Operators: +, -, *, /, ^, %
- Enter/= : Calculate
- Escape/C : Clear
- Backspace : Delete
- s : sin, o : cos, t : tan
- r : sqrt, l : log, n : ln
- p : π, e : e constant
