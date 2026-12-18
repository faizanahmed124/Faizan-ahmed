import { LinkedIn } from "@mui/icons-material";
import { Link } from "react-scroll";

export const Bio = {
  name: "Faizan Ahmed",
  roles: [
    "Automation Engineer",
    "AI & Robotics Developer",
    "Automation Developer",
    "Software Developer",
    "Full Stack Developer",
    "Programmer",
  ],
  description:
    "Software Engineer specializing in business automation, ERP systems, AI and robotics — from ERP workflows that run themselves to robots that plan, sense and learn.",
  github: "https://github.com/faizanahmed124",
  linkedin: "https://www.linkedin.com/in/faizanahmed1245/",
  insta: "https://www.instagram.com/faizan.ahmed16/",
  facebook: "https://www.facebook.com/profile.php?id=100091829953473&mibextid=ZbWKwL",
};
export const skills = [
  {
    title: "Backend",
    skills: [
      {
        name: "Node.Js",
        image: "https://nodejs.org/static/images/logo.svg",
      },
      {
        name: "Javascript",

      }, {
        name: "Python ",

      },
      {
        name: "Redis",

      },
      {
        name: "Nginx",
      },
      {
        name: "MariaDB",

      },
      {
        name: "PostgreSQL",

      }, {
        name: "MongoDB",

      },
      {
        name: "Django",

      },
      {
        name: "Flask",

      },

      {
        name: "Express.js",

      }, {
        name: "GraphQL",

      },
    ],
  },
  {
    title: "AI & Robotics",
    skills: [
      { name: "NumPy" },
      { name: "OpenCV" },
      { name: "TensorFlow" },
      { name: "Neural Networks (from scratch)" },
      { name: "Computer Vision" },
      { name: "Reinforcement Learning" },
      { name: "A* Path Planning" },
      { name: "Lidar Sensing & Mapping" },
      { name: "Inverse Kinematics" },
      { name: "Robot Simulation" },
      { name: "Matplotlib" },
    ],
  },
  {
    title: "Automation & Integration",
    skills: [
      { name: "ERPNext Workflows" },
      { name: "REST API Integration" },
      { name: "Biometric Device Integration" },
      { name: "FBR E-Invoicing" },
      { name: "Web Scraping" },
      { name: "Background Jobs & Scheduling" },
      { name: "Process Automation" },
      { name: "Bench CLI" },
    ],
  },
  {
    title: "Frontend",
    skills: [
      {
        name: "React Js",

      },
      {
        name: "Redux",

      },


      {
        name: "HTML",

      },
      {
        name: "Tailwind CSS",

      },
      {
        name: "JavaScript",

      },
      {
        name: "Bootstrap",

      }, {
        name: "Angular Js",


      },
      {
        name: "Jinja2",



      },
      {
        name: "Vue.js",



      },
      {
        name: "XML",

      },
      {
        name: "Material UI",

      },

    ],
  },
  {
    title: "Others",
    skills: [
      {
        name: "Git",

      },
      {
        name: "GitHub",

      },
      {
        name: "Bench CLI",

      },
      {
        name: "VS Code",
      },
      {
        name: "Postman",

      },
      {
        name: "Adobe XD",
        image:
          "https://camo.githubusercontent.com/c205ecbe12500177d102169d97bc1c17c545155fdf5ec78c08d54ac53e5b38c1/68747470733a2f2f63646e2e776f726c64766563746f726c6f676f2e636f6d2f6c6f676f732f61646f62652d78642e737667",
      },
      {
        name: "Frappe Framework",

      },
    ],
  },
];

