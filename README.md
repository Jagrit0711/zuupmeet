# ZuupMeet - Video Meeting Application

A modern video meeting application built with TanStack Start, TypeScript, React, and Cloudflare Workers/Pages.

## Features

- Real-time video meetings
- Room-based meeting system
- Schedule management
- User authentication with Supabase
- Responsive UI with Tailwind CSS and Radix UI components

## Tech Stack

- **Frontend**: React 19, TanStack Router, TanStack Query
- **Backend**: TanStack Start with Cloudflare Workers
- **Styling**: Tailwind CSS, Radix UI
- **Database**: Supabase (PostgreSQL)
- **Deployment**: Cloudflare Pages/Workers
- **Build Tool**: Vite

## Getting Started

### Prerequisites

- Node.js 18+ or Bun
- npm, yarn, or Bun package manager
- Git

### Installation

1. Clone the repository:
```bash
git clone https://github.com/jagrit0711/zuupmeet.git
cd zuupmeet
```

2. Install dependencies:
```bash
npm install
# or
bun install
```

3. Create a `.env.local` file with your Supabase credentials:
```env
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

4. Start the development server:
```bash
npm run dev
```

The app will be available at `http://localhost:5173`

## Available Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build for production
- `npm run build:dev` - Build in development mode
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint
- `npm run format` - Format code with Prettier

## Project Structure

```
src/
├── routes/           # TanStack Router routes
├── components/       # React components
│   └── ui/          # Radix UI component primitives
├── hooks/           # Custom React hooks
├── lib/             # Utility functions and services
├── server.ts        # SSR error handling
└── styles.css       # Global styles with Tailwind
```

## Deployment

### Cloudflare Pages Deployment

The project is configured for automatic deployment to Cloudflare Pages via GitHub Actions.

#### Setup Steps:

1. **Create GitHub Repository**
   ```bash
   # After pushing to GitHub, set up the remote:
   git remote add origin https://github.com/jagrit0711/zuupmeet.git
   git branch -M main
   git push -u origin main
   ```

2. **Get Cloudflare Credentials**
   - Log in to [Cloudflare Dashboard](https://dash.cloudflare.com)
   - Go to Account Settings > API Tokens
   - Create a token with `Pages:Edit` and `Workers:Edit` permissions
   - Copy the API token

3. **Add GitHub Secrets**
   - Go to your GitHub repository Settings > Secrets and variables > Actions
   - Add these secrets:
     - `CLOUDFLARE_API_TOKEN`: Your Cloudflare API token
     - `CLOUDFLARE_ACCOUNT_ID`: Your Cloudflare Account ID (found in account settings)

4. **Deploy**
   - Push to the `main` branch
   - GitHub Actions will automatically build and deploy to Cloudflare Pages

### Alternative: Manual Deployment with Wrangler

```bash
# Install Wrangler CLI globally
npm install -g wrangler

# Authenticate with Cloudflare
wrangler login

# Build the project
npm run build

# Deploy to Cloudflare Workers/Pages
wrangler deploy
```

## Environment Variables

Create a `.env.local` file in the root directory:

```env
# Supabase Configuration
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your_anon_key

# API Configuration (if needed)
VITE_API_URL=http://localhost:5173
```

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

MIT License - see LICENSE file for details

## Support

For issues and questions, please open an issue on GitHub.

---

Built with ❤️ using TanStack and Cloudflare
