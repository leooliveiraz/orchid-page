import type { ReactNode } from "react";

export default function Page({
  title,
  subtitle,
  section,
  children,
}: {
  title: string;
  subtitle?: string;
  section?: string;
  children: ReactNode;
}) {
  return (
    <section
      data-analytics-section={section ?? title.toLowerCase().replace(/\s+/g, "_")}
      className="pb-24 pt-32 sm:pt-36"
    >
      <div className="mx-auto w-full max-w-3xl px-5 sm:px-8">
        <h1 className="text-balance text-3xl font-bold tracking-[-0.02em] text-ink sm:text-[2.5rem] sm:leading-[1.1]">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-4 max-w-2xl text-pretty text-base leading-relaxed text-muted sm:text-lg">
            {subtitle}
          </p>
        )}
        <div className="mt-10 max-w-[68ch] text-[15px] leading-7 text-ink [&_a]:text-accent [&_a]:underline [&_a]:underline-offset-4 [&_a:hover]:text-accent-strong [&_code]:rounded-[4px] [&_code]:border [&_code]:border-line [&_code]:bg-surface-2 [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:font-mono [&_code]:text-[13px] [&_h2]:mt-10 [&_h2]:text-lg [&_h2]:font-bold [&_h2]:leading-snug [&_h2]:text-ink [&_li]:pl-1 [&_p]:mt-3 [&_section]:mt-10 [&_section>*:first-child]:mt-0 [&_strong]:font-medium [&_strong]:text-ink [&_ul]:mt-3 [&_ul]:list-disc [&_ul]:space-y-1.5 [&_ul]:pl-5 [&_ul]:marker:text-muted">
          {children}
        </div>
      </div>
    </section>
  );
}
