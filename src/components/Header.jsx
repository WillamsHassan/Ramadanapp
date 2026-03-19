import React from 'react';

function Header() {
    return (
        <header style={{
            background: '#198754',
            color: 'white',
            padding: '2rem 0',
            textAlign: 'center',
            borderBottom: '3px solid var(--accent-color)',
            marginBottom: '3rem'
        }}>
            <div className="container">
                <h1 style={{
                    fontSize: '2.5rem',
                    marginBottom: '0.5rem',
                    color: 'var(--accent-color)',
                    textShadow: '2px 2px 4px rgba(0, 0, 0, 0.3)'
                }}>
                    🌙 Eid Moubarak 🌙
                </h1>
                <p style={{
                    fontSize: '1.2rem',
                    color: 'rgba(255, 255, 255, 0.9)',
                    letterSpacing: '1px'
                }}>
                    Gestionnaire d'Invitations - The Team Paya
                </p>
            </div>
        </header>
    );
}

export default Header;