const experienceData = [
  {
    id: 1,
    company: "Tata Consultancy Services",
    roles: [
      {
        id: 1,
        position: "ING Belgium Bank Refactoring - Customer Facing Web Applications",
        date: "Aug 2024 - Mar 2026",
        responsibilities: [
          "Built and maintained production React applications used daily by customers, creating reusable components, custom hooks, and route-based features.",
          "Reduced initial load time on key customer-facing pages by 35% through code splitting, lazy loading, memoisation, and image optimisation.",
          "Managed application and server state with Redux Toolkit and React Query, integrating REST APIs with consistent loading, error, and empty states.",
          "Translated Figma designs into pixel-accurate, responsive, accessible interfaces with Tailwind CSS and Material UI across screen sizes.",
          "Introduced TypeScript with typed props, API models, and reusable form validation, reducing runtime errors and code review time.",
          "Developed REST APIs and backend services with Node.js and Express.js, implementing routing, middleware, request validation, and error handling.",
          "Wrote and optimised Oracle SQL queries for reporting and data retrieval, and partnered with backend teams to debug API and data issues.",
          "Wrote unit and component tests with Jest and React Testing Library; participated in code reviews, Agile sprint planning, and daily stand-ups.",
        ],
      },
      {
        id: 2,
        position: "ING Belgium Bank Refactoring - Legacy Banking Applications",
        date: "Feb 2022 - Jul 2024",
        responsibilities: [
          "Modernised legacy COBOL-based banking applications into independent, tested web applications using JavaScript, HTML5, and CSS3.",
          "Reverse-engineered COBOL programs, copybooks, and batch job flows, documenting business logic, data structures, and dependencies to guide conversion.",
          "Translated COBOL business rules into application code, implementing field-level and cross-field validations, REST API integration, and unit tests against legacy outputs.",
          "Contributed to Java and Spring Boot backend modules, building and updating REST endpoints and service-layer logic for frontend features.",
          "Managed feature branches in Azure Repos and ran Azure CI/CD pipelines to release builds from test through acceptance to production, sustaining more than 98% uptime.",
          "Provided post-go-live support, fixing defects and resolving P1/P2 issues within SLA; reduced repeat defects by tracing recurring bugs to root causes.",
        ],
      },
    ],
  },
];

export default experienceData;
