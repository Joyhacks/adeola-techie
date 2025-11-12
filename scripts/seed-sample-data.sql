-- Seed sample projects with realistic data
-- Note: You'll need to replace the screenshot_url values with actual uploaded images
-- Or use the TypeScript seeding script to upload images automatically

-- Project 1: E-Commerce Dashboard
INSERT INTO projects (
  title, 
  description, 
  category, 
  technologies, 
  url, 
  github_url,
  featured, 
  display_order, 
  completion_date, 
  duration, 
  team_size, 
  client, 
  challenges, 
  results,
  screenshot_url
) VALUES (
  'E-Commerce Analytics Dashboard',
  'A comprehensive analytics dashboard for e-commerce businesses featuring real-time sales tracking, inventory management, and customer insights. Built with modern technologies to provide actionable business intelligence.',
  'Web App',
  ARRAY['React', 'TypeScript', 'Tailwind CSS', 'Chart.js', 'Node.js', 'PostgreSQL'],
  'https://example-ecommerce-dash.com',
  'https://github.com/example/ecommerce-dashboard',
  true,
  1,
  '2024-01-15',
  '4 months',
  5,
  'RetailCo International',
  'Integrating multiple data sources in real-time while maintaining performance. Implemented efficient data aggregation strategies and caching mechanisms to handle high traffic loads.',
  ARRAY[
    'Reduced report generation time by 70%',
    'Increased user engagement by 45%',
    'Processed 100k+ daily transactions seamlessly',
    'Improved inventory accuracy to 99.8%'
  ],
  '/src/assets/sample-ecommerce-dashboard.jpg'
);

-- Project 2: Mobile Banking App
INSERT INTO projects (
  title, 
  description, 
  category, 
  technologies, 
  url, 
  github_url,
  featured, 
  display_order, 
  completion_date, 
  duration, 
  team_size, 
  client, 
  challenges, 
  results,
  screenshot_url
) VALUES (
  'Mobile Banking Application',
  'A secure and intuitive mobile banking app that enables users to manage accounts, transfer funds, pay bills, and track expenses on the go. Features biometric authentication and real-time notifications.',
  'Mobile App',
  ARRAY['React Native', 'TypeScript', 'Redux', 'Node.js', 'MongoDB', 'Firebase'],
  'https://example-banking-app.com',
  'https://github.com/example/mobile-banking',
  true,
  2,
  '2023-11-20',
  '6 months',
  8,
  'FinanceFirst Bank',
  'Implementing bank-level security while maintaining user-friendly experience. Achieved through multi-layer encryption, biometric authentication, and extensive security audits.',
  ARRAY[
    '50k+ downloads in first month',
    '4.8/5 app store rating',
    'Zero security breaches since launch',
    '35% increase in mobile transactions'
  ],
  '/src/assets/sample-banking-app.jpg'
);

-- Project 3: Task Management System
INSERT INTO projects (
  title, 
  description, 
  category, 
  technologies, 
  url, 
  github_url,
  featured, 
  display_order, 
  completion_date, 
  duration, 
  team_size, 
  client, 
  challenges, 
  results,
  screenshot_url
) VALUES (
  'TeamFlow - Task Management System',
  'An enterprise-grade project management platform with Kanban boards, Gantt charts, time tracking, and team collaboration features. Designed to streamline workflow and boost productivity.',
  'Web App',
  ARRAY['React', 'TypeScript', 'Material-UI', 'Express', 'PostgreSQL', 'Redis'],
  'https://example-teamflow.com',
  'https://github.com/example/teamflow',
  true,
  3,
  '2024-02-28',
  '5 months',
  6,
  'TechStartup Inc',
  'Building a scalable real-time collaboration system that works across distributed teams. Implemented WebSocket connections with fallback mechanisms and optimistic UI updates.',
  ARRAY[
    'Improved team productivity by 40%',
    'Reduced project delays by 30%',
    '1000+ daily active users',
    '99.9% uptime in production'
  ],
  '/src/assets/sample-task-manager.jpg'
);

-- Project 4: Travel Booking Platform
INSERT INTO projects (
  title, 
  description, 
  category, 
  technologies, 
  url, 
  github_url,
  featured, 
  display_order, 
  completion_date, 
  duration, 
  team_size, 
  client, 
  challenges, 
  results,
  screenshot_url
) VALUES (
  'Wanderlust - Travel Booking Platform',
  'A beautiful travel booking website that connects travelers with unique destinations worldwide. Features include advanced search filters, interactive maps, secure payment processing, and personalized recommendations.',
  'Web App',
  ARRAY['React', 'Next.js', 'Tailwind CSS', 'Stripe', 'Google Maps API', 'Supabase'],
  'https://example-wanderlust.com',
  'https://github.com/example/wanderlust',
  false,
  4,
  '2023-09-10',
  '3 months',
  4,
  'Travel Adventures Co',
  'Integrating multiple third-party APIs (flights, hotels, activities) while maintaining consistent user experience. Created a unified API layer and implemented smart caching.',
  ARRAY[
    '10k+ bookings in first quarter',
    'Average booking time reduced by 60%',
    'Customer satisfaction: 4.7/5',
    '15% increase in repeat bookings'
  ],
  '/src/assets/sample-travel-booking.jpg'
);
