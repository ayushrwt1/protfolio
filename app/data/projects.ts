export interface Project {
  id: number;
  slug: string;
  title: string;
  description: string;
  longDescription: string;
  image: string;
  tags: string[];
  featured: boolean;
  gradient: string;
  liveUrl: string;
  githubUrl?: string;
  features: string[];
  technologies: string[];
  challenges?: string;
  learnings?: string;
}

export const projects: Project[] = [
  {
    id: 1,
    slug: 'sociout-social-media',
    title: 'Sociout - Social Media Platform',
    description: 'A full-stack social media application with Google OAuth authentication, real-time content sharing, and dynamic user interactions. Built with modern technologies for seamless user experience.',
    longDescription: 'Sociout is a comprehensive social media platform that enables users to share their thoughts, images, and experiences with a global community. Built with React and Sanity CMS, it provides a seamless experience for content creation and consumption. The platform leverages Google OAuth for secure authentication and features real-time updates, user profiles, and interactive content feeds.',
    image: 'https://t3.ftcdn.net/jpg/06/28/96/76/240_F_628967696_owxBaLoALq4ZTmjkPGtLPrsUJn7ebfGD.jpg',
    tags: ['React', 'Google OAuth', 'Tailwind CSS', 'Sanity'],
    featured: true,
    gradient: 'from-pink-600 to-purple-600',
    liveUrl: 'https://sociout-personal.netlify.app/login',
    features: [
      'Google OAuth Authentication',
      'Real-time content sharing and updates',
      'User profiles with customizable information',
      'Image upload and management',
      'Interactive feed with likes and comments',
      'Responsive design for all devices',
      'Search and discover users',
      'Content categorization and filtering'
    ],
    technologies: ['React', 'Sanity CMS', 'Google OAuth', 'Tailwind CSS', 'JavaScript', 'Netlify'],
    challenges: 'Implementing real-time data synchronization between Sanity CMS and the React frontend while maintaining optimal performance and user experience.',
    learnings: 'Gained deep understanding of headless CMS architecture, OAuth flow implementation, and managing complex state in React applications.'
  },
  {
    id: 2,
    slug: 'bingflix',
    title: 'Bingflix - Movie Streaming Platform',
    description: 'A Netflix-inspired streaming platform with movie browsing, search functionality, and responsive design. Features include dynamic content loading and modern UI/UX.',
    longDescription: 'Bingflix is a movie streaming platform inspired by Netflix, offering users an immersive experience to browse, search, and discover movies. The application integrates with movie databases to fetch real-time information about films, including ratings, descriptions, and trailers. With its sleek interface and smooth animations, Bingflix provides a modern entertainment browsing experience.',
    image: 'https://cdn.dribbble.com/userupload/18201756/file/original-5514a822991095e8ce0e05a20e1b930a.jpg?resize=1024x768&vertical=center',
    tags: ['React', 'API Integration', 'Tailwind CSS', 'JavaScript'],
    featured: true,
    gradient: 'from-red-600 to-orange-600',
    liveUrl: 'https://bingflix.netlify.app',
    features: [
      'Browse trending and popular movies',
      'Advanced search and filtering',
      'Movie details with ratings and reviews',
      'Trailer integration and playback',
      'Genre-based categorization',
      'Responsive Netflix-like UI',
      'Dynamic content loading',
      'Smooth animations and transitions'
    ],
    technologies: ['React', 'Movie Database API', 'Tailwind CSS', 'JavaScript', 'Axios', 'Netlify'],
    challenges: 'Managing API rate limits while providing a smooth user experience and implementing infinite scroll with proper performance optimization.',
    learnings: 'Enhanced skills in API integration, data caching strategies, and building pixel-perfect UI components that match industry-standard designs.'
  },
  {
    id: 3,
    slug: 'flexoid',
    title: 'Flexoid - Movie Review & Rating App',
    description: 'A comprehensive movie review and rating platform where users can discover films, read reviews, rate movies, and explore detailed information about their favorite entertainment.',
    longDescription: 'Flexoid is a movie review and rating platform that empowers users to discover, rate, and review films. The application provides detailed information about movies, including cast, crew, plot summaries, and user-generated ratings. Users can create personalized watchlists, write reviews, and engage with a community of movie enthusiasts.',
    image: 'https://image.winudf.com/v2/image1/Y29tLmhkbW92aWVvbmxpbmUucGlrdHZvbm5saW5lLmhkdmlkZW9wbGF5ZXJfc2NyZWVuXzBfMTY3OTg2MDA0OV8wODk/screen-0.jpg?fakeurl=1&type=.jpg',
    tags: ['React', 'API Integration', 'CSS3', 'Movie Database'],
    featured: true,
    gradient: 'from-purple-600 to-indigo-600',
    liveUrl: 'https://flexoid.netlify.app/',
    features: [
      'Comprehensive movie information',
      'User ratings and reviews',
      'Personalized watchlists',
      'Advanced search functionality',
      'Movie recommendations',
      'Cast and crew details',
      'Genre and category filters',
      'Responsive modern design'
    ],
    technologies: ['React', 'TMDB API', 'CSS3', 'JavaScript', 'Local Storage', 'Netlify'],
    challenges: 'Designing an intuitive review system and implementing efficient data fetching strategies to minimize API calls while maintaining data freshness.',
    learnings: 'Improved understanding of user experience design, review systems implementation, and optimizing application performance with proper data caching.'
  },
  {
    id: 4,
    slug: 'mi-store-clone',
    title: 'Mi Store Clone - E-Commerce Platform',
    description: 'A pixel-perfect clone of the Xiaomi Mi Store with product browsing, cart functionality, and responsive design. Showcases advanced UI/UX replication skills.',
    longDescription: 'Mi Store Clone is a detailed recreation of the Xiaomi e-commerce platform, demonstrating advanced front-end development and UI/UX replication skills. The project features a complete shopping experience with product listings, detailed product pages, shopping cart functionality, and a checkout process. Every detail has been carefully crafted to match the original design while maintaining clean, maintainable code.',
    image: 'https://medianama.com/wp-content/uploads/2020/10/mistore.jpg.jpg',
    tags: ['React', 'CSS3', 'JavaScript', 'E-Commerce'],
    featured: true,
    gradient: 'from-orange-600 to-amber-600',
    liveUrl: 'https://mistoreclone2023.netlify.app',
    features: [
      'Pixel-perfect UI replication',
      'Product browsing and filtering',
      'Shopping cart management',
      'Product detail pages',
      'Responsive design',
      'Category navigation',
      'Search functionality',
      'Wishlist feature'
    ],
    technologies: ['React', 'CSS3', 'JavaScript', 'Context API', 'React Router', 'Netlify'],
    challenges: 'Achieving pixel-perfect replication of the original design while ensuring the code remains clean, maintainable, and performant across all devices.',
    learnings: 'Developed expertise in CSS precision, component-based architecture, and managing complex application state without external state management libraries.'
  }
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find(project => project.slug === slug);
}

export function getFeaturedProjects(): Project[] {
  return projects.filter(project => project.featured);
}
