type SectionProps = {
  id?: string;
  className?: string;
  children: React.ReactNode;
};

export function Section({ id, className = "", children }: SectionProps) {
  return (
    <section
      id={id}
      className={`section mx-auto w-full max-w-[1100px] scroll-mt-24 px-6 py-20 sm:py-28 ${className}`}
    >
      {children}
    </section>
  );
}
