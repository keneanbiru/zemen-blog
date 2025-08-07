# Zemen Blog

A modern blog built with Next.js, TypeScript, and Tailwind CSS featuring interactive comments with localStorage persistence.

## Features

- 🏠 **Home Page** - Welcome section with featured blog posts
- 📝 **Blog Page** - Complete blog listing with beautiful cards
- 📄 **Individual Blog Posts** - Full article view with interactive comments
- 💬 **Interactive Comments** - Add comments with localStorage persistence
- 🎨 **Modern UI** - Beautiful design with Tailwind CSS
- 📱 **Responsive** - Works perfectly on all devices
- ⚡ **Fast** - Built with Next.js for optimal performance

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State Management**: React Hooks with localStorage
- **Deployment**: Vercel

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd zemen-blog
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Deployment to Vercel

### Method 1: Deploy via Vercel CLI (Recommended)

1. **Install Vercel CLI**:
```bash
npm install -g vercel
```

2. **Login to Vercel**:
```bash
vercel login
```

3. **Deploy from your project directory**:
```bash
cd zemen-blog
vercel
```

4. **Follow the prompts**:
   - Set up and deploy? → `Y`
   - Which scope? → Select your account
   - Link to existing project? → `N`
   - What's your project's name? → `zemen-blog` (or press Enter for default)
   - In which directory is your code located? → `./` (press Enter for current directory)
   - Want to override the settings? → `N`

5. **Your site will be deployed!** Vercel will provide you with a URL like `https://zemen-blog-xxxxx.vercel.app`

### Method 2: Deploy via GitHub (Recommended for ongoing development)

1. **Push your code to GitHub**:
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/yourusername/zemen-blog.git
git push -u origin main
```

2. **Go to [vercel.com](https://vercel.com)** and sign in

3. **Click "New Project"**

4. **Import your GitHub repository**:
   - Select your `zemen-blog` repository
   - Vercel will automatically detect it's a Next.js project
   - Click "Deploy"

5. **Your site will be deployed automatically!**

### Method 3: Deploy via Vercel Dashboard

1. **Go to [vercel.com](https://vercel.com)** and sign in

2. **Click "New Project"**

3. **Upload your project**:
   - Drag and drop your `zemen-blog` folder
   - Or click to browse and select the folder

4. **Configure project settings**:
   - Project name: `zemen-blog`
   - Framework Preset: Next.js (should be auto-detected)
   - Root Directory: `./` (leave as default)

5. **Click "Deploy"**

## Environment Variables

No environment variables are required for this project as it uses localStorage for data persistence.

## Customization

### Adding New Blog Posts

Edit `src/data/blogPosts.ts` to add new blog posts:

```typescript
{
  id: '5',
  title: 'Your New Blog Post',
  content: 'Your blog post content here...',
  excerpt: 'A brief excerpt of your post...',
  author: 'Your Name',
  date: '2024-01-20',
  imageUrl: 'https://images.unsplash.com/...'
}
```

### Styling

The project uses Tailwind CSS. You can customize the design by:
- Modifying `tailwind.config.ts` for theme customization
- Editing component styles in the respective `.tsx` files
- Adding custom CSS in `src/app/globals.css`

## Features Explained

### localStorage Comments
- Comments are automatically saved to the browser's localStorage
- Comments persist across page refreshes and browser sessions
- Each blog post has its own comment storage
- Users can clear all comments for a specific post

### Interactive UI
- Toast notifications for user feedback
- Smooth animations and transitions
- Responsive design for all screen sizes
- Modern, clean interface

## Troubleshooting

### Common Issues

1. **Build fails on Vercel**:
   - Ensure all dependencies are in `package.json`
   - Check that TypeScript compilation passes locally
   - Verify all imports are correct

2. **Styles not loading**:
   - Ensure Tailwind CSS is properly configured
   - Check that `globals.css` is imported in `layout.tsx`

3. **Comments not persisting**:
   - localStorage requires HTTPS in production
   - Ensure the domain is secure (Vercel provides this automatically)

## Support

If you encounter any issues:
1. Check the browser console for errors
2. Verify all dependencies are installed
3. Ensure you're using Node.js 18+ 

## License

This project is open source and available under the [MIT License](LICENSE).
