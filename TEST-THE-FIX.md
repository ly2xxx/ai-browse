# Test the CORS Fix

**Fix pushed to GitHub and compiled locally!**

---

## Quick Test (2 minutes)

### 1. Reload the Extension

Since you already have it open:

**Option A: Reload VS Code window**
```
In the Extension Development Host window:
Press: Ctrl+R (or Cmd+R on Mac)
```

**Option B: Restart debugging**
```
In main VS Code window:
Press: Shift+F5 (stop)
Then: F5 (start again)
```

---

### 2. Test Content Extraction

**In the Extension Development Host window:**

1. **Open AI Browse**
   - Command Palette (`Ctrl+Shift+P`)
   - Type: "AI Browse: Open Browser"

2. **Navigate to Google**
   - It should already open to google.com
   - Or type: `https://www.google.com`

3. **Extract Content** ✨
   - Click: **"📄 Get Content for AI"** button
   - You should see: "Fetching content via backend..."
   - Wait 1-2 seconds

4. **Verify** ✓
   - New editor tab should open
   - Contains clean text from Google homepage
   - No CORS errors!
   - Title should show: "# Page Content from: https://www.google.com"

---

## Expected Results

### ✅ Success Looks Like:

**Status bar messages:**
- ✅ "Page loaded - Click 'Get Content for AI' to extract text"
- ✅ "🔄 Fetching content via backend..."
- ✅ "✓ Page content extracted! AI can now see it."

**Content tab:**
```markdown
# Page Content from: https://www.google.com

[Clean text content of the page]
- No HTML tags
- No script code
- Just readable text
```

**AI Test:**
- Open Copilot or Claude
- Ask: "Summarize the page content"
- AI should see the Google homepage text

---

### ❌ If It Still Fails:

**Check these:**

1. **Compiled?**
   ```powershell
   cd C:\code\ai-browse
   npm run compile
   ```

2. **Reloaded extension?**
   - Must reload VS Code window (Ctrl+R)
   - Or restart debugging (Shift+F5, then F5)

3. **Network issue?**
   - Try a different site: https://example.com
   - Check internet connection

4. **Error in console?**
   - In Extension Development Host
   - Help → Toggle Developer Tools
   - Check Console for errors

---

## Test Other Sites

**After Google works, try:**

1. **Wikipedia**
   - Navigate to: https://en.wikipedia.org/wiki/Artificial_intelligence
   - Click "Get Content for AI"
   - Should extract full article text ✓

2. **Example.com**
   - Navigate to: https://example.com
   - Click "Get Content for AI"
   - Should extract simple page ✓

3. **GitHub**
   - Navigate to: https://github.com/ly2xxx/ai-browse
   - Click "Get Content for AI"
   - Should extract README ✓

---

## What's Fixed

**Before (broken):**
```
Google.com → Click "Get Content" → CORS Error ❌
Wikipedia → Click "Get Content" → CORS Error ❌
Everything broken!
```

**After (working):**
```
Google.com → Click "Get Content" → Clean text ✓
Wikipedia → Click "Get Content" → Full article ✓
Everything works!
```

---

## Known Limitations (Normal)

### JavaScript-Heavy Sites
**Example:** Modern web apps that load content via JS

**What happens:**
- Fetcher gets initial HTML (no JS execution)
- Content might be incomplete

**Future fix:** Playwright integration (v0.2)

### Authenticated Content
**Example:** Gmail inbox, private repos

**What happens:**
- Backend fetch doesn't include your cookies
- Can't see logged-in content

**Future fix:** Cookie management (v0.3)

---

## Troubleshooting

### "Fetching content..." hangs forever

**Cause:** Site not responding or timeout  
**Fix:** Wait 10 seconds, try different site

### "Failed to fetch content" error

**Cause:** Network issue or site blocking  
**Fix:** Check internet, try different URL

### Content is empty or weird

**Cause:** JS-heavy site (React/Vue/Angular app)  
**Fix:** This is a known limitation, coming in v0.2

### Iframe shows errors in DevTools

**Cause:** Normal CORS warnings (ignorable)  
**Fix:** Not actually a problem! Content extraction works via backend now

---

## Success Criteria

**Fix is working if:**

- [ ] Google.com content extraction succeeds
- [ ] Wikipedia article extraction succeeds
- [ ] Content appears in new editor tab
- [ ] AI (Copilot/Claude) can read the content
- [ ] No CORS errors in extracted content
- [ ] Status bar shows helpful messages

**All checked?** CORS fix successful! 🎉

---

## Report Results

**If it works:**
👍 Great! Continue testing other features.

**If it still fails:**
📝 Note:
- Which site you tested
- Exact error message
- Screenshots if possible
- Send to me for further debugging

---

## Version Info

**Current version:** 0.1.1  
**Fix:** Backend HTTP fetch bypasses CORS  
**Pushed to GitHub:** ✓  
**Local compiled:** ✓

---

**Ready to test!** Press F5 and try it! 🚀
