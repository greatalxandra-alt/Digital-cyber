tailwind.config = {
    darkMode: "class",
    theme: {
        extend: {
            "colors": {
                "on-secondary-fixed": "#002020",
                "background": "#131313",
                "on-surface": "#e2e2e2",
                "surface-container": "#1f1f1f",
                "on-secondary": "#003737",
                "outline": "#84967e",
                "surface-variant": "#353535",
                "inverse-primary": "#006e16",
                "tertiary": "#fff7f9",
                "tertiary-fixed-dim": "#ffabf3",
                "on-primary": "#003907",
                "error": "#ffb4ab",
                "surface-container-high": "#2a2a2a",
                "on-tertiary-container": "#ad00ad",
                "on-secondary-container": "#007070",
                "on-tertiary": "#5b005b",
                "secondary": "#ffffff",
                "on-primary-fixed-variant": "#00530e",
                "secondary-fixed-dim": "#00dddd",
                "secondary-container": "#00fbfb",
                "surface-tint": "#00e639",
                "primary-container": "#00ff41",
                "outline-variant": "#3b4b37",
                "on-primary-fixed": "#002203",
                "surface-container-low": "#1b1b1b",
                "on-error": "#690005",
                "inverse-on-surface": "#303030",
                "primary-fixed-dim": "#00e639",
                "primary-fixed": "#72ff70",
                "on-tertiary-fixed-variant": "#810081",
                "on-primary-container": "#007117",
                "on-background": "#e2e2e2",
                "surface-dim": "#131313",
                "surface-bright": "#393939",
                "secondary-fixed": "#00fbfb",
                "tertiary-container": "#ffcef4",
                "on-tertiary-fixed": "#380038",
                "tertiary-fixed": "#ffd7f5",
                "surface-container-lowest": "#0e0e0e",
                "on-secondary-fixed-variant": "#004f4f",
                "inverse-surface": "#e2e2e2",
                "surface-container-highest": "#353535",
                "error-container": "#93000a",
                "surface": "#131313",
                "primary": "#ebffe2",
                "on-surface-variant": "#b9ccb2",
                "on-error-container": "#ffdad6"
            },
            "borderRadius": {
                "DEFAULT": "0px",
                "lg": "0px",
                "xl": "0px",
                "full": "0px"
            },
            "fontFamily": {
                "headline": ["Space Grotesk"],
                "body": ["Space Grotesk"],
                "label": ["Space Grotesk"]
            }
        }
    }
}


document.addEventListener('DOMContentLoaded', () => {
    const btnConfirm = document.getElementById('btn-confirm');
    const btnDecline = document.getElementById('btn-decline');
    
    // tempat ganti no wa tujuan
    const phoneNumber = "6281357873566"; 
    
    if (btnConfirm) {
        btnConfirm.addEventListener('click', () => {
 
            btnConfirm.innerText = "[ ENCRYPTING_DATA... ]";
            
            setTimeout(() => {
                btnConfirm.innerText = "[ ROUTING_TO_COMMS ]";
                
                setTimeout(() => {
                    btnConfirm.innerText = "[ CONFIRM_PRESENCE ]";
                    
                    const message = "SYS.LOG: RSVP_CONFIRMED.\n\nSaya mengonfirmasi kehadiran untuk Neural Bond Ceremony Alex & Elara.\n\nNama:\nJumlah Kehadiran:";
                    const waUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
                    window.open(waUrl, '_blank');
                }, 800);
            }, 800);
        });
    }

    if (btnDecline) {
        btnDecline.addEventListener('click', () => {
        
            btnDecline.innerText = "[ CONNECTION_TERMINATED ]";
            
            
            btnDecline.style.borderColor = "#ffb4ab";
            btnDecline.style.color = "#ffb4ab";
            btnDecline.style.backgroundColor = "transparent";
            
            setTimeout(() => {
                btnDecline.innerText = "[ DECLINE_REQUEST ]"; 
                btnDecline.style.borderColor = "";
                btnDecline.style.color = "";
                btnDecline.style.backgroundColor = "";
                
                const message = "SYS.LOG: RSVP_DECLINED.\n\nMaaf, saya tidak dapat menghadiri acara Neural Bond Ceremony Alex & Elara karena [Tulis Alasan].\n\nSelamat untuk Alex & Elara!";
                const waUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
                window.open(waUrl, '_blank');
            }, 1000);
        });
    }
});