# 🎯 AI Browse - Real-World Examples

Complete walkthroughs of AI Browse use cases with actual commands and AI prompts.

---

## Example 1: Email Reply with AI

**Scenario:** You receive a customer inquiry and need to draft a professional reply.

### Step-by-Step

1. **Open AI Browse**
   ```
   Ctrl+Shift+P → "AI Browse: Open Browser"
   ```

2. **Navigate to Gmail**
   ```
   Enter URL: https://mail.google.com
   ```

3. **Open the email you need to reply to**
   - Click on the email in your inbox

4. **Extract email content**
   ```
   Click: "📄 Get Content for AI"
   ```
   - A new editor tab opens with the email text

5. **Ask AI to draft reply**
   
   **With GitHub Copilot:**
   - Open Copilot Chat (Ctrl+Shift+I)
   - Prompt: "Draft a professional reply to this email declining the meeting request politely"
   
   **With Claude Code:**
   - Open Claude panel
   - Prompt: "Write a courteous reply declining this meeting and suggesting an alternative"

6. **Review and send**
   - Copy AI-generated reply
   - Paste into Gmail compose
   - Send!

**Time saved:** 5-10 minutes per email

---

## Example 2: Flight Price Comparison

**Scenario:** You're booking a flight and want AI to analyze the best option.

### Step-by-Step

1. **Search for flights**
   ```
   Navigate to: https://www.google.com/flights
   Search: Glasgow to Shanghai, June 18 - July 9
   ```

2. **Extract flight data**
   ```
   Click: "🔍 Extract Data"
   ```

3. **Ask AI to analyze**
   
   **Prompt:**
   ```
   Looking at these flight options, which offers:
   1. Best value (price vs comfort)
   2. Shortest total travel time
   3. Best layover airports
   
   Consider:
   - Price per person
   - Total duration including layovers
   - Airline reliability
   - Departure/arrival times
   ```

4. **AI responds with analysis**
   ```
   AI: "Based on the data:
   
   BEST VALUE: British Airways via Heathrow
   - Price: £564/person
   - Duration: 16h 20m
   - Layover: 2h 15m (comfortable)
   - Arrives: 9:30 AM local (perfect timing)
   
   FASTEST: Turkish Airlines via Istanbul
   - Duration: 14h 50m
   - Price: £612/person
   - Worth the extra £48 if time matters
   
   RECOMMENDATION: British Airways - best balance"
   ```

5. **Book with confidence!**

---

## Example 3: Form Auto-Fill from Resume

**Scenario:** Filling out a job application with your resume data.

### Step-by-Step

1. **Navigate to application form**
   ```
   Example: https://company.com/careers/apply
   ```

2. **Detect form fields**
   ```
   Click: "✍️ AI Fill Form"
   ```
   - AI detects: Name, Email, Phone, Address, Experience, etc.

3. **Prepare your data**
   - Open your `resume.md` or `cv.json` in another editor tab

4. **Ask AI to fill**
   
   **Prompt:**
   ```
   I have a job application form open with these fields:
   [AI shows detected fields]
   
   Please fill these fields using data from my resume.md:
   - Use my full name, email, phone
   - Extract work experience for "Previous Roles"
   - Summarize skills for "Key Competencies"
   - Use education from "Education" section
   ```

5. **AI generates form data**
   ```json
   {
     "full_name": "Yang Li",
     "email": "yang@example.com",
     "phone": "+44 7877 585536",
     "current_role": "VP Technical Lead at Barclays",
     "experience_years": 15,
     "key_skills": "AI/ML, LLMs, RAG systems, Cloud (AWS/Azure)...",
     "education": "MBA, MSc..."
   }
   ```

6. **Copy values to form**
   - Paste into each field
   - Review and submit

**Time saved:** 15-20 minutes

---

## Example 4: Research & NotebookLM Integration

**Scenario:** Researching TMUA exam materials and creating study notes.

### Step-by-Step

1. **Navigate to research page**
   ```
   URL: https://esat-tmua.ac.uk/tmua-preparation-materials/
   ```

2. **Summarize page**
   ```
   Click: "📝 Summarize Page"
   ```

3. **AI extracts key info**
   
   **Prompt to AI:**
   ```
   Summarize this TMUA preparation page:
   1. What materials are available?
   2. What years are covered?
   3. Are worked solutions included?
   4. Any digital practice tests mentioned?
   ```

4. **AI responds:**
   ```
   TMUA Preparation Materials Summary:
   
   Available Materials:
   - Official papers 2016-2023 (16 papers)
   - Worked solutions for all papers
   - Answer keys
   - Specimen papers
   
   Format: PDF downloads
   
   Digital Practice:
   - Pearson VUE specimen test
   - Timed practice test
   - Link: https://www.pearsonvue.com/us/en/uatuk.html
   
   Note: 2024+ exams are computer-based only
   ```

5. **Use in NotebookLM**
   - Copy AI summary
   - Create new note in NotebookLM
   - Add to study materials collection

---

## Example 5: Data Extraction from Tables

**Scenario:** Converting a webpage table to JSON for your project.

### Step-by-Step

1. **Navigate to page with data**
   ```
   Example: Wikipedia page with comparison table
   ```

2. **Extract structured data**
   ```
   Click: "🔍 Extract Data"
   ```

3. **AI sees table HTML**

