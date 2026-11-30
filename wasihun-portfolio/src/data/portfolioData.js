// ============================================================
// EDIT YOUR CONTENT HERE. Everything on the site comes from this file.
// Put images in /public/images and reference them as "images/your-file.jpg".
// ============================================================

// Turns "images/x.jpg" into the correct path on GitHub Pages.
export const asset = (path) => `${import.meta.env.BASE_URL}${path}`

export const profile = {
  name: 'Wasihun Teferi',
  logo: 'WT',
  location: 'Ethiopia',
  title: 'Information Technology Student & Aspiring Software Developer',
  intro:
    'I build practical digital solutions, explore modern web technologies, and turn ideas into useful applications. I am continuously developing my skills in software engineering, IT support, and digital innovation.',
  roles: [
    'Information Technology Student',
    'Web Developer',
    'IT Support Enthusiast',
    'Software Developer',
    'Technology Enthusiast',
    'Problem Solver',
  ],
  image: 'images/profile.svg', // replace with images/profile.jpg after uploading your photo
  resume: 'resume.pdf',
}

export const nav = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'certificates', label: 'Certificates' },
  { id: 'contact', label: 'Contact' },
]

export const about = {
  paragraphs: [
    'I am an Information Technology student at Haramaya University, Ethiopia, with a strong interest in software development, web technologies, networking, databases, and artificial intelligence.',
    'I enjoy transforming ideas into practical digital solutions and learning through hands-on projects.',
    'My focus is on continuously improving my technical skills, gaining practical industry experience, and developing software that solves real-world problems.',
  ],
  cards: [
    { title: 'Who I am', text: 'An IT student and intern from Ethiopia who learns by building.' },
    { title: 'What I do', text: 'Web projects, IT support work, and early-stage software ideas.' },
    { title: 'What I am learning', text: 'Full-stack web development, databases, networking and AI.' },
    { title: 'Career goal', text: 'Become a professional software engineer, build useful products, and one day found my own technology company.' },
    { title: 'Values', text: 'Honesty, curiosity, steady practice, and building things that help people.' },
  ],
  interests: [
    'Software Development', 'Web Development', 'Artificial Intelligence', 'Computer Networking',
    'Database Systems', 'IT Support', 'Entrepreneurship', 'Digital Innovation', 'Business Technology',
  ],
}

// level: 1 = Beginner, 2 = Basic, 3 = Intermediate, 4 = Advanced. Be honest, and edit freely.
export const levelLabels = ['', 'Beginner', 'Basic', 'Intermediate', 'Advanced']

export const skills = [
  { category: 'Frontend', icon: 'Globe', items: [
    { name: 'HTML5', level: 3 }, { name: 'CSS3', level: 3 }, { name: 'JavaScript', level: 2 },
    { name: 'React', level: 2 }, { name: 'Responsive Design', level: 3 },
  ] },
  { category: 'Programming', icon: 'Code2', items: [
    { name: 'Python', level: 2 }, { name: 'Java', level: 2 }, { name: 'JavaScript', level: 2 },
  ] },
  { category: 'Backend fundamentals', icon: 'Server', items: [
    { name: 'Django', level: 2 }, { name: 'REST APIs', level: 2 }, { name: 'Node.js fundamentals', level: 1 },
  ] },
  { category: 'Database', icon: 'Database', items: [
    { name: 'SQLite', level: 2 }, { name: 'MySQL', level: 2 }, { name: 'SQL', level: 2 },
  ] },
  { category: 'Networking & IT', icon: 'Network', items: [
    { name: 'Computer Troubleshooting', level: 3 }, { name: 'Printer Installation', level: 3 },
    { name: 'Network Configuration', level: 2 }, { name: 'TCP/IP', level: 2 },
    { name: 'Windows Administration', level: 2 }, { name: 'Hardware & Software Support', level: 3 },
  ] },
  { category: 'Tools', icon: 'Wrench', items: [
    { name: 'Git', level: 2 }, { name: 'GitHub', level: 2 }, { name: 'VS Code', level: 3 },
    { name: 'XAMPP', level: 2 }, { name: 'VirtualBox', level: 2 }, { name: 'VMware', level: 2 },
    { name: 'Google AI Studio', level: 2 }, { name: 'Antigravity', level: 2 },
  ] },
]

export const education = {
  institution: 'Haramaya University',
  degree: 'Bachelor of Science in Information Technology',
  status: 'Current Student',
  dates: 'Start year – Present', // edit, e.g. "2022 – Present"
  areas: [
    'Programming', 'Computer Networks', 'Database Systems', 'Operating Systems',
    'Software Engineering', 'System Analysis and Design', 'Artificial Intelligence', 'Information Systems',
  ],
}

export const experience = [
  {
    position: 'IT Intern',
    company: 'Company / Organization name', // edit
    dates: 'Start date – End date', // edit
    description:
      'Developing practical experience in IT support, hardware and software troubleshooting, printer installation, network configuration, Windows administration, and technical support.',
    responsibilities: [
      'Computer troubleshooting', 'Software installation', 'Printer configuration',
      'Network troubleshooting', 'Windows configuration', 'User technical support', 'Technical documentation',
    ],
  },
]

export const projectFilters = [
  'All', 'Web Development', 'Software Development', 'Mobile Applications', 'Business & Entrepreneurship',
]

