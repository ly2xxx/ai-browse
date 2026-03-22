# 🧪 AI Browse - Test Checklist

Quick checklist for validating the MVP works correctly.

---

## ⚡ Quick Start Test (30 seconds)

1. [ ] Open VS Code: `code C:\code\ai-browse`
2. [ ] Press **F5** (launches extension in debug mode)
3. [ ] New VS Code window opens
4. [ ] Press **Ctrl+Shift+P**
5. [ ] Type: "AI Browse: Open Browser"
6. [ ] Browser panel appears on right side
7. [ ] Default page loads (Google)

**✓ If all checked:** Basic setup works!

---

## 🌐 Browser Functionality (2 minutes)

### Navigation
1. [ ] Address bar is visible
2. [ ] Can type URL: `https://example.com`
3. [ ] Press Enter → Page loads
4. [ ] Content displays correctly

### Controls
5. [ ] Back button (←) works
6. [ ] Forward button (→) works
7. [ ] Reload button (⟳) works
8. [ ] URL bar updates when navigating

### UI
9. [ ] Toolbar visible at top
10. [ ] AI action buttons visible
11. [ ] Status bar at bottom
12. [ ] "🤖 AI-Enabled" badge shows

**✓ If all checked:** Browser works!

---

## 🤖 AI Integration (3 minutes)

### Content Extraction
1. [ ] Navigate to `https://example.com`
2. [ ] Click button: "📄 Get Content for AI"
3. [ ] New editor tab opens
4. [ ] Tab contains page text
5. [ ] Title and URL at top
6. [ ] Clean formatted text (no HTML noise)

### AI Provider Test
**Test with YOUR AI:**

**If using GitHub Copilot:**
7. [ ] Open Copilot Chat (`Ctrl+Shift+I`)
8. [ ] Ask: "Summarize the page content"
9. [ ] Copilot can see the extracted text
10. [ ] Copilot provides summary

**If using Claude Code:**
7. [ ] Open Claude panel
8. [ ] Ask: "What's this page about?"
9. [ ] Claude can see the extracted text
10. [ ] Claude provides summary

**If using Antigravity AI:**
7. [ ] Open Antigravity interface
8. [ ] Ask about the page
9. [ ] AI can access content
10. [ ] AI responds appropriately

**✓ If all checked:** AI integration works!

---

## ✨ Feature Tests (5 minutes)

### 1. Page Summarization
1. [ ] Navigate to any article (e.g., Wikipedia)
2. [ ] Click: "📝 Summarize Page"
3. [ ] New tab opens with content
4. [ ] Prompt at bottom says: "AI: Please provide summary"
5. [ ] Ask AI to summarize
6. [ ] AI responds with summary

### 2. Form Detection
1. [ ] Navigate to `https://www.google.com`
2. [ ] Click: "✍️ AI Fill Form"
3. [ ] Status bar shows: "Found X form fields"
4. [ ] Message appears: "Ask AI to fill them"

### 3. Data Extraction
1. [ ] Navigate to page with table (e.g., Wikipedia comparison table)
2. [ ] Click: "🔍 Extract Data"
3. [ ] New tab opens
4. [ ] Contains table HTML/text
5. [ ] Ask AI: "Convert this table to JSON"
6. [ ] AI converts successfully

### 4. Email Draft
1. [ ] Click: "✉️ Draft Email"
2. [ ] Input prompt: "Reply declining meeting"
3. [ ] New tab opens with email template
4. [ ] Template has structure (Subject, Dear, Body, Regards)
5. [ ] Ask AI to complete
6. [ ] AI fills in professional text

**✓ If all checked:** All features work!

---

## 🔧 Command Palette (2 minutes)

Test all commands via `Ctrl+Shift+P`:

1. [ ] "AI Browse: Open Browser" - Opens panel
2. [ ] "AI Browse: Navigate To URL" - Shows input box
3. [ ] "AI Browse: Get Page Content" - Extracts content
4. [ ] "AI Browse: Summarize Page" - Opens summary prompt
5. [ ] "AI Browse: Extract Data" - Extracts structured data
6. [ ] "AI Browse: AI Fill Form" - Detects form fields
7. [ ] "AI Browse: Draft Email" - Opens email template

**✓ If all checked:** All commands work!

---

## ⌨️ Keyboard Shortcuts (30 seconds)

1. [ ] `Ctrl+Shift+B` - Opens browser panel
2. [ ] `Ctrl+Shift+P` - Opens command palette
3. [ ] Commands appear in palette

**✓ If all checked:** Shortcuts work!

---

## 🎯 Real Use Case Test (5 minutes)

