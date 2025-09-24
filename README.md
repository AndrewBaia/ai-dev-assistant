# AI Dev Assistant

An AI-powered development assistant built with modern web technologies, featuring intelligent chat capabilities, project management, and automated code generation.

![AI Dev Assistant](https://img.shields.io/badge/Status-In%20Development-yellow)
![Next.js](https://img.shields.io/badge/Next.js-15.5.3-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue)
![OpenAI](https://img.shields.io/badge/OpenAI-GPT--4-green)

## 🚀 Features

### 💬 AI Chat Interface
- **Intelligent Conversations**: Powered by OpenAI GPT-4 for development-related discussions
- **Context-Aware Responses**: Maintains conversation history and context
- **Real-time Messaging**: Instant responses with typing indicators
- **Conversation Management**: Save and resume previous conversations

### 📁 Project Management
- **Create & Organize Projects**: Manage multiple development projects
- **File System Integration**: Add, edit, and organize project files
- **Code Generation**: AI-powered code generation based on project requirements
- **Language Support**: Support for multiple programming languages

### 🔐 Authentication & Security
- **Google OAuth Integration**: Secure authentication with Google accounts
- **GitHub OAuth**: Alternative authentication method
- **Session Management**: Secure user session handling
- **Protected Routes**: Authentication-required features

### 🎨 Modern UI/UX
- **Dark/Light Theme**: Automatic theme switching
- **Responsive Design**: Works seamlessly across all devices
- **Intuitive Interface**: Clean and modern user experience
- **Real-time Updates**: Live status indicators and notifications

## 🛠️ Tech Stack

### Frontend
- **[Next.js 15.5.3](https://nextjs.org/)** - React framework with App Router
- **[TypeScript](https://www.typescriptlang.org/)** - Type-safe JavaScript
- **[Tailwind CSS](https://tailwindcss.com/)** - Utility-first CSS framework
- **[React Query](https://tanstack.com/query/latest)** - Data fetching and caching
- **[Next Themes](https://github.com/pacocoursey/next-themes)** - Theme management

### Backend & API
- **[tRPC](https://trpc.io/)** - End-to-end typesafe APIs
- **[NextAuth.js](https://next-auth.js.org/)** - Authentication framework
- **[Prisma](https://www.prisma.io/)** - Database ORM
- **[PostgreSQL](https://www.postgresql.org/)** - Primary database

### AI & Machine Learning
- **[OpenAI GPT-4](https://openai.com/)** - AI chat and code generation
- **[LangChain](https://langchain.com/)** - AI application framework
- **[LangGraph](https://langchain.com/langgraph)** - Advanced AI workflows

### Development Tools
- **[Docker](https://www.docker.com/)** - Containerization
- **[ESLint](https://eslint.org/)** - Code linting
- **[Prettier](https://prettier.io/)** - Code formatting
- **[Bun](https://bun.sh/)** - Fast JavaScript runtime

## 📦 Installation

### Prerequisites
- Node.js 18.x or higher
- Docker and Docker Compose
- PostgreSQL database
- OpenAI API key
- Google OAuth credentials

### Local Development

1. **Clone the repository**
   ```bash
   git clone https://github.com/AndrewBaia/ai-dev-assistant.git
   cd ai-dev-assistant
   ```

2. **Install dependencies**
   ```bash
   npm install --legacy-peer-deps
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   # Edit .env with your configuration
   ```

4. **Start the database**
   ```bash
   docker compose up -d db
   ```

5. **Run database migrations**
   ```bash
   npm run db:push
   ```

6. **Start the development server**
   ```bash
   npm run dev
   ```

7. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Docker Deployment

1. **Build and run with Docker Compose**
   ```bash
   docker compose up -d
   ```

2. **Access the application**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🔧 Configuration

### Environment Variables

Create a `.env` file in the root directory:

```env
# Database
DATABASE_URL="postgresql://postgres:password@localhost:5432/ai_dev_assistant"

# OpenAI
OPENAI_API_KEY="your-openai-api-key"

# Google OAuth
GOOGLE_CLIENT_ID="your-google-client-id"
GOOGLE_CLIENT_SECRET="your-google-client-secret"

# NextAuth
NEXTAUTH_SECRET="your-nextauth-secret"
NEXTAUTH_URL="http://localhost:3000"
```

### OAuth Setup

1. **Google OAuth**:
   - Go to [Google Cloud Console](https://console.cloud.google.com/)
   - Create OAuth 2.0 credentials
   - Add authorized redirect URIs:
     - `http://localhost:3000/api/auth/callback/google` (development)
     - `https://your-domain.com/api/auth/callback/google` (production)

2. **GitHub OAuth** (optional):
   - Go to GitHub Settings > Developer settings > OAuth Apps
   - Create a new OAuth App
   - Add callback URL: `http://localhost:3000/api/auth/callback/github`

## 📁 Project Structure

```
ai-dev-assistant/
├── src/
│   ├── app/                 # Next.js App Router
│   │   ├── api/            # API routes
│   │   ├── auth/           # Authentication pages
│   │   └── page.tsx        # Home page
│   ├── components/         # React components
│   │   ├── ui/            # Reusable UI components
│   │   ├── chat-interface.tsx
│   │   └── project-manager.tsx
│   ├── lib/               # Utility libraries
│   │   ├── auth.ts        # NextAuth configuration
│   │   ├── prisma.ts      # Database client
│   │   └── trpc.ts        # tRPC client
│   └── server/            # Server-side code
│       ├── routers/       # tRPC routers
│       └── context.ts     # Server context
├── prisma/                # Database schema and migrations
├── public/                # Static assets
├── docker-compose.yml     # Docker configuration
├── Dockerfile            # Container configuration
└── package.json          # Dependencies and scripts
```

## 🚧 Development Status

> **⚠️ Note: This project is currently in active development**

### ✅ Completed Features
- [x] Next.js application setup with TypeScript
- [x] Database schema and Prisma integration
- [x] tRPC API setup with authentication
- [x] AI chat interface with OpenAI integration
- [x] Project management system
- [x] Code generation capabilities
- [x] Docker containerization
- [x] Dark/Light theme support
- [x] Responsive UI design

### 🔄 In Progress
- [ ] Google Cloud Platform deployment
- [ ] OAuth authentication fixes
- [ ] Production environment configuration
- [ ] Error handling improvements
- [ ] Performance optimizations

### 📋 Planned Features
- [ ] GitHub integration for project repositories
- [ ] Advanced code analysis and suggestions
- [ ] Team collaboration features
- [ ] Real-time code sharing
- [ ] Advanced AI workflows
- [ ] Mobile application
- [ ] API documentation
- [ ] Comprehensive testing suite

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request. For major changes, please open an issue first to discuss what you would like to change.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [OpenAI](https://openai.com/) for providing the GPT-4 API
- [Vercel](https://vercel.com/) for Next.js framework
- [Prisma](https://www.prisma.io/) for database ORM
- [Tailwind CSS](https://tailwindcss.com/) for styling framework
- [tRPC](https://trpc.io/) for type-safe APIs

## 📞 Contact

**Andrew Baía**
- GitHub: [@AndrewBaia](https://github.com/AndrewBaia)
- Location: São Paulo - SP - Brazil

---

⭐ **Star this repository if you found it helpful!**

<img width="1513" height="1033" alt="image" src="https://github.com/user-attachments/assets/e4161deb-5aac-4497-9249-fd24ea640168" />
<img width="1411" height="485" alt="image" src="https://github.com/user-attachments/assets/b1a90eb9-bd1f-4308-ba9d-128eda74307b" />


