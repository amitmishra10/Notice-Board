```markdown
# 📌 Digital Notice Board

<div align="center">

![Next.js](https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=next.js&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-316192?style=for-the-badge&logo=postgresql&logoColor=white)
![Prisma](https://img.shields.io/badge/Prisma-3982CE?style=for-the-badge&logo=Prisma&logoColor=white)
![Vercel](https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)

[![Live Demo](https://img.shields.io/badge/🚀_Live_Demo-View_Now-00A86B?style=for-the-badge)](https://notice-board-chi-nine.vercel.app/)

</div>

## 📖 Overview

**Digital Notice Board** is a professional, full-stack web application designed for seamless organizational announcements management. Built with a modern tech stack, it offers an intuitive interface for creating, organizing, and managing notices with real-time updates.

### ✨ Why Choose Digital Notice Board?

- **🚀 Instant Updates**: Post notices in seconds, no technical expertise required
- **🎨 Clean Interface**: Minimalist design ensures focus on content, not clutter
- **📱 Responsive**: Works flawlessly on desktop, tablet, and mobile devices
- **🔍 Smart Organization**: Categorize and filter notices for quick access
- **⚡ Real-time Actions**: Create, edit, or delete notices without page reloads

---

## ✨ Features

### Core Functionality
- **📝 Complete CRUD Operations**
  - **Create**: Post new notices with title, description, category, and urgency level
  - **Read**: View all notices in a clean, organized feed
  - **Update**: Edit existing notices with auto-updating timestamps
  - **Delete**: Remove notices with confirmation dialogs to prevent accidental deletion

### Advanced Features
- **🏷️ Smart Categorization**
  - Academic 📚
  - Exam 📝
  - Event 🎉
  - General ℹ️

- **⚠️ Priority Management**
  - **High Priority**: Red indicators for urgent announcements
  - **Standard**: Regular notices with neutral styling

- **🔎 Real-time Filtering**
  - Instant category-based filtering
  - Visual indicators for active filters

- **🎯 User Experience**
  - Custom modal popups for forms
  - Confirmation dialogs for deletions
  - Responsive design for all devices
  - Smooth animations and transitions

---

## 🛠️ Tech Stack

### Frontend
| Technology | Purpose |
|------------|---------|
| **Next.js 14** | React framework for server-side rendering and routing |
| **React 18** | UI library for building interactive components |
| **Tailwind CSS** | Utility-first CSS framework for styling |
| **Framer Motion** | Animation library for smooth transitions |

### Backend
| Technology | Purpose |
|------------|---------|
| **Next.js API Routes** | Serverless API endpoints |
| **Prisma ORM** | Type-safe database client and migrations |
| **PostgreSQL** | Production-ready relational database |

### Deployment
| Technology | Purpose |
|------------|---------|
| **Neon DB** | Serverless PostgreSQL database |
| **Vercel** | Hosting and deployment platform |

---

## 🚀 Quick Start

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn package manager
- PostgreSQL database (Neon DB recommended)

### Installation Steps

1. **Clone the Repository**
   ```bash
   git clone https://github.com/amitmishra10/Notice-Board.git
   cd Notice-Board
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Environment Setup**
   
   Create a `.env` file in the root directory:
   ```env
   DATABASE_URL="postgresql://username:password@host:port/database"
   ```

4. **Database Setup**
   ```bash
   npx prisma db push
   ```

5. **Start Development Server**
   ```bash
   npm run dev
   ```

6. **Access Application**
   Open [http://localhost:3000](http://localhost:3000)

---

## 📁 Project Structure

```
notice-board/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   └── notices/
│   │   │       ├── route.js        # GET & POST endpoints
│   │   │       └── [id]/
│   │   │           └── route.js    # PUT & DELETE endpoints
│   │   ├── components/
│   │   │   ├── NoticeForm.jsx      # Add/Edit form modal
│   │   │   └── NoticeCard.jsx      # Individual notice card display
│   │   ├── page.js                 # Main page (contains both notice board and category filter)
│   │   └── layout.js               # Root layout
│   └── utils/                      # Utility functions (instead of lib)
│       ├── prisma.ts               # Prisma client instance
│       └── apiService.ts           # API service functions for CRUD operations
├── prisma/
│   └── schema.prisma               # Database schema
├── public/                         # Static assets
├── .env                            # Environment variables
├── next.config.js                  # Next.js configuration
├── tailwind.config.js              # Tailwind CSS configuration
└── package.json                    # Dependencies and scripts
---

## 🗄️ Database Schema

```prisma
model Notice {
  id          String   @id @default(cuid())
  title       String
  description String
  category    String
  isUrgent    Boolean  @default(false)
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
}
```

---

## 🔧 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/notices` | Fetch all notices |
| POST | `/api/notices` | Create a new notice |
| PUT | `/api/notices/[id]` | Update a notice |
| DELETE | `/api/notices/[id]` | Delete a notice |

---

## 🌟 Live Demo

**[🔗 View Live Demo](https://notice-board-chi-nine.vercel.app/)**

Experience the application in action with a fully functional deployment.

---

## 🤖 AI Assistance

This project was built primarily by me, with AI providing targeted support in specific areas. The AI's contributions were limited to:

- **🎨 Styling & UI**: Assistance with implementing Tailwind CSS classes and refining the visual design.
- **🗄️ Database Setup**: Help with writing the Prisma schema and establishing the database connection using Neon DB.
- **🐞 Debugging**: Minor troubleshooting of deployment issues and API route configurations.

All other aspects — including architecture design, feature planning, component logic, state management, API route implementation, testing, and deployment — were developed independently by me.

---

### My Contributions
- **Architecture Design**: System architecture and data flow
- **Feature Planning**: Core functionality and user experience design
- **Quality Assurance**: Testing and debugging
- **Deployment**: Production deployment and performance optimization

---

## 🎯 Future Enhancements

| Feature | Description | Status |
|---------|-------------|--------|
| **🔐 User Authentication** | Admin-only access for create/delete operations using NextAuth | Planned |
| **📸 Image Upload** | Support for attaching images to notices | Planned |
| **📧 Email Notifications** | Send email alerts for urgent notices | Planned |
| **📱 PWA Support** | Progressive Web App for offline access | Planned |
| **🔍 Advanced Search** | Full-text search across all notices | Planned |
| **📊 Analytics** | Notice view tracking and analytics | Planned |
| **💬 Comments** | User comments and discussions | Planned |

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a new branch: `git checkout -b feature-name`
3. Make your changes and commit: `git commit -m 'Add feature'`
4. Push to the branch: `git push origin feature-name`
5. Submit a pull request

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 👨‍💻 Author

**Amit Mishra**
- GitHub: [@amitmishra10](https://github.com/amitmishra10)
- Project Link: [https://github.com/amitmishra10/Notice-Board](https://github.com/amitmishra10/Notice-Board)

---

## 🙏 Acknowledgments

- Next.js team for an amazing framework
- Vercel for seamless deployment
- Neon DB for serverless PostgreSQL
- Open-source community for inspiration and tools

---

<div align="center">

### ⭐ If you found this helpful, please give it a star!

**Made with ❤️ and ☕**

</div>
```