### Scenario: Research TMUA Materials

1. [ ] Open AI Browse
2. [ ] Navigate to: `https://esat-tmua.ac.uk/tmua-preparation-materials/`
3. [ ] Click: "📝 Summarize Page"
4. [ ] Ask AI: "What TMUA materials are available? What years?"
5. [ ] AI provides structured answer
6. [ ] Create new file: `test-notes.md`
7. [ ] Copy AI summary to file
8. [ ] Save file

**Expected Result:**
- [ ] Got summary without leaving VS Code
- [ ] No alt-tabbing required
- [ ] Notes created in same window
- [ ] Faster than normal workflow

**✓ If checked:** Use case validated!

---

## 🚫 Error Handling (2 minutes)

### CORS Test
1. [ ] Navigate to bank website or restricted site
2. [ ] Click "Get Content for AI"
3. [ ] Error message appears: "Cannot access (CORS)"
4. [ ] Browser still works normally
5. [ ] Status bar shows warning

### Invalid URL
6. [ ] Navigate to: `invalid-url-test`
7. [ ] Error or redirect to search
8. [ ] Extension doesn't crash

### Large Page
9. [ ] Navigate to very large page (long Wikipedia article)
10. [ ] Click "Get Content for AI"
11. [ ] Extraction completes (may take 1-2 seconds)
12. [ ] Content appears

**✓ If all checked:** Error handling works!

---

## 📊 Performance Test (2 minutes)

1. [ ] Open browser panel - Fast (<1 second)
2. [ ] Navigate to page - Normal speed
3. [ ] Extract content - Fast (<2 seconds)
4. [ ] Switch tabs - Instant
5. [ ] Multiple extractions - No slowdown
6. [ ] Close and reopen - Works correctly
7. [ ] No memory warnings in Dev Tools

**✓ If all checked:** Performance good!

---

## 🔄 Multiple Sessions Test (2 minutes)

1. [ ] Open browser, navigate to page
2. [ ] Extract content
3. [ ] Close browser panel
4. [ ] Reopen browser (`Ctrl+Shift+B`)
5. [ ] Browser opens fresh
6. [ ] Navigate to different page
7. [ ] All features work

**✓ If all checked:** Multi-session works!

---

## 🎓 AI Provider Compatibility

### GitHub Copilot
- [ ] Copilot installed and active
- [ ] Can see extracted content
- [ ] Responds to questions about page
- [ ] Inline suggestions work
- [ ] Chat interface works

### Claude Code
- [ ] Claude extension installed
- [ ] Can see extracted content
- [ ] Responds to questions about page
- [ ] Panel integration works
- [ ] Context awareness good

### Antigravity AI
- [ ] Antigravity installed
- [ ] Can access content
- [ ] Responds appropriately
- [ ] Integration functional

**✓ Test with at least ONE AI provider!**

---

## 📝 Final Verification

After all tests, confirm:

1. [ ] All basic features work
2. [ ] At least one AI provider tested
3. [ ] Real use case validated
4. [ ] No crashes or errors
5. [ ] Performance acceptable
6. [ ] Ready for daily use

---

## 🐛 Issues Found?

**Document here:**

| Issue | Severity | Description | Steps to Reproduce |
|-------|----------|-------------|-------------------|
| | | | |
| | | | |

**Severity:**
- **Critical:** Blocks all use
- **High:** Major feature broken
- **Medium:** Feature partially works
- **Low:** Minor annoyance

---

## ✅ Pass Criteria

**MVP passes if:**
- [ ] 90%+ of tests pass
- [ ] Core features work (browser + AI integration)
- [ ] At least 1 real use case validated
- [ ] No critical bugs
- [ ] Performance acceptable

**MVP fails if:**
- [ ] Extension doesn't load
- [ ] Browser doesn't open
- [ ] AI can't see content
- [ ] Crashes frequently

---

## 📊 Test Results Summary

**Date tested:** ___________  
**Tester:** ___________  
**VS Code version:** ___________  
**AI provider used:** ___________

**Results:**
- Tests passed: ___ / ___
- Issues found: ___
- Severity: ___________

**Overall:** ☐ Pass  ☐ Fail  ☐ Pass with issues

**Notes:**

---

## 🚀 Next Steps After Testing

**If PASS:**
1. Use for real work
2. Share with colleagues
3. Gather more feedback
4. Plan v0.2 features

**If FAIL:**
1. Document issues
2. Fix critical bugs
3. Re-test
4. Iterate

---

**Good luck testing! 🧪**

Remember: This is an MVP. Not everything needs to be perfect. We're validating the core concept works!
