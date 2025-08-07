export interface BlogPost {
  id: string;
  title: string;
  content: string;
  excerpt: string;
  author: string;
  date: string;
  imageUrl?: string;
}

export const blogPosts: BlogPost[] = [
  {
    id: '1',
    title: 'Getting Started with Next.js 14',
    content: `Next.js 14 brings exciting new features that make building React applications faster and more efficient than ever before. The App Router, Server Components, and improved performance optimizations are just the beginning of what this framework has to offer.

In this comprehensive guide, we'll explore the key features of Next.js 14 and how they can transform your development workflow. From the new App Router that simplifies routing to Server Components that improve performance, you'll learn everything you need to know to get started.

The App Router introduces a file-system based routing approach that's more intuitive than the traditional Pages Router. With nested layouts, loading states, and error boundaries built-in, you can create more sophisticated user experiences with less code.

Server Components are perhaps the most revolutionary feature, allowing you to render components on the server while maintaining interactivity where needed. This approach reduces the JavaScript bundle size sent to the client and improves initial page load times.

Performance optimizations in Next.js 14 include automatic image optimization, font optimization, and improved caching strategies. These features work out of the box, requiring minimal configuration while providing significant performance benefits.

Whether you're new to Next.js or upgrading from a previous version, this guide will help you understand the new features and best practices for building modern web applications.`,
    excerpt: 'Learn about the latest features in Next.js 14 and how to leverage them for better performance and developer experience.',
    author: 'Sarah Johnson',
    date: '2024-01-15',
    imageUrl: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&h=400&fit=crop'
  },
  {
    id: '2',
    title: 'Mastering Tailwind CSS for Modern Web Design',
    content: `Tailwind CSS has revolutionized the way we approach web styling, offering a utility-first approach that makes building beautiful, responsive interfaces faster and more maintainable.

This utility-first framework provides a comprehensive set of pre-built classes that you can combine to create any design you can imagine. From spacing and typography to colors and animations, Tailwind CSS gives you the tools you need without the overhead of writing custom CSS.

One of the key benefits of Tailwind CSS is its consistency. The design system is built around a carefully crafted scale that ensures your spacing, typography, and colors work harmoniously together. This consistency makes it easier to maintain a cohesive design across your entire application.

Responsive design is also incredibly simple with Tailwind CSS. The framework provides responsive prefixes that allow you to apply different styles at different breakpoints, making it easy to create mobile-first designs that look great on all devices.

Customization is another strength of Tailwind CSS. You can easily extend the default configuration to match your brand colors, fonts, and other design tokens. This flexibility makes it suitable for projects of any size, from small personal websites to large enterprise applications.

In this guide, we'll explore advanced techniques for using Tailwind CSS effectively, including component extraction, responsive design patterns, and performance optimization strategies.`,
    excerpt: 'Discover how to use Tailwind CSS effectively to create beautiful, responsive web designs with minimal custom CSS.',
    author: 'Michael Chen',
    date: '2024-01-10',
    imageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=400&fit=crop'
  },
  {
    id: '3',
    title: 'Building Interactive Forms with React',
    content: `Forms are a crucial part of most web applications, and React provides powerful tools for building interactive, user-friendly form experiences. From simple contact forms to complex multi-step wizards, React's form handling capabilities make it easy to create engaging user interfaces.

The key to building great forms in React is understanding how to manage form state effectively. Whether you choose controlled components, uncontrolled components, or a form library like React Hook Form, the approach you take will significantly impact the user experience and maintainability of your code.

Validation is another critical aspect of form development. React makes it easy to implement both client-side and server-side validation, ensuring that users receive immediate feedback about their input while maintaining data integrity.

Accessibility is also essential when building forms. React's built-in accessibility features, combined with proper HTML semantics and ARIA attributes, help ensure that your forms are usable by everyone, including users with disabilities.

In this comprehensive guide, we'll explore various approaches to form handling in React, from basic controlled components to advanced patterns like form libraries and custom hooks. We'll also cover validation strategies, accessibility best practices, and performance optimization techniques.

By the end of this guide, you'll have a solid understanding of how to build robust, user-friendly forms that enhance the overall user experience of your React applications.`,
    excerpt: 'Learn how to build interactive, accessible forms in React with proper validation and state management.',
    author: 'Emily Rodriguez',
    date: '2024-01-05',
    imageUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=400&fit=crop'
  },
  {
    id: '4',
    title: 'The Future of Web Development: What to Expect in 2024',
    content: `As we move into 2024, the web development landscape continues to evolve at a rapid pace. New technologies, frameworks, and best practices are emerging that will shape how we build web applications in the coming years.

One of the most significant trends is the continued adoption of Web Components and the growing ecosystem around them. These native browser features provide a way to create reusable, encapsulated components that work across different frameworks and libraries.

Performance optimization is also becoming increasingly important as users expect faster, more responsive web experiences. Techniques like code splitting, lazy loading, and progressive enhancement are becoming standard practices for modern web applications.

The rise of AI and machine learning in web development is another trend to watch. From automated testing and code generation to intelligent user interfaces, AI is starting to play a more significant role in how we build and maintain web applications.

Accessibility and inclusive design are also gaining more attention as developers recognize the importance of creating web experiences that work for everyone. New tools and guidelines are making it easier to build accessible applications from the ground up.

In this forward-looking article, we'll explore these trends and more, discussing how they might impact your development workflow and what you can do to stay ahead of the curve.`,
    excerpt: 'Explore the latest trends and technologies that will shape web development in 2024 and beyond.',
    author: 'David Kim',
    date: '2024-01-01',
    imageUrl: 'https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=800&h=400&fit=crop'
  }
];

export function getBlogPost(id: string): BlogPost | undefined {
  return blogPosts.find(post => post.id === id);
}

export function getAllBlogPosts(): BlogPost[] {
  return blogPosts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
} 