export const EASE = [0.16, 1, 0.3, 1] as [number, number, number, number];

export const SERVICES = [
  {
    id: 'web',
    title: 'Web solutions.',
    tagline: 'Development and design for websites and apps.',
    items: [
      { name: 'Full stack app and web development', text: 'End-to-end development, covering both the front end and back end of websites, web apps, and Android and iPhone apps.' },
      { name: 'Graphic and web design', text: 'Website layouts, UI/UX and visuals for web projects.' },
      { name: 'Frontend design', text: 'The visible parts of a website that users interact with.' },
      { name: 'CMS, blog and SEO', text: 'Content platforms like WordPress, set up and optimised for search engines.' },
      { name: 'Backend services', text: 'Server-side logic and databases that power websites and apps.' },
    ],
  },
  {
    id: 'ai',
    title: 'Automation and AI.',
    tagline: 'Productivity tools that take over repetitive work.',
    items: [
      { name: 'Automated customer queries', text: 'Chatbots and virtual assistants that handle FAQs, bookings and lead collection automatically.' },
      { name: 'Workflow automation', text: 'Reports, data entry and social media scheduling, automated to save time and minimise errors.' },
      { name: 'Smart analytics', text: 'AI-driven analysis that finds business trends, customer insights and content performance opportunities.' },
    ],
  },
  {
    id: 'marketing',
    title: 'Social media and business analytics.',
    tagline: 'Marketing that builds your audience and local presence.',
    items: [
      { name: 'Google My Business', text: 'Your Google profile, optimised for better local search and credibility.' },
      { name: 'Instagram', text: 'Content, growth and engagement strategies for your brand.' },
      { name: 'Facebook', text: 'Posting, ads and audience building.' },
      { name: 'YouTube', text: 'Channel management, uploads and optimisation for growth.' },
    ],
  },
  {
    id: 'content',
    title: 'Content creation and editing.',
    tagline: 'Visual content for your brand, ads and social media.',
    items: [
      { name: 'Graphic designing', text: 'Custom graphics for branding, ads and digital use.' },
      { name: 'Poster and mockup designing', text: 'Marketing posters and product mockups for presentations or web use.' },
      { name: 'Video editing', text: 'Videos edited for ads, social media and websites.' },
      { name: 'Motion and design graphics', text: 'Animated graphics and motion visuals.' },
    ],
  },
];

export const CONTACT_EMAIL = 'mail.waterplane@gmail.com';
export const CONTACT_URL = `mailto:${CONTACT_EMAIL}`;

export const STEPS = [
  { title: 'Talk.', text: 'Email us and tell us what you need.' },
  { title: 'Plan.', text: 'We send a clear scope and timeline.' },
  { title: 'Build.', text: 'We design and develop, with regular updates.' },
  { title: 'Support.', text: 'After launch we fix, improve and maintain.' },
];
