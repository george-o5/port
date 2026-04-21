import ExperienceTimeline from '@/components/organisms/ExperienceTimeline';

export default function ExperiencePage() {
  return (
    <div className="min-h-screen bg-[#1a1a1a] text-white py-20 px-6">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-5xl md:text-6xl font-serif mb-16 text-center" style={{ fontFamily: 'Playfair Display, serif' }}>
          Professional Path
        </h1>
        
        <ExperienceTimeline />

        <div className="mt-20 text-center">
          <div className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-blue-500/30 rounded-full">
            <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            <span className="text-sm text-gray-300">
              Looking for 2026 Full-time/Internship roles
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
