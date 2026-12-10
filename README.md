# BriefReady – AI-Powered Project Brief Generator

**Transform vague client requests into clear, structured, and actionable project briefs.**

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Visit%20BriefReady-blue)](https://briefready-mvp-front-5bgv.bolt.host)
[![React](https://img.shields.io/badge/React-TypeScript-blue)](https://react.dev/)
[![Supabase](https://img.shields.io/badge/Backend-Supabase-green)](https://supabase.com/)
[![AI](https://img.shields.io/badge/AI-Google%20Gemini-orange)](https://ai.google.dev/)

## 🚀 Live Demo

**Try BriefReady:** https://briefready-mvp-front-5bgv.bolt.host

## 📌 About the Project

BriefReady is an AI-powered web application designed to help freelancers, independent developers, designers, and small teams understand incomplete or unclear client project requests.

Clients often describe their requirements using vague phrases, omit important details, or provide incomplete project information. This can lead to misunderstandings, scope confusion, unnecessary revisions, and project delays.

BriefReady addresses this problem by analyzing the client's original request and converting it into a structured project brief.

It uses Google Gemini AI to identify what the client explicitly requested, what needs clarification, and what information is missing.

## 🎯 Problem Statement

Freelancers and small development teams frequently receive project requests through emails, chats, and informal conversations.

These requests may lack:
- Clear project requirements.
- Specific deliverables.
- Technical details and constraints.
- Deadlines and responsibilities.
- Important decisions needed before starting development.

Without a structured understanding, developers may make assumptions that result in scope creep and client dissatisfaction.

## 💡 Our Solution

BriefReady analyzes a pasted client request and organizes the information into clear sections.

It distinguishes between:

- **Confirmed Requirements:** Requirements explicitly stated by the client.
- **Unclear Requirements:** Requirements mentioned but described vaguely.
- **Missing Information:** Important details that the client has not provided.

It also generates an editable project overview, deliverables checklist, and prioritized clarification questions.

A core principle of BriefReady is that **AI must not invent client requirements**. Unrequested features are treated as clarification questions rather than confirmed commitments.

## ✨ Key Features

### 1. AI-Powered Request Analysis
Analyzes natural-language client requests using Google Gemini.

### 2. Requirement Classification
Separates information into confirmed, unclear, and missing requirements.

### 3. Evidence-Based Extraction
Displays supporting quotations from the original client request so users can verify why a requirement was identified.

### 4. Project Overview
Creates a concise summary of the project and its purpose.

### 5. Deliverables Checklist
Generates a checklist based on explicitly confirmed requirements.

### 6. Prioritized Client Questions
Suggests clarification questions ordered by their importance to project scope and progress.

### 7. Constraints, Deadlines and Responsibilities
Organizes stated limitations, timing information, and responsibilities.

### 8. Editable Results
Allows users to modify generated descriptions, remove unnecessary entries, and update the original request.

### 9. Re-analysis
When the original request is edited, users can re-analyze it using the same AI analysis workflow.

### 10. Copy and Reset
Users can copy individual sections or the complete project brief and start a new request.

## 🛠️ Technology Stack

| Technology | Purpose |
|---|---|
| React | Frontend user interface |
| TypeScript | Type-safe application development |
| Vite | Development server and build tool |
| Tailwind CSS | Responsive UI styling |
| Google Gemini API | AI-powered requirement analysis |
| Supabase Edge Functions | Server-side AI integration |
| GitHub | Source code management |
| Bolt.new | AI-assisted development |

## 🏗️ System Architecture

1. **User Input:** The user pastes a project request into the BriefReady interface.
2. **Frontend:** React and TypeScript handle the user interface and request submission.
3. **Backend:** A Supabase Edge Function securely handles the Gemini API request.
4. **AI Analysis:** Google Gemini analyzes the request using structured classification rules.
5. **Evidence Checking:** Supporting quotations are checked against the original request.
6. **Structured Results:** The application displays the project overview, requirement categories, deliverables, and clarification questions.
7. **User Review:** Users can edit, copy, and re-analyze their brief.

## 🧪 Testing and Validation

BriefReady was tested using four different project-request scenarios.

| Test | Scenario | Expected behavior |
|---|---|---|
| A | Vague clothing business website request | Only explicitly requested website requirement is confirmed |
| B | Website with explicitly requested catalogue, cart and card payment | All explicitly requested features are identified |
| C | Restaurant online food ordering website | Unspecified payment, menu and delivery details become questions |
| D | Detailed portfolio website request | Explicit pages, gallery, contact form and blog are identified |

### Validation Results

- Supporting quotations were programmatically checked against the original requests.
- All tested quotations matched exact substrings of the original input.
- No quotation mismatches were found across the four test cases.
- Unrequested features were not included as confirmed deliverables in these tests.
- The application build and TypeScript checks completed successfully.

## 🔒 Privacy and Responsible AI

- The Gemini API key is stored server-side rather than exposed in frontend code.
- The application distinguishes client-provided requirements from AI-generated clarification questions.
- Users can review and edit generated results before using them.
- The AI must not assume features based on a client's business category.
- Generated briefs should be reviewed by users before being treated as agreed project specifications.

## 🔮 Future Enhancements – Round 3

1. **Client Approval Workflow:** Allow clients and freelancers to review and approve project briefs collaboratively.
2. **Requirement Change Detection:** Compare updated client requests with previous briefs and highlight changes.
3. **Project Risk Analysis:** Identify scope-related risks, unresolved decisions, and potential deadline issues before development begins.

## 👩‍💻 Developer

**Naveena Sandhi**

Individual Hackathon Project – BriefReady

## 📂 Repository

GitHub: https://github.com/naveenasandhi/Briefready

## 🌐 Live Application

https://briefready-mvp-front-5bgv.bolt.host

---

**BriefReady – Clear Requirements. Better Projects. Fewer Misunderstandings.**
