import { Icon } from "../assets/index";
import siteConfig from "../config/site.config";

const MediaIcon = [
  { href: "https://github.com/Arbaaz-Kagdi", icon: Icon.navIcon.Github },
  {
    href: "https://www.linkedin.com/in/arbaazkagdi/",
    icon: Icon.navIcon.LinkedIn,
  },
  { href: "mailto:arbaazkagdi@gmail.com", icon: Icon.navIcon.Email },
  {
    href: siteConfig.socials.instagram,
    icon: Icon.socialIcons.Instagram,
  },
];

const Home = ({ setActiveSection }) => {
  return (
    <div className="flex flex-col justify-center items-center w-full">
      <h1 className="text-black dark:text-white text-xl sm:text-2xl md:text-3xl font-medium mb-4 sm:mb-5 text-center tracking-tight leading-tight">
        Welcome to My Portfolio{" "}
      </h1>
      <p className="text-sm sm:text-base md:text-lg font-normal text-gray-700 dark:text-[#a3a3a3] mb-7 text-center px-2 sm:px-0 leading-relaxed">
        I build fast, accessible React, TypeScript and JavaScript applications for banking and enterprise customers. 4+ years of experience. Open to Frontend and Full Stack roles.
      </p>
      <div className="flex flex-col justify-center items-center w-full px-2 sm:px-0">
        <div className="mb-6 flex w-full max-w-sm flex-col items-stretch gap-3 sm:max-w-none sm:flex-row sm:items-center sm:justify-center sm:gap-6 md:gap-8">
          <button
            type="button"
            onClick={() => setActiveSection("project")}
            className="flex w-full items-center justify-center rounded-md bg-white p-2 text-sm text-black transition-colors hover:bg-gray-100 sm:w-auto sm:text-base"
          >
            View Projects{" "}
            <span>{<Icon.navIcon.ArrowRight className="ml-2 p-1" />}</span>
          </button>
          <a
            href="/resume/Arbaaz_Kagdi_Resume.pdf"
            download="Arbaaz_Kagdi_Resume.pdf"
            className="w-full rounded-md border border-gray-300 bg-black p-2 text-center text-sm text-white hover:bg-zinc-900 dark:border-zinc-900 dark:text-white sm:w-auto sm:text-base"
          >
            Download Resume
          </a>
        </div>
        <ul className="flex flex-wrap justify-center items-center gap-6 sm:gap-8 md:gap-12 ">
          {MediaIcon.map(({ href, icon, download }, index) => {
            const IconComponent = icon;
            return (
              <li key={index} className="text-gray-600 dark:text-[#878787]">
                <a
                  href={href}
                  {...(download
                    ? { download }
                    : { target: "_blank", rel: "noopener noreferrer" })}
                  className="group inline-flex items-center justify-center rounded-md p-2 transition-all duration-300 ease-out hover:-translate-y-1 hover:scale-110 hover:text-black dark:hover:text-white hover:bg-gray-100 dark:hover:bg-zinc-800/60"
                >
                  <IconComponent
                    className="transition-transform duration-300 ease-out group-hover:rotate-12"
                    sx={{ fontSize: 17 }}
                    size={17}
                    strokeWidth={1.8}
                  />
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
};

export default Home;