export const experiences = [
  {
    id: 11,
    img: "/nsa-logo.svg",
    role: "Automation & ERP Developer",
    company: "NSA Group",
    desc: "Built automation on top of ERPNext/Frappe for a manufacturing business. Connected the production-floor machines to the ERP so that manufacturing machines now feed live production data straight into the system, replacing manual entry and giving management real-time visibility into output. Worked on the manufacturing workflows, integrations and custom modules that turn machine data into ERP records and reports.",
    skills: [
      "ERPNext",
      "Frappe Framework",
      "Python",
      "Manufacturing",
      "Machine Integration",
      "Real-time Data",
      "REST API",
      "MariaDB",
      "JavaScript",
    ],
  },
  {
    id: 10,
    img: "/kerodevs-logo.svg",
    role: "Full Stack & AI Developer",
    company: "Kerodevs – HRMS",
    desc: "Building Kerodevs HRMS, an HR, attendance and payroll product for Pakistani businesses. Delivered the FastAPI + PostgreSQL backend and React frontend, plus Pakistan-specific compliance (tax slabs, EOBI, PESSI/SESSI, bank payment files), an employee self-service portal with GPS and selfie punch, TOTP two-factor security, Urdu language support and signed licence keys. Also built a real-time face-attendance engine (OpenCV YuNet + SFace with anti-spoofing) that turns CCTV camera feeds into automatic check-ins.",
    skills: [
      "Python",
      "FastAPI",
      "PostgreSQL",
      "React Js",
      "OpenCV",
      "Face Recognition",
      "HRMS",
      "Payroll Compliance",
      "Automation",
    ],
  },
  {
    id: 0,
    img: 'data:image/png;base64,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',
    role: "Frappe Framework Developer",
    // company: "ATS Solutions",
    desc: "Worked closely with the implementation team to develop, customize, and deploy ERPNext modules tailored to client requirements using the Frappe framework. My role involved designing and implementing features, optimizing performance, and ensuring seamless integration with existing systems. I also collaborated with cross-functional teams to gather requirements, troubleshoot issues, and provide technical support, enhancing the overall functionality and user experience of ERPNext solutions.",
    skills: [
      "Jinja2",
      "Jira",
      "Python",
      "HTML",
      "CSS",
      "Flask",
      "Django",
      "ERPNext",
      "Frappe Framework",
      "Git",
      "GitHub",
      "Postman",
      "MariaDB",
      "MySQL",


    ],
    doc: "https://firebasestorage.googleapis.com/v0/b/flexi-coding.appspot.com/o/Screenshot%20from%202024-01-25%2022-38-31.png?alt=media&token=2785903f-1a4e-41f5-afd2-6adcfe56d058",
  },
  {
    id: 1,
    img: "data:image/png;base64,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",
    role: "MernStack Developer",
    company: "Monmatics (ERP & CRM Solutions)",
    desc: "Worked as part of the development team on MonMatics, a unified business management platform integrating ERP, CRM, and HCM functionalities Developed and maintained responsive, scalable modules for sales, inventory, HR, accounting, and customer relationship management using the MERN stack (MongoDB, Express.js, React.js, Node.js Built dynamic frontend components in React.js and integrated them with secure backend APIs using Node.js and Express.js.",
    skills: [
      "ReactJS",
      "Redux",
      "",
      "Material UI",
      "HTML",
      "CSS",
      "JavaScript",
    ],
    doc: "https://firebasestorage.googleapis.com/v0/b/flexi-coding.appspot.com/o/1696514649120.jpeg?alt=media&token=e7f6757b-edfa-4138-a692-d6709eeef3e2",
  },
  {
    id: 2,
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSFPRpeRO2ANNYdRkrGILYGtL6PgWui6FQ_Fg&s",
    role: "MernStack Developer Intern",
    company: "Buisness Solutions (Remote)",
    desc: "I have been  working remotely as a Fullstack Developer intern, gaining valuable experience in both frontend and backend technologies. My responsibilities include developing and maintaining web applications, working with JavaScript and React on the frontend, and leveraging Node.js, Express, and databases on the backend. This role allows me to understand the complete development process, from designing user interfaces to implementing server-side logic, while collaborating with the team virtually to deliver well-rounded solutions..",
    skills: [
      "ReactJS",
      "Redux",
      "",
      "Material UI",
      "HTML",
      "CSS",
      "JavaScript",
    ],
    doc: "https://firebasestorage.googleapis.com/v0/b/flexi-coding.appspot.com/o/1696514649120.jpeg?alt=media&token=e7f6757b-edfa-4138-a692-d6709eeef3e2",
  },

  {
    id: 3,
    img: "data:image/png;base64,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",
    role: "Frontend Developer",
    company: "Solutions waves  ",
    desc: " I have been working as a Frontend Engineer at Solution Waves for the past three months, primarily focusing on JavaScript and React. During this time, I've gained hands-on experience in building dynamic, user-friendly web applications. I’ve contributed to developing responsive interfaces, optimizing performance, and improving the overall user experience. Working with the React ecosystem has allowed me to enhance my skills in component-based architecture, state management, and integrating APIs, while collaborating closely with a talented team to deliver high-quality digital solutions",
    skills: [
      "ReactJS",
      "Redux",
      "NodeJs",
      "Material UI",
      "HTML",
      "CSS",
      "JavaScript",
      "Express JS",
      "MongoDB",
    ],
    doc: "https://firebasestorage.googleapis.com/v0/b/flexi-coding.appspot.com/o/1691181448873.jpeg?alt=media&token=ee85eb8f-7247-43cd-9a1d-ce9f58ea62a6",
  },
  // {
  //   id: 4,
  //   img: "https://firebasestorage.googleapis.com/v0/b/flexi-coding.appspot.com/o/flipr.jpeg?alt=media&token=1d72532a-45eb-4c1a-a81a-c9bed9fec543",
  //   role: "Fullstack Developer",
  //   company: "ATS Solutions ",
  //   desc: "Currently, I am working as a Python Developer at ATS , where I design, develop, and maintain software solutions to streamline recruitment processes.  I collaborate with cross-functional teams, including backend engineers, frontend developers, and product managers, to deliver robust solutions that improve candidate tracking, resume parsing, and data analytics. Additionally,  My expertise in frameworks like Django and Flask, along with experience in RESTful APIs and cloud services, allows me to contribute effectively to building high-performance recruitment tools. Working at ATS has strengthened my problem-solving skills and deepened my understanding of how technology can transform HR and talent acquisition processes...",
  //   skills: [
  //     "HTML",
  //     "Tailwind Css",
  //     "React Js",
  //     "Python",
  //     "Flask",
  //     "AWS",
  //     "JavaScript",
  //     "Django",
  //     "Jinja 2",
  //   ],
  //   doc: "https://firebasestorage.googleapis.com/v0/b/flexi-coding.appspot.com/o/1691181448873.jpeg?alt=media&token=ee85eb8f-7247-43cd-9a1d-ce9f58ea62a6",
  // },


];

