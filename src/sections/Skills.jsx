import { Download, Eye, Award } from "lucide-react";

const skills = [
  "HTML",
  "CSS3",
  "JavaScript",
  "TypeScript",
  "React.js",
  "Redux",
  "Node.js",
  "Express.js",
  "Tailwind",
  "Figma",
  "Git",
  "Java",
  "Spring Boot",
  "Postman",
  "MySQL",
  "Oracle",
  "CI/CD Pipelines",
  "Unit Testing",
  "Node package manager",
  "Scrum/Agile",
];

const certificates = [
  {
    title: "MERN Fullstack",
    provider: "Udemy",
    file: "/certificates/MERN_Udemy_Cert.pdf",
  },
  {
    title: "Javascript Expert",
    provider: "Udemy",
    file: "/certificates/Javascript_Udemy_Cert.jpg",
  },
  {
    title: "React + Redux + TypeScript",
    provider: "Udemy",
    file: "/certificates/React+Redux_Udemy_Cert.jpg",
  },
  {
    title: "Git",
    provider: "Udemy",
    file: "/certificates/Version_control_with_Git_Cert.pdf",
  },
  {
    title: "Microsoft Excel Advanced",
    provider: "Udemy",
    file: "/certificates/Advanced_Excel_Cert.pdf",
  },
];

export default function Skills() {
  return (
    <section id="Skills" className="w-full py-12">
      <div className="rounded-xl border border-gray-200 bg-white/60 p-4 sm:p-5 md:p-6 backdrop-blur-sm dark:border-zinc-800 dark:bg-zinc-950/70">
        <h2 className="text-xl sm:text-2xl md:text-3xl font-medium tracking-tight text-zinc-900 dark:text-zinc-100">
          Skills
        </h2>

        <ul className="mt-4 flex flex-wrap gap-2 sm:gap-3 md:gap-4">
          {skills.map((item) => (
            <li
              key={item}
              className="skill-item rounded-md border border-gray-300 bg-gray-100 px-3 py-1 text-sm text-gray-800 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200"
            >
              {item}
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-4 rounded-xl border border-gray-200 bg-white/60 p-4 backdrop-blur-sm dark:border-zinc-800 dark:bg-zinc-950/70 sm:p-5 md:p-6">
        <h2 className="text-xl font-medium tracking-tight text-zinc-900 dark:text-zinc-100 sm:text-2xl md:text-3xl">
          Certificates
        </h2>

        <div className="mt-4 flex flex-col gap-4">
          {certificates.map((certificate) => (
            <div
              key={certificate.file}
              className="flex flex-col gap-5 rounded-lg border border-gray-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900/80 sm:flex-row sm:items-center sm:justify-between sm:p-5"
            >
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-green-500/30 bg-black-500/10 text-green-500">
                  <Award size={20} aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-100 sm:text-lg">
                    {certificate.title}
                  </h3>
                  <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                    {certificate.provider}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 sm:justify-end">
                <a
                  href={certificate.file}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-md border border-zinc-300 px-4 py-2 text-sm font-medium text-zinc-800 transition hover:border-green-500 hover:text-green-600 dark:border-zinc-700 dark:text-zinc-200 dark:hover:text-green-400"
                >
                  <Eye size={16} aria-hidden="true" />
                  View
                </a>
                <a
                  href={certificate.file}
                  download
                  className="inline-flex items-center justify-center gap-2 rounded-md bg-green-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-green-700"
                >
                  <Download size={16} aria-hidden="true" />
                  Download
                </a>
              </div>
            </div>
          ))}
        </div>

        {certificates.length === 0 && (
          <p className="mt-4 text-sm text-zinc-500 dark:text-zinc-400">
            No certificates available.
          </p>
        )}
      </div>
    </section>
  );
}
