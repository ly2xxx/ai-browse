# 🌐 AI Browse - Browser Inside VS Code with AI Copilot

## ⚠️ PROJECT STATUS: Proof of Concept - Technical Limitations Identified

**Created:** 2026-03-22  
**Tested:** 2026-03-23  
**Verdict:** Not viable with current VS Code webview architecture

---

### 💡 The Original Idea

**Brilliant concept:** Instead of adding AI to browsers, add browser to AI environment (VS Code).

**Vision:**
- Full browser panel in VS Code
- AI copilot integration
- No context switching
- Email, research, forms all in one place

---

### 🚫 Why It Doesn't Work

**Fatal limitation:** VS Code webviews use iframes, which are blocked by most important sites.

**Technical reality:**
- **Google.com** → Blank page (X-Frame-Options: DENY)
- **Gmail** → Blocked
- **Twitter/Facebook/LinkedIn** → Blocked
- **Most banks** → Blocked
- **Modern web apps** → Blocked

**Root cause:** Sites use frame-busting headers to prevent clickjacking:
```http
X-Frame-Options: DENY
Content-Security-Policy: frame-ancestors 'none'
```

Browsers **must** respect these headers. No workaround exists within VS Code extension constraints.

---

### 🎓 What Was Learned

**Technical findings:**
1. ✅ VS Code extension API works well
2. ✅ AI integration (Copilot/Claude) is feasible
3. ✅ Content extraction possible (with backend fetch)
4. ❌ **Iframe-based browsing fundamentally broken**
5. ❌ Would require external Chromium process (beyond extension scope)

**Alternatives considered:**
- Playwright screenshot preview → Not browsing, just images
- Content fetcher only → Defeats the purpose
- Electron app → Different project entirely

---

### 📚 Value of This Repository

**Use this codebase for:**
- ✅ VS Code extension boilerplate
- ✅ Webview UI patterns
- ✅ AI provider integration examples
- ✅ Learning what NOT to do (iframe browsing)

**Documentation includes:**
- Complete extension structure
- AI integration patterns
- Real-world testing findings
- Clear explanation of limitations

---

### 🏆 Lessons Learned

**1. Test core assumptions early**
- Should have tested iframe blocking on day 1
- MVP revealed fatal flaw quickly (good!)

**2. Some ideas hit hard technical walls**
- Not all brilliant concepts are implementable
- Better to find out in 24 hours than 2 months

**3. Document failures, not just successes**
- This repo shows WHY it doesn't work
- Saves others from trying the same approach

---

### 🔄 If You Want Similar Functionality

**Option 1: Use existing browser with AI extensions**
- Chrome + ChatGPT extension
- Edge + Copilot built-in
- Simpler and actually works

**Option 2: Electron app (not VS Code extension)**
- Full Chromium instance
- No iframe limitations
- But: much bigger project

**Option 3: Wait for VS Code to add browser API**
- Microsoft could add native browser support
- Don't hold your breath

---

## 📖 Original README (Concept Documentation)

**Below is the original vision - kept for reference.**

---

## 🎯 The Idea

**Everyone else:** Browser + AI extensions  
**AI Browse:** VS Code (AI-native) + Browser functionality

---

## ✨ Features

### 🖥️ Full Browser in VS Code
- Chrome-based browser in a VS Code panel
- Address bar, back/forward, reload
- Works side-by-side with your code
- No alt-tab to Chrome needed

### 🤖 AI Integration
- **Get Page Content** - Extract text for AI to analyze
- **Summarize Page** - Ask AI to summarize articles
- **Extract Data** - Pull tables/lists into structured format
- **AI Fill Forms** - Let AI auto-fill web forms
- **Draft Emails** - Compose emails with AI assistance

### ⚡ Quick Actions
- `Ctrl+Shift+B` (Cmd+Shift+B on Mac) - Open browser
- Command palette integration
- AI action buttons in browser toolbar

---

## 📋 Use Cases

### ✉️ Email Management
```
1. Open Gmail in AI Browse
2. Click "Draft Email" 
3. Tell AI: "Reply to customer about refund"
4. AI writes the email
5. Copy & send
```

