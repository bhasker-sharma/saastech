export const COMPANY_INFO = {
  name: 'Systech',
  tagline: 'Precision Engineering for Global Clients',
  email: 'info@systech.in',
  phone: '+91-XXXX-XXXXXX',
  address: 'Bangalore, Karnataka, India',
  timezone: 'IST (UTC+5:30)',
  stats: {
    projects: '50+',
    mvpTime: '4-Week',
    availability: '24/7'
  }
}

export const NAVIGATION_LINKS = [
  { name: 'Home', path: '/' },
  { name: 'Services', path: '/services' },
  { name: 'Portfolio', path: '/portfolio' },
  { name: 'About', path: '/about' },
  { name: 'Blog', path: '/blog' },
  { name: 'Contact', path: '/contact' }
]

export const SERVICES = [
  {
    id: 'iot-dashboard',
    title: 'IoT Dashboard MVP',
    icon: 'Cpu',
    description: 'Real-time dashboards with React + MQTT integration',
    details: 'Build production-ready IoT dashboards with live data visualization, device management, and analytics. Perfect for smart home, industrial monitoring, and connected device solutions.',
    tech: ['React', 'MQTT', 'InfluxDB', 'Grafana', 'Node.js'],
    deliverable: '4-6 weeks',
    features: ['Real-time data streaming', 'Custom widgets', 'Alert system', 'Multi-device support']
  },
  {
    id: 'custom-software',
    title: 'Custom Software Development',
    icon: 'Code',
    description: 'Full-stack applications with robust APIs',
    details: 'End-to-end software development from architecture to deployment. Specializing in scalable web applications, REST/GraphQL APIs, and cloud-native solutions.',
    tech: ['React', 'Node.js', 'Python', 'PostgreSQL', 'AWS'],
    deliverable: '6-12 weeks',
    features: ['Microservices architecture', 'CI/CD pipelines', 'Database optimization', 'Cloud deployment']
  },
  {
    id: 'robotics',
    title: 'Robotics Prototypes',
    icon: 'Bot',
    description: 'ROS2-based robotics solutions with 3D simulation',
    details: 'Design and develop robotics prototypes for research and production. From concept to working prototype with full documentation and simulation support.',
    tech: ['ROS2', 'Python', 'C++', 'Gazebo', 'Arduino'],
    deliverable: '8-12 weeks',
    features: ['Motion planning', 'Sensor integration', 'Simulation', 'Hardware integration']
  },
  {
    id: 'pcb-design',
    title: 'PCB Design & Manufacturing',
    icon: 'CircuitBoard',
    description: 'Professional PCB design from schematic to production',
    details: 'Complete PCB design services including schematic capture, layout, prototyping, and manufacturing coordination. Support for 2-8 layer boards.',
    tech: ['KiCAD', 'Altium', 'Eagle', 'LTSpice'],
    deliverable: '3-5 weeks',
    features: ['Schematic design', 'Layout optimization', 'DFM analysis', 'Manufacturing support']
  },
  {
    id: 'ai-workflows',
    title: 'AI Workflows & Automation',
    icon: 'Brain',
    description: 'n8n + ML pipelines for business automation',
    details: 'Build intelligent automation workflows combining no-code tools with custom ML models. Perfect for data processing, content generation, and decision support systems.',
    tech: ['n8n', 'Python', 'TensorFlow', 'OpenAI', 'LangChain'],
    deliverable: '4-8 weeks',
    features: ['Custom ML models', 'Workflow automation', 'API integrations', 'Data pipelines']
  },
  {
    id: 'rd-collaboration',
    title: 'R&D Collaboration',
    icon: 'Lightbulb',
    description: 'Custom research projects with flexible scoping',
    details: 'Partner with us for your research and development needs. We provide dedicated engineering teams for long-term projects and innovation initiatives.',
    tech: ['Custom Stack', 'Agile', 'Scrum', 'Documentation'],
    deliverable: 'Project-based',
    features: ['Dedicated team', 'Regular updates', 'Flexible engagement', 'IP protection']
  }
]

