// add a new project by copying one block
// kind can be: web, iot, ai, systems

export const filters = [
  { key: 'all', label: 'All' },
  { key: 'web', label: 'Web' },
  { key: 'iot', label: 'IoT & Embedded' },
  { key: 'ai', label: 'AI' },
  { key: 'systems', label: 'Systems' },
];

export const projects = [
  {
    title: 'MachGuard',
    subtitle: 'IoT machine monitoring and predictive maintenance',
    kind: 'iot',
    context: 'Colombo Dockyard PLC · TransisionX',
    status: 'Prototype',
    summary:
      'A prototype built on ESP32 that keeps an eye on machine health and warns the engineers before a reading goes over its limit.',
    highlights: [
      'ESP32 collects motor temperature, vibration, current, voltage and ambient humidity, sent over USB or Wi-Fi.',
      'Dashboards for administrators and engineers to manage machine assignments, view sensor graphs and check maintenance alerts.',
      'Trend analysis predicts when a reading may cross the limit of that machine, and alerts engineers when it stays over for a while.',
      'A Gemini assistant explains each alert using the sensor readings, maintenance records and parts of the machine manual.',
    ],
    tech: ['ESP32', 'Arduino C++', 'React.js', 'Python', 'FastAPI', 'SQLite', 'Docker', 'Gemini API'],
    links: {},
  },
  {
    title: 'Pearl Gifts',
    subtitle: 'Gift shop management system',
    kind: 'web',
    context: 'Group project · made for a real shop in Malabe',
    status: 'In progress',
    summary:
      'A full-stack web app for an online gift shop. We are building it with a team for a real client.',
    highlights: [
      'React front end with a Spring Boot and MySQL back end.',
      'I developed the Order Management module that handles the orders.',
      'Customers place their orders through WhatsApp, so no online payment is needed.',
      'Admin panel so the shop owner can change the product images.',
      'Role-based access for the admin side.',
    ],
    tech: ['React', 'Spring Boot', 'MySQL', 'Java', 'GitHub'],
    links: { code: 'https://github.com/DilooshaRajapaksha/GIFT_SHOP.git' },
  },
  {
    title: 'Travel System',
    subtitle: 'Full-stack travel website',
    kind: 'web',
    context: 'Team project',
    status: 'In progress',
    summary:
      'A full-stack travel website that we are building as a team, with a Java back end and a Next.js front end.',
    highlights: [
      'Front end made with Next.js.',
      'Back end written in Java.',
      'SQL database for storing the data.',
    ],
    tech: ['Java', 'Next.js', 'SQL'],
    // put the repo link here when it is ready
    links: {},
  },
  {
    title: 'EcoTrack',
    subtitle: 'E-waste management system',
    kind: 'web',
    context: 'Team project',
    status: 'Completed',
    summary:
      'A website for managing e-waste, built with a microservice architecture and deployed on Azure.',
    highlights: [
      'Microservice architecture, with Kafka in the stack.',
      'Role-based authentication system.',
      'Managed the JIRA workspace for sprint management.',
      'Deployment on Azure using VMs.',
    ],
    tech: ['C++', 'MySQL', 'Kafka', 'Azure', 'JIRA', 'GitHub'],
    links: { code: 'https://github.com/AkiniPanapitiya/ecotrack.git' },
  },
  {
    title: 'Hotel & Restaurant Management System',
    subtitle: 'Hotel booking and food ordering',
    kind: 'web',
    context: 'University team project',
    status: 'Completed',
    summary:
      'A full-stack web app for booking hotel rooms and ordering food from the restaurant.',
    highlights: [
      'Order management and cart management.',
      'Authentication and database integration.',
      'Worked in a team using agile, with GitHub for the code.',
    ],
    tech: ['React', 'Spring Boot', 'MySQL', 'GitHub'],
    links: {
      code: 'https://github.com/DilooshaRajapaksha/Hotel-Restaurant-managing-system.git',
    },
  },
  {
    title: 'Drishi',
    subtitle: 'Personal learning AI',
    kind: 'ai',
    context: 'Personal project',
    status: 'Ongoing',
    summary:
      'A voice assistant I am making for my own studies. It can talk in English and Sinhala.',
    highlights: [
      'Trained with my lecture materials using RAG.',
      'Talks in both English and Sinhala.',
      'Built with LangChain and LangGraph.',
      'Made only for study purposes.',
    ],
    tech: ['Python', 'LangChain', 'LangGraph', 'RAG', 'GitHub'],
    links: { code: 'https://github.com/DilooshaRajapaksha/Drishi-Ai.git' },
  },
  {
    title: 'Automatic Pill Dispenser',
    subtitle: 'Medicine scheduling and dispensing',
    kind: 'iot',
    context: 'University project',
    status: 'Completed',
    summary:
      'A system that schedules medicine and dispenses it automatically.',
    highlights: [
      'Designed the system logic.',
      'Designed the user interaction workflow.',
    ],
    tech: ['Embedded systems'],
    links: {},
  },
  {
    title: 'Yahtzee in C',
    subtitle: 'Console dice game',
    kind: 'systems',
    context: 'Year 1 project',
    status: 'Completed',
    summary: 'A Yahtzee game that runs in the console, written in C.',
    highlights: [
      'Used arrays, functions and loops.',
      'Game logic for a full game from the first roll to the final score.',
    ],
    tech: ['C'],
    links: {},
  },
];
