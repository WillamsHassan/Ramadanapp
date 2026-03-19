import React from 'react';
import { generatePDF } from '../services/pdfGenerator';
import '../styles/dashboard.css';

function GuestList({ guests, onSelectGuest, onDeleteGuest, selectedGuest }) {
    const stats = {
        total: guests.length,
        vip: guests.filter(g => g.status === 'vip').length,
        classic: guests.filter(g => g.status === 'classic').length
    };

    const handleDownload = async (guest) => {
        await generatePDF(guest);
    };

    return (
        <div className="dashboard-container">
            {/* Stats */}
            <div className="stats-grid">
                <div className="stat-card">
                    <h3>{stats.total}</h3>
                    <p>Invités Total</p>
                </div>
                <div className="stat-card">
                    <h3>⭐ {stats.vip}</h3>
                    <p>VIP</p>
                </div>
                <div className="stat-card">
                    <h3>{stats.classic}</h3>
                    <p>Classic</p>
                </div>
            </div>

            {/* Header */}
            <div className="dashboard-header">
                <h2>📋 Liste des Invités</h2>
                <span style={{ color: '#666' }}>
                    {guests.length} invité{guests.length !== 1 ? 's' : ''}
                </span>
            </div>

            {/* Table */}
            {guests.length === 0 ? (
                <div className="empty-state">
                    <div className="empty-state-icon">📭</div>
                    <h3>Aucun invité pour le moment</h3>
                    <p>Commencez par ajouter des invités ci-dessus</p>
                </div>
            ) : (
                <div className="guests-table-wrapper">
                    <table className="guests-table">
                        <thead>
                            <tr>
                                <th>Nom</th>
                                <th>Email</th>
                                <th>Statut</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {guests.map((guest) => (
                                <tr key={guest.id} style={{
                                    background: selectedGuest?.id === guest.id ? '#f0f8ff' : 'transparent'
                                }}>
                                    <td 
                                        onClick={() => onSelectGuest(guest)}
                                        style={{ cursor: 'pointer', fontWeight: '600' }}
                                    >
                                        {guest.fullName}
                                    </td>
                                    <td>{guest.email || '-'}</td>
                                    <td>
                                        <span className={`table-status-badge ${guest.status}`}>
                                            {guest.status === 'vip' ? '⭐ VIP' : 'Classic'}
                                        </span>
                                    </td>
                                    <td>
                                        <div className="table-actions">
                                            <button 
                                                className="action-btn download"
                                                onClick={() => handleDownload(guest)}
                                                title="Télécharger le PDF"
                                            >
                                                📥 PDF
                                            </button>
                                            <button 
                                                className="action-btn delete"
                                                onClick={() => {
                                                    if (window.confirm(`Supprimer ${guest.fullName} ?`)) {
                                                        onDeleteGuest(guest.id);
                                                    }
                                                }}
                                                title="Supprimer"
                                            >
                                                🗑️ Supprimer
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}

export default GuestList;