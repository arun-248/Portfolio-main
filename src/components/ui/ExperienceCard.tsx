type ExperienceProps = {
  title: string;
  company: string;
  period: string;
  description: string[] | string; // allow both array and string
  skills: string[];
  certificate?: string;
};

export function ExperienceCard({
  title,
  company,
  period,
  description,
  skills,
  certificate,
}: ExperienceProps) {
  return (
    <div className="pl-6 relative">
      {/* Timeline dot */}
      <div className="absolute -left-3 top-2 w-5 h-5 bg-gradient-to-br from-violet-600 to-fuchsia-500 dark:bg-none dark:bg-blue-500 rounded-full border-2 border-white "></div>

      {/* Experience content */}
      <h3 className="text-xl font-semibold">{title}</h3>
      <p className="font-medium text-violet-700 dark:font-normal dark:text-gray-300">{company}</p>
      <p className="text-sm text-ink-muted dark:text-gray-500">{period}</p>

      {/* Description as clean bullet points */}
      <div className="mt-3 text-ink-soft dark:text-gray-200 space-y-2">
        {Array.isArray(description) ? (
          <ul className="list-disc list-inside space-y-1 marker:text-blue-500 dark:marker:text-blue-400">
            {description.map((point, idx) => (
              <li key={idx} className="leading-relaxed">
                {point}
              </li>
            ))}
          </ul>
        ) : (
          <p className="whitespace-pre-line">{description}</p>
        )}
      </div>

      {/* Skills */}
      <div className="mt-4 flex flex-wrap gap-2">
        {skills.map((skill, idx) => (
          <span
            key={idx}
            className="px-3 py-1 bg-violet-100 dark:bg-blue-800 text-violet-700 dark:text-blue-200 rounded-full text-sm"
          >
            {skill}
          </span>
        ))}
      </div>

      {/* Certificate link */}
      {certificate && (
        <a
          href={certificate}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block mt-4 px-4 py-2 bg-gradient-to-r from-violet-600 to-fuchsia-500 text-white rounded-xl dark:rounded-lg shadow-lg shadow-violet-400/40 dark:shadow hover:brightness-110 dark:hover:brightness-100 dark:bg-none dark:bg-blue-600 dark:hover:bg-blue-700 transition"
        >
          View Certificate
        </a>
      )}
    </div>
  );
}
