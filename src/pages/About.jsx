import React from 'react';

function About() {
  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <div className="mb-12">
        <h1 className="text-4xl sm:text-5xl font-bold text-white mb-6 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-600">
          À propos de moi
        </h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        {/* Texte */}
        <div className="space-y-6">
          <p className="text-gray-300 text-lg leading-relaxed">
            Je suis un développeur Full Stack passionné par la création d'applications web modernes et performantes. Avec plusieurs années d'expérience, je maîtrise les dernières technologies du web.
          </p>

          <p className="text-gray-300 text-lg leading-relaxed">
            Mon objectif est de transformer des idées en solutions digitales innovantes, en mettant l'accent sur la qualité du code, l'expérience utilisateur et les performances.
          </p>

          <div>
            <h3 className="text-2xl font-bold text-white mb-4">Compétences techniques</h3>
            <div className="grid grid-cols-2 gap-3">
              {[
                'React & Next.js',
                'Node.js & Express',
                'TypeScript',
                'Django',
                'MongoDB & PostgreSQL',
                'Tailwind CSS',
                'REST APIs',
                'Git & GitHub',
                'Docker'
              ].map((skill) => (
                <div key={skill} className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full"></div>
                  <span className="text-gray-300">{skill}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Image */}
        <div className="flex justify-center">
          <div className="w-80 h-80 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl opacity-20 blur-xl"></div>
        </div>
      </div>
    </section>
  );
}

export default About;