// All the text of the CV. Edit here, then run: node build.mjs
export const shared = {
  name: "Adrian Subitz",
  linkedin: "https://www.linkedin.com/in/subitz/",
  company: "https://samplus.com",
};

const tech = [
  ["AI", ["Azure AI Foundry", "Azure OpenAI Service", "LiteLLM", "Claude", "Devin", "AI workflows"]],
  ["Backend", ["C#", ".NET / .NET Core", "ASP.NET Core", "Entity Framework", "REST APIs", "SQL Server", "Identity Server"]],
  ["Frontend", ["Angular", "React", "JavaScript", "HTML & CSS"]],
  ["Cloud & DevOps", ["Microsoft Azure", "Azure DevOps Pipelines", "Azure AD B2C", "Azure Functions", "Git", "PowerShell"]],
];

// Excerpts, word for word, from the recommendations on LinkedIn. "print" marks the ones kept in the PDF.
export const quotes = [
  { who: "Bogdan Marian", date: "2021-01", print: true, text: "He proved without any doubt he can fulfill various responsibilities like: full stack software development, stream leading, client-facing, risk management and more - a lot more." },
  { who: "Cristian Ioanin", date: "2022-02", print: true, text: "He is one to lead by example, while making sure his team is placed in a position to succeed." },
  { who: "Alexandru Marcu", date: "2023-08", text: "Adrian not only leads but also serves as a source of inspiration for those around him." },
  { who: "Paul Harlen", date: "2023-09", text: "Adrian is easy to work with, highly professional, and carries a wealth of technical knowledge from which I learnt a lot." },
  { who: "Alexandru Mocan", date: "2022-02", text: "Adrian has never been afraid to speak up when he saw an issue with the development direction or client requests." },
  { who: "Paul Sincai", date: "2022-02", text: "I often thought of Adrian as a professional I could always rely upon to get the job done." },
  { who: "Cristian Morar", date: "2021-11", text: "Bringing people together and creating a nice atmosphere in the team comes naturally to Adrian. The team will get things done and have fun doing it." },
  { who: "Botea Bogdan", date: "2021-07", text: "Adrian understood requirements and found corner use cases before implementation." },
  { who: "Valentin-Ovidiu Hatman", date: "2023-08", text: "Is a dedicated team player who fosters a positive and collaborative work environment." },
];

export const en = {
  lang: "en", path: "/", other: { href: "/ro/", label: "RO", title: "Versiunea în română" },
  title: "Adrian Subitz - CV", description: "Senior Full Stack AI Engineer and consultant in Craiova, Romania.",
  role: "Senior Full Stack AI Engineer & Consultant", place: "Craiova, Romania",
  intro: "I help businesses design, build and modernise their products. In the AI era I believe we should be technology agnostic: start from the problem and pick whatever solves it best. My recent focus is putting AI into products and turning real business processes into practical automation.",
  save: "Save as PDF", show: "Show contact details", web: "Website",
  theme: "Switch between light and dark",
  h: { about: "About", experience: "Experience", projects: "Selected projects", skills: "Skills", education: "Education", languages: "Languages", interests: "Interests", recs: "Recommendations from LinkedIn", contact: "Contact" },
  about: [
    "Over ten years in software, from junior developer to software architect and engineering team lead. I have led teams of four to twenty people, owned the architecture of client projects and run deployments both on premises and in the cloud.",
    "I care about cloud-ready design and about automating integration and delivery, so that releases are routine.",
  ],
  now: "Present", more: "All recommendations on LinkedIn", quoteNote: "", online: "Online version",
  jobs: [
    { org: "The Access Group", current: true, roles: [
      { role: "Senior Full Stack AI Engineer", from: "2026-05", text: "Building AI in the enterprise. After leading an engineering team, I chose a hands-on role that brings together the technical and the creative side of AI. In the Workforce AI team, I work with business functions outside Product and Engineering, from idea to working solution: practical workflows, automations and internal tools." },
      { role: "Engineering Team Lead", from: "2025-03", to: "2026-05", text: "Led a team of engineers augmented by AI tools (Devin, Claude) building core platform functionality for Access Evo." },
    ] },
    { org: "Samplus Tech", current: true, roles: [
      { role: "Founder & Senior Consultant", from: "2020-06", text: "Consultancy and software development: full-stack development, DevOps automation and cloud solutions on Microsoft Azure." },
    ] },
    { org: "Nagarro", roles: [
      { role: "Software Architect", from: "2024-04", to: "2025-02", text: "Enhanced a Legal Case Management System for a UK business software provider: autoscaling, stability and onboarding documentation." },
      { role: "Associate Principal Engineer", from: "2020-10", to: "2024-03", text: "Led a web application built with .NET 6, Angular 13 and SQL Server, deployed on premises and in Azure. Led four developers and owned the architecture." },
      { role: "Senior Full Stack Engineer, acting Tech Lead", from: "2019-09", to: "2020-09", text: "Team leader for a 20-person team (60 at peak) building a cloud solution with .NET, Angular and Azure SQL, using Azure AD, Redis, App Service, Key Vault, Functions and Application Insights." },
      { role: "Full Stack Developer", from: "2017-08", to: "2019-08", text: "End-to-end delivery, effort estimates and technical coordination of a team owning a subsystem." },
    ] },
    { org: "Star Storage", roles: [
      { role: "Junior Developer, earlier intern", from: "2016-04", to: "2017-07", text: "Contributed to two of the company's key products." },
    ] },
  ],
  projects: [
    { name: "Legal Case Management System", text: "Cut cloud costs with autoscaling, improved stability and responsiveness, helped the team ship more often and wrote the missing documentation." },
    { name: "Manufacturing Management and Monitoring Platform", text: "Software for mass-production plants. Designed the backend, frontend and testing architecture and coordinated the team, working in SAFe." },
    { name: "Document Management Solution and Instrument Simulator", text: "For a multinational healthcare company: a .NET and Angular web app indexing with Apache Solr, and a WPF desktop simulator, both delivered end to end." },
    { name: "Multi-Channel Cost Optimisation", text: "In-branch, mobile and home solution using form recognition, document composition and digital and biometric signatures." },
  ],
  skills: tech,
  education: { degree: "BSc in Informatics", school: "University of Craiova, Faculty of Sciences", years: "2015 – 2018" },
  languages: ["Romanian: native", "English: professional"],
  interests: "Technology, travelling, cooking",
};

