import ProjectGrid from '@/components/organisms/ProjectGrid';

export default function ProjectsPage() {
  return (
    <main className="min-h-screen pt-24 pb-16">
      <div className="max-w-5xl mx-auto px-6">
        <h1 className="text-5xl md:text-6xl font-serif text-white mb-12 text-center">
          Selected Work
        </h1>
        <ProjectGrid />
      </div>
    </main>
  );
}
