const bilder = [
    { rahmen: 'loopiss', bild: 'ISSES', drehung: '7.25deg' },
    { rahmen: 'loopabc', bild: 'ABC', drehung: '31.95deg' },
    { rahmen: 'looplondon', bild: 'London', drehung: '11.77deg' },
    { rahmen: 'loopmusik', bild: 'Musik', drehung: '11.23deg' },
    { rahmen: 'loopparis', bild: 'Paris', drehung: '25.25deg' },
    { rahmen: 'loopprepress', bild: 'Prepress', drehung: '-47.84deg' },
    { rahmen: 'loopvorprojekt', bild: 'vorprojekt', drehung: '-9.94deg' },
    { rahmen: 'loopzeit', bild: 'Zeit', drehung: '-20deg' },
    { rahmen: 'loopboni', bild: 'boni', drehung: '-9.94deg' }
].map((eintrag) => {
    const rahmen = document.getElementById(eintrag.rahmen);
    const bild = document.getElementById(eintrag.bild);
    return {
        ...eintrag,
        rahmen,
        bild,
        x: rahmen ? parseFloat(getComputedStyle(rahmen).left) || 0 : 0,
        startY: rahmen ? parseFloat(getComputedStyle(rahmen).top) || 0 : 0
    };
}).filter((eintrag) => eintrag.rahmen && eintrag.bild);

const bewegung = 240; // Pixel pro Sekunde
const fokusAbstand = 150;
let letzterZeitpunkt = 0;
let mausBild = null;

for (const eintrag of bilder) {
    eintrag.rahmen.addEventListener('pointerenter', () => {
        mausBild = eintrag;
    });
    eintrag.rahmen.addEventListener('pointerleave', () => {
        if (mausBild === eintrag) mausBild = null;
    });
}

function animation(zeitpunkt) {
    if (!letzterZeitpunkt) letzterZeitpunkt = zeitpunkt;
    const delta = Math.min((zeitpunkt - letzterZeitpunkt) / 1000, 0.05);
    letzterZeitpunkt = zeitpunkt;

    const breite = window.innerWidth;
    const hoehe = window.innerHeight;
    const mitteX = breite / 2;
    const mitteY = hoehe / 2;
    const schleifenBreite = Math.max(5000, breite + 600);
    const angehaltenesBild = mausBild;

    if (!angehaltenesBild) {
        for (const eintrag of bilder) {
            eintrag.x += bewegung * delta;
            if (eintrag.x > breite + 250) eintrag.x -= schleifenBreite;
            eintrag.rahmen.style.left = `${eintrag.x}px`;
        }
    }

    // Das Bild, das gerade am nächsten an der Bildschirmmitte ist, wird groß.
    let fokus = angehaltenesBild;
    let kleinsterAbstand = fokusAbstand;
    if (!angehaltenesBild) {
        for (const eintrag of bilder) {
            const abstand = Math.abs(eintrag.x - mitteX);
            if (abstand < kleinsterAbstand) {
                kleinsterAbstand = abstand;
                fokus = eintrag;
            }
        }
    }

    for (const eintrag of bilder) {
        const istFokus = eintrag === fokus;
        eintrag.rahmen.classList.toggle('ist-fokus', istFokus);
        if (!angehaltenesBild) {
            eintrag.rahmen.style.top = `${istFokus ? mitteY : eintrag.startY}px`;
        }
        eintrag.bild.style.setProperty('--drehung', istFokus ? '0deg' : eintrag.drehung);
    }

    requestAnimationFrame(animation);
}

requestAnimationFrame(animation);
