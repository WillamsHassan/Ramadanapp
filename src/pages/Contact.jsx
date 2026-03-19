import React, { useState } from 'react';

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form data:', formData);
    // Intègre ici ta logique d'envoi d'email
    alert('Message envoyé ! Je vous répondrai bientôt.');
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <div className="mb-12">
        <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-600">
          Contactez-moi
        </h1>
        <p className="text-gray-400 text-lg">Vous avez un projet ? N'hésitez pas à me contacter !</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
        {[
          { icon: '📧', title: 'Email', value: 'williamshassan@gmailcom' },
          { icon: '📱', title: 'Téléphone', value: '+237698554821' },
          { icon: '📍', title: 'Localisation', value: 'Sakarya, Turkey' }
        ].map((item, index) => (
          <div key={index} className="bg-gray-800 bg-opacity-40 rounded-lg p-6 border border-gray-700 text-center">
            <div className="text-4xl mb-4">{item.icon}</div>
            <h3 className="text-white font-bold mb-2">{item.title}</h3>
            <p className="text-gray-400">{item.value}</p>
          </div>
        ))}
      </div>

      {/* Formulaire */}
      <form onSubmit={handleSubmit} className="bg-gray-800 bg-opacity-40 rounded-lg p-8 border border-gray-700">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <input
            type="text"
            name="name"
            placeholder="Votre nom"
            value={formData.name}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 bg-gray-900 bg-opacity-50 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 transition-colors"
          />
          <input
            type="email"
            name="email"
            placeholder="Votre email"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 bg-gray-900 bg-opacity-50 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 transition-colors"
          />
        </div>

        <input
          type="text"
          name="subject"
          placeholder="Sujet"
          value={formData.subject}
          onChange={handleChange}
          required
          className="w-full px-4 py-3 bg-gray-900 bg-opacity-50 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 transition-colors mb-6"
        />

        <textarea
          name="message"
          placeholder="Votre message..."
          value={formData.message}
          onChange={handleChange}
          required
          rows="6"
          className="w-full px-4 py-3 bg-gray-900 bg-opacity-50 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 transition-colors mb-6 resize-none"
        ></textarea>

        <button
          type="submit"
          className="w-full px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold rounded-lg hover:shadow-lg hover:shadow-blue-500/50 transition-all duration-300 transform hover:scale-105"
        >
          Envoyer le message
        </button>
      </form>
    </section>
  );
}

export default Contact;