import React, { useState, useEffect } from 'react';
import GuestForm from '../components/GuestForm';
import GuestList from '../components/GuestList';
import InvitationPreview from '../components/InvitationPreview';
import '../styles/global.css';

function Home() {
    const [guests, setGuests] = useState(() => {
        const saved = localStorage.getItem('guests');
        return saved ? JSON.parse(saved) : [];
    });

    const [selectedGuest, setSelectedGuest] = useState(null);

    useEffect(() => {
        localStorage.setItem('guests', JSON.stringify(guests));
    }, [guests]);

    const handleAddGuest = (guest) => {
        setGuests(prev => [...prev, guest]);
        setSelectedGuest(guest);
    };

    const handleDeleteGuest = (id) => {
        setGuests(prev => prev.filter(g => g.id !== id));
        if (selectedGuest?.id === id) {
            setSelectedGuest(null);
        }
    };

    return (
        <div style={{ minHeight: '100vh', paddingBottom: '3rem' }}>
            <div className="container">
                {/* Section Formulaire et Liste */}
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr',
                    gap: '2rem',
                    marginBottom: '3rem',
                    alignItems: 'start'
                }}>
                    <GuestForm onAddGuest={handleAddGuest} />
                    <GuestList 
                        guests={guests}
                        onSelectGuest={setSelectedGuest}
                        onDeleteGuest={handleDeleteGuest}
                        selectedGuest={selectedGuest}
                    />
                </div>

                {/* Preview Invitation */}
                {selectedGuest && (
                    <div style={{ marginBottom: '3rem' }}>
                        <h2 style={{
                            color: 'white',
                            textAlign: 'center',
                            marginBottom: '2rem',
                            fontSize: '1.8rem'
                        }}>
                            👁️ Aperçu de l'Invitation
                        </h2>
                        <InvitationPreview guest={selectedGuest} />
                    </div>
                )}
            </div>

            {/* Responsive */}
            <style>{`
                @media (max-width: 1200px) {
                    div[style*="gridTemplateColumns"] {
                        grid-template-columns: 1fr !important;
                    }
                }
            `}</style>
        </div>
    );
}

export default Home;