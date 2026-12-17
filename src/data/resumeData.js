import certCrud from "../images/cert_crud.svg";
import certRelational from "../images/cert_relational.svg";
import certRag from "../images/cert_rag.svg";
import certSchema from "../images/cert_schema.svg";
import certDataTransformation from "../images/cert_data_transformation.svg";
import certVector from "../images/cert_vector.svg";

const contactData = {
  email: "venukakalharaofficial@gmail.com",
  location: "Malabe, Sri Lanka"
};

const educationData = [
  {
    id: 1,
    institution: "SLIIT (Sri Lanka Institute of Information Technology)",
    degree: "BSc (Hons) in Information Technology",
    duration: "2023 - Present",
    description: "Information Technology undergraduate focused on software development, web technologies and databases, applying coursework through full-stack web and mobile projects."
  },
  {
    id: 2,
    institution: "Ruhunu Vijayaba National College (RVC)",
    degree: "G.C.E. Advanced Level (Technology Stream)",
    duration: "2008 - 2021",
    description: "Successfully completed secondary education specializing in the Technology stream with focus on Engineering Technology (ET), Science for Technology (SFT), and ICT, establishing a strong technical and analytical foundation for higher education."
  }
];

const experienceData = [
  {
    id: 1,
    position: "Web Developer",
    company: "SEO PLUS E-Solutions (My small startup)",
    period: "2022 - Present",
    description: "Built a Next.js and TypeScript website for my small startup, SEO PLUS E-Solutions, with a service catalogue, project gallery and order tracking."
  }
];

const skillsData = {
  coding: [
    { name: "React & Next.js", level: 96 },
    { name: "JavaScript & TypeScript", level: 94 },
    { name: "HTML & CSS", level: 97 },
    { name: "Tailwind CSS", level: 95 },
    { name: "Responsive Interfaces", level: 94 },
    { name: "Flutter & Dart", level: 86 }
  ],
  professional: [
    { name: "Node.js & Express.js", level: 93 },
    { name: "PostgreSQL & MongoDB", level: 91 },
    { name: "Supabase & Firebase", level: 90 },
    { name: "Authentication & Data Access", level: 89 },
    { name: "Git & GitHub", level: 95 },
    { name: "Playwright Testing", level: 85 }
  ]
};

const certificatesData = [
  {
    id: 8,
    title: "Software Engineer",
    organization: "HackerRank",
    year: "2026",
    image: process.env.PUBLIC_URL + "/certificates/software-engineer.png",
    pdf: process.env.PUBLIC_URL + "/certificates/software-engineer.pdf",
    link: "https://www.hackerrank.com/certificates/iframe/d2cdbed800b4"
  },
  {
    id: 7,
    title: "Software Engineer Intern",
    organization: "HackerRank",
    year: "2026",
    image: process.env.PUBLIC_URL + "/certificates/software-engineer-intern.png",
    pdf: process.env.PUBLIC_URL + "/certificates/software-engineer-intern.pdf",
    link: "https://www.hackerrank.com/certificates/iframe/afada0e9b3f2"
  },
  {
    id: 1,
    title: "CRUD Operations in MongoDB",
    organization: "MongoDB University",
    year: "2026",
    image: certCrud,
    pdf: process.env.PUBLIC_URL + "/certificates/crud_operations.pdf",
    link: "https://learn.mongodb.com/learn/course/crud-operations-in-mongodb-on-demand"
  },
  {
    id: 2,
    title: "Relational to Document Model",
    organization: "MongoDB University",
    year: "2026",
    image: certRelational,
    pdf: process.env.PUBLIC_URL + "/certificates/relational_to_document.pdf",
    link: "https://learn.mongodb.com/learn/course/relational-to-document-model"
  },
  {
    id: 3,
    title: "RAG with MongoDB",
    organization: "MongoDB University",
    year: "2026",
    image: certRag,
    pdf: process.env.PUBLIC_URL + "/certificates/rag_with_mongodb.pdf",
    link: "https://learn.mongodb.com/learn/course/rag-with-mongodb"
  },
  {
    id: 4,
    title: "Schema Design Patterns and Antipatterns",
    organization: "MongoDB University",
    year: "2026",
    image: certSchema,
    pdf: process.env.PUBLIC_URL + "/certificates/schema_design.pdf",
    link: "https://learn.mongodb.com/learn/course/schema-design-patterns-and-antipatterns"
  },
  {
    id: 5,
    title: "Fundamentals of Data Transformation",
    organization: "MongoDB University",
    year: "2026",
    image: certDataTransformation,
    pdf: process.env.PUBLIC_URL + "/certificates/data_transformation.pdf",
    link: "https://learn.mongodb.com/learn/course/fundamentals-of-data-transformation"
  },
  {
    id: 6,
    title: "Vector Search Fundamentals",
    organization: "MongoDB University",
    year: "2026",
    image: certVector,
    pdf: process.env.PUBLIC_URL + "/certificates/vector_search.pdf",
    link: "https://learn.mongodb.com/learn/course/vector-search-fundamentals"
  }
];

export { contactData, educationData, experienceData, skillsData, certificatesData };

