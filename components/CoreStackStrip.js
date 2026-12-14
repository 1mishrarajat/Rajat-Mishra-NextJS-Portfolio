function StackIcon({ type }) {
  const common = "h-[17px] w-[17px] shrink-0";
  switch (type) {
    case "react":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={common} aria-hidden="true">
          <circle cx="12" cy="12" r="2" fill="currentColor" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="currentColor" strokeWidth="1.5" />
          <ellipse
            cx="12"
            cy="12"
            rx="9.5"
            ry="3.8"
            transform="rotate(60 12 12)"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="9.5"
            ry="3.8"
            transform="rotate(120 12 12)"
            stroke="currentColor"
            strokeWidth="1.5"
          />
        </svg>
      );
    case "nextjs":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={common} aria-hidden="true">
          <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.6" />
          <path d="M9 15.2V8.8L16.5 17.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M15 8.8V12.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case "js":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={common} aria-hidden="true">
          <rect x="3.5" y="3.5" width="17" height="17" rx="3.5" stroke="currentColor" strokeWidth="1.6" />
          <path d="M10.5 10V15C10.5 16.2 9.7 16.8 8.6 16.8C7.9 16.8 7.3 16.5 7 16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M16.5 10.8C16.1 10.3 15.5 10 14.8 10C13.8 10 13.1 10.6 13.1 11.4C13.1 13.1 16.7 12.6 16.7 14.9C16.7 16 15.9 16.8 14.7 16.8C13.7 16.8 12.9 16.3 12.5 15.7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case "tailwind":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={common} aria-hidden="true">
          <path
            d="M12 6.5C9.5 6.5 8 7.7 7.3 10.2C8.2 9 9.3 8.5 10.6 8.8C11.3 9 11.8 9.5 12.4 10C13.3 11 14.4 12.1 16.7 12.1C19.2 12.1 20.7 10.9 21.4 8.4C20.5 9.6 19.4 10.1 18.1 9.8C17.4 9.6 16.9 9.1 16.3 8.6C15.4 7.6 14.3 6.5 12 6.5ZM7.3 12.1C4.8 12.1 3.3 13.3 2.6 15.8C3.5 14.6 4.6 14.1 5.9 14.4C6.6 14.6 7.1 15.1 7.7 15.6C8.6 16.6 9.7 17.7 12 17.7C14.5 17.7 16 16.5 16.7 14C15.8 15.2 14.7 15.7 13.4 15.4C12.7 15.2 12.2 14.7 11.6 14.2C10.7 13.2 9.6 12.1 7.3 12.1Z"
            fill="currentColor"
          />
        </svg>
      );
    case "php":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={common} aria-hidden="true">
          <ellipse cx="12" cy="12" rx="9.5" ry="5.8" stroke="currentColor" strokeWidth="1.6" />
          <path d="M8 14.2V9.8H9.7C10.5 9.8 11 10.2 11 11C11 11.8 10.5 12.2 9.7 12.2H8M12.5 14.2V9.8M12.5 11.6H14.5V14.2M16.2 14.2V9.8H17.9C18.7 9.8 19.2 10.2 19.2 11C19.2 11.8 18.7 12.2 17.9 12.2H16.2" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "codeigniter":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={common} aria-hidden="true">
          <path
            d="M12.7 3.5C13.6 6.4 16.5 8 17.5 11.4C18.4 14.4 16.9 18.2 13.6 19.6C14.7 17.8 14.3 15.8 12.9 14.7C11.9 16.2 10.6 16.8 9.9 18.2C7.3 16.7 6.3 13.5 7.4 10.5C8.2 8.2 10.6 6.4 12.7 3.5Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "symfony":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={common} aria-hidden="true">
          <circle cx="12" cy="12" r="8.8" stroke="currentColor" strokeWidth="1.6" />
          <path
            d="M14.7 9.1C14.1 8.5 13.1 8.2 12 8.2C10.5 8.2 9.5 8.9 9.5 10C9.5 11.9 15 11.2 15 13.8C15 15 13.9 15.8 12.1 15.8C10.8 15.8 9.8 15.4 9.1 14.7"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      );
    case "mysql":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={common} aria-hidden="true">
          <ellipse cx="12" cy="6.8" rx="7" ry="2.8" stroke="currentColor" strokeWidth="1.6" />
          <path d="M5 6.8V12C5 13.5 8.1 14.8 12 14.8C15.9 14.8 19 13.5 19 12V6.8" stroke="currentColor" strokeWidth="1.6" />
          <path d="M5 12V17.2C5 18.7 8.1 20 12 20C15.9 20 19 18.7 19 17.2V12" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      );
    case "magento":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={common} aria-hidden="true">
          <path d="M12 3.5L19 7.5V16.5L12 20.5L5 16.5V7.5L12 3.5Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M12 11.5V20.5M12 11.5L19 7.5M12 11.5L5 7.5" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" className={common} aria-hidden="true">
          <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.6" />
          <path d="M7.2 9.4L9.5 15.6L12 10.2L14.5 15.6L16.8 9.4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
  }
}

const stackItems = [
  { name: "React.js", icon: "react" },
  { name: "Next.js", icon: "nextjs" },
  { name: "JavaScript", icon: "js" },
  { name: "Tailwind CSS", icon: "tailwind" },
  { name: "PHP", icon: "php" },
  { name: "CodeIgniter 4", icon: "codeigniter" },
  { name: "Symfony", icon: "symfony" },
  { name: "MySQL", icon: "mysql" },
  { name: "Magento 2", icon: "magento" },
  { name: "WordPress", icon: "wordpress" },
];

export default function CoreStackStrip() {
  return (
    <section
      aria-label="Core technologies"
      className="border-t border-[#dce5f0] bg-[#f8fbff] py-6 sm:py-7"
    >
      <div className="container-page flex flex-col items-center gap-4 lg:flex-row lg:justify-between lg:gap-6">
        <div className="flex shrink-0 items-center gap-2.5">
          <span className="h-1.5 w-1.5 rounded-full bg-[#005a9c]" aria-hidden="true" />
          <p className="mono-font text-[11px] font-semibold uppercase tracking-[0.2em] text-[#64748b]">
            Core Stack
          </p>
        </div>

        <ul className="flex flex-wrap items-center justify-center gap-x-5 gap-y-3 lg:flex-1 lg:justify-end xl:gap-x-6">
          {stackItems.map((item) => (
            <li key={item.name}>
              <span className="group inline-flex cursor-default items-center gap-2 text-[13px] font-semibold text-[#43556b] transition-colors duration-200 hover:text-[#005a9c]">
                <span className="text-[#64748b] transition-colors duration-200 group-hover:text-[#005a9c]">
                  <StackIcon type={item.icon} />
                </span>
                <span>{item.name}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
