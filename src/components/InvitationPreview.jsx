import { QRCodeCanvas } from "qrcode.react"; 
import { generatePDF } from '../services/pdfGenerator';
import '../styles/invitation.css';

function InvitationPreview({ guest }) {

    if (!guest) {
        return (
            <div className="card" style={{ textAlign: 'center', padding: '3rem' }}>
                <p style={{ fontSize: '1.1rem', color: '#999' }}>
                    Sélectionnez un invité pour voir son invitation
                </p>
            </div>
        );
    }

    const handleDownloadPDF = async () => {
        await generatePDF(guest);
    };

    const qrValue = JSON.stringify({
        id: guest.id,
        name: guest.fullName,
        status: guest.status,
        date: new Date().toLocaleDateString('fr-FR')
    });

    return (
        <div style={{ animation: 'fadeIn 0.6s ease' }}>

            <div 
                id="invitation-print"
                className="invitation-pdf"
                style={{ margin: '0 auto', display: 'flex', flexDirection: 'column' }}
            >

                {/* HEADER */}
                <div className="invitation-header">
                    <h1>🌙 Eid Moubarak 🌙</h1>
                    <h2>La Team Paya<br/>vous souhaite la<br/>Bienvenue</h2>
                    <div className="divider"></div>
                </div>

                {/* INFOS INVITÉ */}
                <div className="invitation-guest">
                    <h3>Invité Spécial</h3>
                    <div className="guest-name">{guest.fullName}</div>

                    <div className={`guest-status ${guest.status}`}>
                        {guest.status === 'vip' ? '⭐ VIP ⭐' : 'CLASSIC'}
                    </div>
                </div>

                {/* ✅ QR CODE CORRIGÉ */}
                <div className="invitation-qr">
                    <QRCodeCanvas
                        value={qrValue}
                        size={200}
                        level="H"
                        includeMargin={true}
                        fgColor="#1a472a"
                        bgColor="#ffffff"
                    />
                    <div className="qr-label">Scan pour Vérifier</div>
                </div>

                {/* FOOTER */}
                <div className="invitation-footer">
                    Date: {new Date().toLocaleDateString('fr-FR', { 
                        year: 'numeric', 
                        month: 'long', 
                        day: 'numeric' 
                    })}
                </div>
            </div>

            {/* DOWNLOAD */}
            <div className="download-section">
                <button 
                    onClick={handleDownloadPDF}
                    className="btn btn-primary"
                    style={{ fontSize: '1.1rem', padding: '15px 35px' }}
                >
                    📥 Télécharger PDF
                </button>

                <button 
                    onClick={() => window.print()}
                    className="btn btn-secondary"
                    style={{ fontSize: '1.1rem', padding: '15px 35px', marginLeft: '1rem' }}
                >
                    🖨️ Imprimer
                </button>
            </div>
        </div>
    );
}

export default InvitationPreview;