// status: "Completed" | "In Progress" | "Concept"
// Leave github / demo as '' to hide the buttons. Only add real links.
export const projects = [
  {
    id: 'ticketing',
    title: 'Digital IT Ticketing System',
    status: 'In Progress',
    categories: ['Web Development', 'Software Development'],
    image: 'images/project-ticketing.svg',
    summary: 'A digital IT support management system designed to replace paper-based IT support requests and improve the workflow between staff and IT technicians.',
    tech: ['Python', 'Django', 'HTML', 'CSS', 'JavaScript', 'SQLite'],
    problem: 'Paper-based IT support requests are easy to lose, hard to track, and slow down communication between staff and IT technicians.',
    solution: 'A web system where staff submit support requests digitally and technicians track, update and resolve them in one place.',
    features: ['Digital support requests', 'Request status tracking', 'Separate views for staff and technicians', 'Searchable request history'],
    contribution: 'Edit this: describe the parts you designed and built.',
    github: '', demo: '',
  },
  {
    id: 'delivery',
    title: 'Haramaya Delivery',
    status: 'Concept',
    categories: ['Mobile Applications', 'Business & Entrepreneurship'],
    image: 'images/project-delivery.svg',
    summary: 'A delivery platform concept designed to connect university students, local businesses, and delivery partners.',
    tech: ['Flutter', 'Firebase concepts', 'Mobile App Development'],
    problem: 'Students find it hard to get goods from local businesses quickly, and small businesses lack an easy delivery channel.',
    solution: 'A mobile app concept linking students, local businesses and delivery partners.',
    features: ['Order placement', 'Business listings', 'Delivery partner coordination', 'Order tracking (planned)'],
    contribution: 'Idea, planning and concept design.',
    github: '', demo: '',
  },
  {
    id: 'marketplace',
    title: 'Haramaya Multi-Vendor Marketplace',
    status: 'Concept',
    categories: ['Web Development', 'Business & Entrepreneurship'],
    image: 'images/project-marketplace.svg',
    summary: 'A web-based marketplace concept that connects sellers and buyers within the Haramaya University community.',
    tech: ['Web Development', 'React', 'Database Systems'],
    problem: 'Students and local sellers have no single trusted place to list and find products on campus.',
    solution: 'A web marketplace where multiple vendors list products and community members browse and buy.',
    features: ['Vendor accounts', 'Product listings', 'Search and categories', 'Buyer and seller views'],
    contribution: 'Idea, planning and concept design.',
    github: '', demo: '',
  },
  {
    id: 'fikir',
    title: 'Fikir Date',
    status: 'Concept',
    categories: ['Mobile Applications', 'Business & Entrepreneurship'],
    image: 'images/project-fikir.svg',
    summary: 'A multilingual Ethiopian dating application concept with user accounts, wallet functionality, moderation, and digital payment integration.',
    tech: ['Android Development', 'Firebase concepts', 'AI integration'],
    problem: 'Existing dating apps rarely serve Ethiopian languages and local payment habits well.',
    solution: 'A multilingual app concept with accounts, a wallet, moderation tools and digital payments.',
    features: ['Multilingual interface', 'User accounts', 'Wallet', 'Content moderation', 'Digital payment integration'],
    contribution: 'Idea, planning and concept design.',
    github: '', demo: '',
  },
  {
    id: 'portfolio',
    title: 'Personal Portfolio Website',
    status: 'Completed',
    categories: ['Web Development', 'Software Development'],
    image: 'images/project-portfolio.svg',
    summary: 'A responsive personal website showcasing my education, technical skills, professional development, and software projects.',
    tech: ['React', 'JavaScript', 'HTML', 'CSS'],
    problem: 'I needed one professional place to present my skills, projects and background honestly.',
    solution: 'A static, responsive React website hosted for free on GitHub Pages.',
    features: ['Dark and light theme', 'Project filters and details', 'Contact form', 'Mobile-first layout'],
    contribution: 'Designed and built with AI assistance, and published by me.',
    github: '', demo: '',
  },
  {
    id: 'exchange',
    title: 'Haramaya Exchange Zone',
    status: 'Concept',
    categories: ['Web Development', 'Business & Entrepreneurship'],
    image: 'images/project-exchange.svg',
    summary: 'A digital community marketplace concept for students to exchange and discover used products and materials.',
    tech: ['Web Development', 'Database Concepts'],
    problem: 'Students often throw away or sell cheaply books and items that other students need.',
    solution: 'A community platform for exchanging and discovering used products and study materials.',
    features: ['Item listings', 'Browse and search', 'Exchange requests', 'Community focus'],
    contribution: 'Idea, planning and concept design.',
    github: '', demo: '',
  },
]

// Add more certificates by copying one block. Leave image as '' to show a placeholder card.
export const certificates = [
  {
    title: 'Udara Certificate',
    issuer: 'Issuer name', // edit
    date: 'Date', // edit
    image: 'images/certificate.svg',
    link: '',
  },
]

export const contact = {
  // 1) Create a free form at https://formspree.io  2) Copy its endpoint, e.g. https://formspree.io/f/abcdwxyz
  // 3) Paste it below in place of YOUR_FORMSPREE_ENDPOINT
  formspreeEndpoint: 'YOUR_FORMSPREE_ENDPOINT',
  // Fill in only the links you really have. Empty ones are hidden.
  email: '', // e.g. 'you@example.com'
  github: '', // e.g. 'https://github.com/your-username'
  linkedin: '', // e.g. 'https://www.linkedin.com/in/your-name'
  telegram: '', // e.g. 'https://t.me/your_username'
}
