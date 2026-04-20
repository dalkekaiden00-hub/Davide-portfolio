interface SectionWrapperProps {
  children: React.ReactNode;
  id: string;
  className?: string;
}

export default function SectionWrapper({
  children,
  id,
  className = "",
}: SectionWrapperProps) {
  return (
    <section
      id={id}
      className={`relative min-h-screen flex items-center justify-center px-6 py-24 md:px-12 lg:px-24 ${className}`}
    >
      <div className="w-full max-w-5xl">{children}</div>
    </section>
  );
}
