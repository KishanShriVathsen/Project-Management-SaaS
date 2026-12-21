
# Project Management SaaS 🚀

A full-stack Project Management application built to simplify project organization, task tracking, team management, and productivity monitoring with AI-powered assistance.

##  Live Demo

[Visit Project Management SaaS](https://project-management-saas-gamma.vercel.app)

##  About the Project

Project Management SaaS is a web-based application that provides users with a centralized workspace to manage projects, organize tasks, monitor progress, manage team members, and get AI-powered assistance.

The application focuses on making project management more organized through interactive dashboards, database integration, and AI-powered productivity features.

##  Features

- **User Authentication** – Registration, login, and protected routes.
- **Project Management** – Create, view, update, and delete projects.
- **Task Management** – Manage tasks with difficulty levels, statuses, and due dates.
- **Team Management** – Manage team member information with full CRUD operations.
- **Interactive Dashboard** – Monitor project and task statistics.
- **Reports & Analytics** – Visualize project progress and task distribution using charts.
- **AI Assistant** – Ask questions about workspace projects and tasks using Google Gemini.
- **Database Integration** – Store and retrieve application data using Supabase.

##  Application Screenshots

### 1. Login
![Login](public/image_1.png)

### 2. Dashboard
![Dashboard](public/image_2.png)

### 3. Project
![Project](public/image_3.png)

### 4. Tasks
![Tasks](public/image_4.png)

### 5. Team Management
![Team](public/image_5.png)

### 6. Reports & Analytics
![Reports](public/image_6.png)

### 7. Ai Assistant
![ChatBot](public/image_7.png)

##  Tech Stack

### Frontend
- HTML5
- CSS3
- JavaScript (ES6+)
- React.js
- Vite
- Tailwind CSS
- React Router DOM
- Lucide React (Icons)
- Recharts (Data Visualization)

### Backend & Database
- Supabase
- PostgreSQL
- Supabase Authentication
- Supabase JavaScript Client

### AI Integration
- Google Gemini API

### Deployment & Development Tools
- Vercel
- Git
- GitHub
- VS Code

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/KishanShriVathsen/Project-Management-SaaS.git
```

### 2. Navigate to the Project Directory

```bash
cd Project-Management-SaaS
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env.local` file in the root directory.

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
GEMINI_API_KEY=your_gemini_api_key
```

**Important:** Never expose your Gemini API key using the `VITE_` prefix or commit your environment file to GitHub.

### 5. Run the Development Server

```bash
npm run dev
```

Open the local URL displayed in your terminal.

## What I Learned

- Building reusable components using React.
- Managing application state and user interactions.
- Implementing database-backed CRUD operations.
- User authentication and protected routes.
- Integrating frontend applications with backend services.
- Fetching and displaying dynamic database records.
- Integrating third-party AI APIs.
- Visualizing dynamic data using Recharts.
- Managing environment variables and deploying applications.

##  Future Improvements

- Real-time team collaboration.
- Notifications and deadline reminders.
- Advanced analytics and reporting.
- Improved mobile experience.
- Additional AI-powered productivity features.

##  Author

**Kishan Shri Vathsen**

- GitHub: [KishanShriVathsen](https://github.com/KishanShriVathsen)
- LinkedIn: [Kishan Shri Vathsen](https://www.linkedin.com/in/kishan-shri-vathsen-m-a20808391?utm_source=share_via&utm_content=profile&utm_medium=member_android)

---

⭐ If you find this project interesting, feel free to explore the repository and share your feedback!
