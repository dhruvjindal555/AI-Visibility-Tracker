# 🚀 AI Visibility Tracker

> **“If AI is the new search engine, how visible is your brand inside it?”**

AI Visibility Tracker is a tool that shows **which brands and which websites AI models actually mention and cite** when answering real user questions.

As users move from Google to ChatGPT, Gemini, and AI search engines, **brand discovery is shifting inside AI answers**. But today, brands have **zero visibility** into:

- Are we being mentioned by AI?
- Which competitors are being recommended instead?
- Which websites shape the AI’s answers?
- Who dominates AI-generated search results?

This project answers that.

---

## 🌐 Live Demo

👉 **Deployed App:**  
https://ai-visibility-tracker-mu.vercel.app/

> Free instance may spin down with inactivity, which can delay requests by 50 seconds or more.

---

## 🎯 The Problem

When someone asks:

> “What are the best smartphone brands?”  
> “What are the best tools in X category?”

AI gives an answer. But:

- Brands don’t know **if they appear in that answer**
- They don’t know **how often they are mentioned**
- They don’t know **who is winning AI mindshare**
- They don’t know **which sources AI trusts**

Traditional SEO tools **do not work** for this new AI-driven discovery layer.

---

## 💡 The Solution

**AI Visibility Tracker** runs real prompts against an AI model (Gemini), then:

- Analyzes the full response
- Extracts all cited links and sources
- Counts brand mentions
- Computes visibility metrics
- Builds a leaderboard
- Shows which websites dominate AI answers

All inside a clean, analytical dashboard.

---

## 🧠 What It Shows

### 📊 Global Metrics

- Total brand mentions  
- Per-brand visibility score  
- Citation share per brand  
- Leaderboard ranking brands by AI visibility  

### 🔗 Source Intelligence

- Top 5 most cited pages overall  
- Which domains AI trusts the most  

### 🧾 Per-Prompt Analysis

For each prompt, you get:

- The exact prompt  
- Full AI response  
- Brand mention counts  
- Which brands were mentioned  
- Which sources were used  
- How many citations appeared  

---

## 🖥️ How To Use

1. Open the app (or run locally).
2. Enter:
   - A **category** (e.g. `smartphones`, `payment gateways`, `note taking apps`)
   - A list of **brands** in comma-separated format:

     ```
     Apple, Samsung, Nothing, OnePlus
     ```

3. Click **Run Analysis**.
4. The dashboard will show:
- Brand leaderboard
- Visibility metrics
- Top cited pages
- Per-prompt breakdown of results

---

## 🏗️ Product Experience

- Swiss / brutalist dashboard UI
- Sidebar input for:
- Category
- Brands (comma-separated)
- One-click “Run Analysis”
- Fullscreen loading state
- Proper error handling for:
- Invalid input
- Model overload
- Quota exceeded
- Provider failure
- Clean, structured analytical views

---

## 🏗️ Tech Stack

### Frontend
- React (Vite)
- TailwindCSS
- React Hook Form
- React Router
- React Toastify

### Backend
- Node.js
- Express
- Google Gemini API

---

## 🔬 Metrics (Current Version)

- **AI Visibility Score** = total mentions  
- **Citation Share** = brand mentions / total mentions  
- **Leaderboard** = sorted by mentions  

> The metric engine is modular and designed to be upgraded later.

---

# 🚀 Getting Started (Run Locally)

---

## 📥 Clone the Repository

```
git clone https://github.com/dhruvjindal555/ai-visibility-tracker.git
cd ai-visibility-tracker
```
## 📦 Install Dependencies
### Frontend
```
cd frontend
npm install
```

### Backend
```
cd backend
npm install
```

## 🔑 Environment Variables

Create a .env file inside the backend folder:
```
GEMINI_API_KEY=your_gemini_api_key_here
PORT=8888
```

## ▶️ Run the Project
### Start Backend
```
cd backend
npm run dev
```
or
```
node index.js
```

## 🌐 Open in Browser
http://localhost:5173

(or the port shown by Vite)

## 🏗️ Build for Production
### Frontend Build
```
cd frontend
npm run build
```
## 📁 Project Structure
```
ai-visibility-tracker/
  ├── frontend/
  └── backend/
  ```

  ## 🧪 Notes

- The backend calls Gemini in real time, so:
- First request may be slow if server is cold
- Quota limits apply based on your API key
- Error states are handled in UI:
- Invalid input
- Model overload
- Quota exceeded
- Provider failure

## 🧭 Future Ideas

- Track multiple models (ChatGPT, Claude, etc.)

- Historical visibility tracking

- Trend charts per brand

- Weighted visibility scores

- Prompt template library

---
> If AI is the new Google, this tells you where your brand stands inside it.


If you want, I can also **tighten this for internship submission** or **make it more engineering-impressive** without making it sound fake or marketing-heavy.