export const PORTFOLIO_PROJECTS = [
  {
    id: 1,
    title: 'Smart Factory Dashboard',
    category: 'iot',
    image: '/assets/images/project1.jpg',
    description: 'Real-time monitoring system for manufacturing plant with 100+ sensors',
    metrics: { devices: '120+', uptime: '99.8%', dataPoints: '1M+/day' },
    tech: ['React', 'MQTT', 'InfluxDB', 'Docker'],
    live: '#'
  },
  {
    id: 2,
    title: 'Autonomous Delivery Robot',
    category: 'robotics',
    image: '/assets/images/project2.jpg',
    description: 'ROS2-based navigation system for indoor delivery robot',
    metrics: { accuracy: '95%', speed: '1.2m/s', battery: '8hrs' },
    tech: ['ROS2', 'Python', 'LIDAR', 'OpenCV'],
    live: '#'
  },
  {
    id: 3,
    title: 'Medical Device PCB',
    category: 'pcb',
    image: '/assets/images/project3.jpg',
    description: '4-layer medical-grade PCB for patient monitoring device',
    metrics: { layers: '4', components: '200+', size: '50x80mm' },
    tech: ['KiCAD', 'Medical Grade', 'CE Certified'],
    live: '#'
  },
  {
    id: 4,
    title: 'E-commerce Platform',
    category: 'software',
    image: '/assets/images/project4.jpg',
    description: 'Full-stack marketplace with payment integration',
    metrics: { users: '10K+', transactions: '50K+', uptime: '99.9%' },
    tech: ['React', 'Node.js', 'MongoDB', 'Stripe'],
    live: '#'
  },
  {
    id: 5,
    title: 'AI Content Pipeline',
    category: 'software',
    image: '/assets/images/project5.jpg',
    description: 'Automated content generation and distribution system',
    metrics: { content: '1000+/day', accuracy: '92%', cost: '-60%' },
    tech: ['n8n', 'OpenAI', 'Python', 'PostgreSQL'],
    live: '#'
  },
  {
    id: 6,
    title: 'Agricultural IoT System',
    category: 'iot',
    image: '/assets/images/project6.jpg',
    description: 'Smart farming solution with weather monitoring and automation',
    metrics: { farms: '25', sensors: '300+', yield: '+35%' },
    tech: ['React', 'LoRaWAN', 'AWS IoT', 'ML'],
    live: '#'
  }
]

// Blog posts are now fetched dynamically from the API
// No hardcoded blog data - all blogs are managed through the admin panel

export const TECH_STACK = [
  'React', 'Node.js', 'Python', 'ROS2', 'MQTT',
  'PostgreSQL', 'MongoDB', 'AWS', 'Docker', 'KiCAD',
  'TensorFlow', 'OpenCV', 'Arduino', 'ESP32', 'Raspberry Pi'
]

export const SOCIAL_LINKS = {
  linkedin: '#',
  github: '#',
  twitter: '#',
  email: 'info@systech.in'
}

export const WHY_SYSTECH = [
  {
    title: 'Timezone Advantage',
    description: 'IST timezone provides overlap with US mornings and EU afternoons for real-time collaboration',
    icon: 'Clock'
  },
  {
    title: 'Proven Process',
    description: 'Agile methodology with weekly sprints, daily standups, and continuous delivery',
    icon: 'RefreshCw'
  },
  {
    title: 'Real Results',
    description: '50+ successful projects with 95% client retention rate and 4-week average MVP delivery',
    icon: 'TrendingUp'
  }
]

export const FAQ_DATA = [
  {
    question: 'What is your typical project timeline?',
    answer: 'Most MVPs are delivered within 4-6 weeks. Complex projects range from 8-12 weeks depending on scope.'
  },
  {
    question: 'Do you provide post-launch support?',
    answer: 'Yes, we offer 30 days of free bug fixes and optional maintenance packages for ongoing support.'
  },
  {
    question: 'Can you work with our existing team?',
    answer: 'Absolutely! We integrate seamlessly with your development team and follow your processes and tools.'
  },
  {
    question: 'What about IP and code ownership?',
    answer: 'You retain 100% ownership of all code and intellectual property. Full transfer upon project completion.'
  }
]
