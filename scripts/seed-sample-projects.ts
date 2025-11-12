import { createClient } from '@supabase/supabase-js';
import { readFileSync } from 'fs';
import { join } from 'path';

const SUPABASE_URL = process.env.VITE_SUPABASE_URL!;
const SUPABASE_KEY = process.env.VITE_SUPABASE_PUBLISHABLE_KEY!;

const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);

const sampleProjects = [
  {
    title: "E-Commerce Analytics Dashboard",
    description: "A comprehensive analytics dashboard for e-commerce businesses featuring real-time sales tracking, inventory management, and customer insights. Built with modern technologies to provide actionable business intelligence.",
    category: "Web App",
    technologies: ["React", "TypeScript", "Tailwind CSS", "Chart.js", "Node.js", "PostgreSQL"],
    url: "https://example-ecommerce-dash.com",
    github_url: "https://github.com/example/ecommerce-dashboard",
    featured: true,
    display_order: 1,
    completion_date: "2024-01-15",
    duration: "4 months",
    team_size: 5,
    client: "RetailCo International",
    challenges: "Integrating multiple data sources in real-time while maintaining performance. Implemented efficient data aggregation strategies and caching mechanisms to handle high traffic loads.",
    results: [
      "Reduced report generation time by 70%",
      "Increased user engagement by 45%",
      "Processed 100k+ daily transactions seamlessly",
      "Improved inventory accuracy to 99.8%"
    ],
    imagePath: "src/assets/sample-ecommerce-dashboard.jpg"
  },
  {
    title: "Mobile Banking Application",
    description: "A secure and intuitive mobile banking app that enables users to manage accounts, transfer funds, pay bills, and track expenses on the go. Features biometric authentication and real-time notifications.",
    category: "Mobile App",
    technologies: ["React Native", "TypeScript", "Redux", "Node.js", "MongoDB", "Firebase"],
    url: "https://example-banking-app.com",
    github_url: "https://github.com/example/mobile-banking",
    featured: true,
    display_order: 2,
    completion_date: "2023-11-20",
    duration: "6 months",
    team_size: 8,
    client: "FinanceFirst Bank",
    challenges: "Implementing bank-level security while maintaining user-friendly experience. Achieved through multi-layer encryption, biometric authentication, and extensive security audits.",
    results: [
      "50k+ downloads in first month",
      "4.8/5 app store rating",
      "Zero security breaches since launch",
      "35% increase in mobile transactions"
    ],
    imagePath: "src/assets/sample-banking-app.jpg"
  },
  {
    title: "TeamFlow - Task Management System",
    description: "An enterprise-grade project management platform with Kanban boards, Gantt charts, time tracking, and team collaboration features. Designed to streamline workflow and boost productivity.",
    category: "Web App",
    technologies: ["React", "TypeScript", "Material-UI", "Express", "PostgreSQL", "Redis"],
    url: "https://example-teamflow.com",
    github_url: "https://github.com/example/teamflow",
    featured: true,
    display_order: 3,
    completion_date: "2024-02-28",
    duration: "5 months",
    team_size: 6,
    client: "TechStartup Inc",
    challenges: "Building a scalable real-time collaboration system that works across distributed teams. Implemented WebSocket connections with fallback mechanisms and optimistic UI updates.",
    results: [
      "Improved team productivity by 40%",
      "Reduced project delays by 30%",
      "1000+ daily active users",
      "99.9% uptime in production"
    ],
    imagePath: "src/assets/sample-task-manager.jpg"
  },
  {
    title: "Wanderlust - Travel Booking Platform",
    description: "A beautiful travel booking website that connects travelers with unique destinations worldwide. Features include advanced search filters, interactive maps, secure payment processing, and personalized recommendations.",
    category: "Web App",
    technologies: ["React", "Next.js", "Tailwind CSS", "Stripe", "Google Maps API", "Supabase"],
    url: "https://example-wanderlust.com",
    github_url: "https://github.com/example/wanderlust",
    featured: false,
    display_order: 4,
    completion_date: "2023-09-10",
    duration: "3 months",
    team_size: 4,
    client: "Travel Adventures Co",
    challenges: "Integrating multiple third-party APIs (flights, hotels, activities) while maintaining consistent user experience. Created a unified API layer and implemented smart caching.",
    results: [
      "10k+ bookings in first quarter",
      "Average booking time reduced by 60%",
      "Customer satisfaction: 4.7/5",
      "15% increase in repeat bookings"
    ],
    imagePath: "src/assets/sample-travel-booking.jpg"
  }
];

async function seedProjects() {
  console.log('Starting to seed sample projects...');

  for (const project of sampleProjects) {
    try {
      // Read the image file
      const imagePath = join(process.cwd(), project.imagePath);
      const imageBuffer = readFileSync(imagePath);
      
      // Upload to Supabase Storage
      const fileName = `sample-${Date.now()}-${project.title.toLowerCase().replace(/\s+/g, '-')}.jpg`;
      const { data: uploadData, error: uploadError } = await supabase.storage
        .from('project-images')
        .upload(fileName, imageBuffer, {
          contentType: 'image/jpeg',
          upsert: false
        });

      if (uploadError) {
        console.error(`Error uploading image for ${project.title}:`, uploadError);
        continue;
      }

      // Get public URL
      const { data: { publicUrl } } = supabase.storage
        .from('project-images')
        .getPublicUrl(fileName);

      // Insert project
      const { data, error } = await supabase
        .from('projects')
        .insert({
          title: project.title,
          description: project.description,
          category: project.category,
          technologies: project.technologies,
          url: project.url,
          github_url: project.github_url,
          screenshot_url: publicUrl,
          featured: project.featured,
          display_order: project.display_order,
          completion_date: project.completion_date,
          duration: project.duration,
          team_size: project.team_size,
          client: project.client,
          challenges: project.challenges,
          results: project.results,
        });

      if (error) {
        console.error(`Error inserting project ${project.title}:`, error);
      } else {
        console.log(`✓ Successfully added: ${project.title}`);
      }
    } catch (err) {
      console.error(`Error processing ${project.title}:`, err);
    }
  }

  console.log('Sample projects seeding completed!');
}

seedProjects().catch(console.error);
