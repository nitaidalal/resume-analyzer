<div align="center">

# 📄 ResumeLens AI

### AI-Powered ATS Resume Analyzer & Resume Reviewer

Analyze your resume through the eyes of an AI recruiter. ResumeLens AI evaluates ATS compatibility, interview readiness, writing quality, project descriptions, and provides personalized improvement suggestions to help you build a stronger resume.

![React](https://img.shields.io/badge/React-19-blue?logo=react)
![Vite](https://img.shields.io/badge/Vite-7-646CFF?logo=vite)
![Node.js](https://img.shields.io/badge/Node.js-Express-green?logo=node.js)
![MongoDB](https://img.shields.io/badge/MongoDB-Database-green?logo=mongodb)
![Google Gemini](https://img.shields.io/badge/Google-Gemini-blue?logo=google)
![License](https://img.shields.io/badge/License-MIT-yellow)

</div>

---

# ✨ Overview

ResumeLens AI is an AI-powered resume analysis platform that reviews resumes just like a recruiter and an Applicant Tracking System (ATS).

Instead of simply assigning an ATS score, ResumeLens AI provides actionable insights to help candidates improve their resumes and increase their chances of landing interviews.

---

# 🚀 Features

- 📊 ATS Score Analysis
- 🎯 Interview Readiness Score
- 📝 Professional Resume Summary
- ✅ Resume Strengths
- ⚠️ Resume Weaknesses
- 🛠 Missing Skills Detection
- ✍️ Writing Improvement Suggestions
- 📂 AI Project Review & Feedback
- 📋 Personalized Action Plan
- 💬 Overall Resume Feedback
- 📄 Automatic Invalid Document Detection
- 📱 Fully Responsive UI

---

# 🖼️ 

## Resume Upload Section

> ![Home](docs/resume-upload.png)



---

## Resume Analysis Result

> ![Analysis](docs/analysis_result1.png)
> ![Analysis](docs/analysis_result2.png)
> ![Analysis](docs/analysis_result3.png)
> ![Analysis](docs/analysis_result4.png)
> ![Analysis](docs/analysis_result5.png)


---

# 🛠 Tech Stack

## Frontend

- React 19
- Vite 7
- Tailwind CSS v4
- Axios
- React Icons

## Backend

- Node.js
- Express.js

## AI

- Google Gemini 2.5 Flash
- Structured JSON Output

## File Processing

- Multer
- pdf-parse

## Validation

- Zod

---

# 📂 Project Structure

```text
ResumeLens-AI
│
├── backend
│   ├── src
│   │   ├── config
│   │   ├── controllers
│   │   ├── prompts
│   │   ├── routes
│   │   ├── schemas
│   │   ├── services
│   │   ├── utils
│   │   └── app.js
│   │
│   └── package.json
│
├── frontend
│   ├── src
│   │   ├── api
│   │   ├── components
│   │   │   ├── resume
│   │   │   └── ui
│   │   ├── pages
│   │   ├── services
│   │   ├── utils
│   │   ├── App.jsx
│   │   └── main.jsx
│   │
│   └── package.json
│
└── README.md
```

---

# ⚙️ Installation

## Clone Repository

```bash
git clone https://github.com/nitaidalal/resume-analyzer.git
```

```bash
cd resume-analyzer
```

---

## Backend Setup

```bash
cd backend
```

Install dependencies

```bash
npm install
```

Create a `.env` file

```env
PORT=8000

GEMINI_API_KEY=YOUR_GEMINI_API_KEY
```

Start the server

```bash
npm run dev
```

---

## Frontend Setup

```bash
cd frontend
```

Install dependencies

```bash
npm install
```

Run frontend

```bash
npm run dev
```

---

# 📄 Environment Variables

```env
GEMINI_API_KEY=
PORT=
```

---

# 🤖 AI Analysis Output

ResumeLens AI generates structured AI responses including:

- ATS Score
- Interview Readiness
- Professional Summary
- Strengths
- Weaknesses
- Missing Skills
- Writing Suggestions
- Project Feedback
- Personalized Action Plan
- Overall Feedback

For invalid uploads, ResumeLens AI intelligently detects that the uploaded PDF is not a resume and provides meaningful guidance instead of generating misleading ATS results.

---

# 📚 Future Improvements

- Authentication
- Resume History
- Download PDF Report
- Resume Version Comparison
- Dark Mode
- Job Description Matching
- Cover Letter Generator
- Multi-language Resume Support
- Resume Templates
- AI Resume Rewriter

---

# 👨‍💻 Author

**Nitai Dalal**

- GitHub: https://github.com/nitaidalal
- LinkedIn: https://linkedin.com/in/nitaidalal

---

# ⭐ Support

If you found this project helpful, consider giving it a ⭐ on GitHub. It helps others discover the project and motivates further improvements.

---

