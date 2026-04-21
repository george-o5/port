export default function HomePage() {
  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Subtle background pattern */}
      <div className="absolute inset-0 bg-gradient-to-br from-bg-primary via-bg-secondary to-bg-primary opacity-50" />
      
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        {/* Hero Content */}
        <div className="space-y-8">
          <div className="space-y-4">
            <h1 className="text-6xl md:text-7xl lg:text-8xl font-extrabold tracking-tight">
              <span className="bg-gradient-to-r from-text-primary to-text-secondary bg-clip-text text-transparent">
                Kavin George
              </span>
            </h1>
            
            <p className="text-xl md:text-2xl text-text-secondary font-light max-w-2xl mx-auto">
              Aspiring Software Engineer | IT Undergraduate
            </p>
          </div>
          
          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <a
              href="/projects"
              className="px-6 py-3 bg-accent-primary hover:bg-accent-hover text-white font-medium rounded-lg transition-all hover:-translate-y-0.5 hover:shadow-lg"
            >
              View My Work
            </a>
            <a
              href="/contact"
              className="px-6 py-3 bg-transparent border border-border-primary hover:border-border-hover text-text-primary font-medium rounded-lg transition-all hover:-translate-y-0.5"
            >
              Connect
            </a>
            <a
              href="/resume.pdf"
              className="px-6 py-3 bg-transparent border border-border-primary hover:border-border-hover text-text-primary font-medium rounded-lg transition-all hover:-translate-y-0.5"
            >
              Resume
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
