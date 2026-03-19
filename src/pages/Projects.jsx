import React from 'react';
import ProjectCard from '../components/ProjectCard.jsx';
import projet from '../assets/projet.png';
import auto from '../assets/auto-d.jpg';
import materiel from '../assets/materiel.jpg';
import socialr from '../assets/socialr.jpg';
import supermarche from '../assets/supermarché.jpg';
import service from '../assets/service.png'

function Projects() {
  const projects = [
    {
      id: 1,
      title: 'Gestion_Project Platform',
      description: 'Plateforme Gestion de project.',
      tags: ['React', 'Node.js', 'MongoDB'],
      image: projet,
      link:'#'
    },
    {
      id: 2,
      title: 'Plateforme de prestationtion de service',
      description: 'Plateforme de prestation de service avec mode de paiement.',
      tags: ['React', 'Nodejs', 'Stripe'],
      image: service,
      link:'#'
    },
    {
      id: 3,
      title: 'Application de gestion du matériel informatique',
      description: 'Gestion des entrées/Sorties, ainsi que les matériaux défextueux.',
      tags: ['Python tkinter', 'Mysql'],
      image: materiel,
      link:'#'
    },
    {
      id: 4,
      title: 'Chat Application',
      description: 'Application de chat en temps réel avec notifications et groupes.',
      tags: ['Node.js', 'Socket.io', 'MongoDB', 'React'],
      image: socialr,
      link:'#'
    },
    {
      id: 5,
      title: 'Gestion des Opéerations dans un supermarché',
      description: 'Application de gestions des opérations dans un Super-Marché(Achat, vente, caisse etc..).',
      tags: ['Python tkinter', 'SQLlite'],
      image: supermarche,
      link:'#'
    },
    {
      id: 6,
      title: 'Application de gestion des opérations Auto-Ecole',
      description: 'Gestion des opérations dans une Auto-école(Paiement-Formation).',
      tags: ['Java', 'Mysql'],
      image: auto,
      link:'#'
    }
  ];

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <div className="mb-16">
        <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-600">
          Mes Projets
        </h1>
        <p className="text-gray-400 text-lg">Découvrez mes réalisations et projets récents</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project) => (
          <ProjectCard
            key={project.id}
            image={project.image}
            title={project.title}
            description={project.description}
            tags={project.tags}
            link={project.link}
          />
        ))}
      </div>
    </section>
  );
}

export default Projects;