import React, { useState } from 'react';
import '../styles/form.css';

function GuestForm({ onAddGuest }) {
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        status: 'classic'
    });

    const [message, setMessage] = useState('');

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!formData.firstName.trim() || !formData.lastName.trim()) {
            setMessage({ type: 'error', text: 'Veuillez remplir tous les champs !' });
            setTimeout(() => setMessage(''), 3000);
            return;
        }

        const guest = {
            id: Date.now(),
            ...formData,
            fullName: `${formData.firstName} ${formData.lastName}`
        };

        onAddGuest(guest);
        setMessage({ 
            type: 'success', 
            text: `✓ ${guest.fullName} ajouté(e) avec succès !` 
        });

        setFormData({
            firstName: '',
            lastName: '',
            email: '',
            status: 'classic'
        });

        setTimeout(() => setMessage(''), 3000);
    };

    return (
        <div className="guest-form-container">
            <h2>👥 Ajouter un Invité</h2>

            {message && (
                <div className={`${message.type}-message`}>
                    {message.text}
                </div>
            )}

            <form onSubmit={handleSubmit}>
                <div className="form-grid">
                    <div className="form-group">
                        <label>Prénom *</label>
                        <input
                            type="text"
                            name="firstName"
                            value={formData.firstName}
                            onChange={handleChange}
                            placeholder="Ex: Ahmed"
                        />
                    </div>

                    <div className="form-group">
                        <label>Nom *</label>
                        <input
                            type="text"
                            name="lastName"
                            value={formData.lastName}
                            onChange={handleChange}
                            placeholder="Ex: Mazen"
                        />
                    </div>

                    <div className="form-group">
                        <label>Email</label>
                        <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="exemple@email.com"
                        />
                    </div>

                    <div className="form-group">
                        <label>Statut</label>
                        <div className="status-group">
                            <label className="status-option">
                                <input
                                    type="radio"
                                    name="status"
                                    value="classic"
                                    checked={formData.status === 'classic'}
                                    onChange={handleChange}
                                />
                                <span>Classic</span>
                            </label>
                            <label className="status-option">
                                <input
                                    type="radio"
                                    name="status"
                                    value="vip"
                                    checked={formData.status === 'vip'}
                                    onChange={handleChange}
                                />
                                <span>VIP ⭐</span>
                            </label>
                        </div>
                    </div>
                </div>

                <div className="form-actions">
                    <button type="submit" className="btn btn-primary">
                        ➕ Ajouter l'Invité
                    </button>
                    <button 
                        type="reset" 
                        className="btn btn-secondary"
                        onClick={() => setFormData({ firstName: '', lastName: '', email: '', status: 'classic' })}
                    >
                        🔄 Réinitialiser
                    </button>
                </div>
            </form>
        </div>
    );
}

export default GuestForm;