export const education = [
  {
    id: 0,
    img: "data:image/png;base64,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",
    school: "Virual Open University ",
    date: "",
    grade: "3.41 CGPA",
    desc: "I am thrilled to share that I have recently been admitted to Virtual University for a Bachelor of Science in Computer Science. This opportunity marks a significant milestone in my academic journey, allowing me to delve into the fascinating world of technology and programming. I look forward to gaining knowledge and skills that will prepare me for a future in the tech industry. The flexible online format of the program suits my learning style perfectly, and I’m excited to engage with my studies and connect with fellow students along the way. This is just the beginning, and I can’t wait to see where this path leads!.",
    degree: "Bachelor of Compute Science  - Computer Science and Engineering",
  },
  {
    id: 1,
    img: "data:image/jpeg;base64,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",
    school: "Islamia College Lahore Cantt",
    date: "Apr 2019 - Apr 2021",
    grade: "70.2%",
    desc: " I completed my 12th grade at Islamia College Lahore, where I gained a solid foundation in my studies and developed a passion for learning. The college provided a supportive environment, fostering both academic and personal growth. The diverse range of subjects and engaging teachers helped me explore my interests and prepare for the next steps in my educational journey. I cherish the memories and experiences from my time there, and I am grateful for the skills and knowledge I acquired, which have shaped my ambitions for the future",
    degree: "FSC(XII), Science ",
  },
  {
    id: 2,
    img: "data:image/png;base64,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",
    school: "Army Public High School",
    date: "Apr 2017 - Apr 2019",
    grade: "92.3%",
    desc: "I completed my matriculation at Army Public School Lahore, where I received a strong academic foundation and valuable life skills. The disciplined environment and dedicated teachers helped me develop a sense of responsibility and focus on my studies. I enjoyed a range of subjects and extracurricular activities that enriched my learning experience. The friendships I made and the lessons I learned during this time have greatly influenced my personal and academic growth, preparing me for the challenges ahead. I look back on my time at Army Public School with great appreciation and pride.",
    degree: " Science",
  },
];
export const projects = [
  // ==================== ROBOTICS & AI ====================
  {
    id: 21,
    title: "ArmLearn – Neural Inverse Kinematics for a Robot Arm",
    date: "2026",
    description:
      "A 2-link robot arm that learns its own inverse kinematics with a neural network written from scratch in NumPy (hand-coded backprop + Adam, no PyTorch/TensorFlow). The network's prediction warm-starts a Jacobian-based solver, cutting iterations from ~43 to ~2 (20x fewer) while reaching exact solutions. The demo arm draws a heart using only the learned model (mean tracking error 2.1 cm). Includes unit tests, error-map evaluation and a documented limitation analysis.",
    image: "/armlearn.gif",
    tags: [
      "Python",
      "NumPy",
      "Neural Networks",
      "Inverse Kinematics",
      "Robotics",
      "Matplotlib",
      "Pytest",
    ],
    category: "robotics",
    github: "https://github.com/faizanahmed124/armlearn",
  },
  {
    id: 20,
    title: "RoboNav – Lidar Navigation with A* Replanning & Q-Learning",
    date: "2026",
    description:
      "A 2D mobile-robot simulator where a differential-drive robot explores an unknown map using a simulated 72-beam lidar, builds its own occupancy map on the fly and replans with A* whenever a new obstacle appears (147 replans in the demo, only ~12% longer than the optimal path). A pure-pursuit controller drives the robot, and a tabular Q-learning agent is included as a learning-based baseline to compare against classical planning. No ROS or GPU needed, fully tested.",
    image: "/robonav.gif",
    tags: [
      "Python",
      "A* Path Planning",
      "Lidar",
      "Reinforcement Learning",
      "Q-Learning",
      "Robotics",
      "NumPy",
    ],
    category: "robotics",
    github: "https://github.com/faizanahmed124/robonav",
  },

  // ==================== FRONTEND ====================
  {
    id: 12,
    title: "Appraisal Company – SEO Optimized Website",
    date: "2024",
    description:
      "Developed a fully SEO-optimized corporate website for an appraisal company using Next.js. Implemented server-side rendering (SSR) and static site generation (SSG) to ensure lightning-fast page loads and maximum search engine visibility. Integrated dynamic meta tags, Open Graph tags, structured data (JSON-LD schema), and XML sitemap generation to boost Google rankings. The site features a clean professional UI built with Tailwind CSS, service pages, team section, client testimonials, blog section for content marketing, and a lead capture contact form. Achieved high Lighthouse scores across performance, accessibility, and SEO categories.",
    image: "/appraisal.png",
    tags: [
      "Next.js",
      "Tailwind CSS",
      "TypeScript",
      "SSR",
      "SSG",
      "SEO",
      "JSON-LD Schema",
      "Sitemap",
      "Open Graph",
    ],
    category: "frontend",
    Link: "https://appraisals-gray.vercel.app/",
  },
  {
    id: 10,
    title: "Construction Company Website",
    date: "",
    description:
      "Built a modern, high-performance corporate website for a construction company using Astro framework. The site features lightning-fast static page generation, a professional service showcase, project portfolio gallery, and a contact section. Focused on clean architecture, SEO optimization, and a bold industrial aesthetic that reflects the company's brand identity.",
    image: "/umer-company.png",
    tags: ["Astro", "HTML", "CSS", "JavaScript", "SEO"],
    category: "frontend",
    Link: "https://www.umar-company.com/",
  },

  // ==================== BACKEND / FULLSTACK ====================
  {
    id: 10,
    title: "Ecommerce Website - Forty Shoes",
    date: "",
    description:
      "Built a full-stack ecommerce website for Forty Shoes using Next.js with Shopify integration. Features include a dynamic product catalog, seamless shopping experience, and a powerful admin dashboard for post and inventory management. Focused on performance, scalability, and a modern UI tailored for a premium footwear brand.",
    image: "/fortyshoes.png",
    tags: ["Next.js", "Shopify", "Full Stack", "Admin Dashboard", "JavaScript"],
    category: "backend",
    Link: "https://forty-shoes.vercel.app/",
  },
  {
    id: 12,
    title: "Data Scraper Software",
    date: "2024",
    description:
      "Automated Data Extraction & Publishing System — Extract and save website data to your local database.",
    image: "/datascraper.png",
    tags: [
      "Frappe Framework",
      "ERPNext",
      "Python",
      "FBR API",
      "E-Invoicing",
      "Inventory",
      "Accounting",
      "MariaDB",
      "JavaScript",
    ],
    category: "backend",
    Link: "https://data-scraper-software.vercel.app/",
  },

  // ==================== AUTOMATION ====================
  {
    id: 1,
    title: "AI Camera – Face Recognition & Threat Detection",
    date: "2024",
    description:
      "Designed and trained a real-time computer-vision system for face recognition and illegal/suspicious activity detection from live CCTV feeds. The pipeline uses OpenCV for frame capture and preprocessing, a fine-tuned deep-learning model (CNN) trained on custom datasets to recognize registered faces and flag unauthorized individuals. The system detects suspicious behaviors such as violence, trespassing, and weapon presence, instantly pushing annotated snapshot alerts to security personnel via a React-based dashboard over WebSocket. Trained the model using TensorFlow with data augmentation techniques to achieve high accuracy across varied lighting and camera angles.",
    image: "/cameraimage.jpeg",
    tags: [
      "Python",
      "OpenCV",
      "TensorFlow",
      "CNN",
      "Deep Learning",
      "React Js",
      "WebSocket",
      "CCTV Integration",
      "Face Recognition",
    ],
    category: "machine learning",
    Link: "",
  },
  {
    id: 2,
    title: "Biometric Devices Integration Frappe",
    date: "2024",
    description:
      "Customized the Frappe HRMS module and integrated it with the ZKTeco uFace 900 biometric device (face recognition + fingerprint). Built a real-time sync layer between the biometric machine and ERPNext — employee punch-in/out data is automatically fetched, processed, and mapped to attendance records without any manual entry. Custom Python scripts and Frappe hooks handle late arrivals, half-days, overtime calculation, and leave deductions automatically. Redesigned the HR UI for a better user experience. Reduced manual HR workload by over 80%.",
    image: "/biometric.jpeg",
    tags: [
      "Frappe Framework",
      "ERPNext",
      "Python",
      "ZKTeco",
      "Biometric Integration",
      "Face Recognition",
      "HRMS",
      "MariaDB",
      "JavaScript",
    ],
    category: "automation",
    Link: "",
  },
  {
    id: 3,
    title: "Attendance Customization Tool",
    date: "2024",
    description:
      "Developed a powerful attendance customization tool integrated with ERPNext and ZKTeco biometric devices. Features a one-click attendance override system that allows HR admins to instantly mark, correct, or modify past attendance records — present, absent, or any custom status — directly from a streamlined dashboard. Supports face recognition, biometric sync, and bulk attendance submission, eliminating manual errors and saving hours of HR effort.",
    image: "/attendancetool.png",
    tags: [
      "Frappe Framework",
      "ERPNext",
      "Python",
      "ZKTeco",
      "Biometric Integration",
      "Face Recognition",
      "HRMS",
      "MariaDB",
      "JavaScript",
    ],
    category: "automation",
    Link: "",
  },
  {
    id: 4,
    title: "AI-Based Attendance Automation - Frappe HRMS",
    date: "2024",
    description:
      "Built an AI-powered Attendance Checker for Frappe HRMS that automatically detects and resolves common attendance issues. The system intelligently analyzes attendance logs, identifies missing or incorrect entries, eliminates duplicate records, and generates smart reasons for attendance anomalies — eliminating the need for manual HR verification. Designed to transform ERP systems from passive data stores into active decision-making assistants.",
    image: "/aiattendance.png",
    tags: [
      "Frappe Framework",
      "ERPNext",
      "Python",
      "AI Automation",
      "HRMS",
      "MariaDB",
      "JavaScript",
      "Machine Learning",
    ],
    category: "automation",
    Link: "",
  },
  {
    id: 5,
    title: "Frappe Inventory & Accounts – FBR Integration",
    date: "2024",
    description:
      "Customized the Frappe Inventory and Accounts modules to match client-specific workflows. Implemented automated stock valuation, reorder-level triggers, and multi-warehouse support. On the accounting side, configured chart of accounts, tax rules, and automated journal entries. Key achievement: integrated the system with Pakistan's Federal Board of Revenue (FBR) API for real-time invoice reporting and e-invoicing compliance, ensuring every sales transaction is automatically synced and verified with FBR servers without manual intervention.",
    image: "https://frappe.io/files/exp-demand-report.png",
    tags: [
      "Frappe Framework",
      "ERPNext",
      "Python",
      "FBR API",
      "E-Invoicing",
      "Inventory",
      "Accounting",
      "MariaDB",
      "JavaScript",
    ],
    category: "automation",
    Link: "",
  },

  // ==================== WEB APPS ====================
  {
    id: 6,
    title: "Chatting Application",
    date: "",
    description:
      "Developed a full-stack web application that allows users to search for, play, and pause their favorite podcasts on demand and create podcasts. Implemented user authentication using Google Auth and Jwt Auth, made responsive user interface with React JS that provides users with a seamless experience across all devices. Practiced agile methodologies to optimize team efficiency and communication.",
    image: "/chattingapplication.png",
    tags: ["React Js", "MongoDb", "Node Js", "Express Js", "Redux"],
    category: "web app",
    LinkedIn:
      "https://www.linkedin.com/posts/faizanahmed1245_html-css-javascript-activity-7219347469044764675-AqrC?utm_source=share&utm_medium=member_desktop",
    webapp: "https://podstream.netlify.app/",
  },
  {
    id: 8,
    title: "Billing Invoice System",
    date: "",
    description:
      "I developed a Task Management System clone that helps users efficiently organize, prioritize, and track tasks. The system enables task creation, assignment, deadlines, and progress monitoring, providing an intuitive interface for managing both individual and team workflows. This tool enhances productivity by streamlining task organization and ensuring timely completion.",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRUPV4iS-ql9Rr5Ng_3-oeY12lFCrNH1Sixsg&s",
    tags: ["React Js", "MongoDb", "Node Js", "Express Js", "Redux"],
    category: "web app",
    LinkedIn:
      "https://www.linkedin.com/posts/faizanahmed1245_html-css-javascript-activity-7188474950217842688-r1ZS?utm_source=share&utm_medium=member_desktop",
  },
];