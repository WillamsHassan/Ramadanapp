import jsPDF from 'jspdf';
import QRCode from 'qrcode';
import html2canvas from 'html2canvas';

export const generatePDF = async (guest) => {
    try {
        // Créer un élément temporaire
        const element = document.createElement('div');
        element.style.position = 'absolute';
        element.style.left = '-9999px';
        element.style.width = '800px';
        element.style.height = '1000px';
        element.style.background = 'linear-gradient(135deg, #198754 0%, #2d5a3d 100%)';
        element.style.padding = '60px 40px';
        element.style.display = 'flex';
        element.style.flexDirection = 'column';
        element.style.justifyContent = 'space-between';
        element.style.alignItems = 'center';
        element.style.textAlign = 'center';
        element.style.color = 'white';
        element.style.fontFamily = "'Poppins', sans-serif";

        // HEADER
        const header = document.createElement('div');
        header.innerHTML = `
            <h1 style="font-size: 3.5rem; color: #d4af37; font-weight: 900; margin: 0;">
                🌙 Eid Moubarak 🌙
            </h1>
            <h2 style="font-size: 1.8rem; font-weight: 300; margin: 10px 0;">
                La Team Paya vous souhaite la bienvenue
            </h2>
            <div style="width: 100px; height: 3px; background: #d4af37; margin: 20px auto;"></div>
        `;
        element.appendChild(header);

        // INFOS INVITÉ
        const guestSection = document.createElement('div');
        guestSection.innerHTML = `
            <div style="padding: 2rem; background: #198754; border-radius: 15px; width: 100%;">
                <h3 style="color: #f4e4b8;">Invité Spécial</h3>
                <div style="font-size: 2.5rem; color: #d4af37; font-weight: bold;">
                    ${guest.fullName}
                </div>
                <div style="margin-top: 15px; padding: 10px 20px; border-radius: 50px;
                    ${guest.status === 'vip'
                        ? 'background: gold; color: black;'
                        : 'border: 2px solid white; color: white;'}
                ">
                    ${guest.status === 'vip' ? '⭐ VIP ⭐' : 'CLASSIC'}
                </div>
            </div>
        `;
        element.appendChild(guestSection);

        // QR CODE
        const qrContainer = document.createElement('div');
        qrContainer.style.marginTop = '20px';
        qrContainer.style.padding = '20px';
        qrContainer.style.background = 'white';
        qrContainer.style.borderRadius = '15px';

        const qrValue = JSON.stringify({
            id: guest.id,
            name: guest.fullName,
            status: guest.status,
            date: new Date().toLocaleDateString('fr-FR')
        });

        // ✅ génération QR correcte
        const qrCode = await QRCode.toDataURL(qrValue);

        const qrImg = document.createElement('img');
        qrImg.src = qrCode;
        qrImg.style.width = '200px';

        qrContainer.appendChild(qrImg);

        const label = document.createElement('p');
        label.style.color = 'black';
        label.textContent = 'Scan pour vérifier';
        qrContainer.appendChild(label);

        element.appendChild(qrContainer);

        // FOOTER
        const footer = document.createElement('div');
        footer.style.marginTop = '20px';
        footer.textContent = new Date().toLocaleDateString('fr-FR');
        element.appendChild(footer);

        document.body.appendChild(element);

        // CONVERTIR EN IMAGE
        const canvas = await html2canvas(element, {
            scale: 2,
            useCORS: true
        });

        document.body.removeChild(element);

        // PDF
        const pdf = new jsPDF({
            orientation: 'portrait',
            unit: 'px',
            format: [800, 1000]
        });

        const imgData = canvas.toDataURL('image/png');
        pdf.addImage(imgData, 'PNG', 0, 0, 800, 1000);

        // DOWNLOAD
        pdf.save(`invitation_${guest.fullName.replace(/\s+/g, '_')}.pdf`);

    } catch (error) {
        console.error(error);
        alert('Erreur génération PDF');
    }
};