4. **Ask AI to convert**
   
   **Prompt:**
   ```
   Convert this HTML table to:
   1. Clean JSON array
   2. TypeScript interface
   3. SQL CREATE TABLE statement
   ```

5. **AI generates all formats**
   
   **JSON:**
   ```json
   [
     {
       "name": "Item 1",
       "value": 100,
       "category": "A"
     }
   ]
   ```
   
   **TypeScript:**
   ```typescript
   interface DataItem {
     name: string;
     value: number;
     category: string;
   }
   ```
   
   **SQL:**
   ```sql
   CREATE TABLE items (
     name VARCHAR(255),
     value INT,
     category CHAR(1)
   );
   ```

6. **Use in your project**
   - Copy to appropriate file
   - Continue coding!

---

## Example 6: Email Template Creation

**Scenario:** Creating reusable email templates with AI.

### Step-by-Step

1. **Open draft email**
   ```
   Command: "AI Browse: Draft Email"
   ```

2. **Specify template type**
   
   **Prompt:**
   ```
   Create an email template for:
   - Customer refund requests
   - Professional and empathetic tone
   - Include: acknowledgment, process steps, timeline
   - Placeholders for: customer name, order number, amount
   ```

3. **AI generates template**
   ```
   Subject: Your Refund Request - Order #{ORDER_NUMBER}
   
   Dear {CUSTOMER_NAME},
   
   Thank you for contacting us regarding your refund request.
   
   I have reviewed your order #{ORDER_NUMBER} and can confirm that 
   your refund of £{AMOUNT} has been approved.
   
   Here's what happens next:
   1. Refund processed within 3-5 business days
   2. Funds returned to original payment method
   3. Email confirmation once complete
   
   If you have any questions, please don't hesitate to reach out.
   
   Best regards,
   {YOUR_NAME}
   Customer Service Team
   ```

4. **Save as snippet**
   - Save to `templates/customer-refund.md`
   - Reuse for future emails

---

## Example 7: Price Monitoring Setup

**Scenario:** Monitor flight prices and let AI alert you to deals.

### Step-by-Step

1. **Navigate to flight search**
   ```
   Google Flights: Glasgow → Shanghai, June 18-July 9
   ```

2. **Extract current prices**
   ```
   Click: "🔍 Extract Data"
   ```

3. **Create monitoring script**
   
   **Prompt to AI:**
   ```
   Create a Node.js script that:
   1. Checks this flight search URL daily
   2. Extracts prices
   3. Compares to threshold (£1,400)
   4. Sends alert if below threshold
   
   Use current page structure for scraping.
   ```

4. **AI generates script**
   ```javascript
   // price-monitor.js
   const puppeteer = require('puppeteer');
   
   async function checkFlightPrices() {
     const browser = await puppeteer.launch();
     const page = await browser.newPage();
     
     await page.goto('https://...');
     
     const prices = await page.evaluate(() => {
       // Extract prices from page
     });
     
     const minPrice = Math.min(...prices);
     
     if (minPrice < 1400) {
       // Send alert
       console.log(`ALERT: Price dropped to £${minPrice}!`);
     }
     
     await browser.close();
   }
   
   checkFlightPrices();
   ```

5. **Set up cron job**
   ```
   OpenClaw cron schedule daily at 9am
   ```

---

## Example 8: Multi-Step Form with AI

**Scenario:** Complex multi-page application form.

### Step-by-Step

1. **Page 1: Personal Info**
   ```
   Click: "AI Fill Form"
   AI detects fields, fills from resume
   Click: Next
   ```

2. **Page 2: Work Experience**
   ```
   AI Fill Form again
   AI uses experience section from CV
   Click: Next
   ```

3. **Page 3: Essay Questions**
   
   **Field:** "Why do you want this role?"
   
   **Prompt to AI:**
   ```
   Write a 150-word response for:
   "Why do you want this role?"
   
   Context:
   - Role: Senior AI Engineer
   - Company: Tech startup
   - My background: [paste resume]
   - Authentic and specific
   ```

4. **AI drafts essay**
   - Review and edit
   - Copy to form field

5. **Page 4: References**
   ```
   AI Fill Form
   Uses references from CV
   Submit!
   ```

**Form completion time:** 10 minutes instead of 45 minutes

---

## Tips for Best Results

### 1. Be Specific with AI
❌ Bad: "Help with email"  
✅ Good: "Draft professional email declining meeting, suggest alternative next week"

### 2. Provide Context
```
Good prompt structure:
- What you need (email, summary, data)
- Relevant context (who, what, why)
- Desired format (tone, length, structure)
```

### 3. Review AI Output
- AI is a copilot, not autopilot
- Always review before sending/submitting
- Edit for your personal touch

### 4. Build Template Library
- Save common prompts
- Reuse successful patterns
- Share with team

### 5. Combine with Other Tools
- AI Browse + Playwright = powerful automation
- AI Browse + NotebookLM = research workflow
- AI Browse + OpenClaw = full stack productivity

---

## More Use Cases

- **Calendar management** (check availability, draft meeting invites)
- **Social media scheduling** (draft posts, analyze engagement)
- **Documentation** (extract API docs, create examples)
- **Competitive analysis** (compare features, extract pricing)
- **Legal/compliance** (extract terms, summarize policies)

---

**💡 Share your use cases!** Create a PR to add your examples to this file.

---

**Next:** See [README.md](README.md) for installation and setup