### 📝 Form Filling
```
1. Navigate to form
2. Click "AI Fill Form"
3. AI sees all fields
4. Ask: "Fill this job application with my resume data"
5. AI completes the form
```

### 🔍 Research & Summarization
```
1. Browse to article/documentation
2. Click "Summarize Page"
3. AI extracts key points
4. Use insights in your code/docs
```

### ✈️ Travel Booking
```
1. Open flight booking site
2. Click "Extract Data"
3. AI pulls flight options
4. Ask: "Which is the cheapest direct flight?"
5. AI analyzes and recommends
```

### 📊 Data Extraction
```
1. Navigate to page with tables/data
2. Click "Extract Data"
3. AI converts to JSON/CSV
4. Paste into your project
```

---

## 🚀 Quick Start

### Installation

**Option 1: From Source (MVP)**
```bash
cd C:\code\ai-browse
npm install
npm run compile

# Open in VS Code
code .

# Press F5 to run extension in debug mode
```

**Option 2: Package and Install**
```bash
npm install -g vsce
vsce package
code --install-extension ai-browse-0.1.0.vsix
```

### First Use

1. **Open Command Palette** (`Ctrl+Shift+P`)
2. Type: **"AI Browse: Open Browser"**
3. Browser panel opens on the right
4. Start browsing!

### Quick Test
```
1. Navigate to https://example.com
2. Click "Get Content for AI"
3. Content appears in new editor tab
4. Ask Claude/Copilot: "Summarize this"
```

---

## 🤖 AI Provider Support

### GitHub Copilot
✅ Works automatically - Copilot can see extracted page content  
✅ Use Chat panel to ask questions about pages  
✅ Inline suggestions for form filling

### Claude Code
✅ Full integration - Claude sees browser content  
✅ Use chat to analyze pages, draft emails, fill forms  
✅ Context-aware assistance

### Antigravity AI
✅ Compatible - AI can access extracted content  
✅ Multi-modal support for page analysis

### Auto-Detection
The extension auto-detects which AI provider you have installed and works with all of them!

---

## 📖 Commands

| Command | Shortcut | Description |
|---------|----------|-------------|
| `AI Browse: Open Browser` | `Ctrl+Shift+B` | Open browser panel |
| `AI Browse: Navigate To URL` | - | Go to specific URL |
| `AI Browse: Get Page Content` | - | Extract text for AI |
| `AI Browse: Summarize Page` | - | AI summarizes current page |
| `AI Browse: Extract Data` | - | Pull structured data |
| `AI Browse: AI Fill Form` | - | Auto-fill forms with AI |
| `AI Browse: Draft Email` | - | Compose email with AI help |

---

## ⚙️ Configuration

Open VS Code Settings (`Ctrl+,`) and search for "AI Browse":

```json
{
  "ai-browse.defaultUrl": "https://www.google.com",
  "ai-browse.aiProvider": "auto",
  "ai-browse.enableAutoSummarize": false
}
```

---

## 🎬 Demo Scenarios

### Scenario 1: Gmail Email Reply
```
1. Open AI Browse (Ctrl+Shift+B)
2. Navigate to Gmail
3. Open an email
4. Click "Get Content for AI"
5. Ask Copilot/Claude: "Draft a professional reply declining this meeting"
6. AI writes reply
7. Copy to Gmail and send
```

### Scenario 2: Flight Booking with AI
```
1. Open flight search site (e.g., Google Flights)
2. Search for flights
3. Click "Extract Data"
4. AI sees all flight options
5. Ask: "Which flight has the best value (price vs duration)?"
6. AI analyzes and recommends
7. Book the flight
```

### Scenario 3: Form Auto-Fill
```
1. Navigate to job application form
2. Click "AI Fill Form"
3. AI detects all fields
4. Ask: "Fill this with data from my resume.md"
5. AI completes the form
6. Review and submit
```

### Scenario 4: NotebookLM Integration
```
1. Open NotebookLM
2. Upload documents
3. Click "Summarize Page"
4. AI extracts insights
5. Use in your project documentation
```

---

## 🏗️ Architecture