export const ro = {
  ...en,
  lang: "ro", path: "/ro/", other: { href: "/", label: "EN", title: "English version" },
  description: "Senior Full Stack AI Engineer și consultant în Craiova.",
  place: "Craiova, România",
  intro: "Ajut firmele să își proiecteze, să își construiască și să își modernizeze produsele. În era AI cred că ar trebui să fim agnostici la tehnologie: pornim de la problemă și alegem ce o rezolvă cel mai bine. În ultimul timp mă concentrez pe integrarea AI în produse și pe automatizări practice pentru procese reale de business.",
  save: "Salvează ca PDF", show: "Arată datele de contact", web: "Site",
  theme: "Schimbă între luminos și întunecat",
  h: { about: "Despre mine", experience: "Experiență", projects: "Proiecte selectate", skills: "Competențe", education: "Educație", languages: "Limbi străine", interests: "Interese", recs: "Recomandări de pe LinkedIn", contact: "Contact" },
  about: [
    "Peste zece ani în software, de la junior developer la software architect și engineering team lead. Am condus echipe de la patru la douăzeci de oameni, am răspuns de arhitectura proiectelor pentru clienți și de livrări atât on-premise, cât și în cloud.",
    "Țin la soluții gândite pentru cloud și la automatizarea integrării și livrării, ca un release să fie ceva de rutină.",
  ],
  now: "Prezent", more: "Toate recomandările pe LinkedIn", quoteNote: "Citate în original, în engleză.", online: "Versiunea online",
  jobs: en.jobs.map((j, i) => ({ ...j, roles: j.roles.map((r, k) => ({ ...r, text: [
    ["Construiesc AI în enterprise. După ce am condus o echipă de ingineri, am ales un rol practic, care îmbină partea tehnică și partea creativă a AI-ului. În echipa Workforce AI, lucrez cu departamentele din afara Product și Engineering, de la idee la soluția funcțională: fluxuri de lucru, automatizări și instrumente interne.", "Am condus o echipă de ingineri asistați de AI (Devin, Claude) care a construit funcționalități de bază ale platformei Access Evo."],
    ["Consultanță și dezvoltare software: full-stack, automatizare DevOps și soluții cloud pe Microsoft Azure."],
    ["Am îmbunătățit un sistem de Legal Case Management al unui furnizor britanic de software de business: autoscaling, stabilitate și documentație de onboarding.", "Am condus o aplicație web cu .NET 6, Angular 13 și SQL Server, instalată on-premise și în Azure. Am coordonat patru dezvoltatori și am răspuns de arhitectură.", "Team leader pentru o echipă de 20 de oameni (60 la vârf) pe o soluție cloud cu .NET, Angular și Azure SQL, cu Azure AD, Redis, App Service, Key Vault, Functions și Application Insights.", "Livrare cap-coadă, estimări de efort și coordonare tehnică a echipei care răspundea de un subsistem."],
    ["Am contribuit la două dintre produsele principale ale companiei."],
  ][i][k] })) })),
  projects: [
    { name: "Legal Case Management System", text: "Costuri cloud reduse prin autoscaling, stabilitate și viteză mai bune, livrări mai dese și documentația care lipsea." },
    { name: "Platformă de management și monitorizare a producției", text: "Software pentru fabrici de producție de masă. Am proiectat arhitectura de backend, frontend și testare și am coordonat echipa, în SAFe." },
    { name: "Soluție de management al documentelor și simulator de instrumente", text: "Pentru o companie multinațională din sănătate: aplicație web .NET și Angular cu indexare în Apache Solr și un simulator desktop în WPF, livrate cap-coadă." },
    { name: "Optimizare de costuri pe mai multe canale", text: "Soluție pentru sucursală, mobil și acasă, cu recunoaștere de formulare, compunere de documente și semnături digitale și biometrice." },
  ],
  education: { degree: "Licență în Informatică", school: "Universitatea din Craiova, Facultatea de Științe", years: "2015 – 2018" },
  languages: ["Română: nativ", "Engleză: nivel profesional"],
  interests: "Tehnologie, călătorii, gătit",
};
