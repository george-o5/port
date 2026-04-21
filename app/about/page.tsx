export default function AboutPage() {
  return (
    <div className="min-h-screen py-20 px-6">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-5xl font-bold mb-8">About</h1>
        <div className="space-y-6 text-text-secondary">
          <p>
            I am an Information Technology undergraduate with a strong interest in building practical, real-world software systems. Through academic projects, internships, and hands-on experimentation, I have worked across full-stack web development, data analysis, and blockchain-based applications. My experience includes designing RESTful API-driven applications, applying object-oriented principles, and integrating frontend interfaces with backend services and smart contracts.
          </p>
          
          <p>
            I aim to grow into a software engineer who can design reliable, scalable solutions that solve meaningful problems. I am particularly interested in backend systems, application architecture, and data-driven development, while continuing to strengthen my foundations in algorithms, system design, and modern web technologies. I value clean engineering practices, continuous learning, and building systems that balance technical correctness with real-world usability.
          </p>
        </div>
        
        <div className="mt-16">
          <h2 className="text-3xl font-semibold mb-8">Skills</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-bg-secondary border border-border-primary rounded-xl p-6">
              <h3 className="text-xl font-semibold mb-4">Programming Languages</h3>
              <div className="flex flex-wrap gap-2">
                {['Java', 'JavaScript', 'Python', 'SQL'].map((skill) => (
                  <span key={skill} className="px-3 py-1 bg-bg-tertiary border border-border-primary rounded-full text-sm text-text-secondary">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
            
            <div className="bg-bg-secondary border border-border-primary rounded-xl p-6">
              <h3 className="text-xl font-semibold mb-4">Web & Frameworks</h3>
              <div className="flex flex-wrap gap-2">
                {['HTML', 'CSS', 'React', 'Node.js', 'Express.js'].map((skill) => (
                  <span key={skill} className="px-3 py-1 bg-bg-tertiary border border-border-primary rounded-full text-sm text-text-secondary">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
            
            <div className="bg-bg-secondary border border-border-primary rounded-xl p-6">
              <h3 className="text-xl font-semibold mb-4">Databases & Tools</h3>
              <div className="flex flex-wrap gap-2">
                {['MySQL', 'MongoDB', 'Git', 'GitHub'].map((skill) => (
                  <span key={skill} className="px-3 py-1 bg-bg-tertiary border border-border-primary rounded-full text-sm text-text-secondary">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
            
            <div className="bg-bg-secondary border border-border-primary rounded-xl p-6">
              <h3 className="text-xl font-semibold mb-4">Concepts</h3>
              <div className="flex flex-wrap gap-2">
                {['Object-Oriented Programming (OOPS)', 'Object-Oriented Software Engineering (OOSE)', 'REST APIs', 'CRUD Operations'].map((skill) => (
                  <span key={skill} className="px-3 py-1 bg-bg-tertiary border border-border-primary rounded-full text-sm text-text-secondary">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