```
┌─────────────────────────────────────────┐
│           VS Code Window                │
├──────────────────┬──────────────────────┤
│   Code Editor    │   AI Browser Panel   │
│   (Your code)    │   (Webview)          │
│                  │   - Navigation       │
│   AI Assistant   │   - Content extract  │
│   (Copilot/     │   - Form detection   │
│    Claude)       │                      │
└──────────────────┴──────────────────────┘
         ↑                    ↑
         │                    │
         └────────────────────┘
           Seamless Integration
```

**Components:**
- **Webview Panel** - Chrome-based browser
- **Extension Host** - Commands & AI integration
- **AI Providers** - Copilot/Claude/Antigravity
- **Message Bridge** - Communication layer

---

## 🔒 Security & Privacy

- **Local execution** - Everything runs in VS Code
- **No data sent to external servers** (except AI providers you choose)
- **Same security as VS Code webviews**
- **CORS limitations** - Some sites may block content extraction

---

## 🐛 Known Limitations

### Cross-Origin Restrictions (CORS)
Some websites block content extraction due to CORS policies. When this happens:
- Browser still works normally
- Content extraction may fail
- Try Developer Tools or proxy workarounds

### Large Pages
Very large pages (>1MB text) may slow down content extraction.

### Login Sessions
Cookies/sessions are isolated to the webview. Separate from your normal browser.

---

## 🛠️ Development

### Project Structure
```
ai-browse/
├── src/
│   └── extension.ts       # Main extension code
├── package.json           # Extension manifest
├── tsconfig.json          # TypeScript config
└── README.md              # This file
```

### Build Commands
```bash
npm install           # Install dependencies
npm run compile       # Compile TypeScript
npm run watch         # Watch mode (auto-compile)
npm run lint          # Lint code
```

### Debug
1. Open project in VS Code
2. Press `F5`
3. New VS Code window opens with extension loaded
4. Test commands in command palette

---

## 🚀 Roadmap

### v0.2 (Coming Soon)
- [ ] Playwright integration for advanced automation
- [ ] Better form field detection
- [ ] Cookie/session persistence
- [ ] Multiple browser tabs

### v0.3
- [ ] AI context sharing (browser ↔ code editor)
- [ ] Bookmarks with AI tags
- [ ] Smart form templates
- [ ] Email templates library

### v0.4
- [ ] Price monitoring
- [ ] Auto-fill from CSV/JSON
- [ ] Screenshot + AI analysis
- [ ] Voice commands

---

## 💡 Why AI Browse?

**Traditional workflow:**
1. Code in VS Code
2. Alt-tab to browser
3. Copy data
4. Alt-tab back
5. Paste
6. Ask AI to process
7. Repeat...

**AI Browse workflow:**
1. Code in VS Code
2. Open browser panel (same window)
3. Click "Get Content"
4. Ask AI
5. Done!

**Time saved:** ~50% on web-related tasks  
**Context switching:** Eliminated  
**AI integration:** Native and seamless

---

## 🤝 Contributing

This is an MVP! Contributions welcome:

1. Fork the repo
2. Create feature branch
3. Commit changes
4. Push and open PR

---

## 📄 License

MIT License - See LICENSE file

---

## 🙏 Credits

**Created by:** Yang Labs  
**Inspired by:** The realization that AI should be the primary environment, not the browser

**Special thanks:**
- VS Code team for excellent extension APIs
- GitHub Copilot, Claude Code, Antigravity AI teams
- The developer community

---

## 📞 Support

**Issues:** https://github.com/yang-labs/ai-browse/issues  
**Email:** yang-labs@example.com  
**Twitter:** @yanglabs

---

**⭐ If you like this idea, star the repo and share with fellow developers!**

---

## 🎯 TL;DR

**What:** Browser inside VS Code with AI copilot integration  
**Why:** Stop switching windows, work faster with AI  
**How:** Install extension, press Ctrl+Shift+B, browse with AI  
**Who:** Developers, knowledge workers, productivity enthusiasts

**Get started in 30 seconds:**
```bash
cd C:\code\ai-browse
npm install && npm run compile
code . # Press F5 to run
```

Then: `Ctrl+Shift+P` → "AI Browse: Open Browser" → Start browsing! 🚀
