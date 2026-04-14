interface PageHeaderProps {
  title: string;
  subtitle: string;
}

export default function PageHeader({ title, subtitle }: PageHeaderProps) {
  return (
    <div className="pt-32 pb-16 bg-gradient-to-b from-primary to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="text-5xl font-light tracking-tight text-accent mb-4">{title}</h1>
        <p className="text-lg text-accent/60 font-light max-w-2xl mx-auto">{subtitle}</p>
      </div>
    </div>
  );
}
