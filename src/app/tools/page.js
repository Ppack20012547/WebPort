export const metadata = {
  title: "เครื่องมือ | Portfolio",
};

const hardSkills = [
  { name: "C/C++", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg" },
  { name: "Python", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" },
  { name: "HTML", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" },
  { name: "CSS", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" },
  { name: "JavaScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
  { name: "PHP", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg" },
  { name: "SQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg" },
];

const softSkills = [
  "Problem Solving",
  "Teamwork & Communication",
  "Self-learning and Adaptability",
  "Open-mindedness",
  "Listening",
  "Emotional Intelligence",
];

const toolItems = [
  {
    name: "VS Code",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg",
  },
  {
    name: "Arduino IDE",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/arduino/arduino-original.svg",
  },
  {
    name: "SolidWorks 3D",
    icon: "/icons/solidworks.svg",
  },
  {
    name: "Premiere Pro",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/premierepro/premierepro-original.svg",
  },
];

const languages = ["Thai - Native", "English - Intermediate"];

function Chip({ children, icon, alt }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-xl border border-neutral-200 bg-white px-3 py-1.5 text-sm shadow-sm">
      {icon && (
        <span className="inline-flex h-5 w-5 items-center justify-center overflow-hidden">
          <img
            src={icon}
            alt={alt || ""}
            className="h-full w-full object-contain"
            loading="lazy"
            referrerPolicy="no-referrer"
          />
        </span>
      )}
      <span>{children}</span>
    </span>
  );
}

export default function ToolsPage() {
  return (
    <section>
      <h1 className="text-2xl font-semibold mb-6">Tools & Skills</h1>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Hard Skills */}
        <div className="rounded-2xl border border-neutral-200 p-6">
          <h2 className="text-xl font-semibold">Hard Skills</h2>
          <p className="text-neutral-500 mt-1">Programming languages I use for development.</p>
          <div className="mt-4 flex flex-wrap gap-3">
            {hardSkills.map((t) => (
              <Chip key={t.name} icon={t.icon} alt={t.name}>
                {t.name}
              </Chip>
            ))}
          </div>
        </div>

        {/* Soft Skills */}
        <div className="rounded-2xl border border-neutral-200 p-6">
          <h2 className="text-xl font-semibold">Soft Skills</h2>
          <p className="text-neutral-500 mt-1">Core interpersonal skills.</p>
          <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-y-2 list-disc pl-6 gap-x-6 text-neutral-800">
            {softSkills.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </div>

        {/* Tools */}
        <div className="rounded-2xl border border-neutral-200 p-6">
          <h2 className="text-xl font-semibold">Tools</h2>
          <p className="text-neutral-500 mt-1">Software and platforms I use.</p>
          <div className="mt-4 flex flex-wrap gap-3">
            {toolItems.map((t) => (
              <Chip key={t.name} icon={t.icon} alt={t.name}>
                {t.name}
              </Chip>
            ))}
          </div>
        </div>

        {/* Languages */}
        <div className="rounded-2xl border border-neutral-200 p-6">
          <h2 className="text-xl font-semibold">Languages</h2>
          <p className="text-neutral-500 mt-1">Language proficiency.</p>
          <ul className="mt-4 grid grid-cols-1 gap-y-2 list-disc pl-5 text-neutral-800">
            {languages.map((l) => (
              <li key={l}>{l}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

