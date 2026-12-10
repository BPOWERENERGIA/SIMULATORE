const DB_PRICES = {
    pun: {
        '01': { mono: 0.13266, f1: 0.15126, f2: 0.13741, f3: 0.11829 },
        '02': { mono: 0.11441, f1: 0.12228, f2: 0.11984, f3: 0.10530 },
        '03': { mono: 0.14340, f1: 0.14302, f2: 0.15391, f3: 0.13809 },
        '04': { mono: 0.11947, f1: 0.11114, f2: 0.13826, f3: 0.11663 },
        '05': { mono: 0.11935, f1: 0.10717, f2: 0.13144, f3: 0.12081 },
        '06': { mono: 0.13251, f1: 0.12576, f2: 0.15170, f3: 0.12724 },
        '07': { mono: 0.15704, f1: 0.15420, f2: 0.16938, f3: 0.15226 },
        '08': { mono: 0.18000, f1: 0.17452, f2: 0.20435, f3: 0.17172 },
        '09': { mono: 0.20754, f1: 0.20635, f2: 0.22758, f3: 0.19702 },
        '10': { mono: 0.23082, f1: 0.23339, f2: 0.25214, f3: 0.21588 },
        '11': { mono: 0.248850, f1: 0.274270, f2: 0.259160, f3: 0.225050 }
    },
    psv: {
        '01': 0.40423,
        '02': 0.37723,
        '03': 0.55834,
        '04': 0.49312,
        '05': 0.50240,
        '06': 0.50518,
        '07': 0.60692,
        '08': 0.68689,
        '09': 0.84364,
        '10': 0.94584,
        '11': 0.964699
    }
};

// Nota: tutti i prezzi fissi e gli spread su PUN/PSV sono già comprensivi delle perdite di rete.
const OFFERTE_LUCE = [
    // Residenziali (Domestico BT)
    {
        id: 'dedicataBenext',
        label: 'DEDICATA BENEXT (VARIABILE)',
        segment: 'consumer',
        mode: 'spread',
        spread: { BT: 0.01650 },
        pcv: 10.00
    },
    {
        id: 'beSmileDomestico',
        label: 'BE SMILE Domestico - SMIL1126 (VARIABILE)',
        segment: 'consumer',
        mode: 'spread',
        spread: { BT: 0.02200 },
        pcv: 10.00
    },
    {
        id: 'fastDomestico',
        label: 'FAST - BFAMFAST1126 (VARIABILE)',
        segment: 'consumer',
        mode: 'spread',
        spread: { BT: 0.03300 },
        pcv: 11.90
    },
    {
        id: 'casaProtetta',
        label: 'CASA PROTETTA - CASAPROTETTA (VARIABILE)',
        segment: 'consumer',
        mode: 'spread',
        spread: { BT: 0.03300 },
        pcv: 11.90
    },
    {
        id: 'portaAmico',
        label: 'PORTA AMICO - PORTAUNAMICO (VARIABILE)',
        segment: 'consumer',
        mode: 'spread',
        spread: { BT: 0.03300 },
        pcv: 11.90
    },
    {
        id: 'capFixFami',
        label: 'CAP FIX FAMI - CAPFIXTD1226 (FISSO)',
        segment: 'consumer',
        mode: 'fixed',
        fixedPrice: { BT: 0.19690 },
        pcv: 10.00
    },

    // Business (Altri Usi)
    {
        id: 'beRelaxFlex0625',
        label: 'Be Relax FLEX 06.25 (VARIABILE)',
        segment: 'business',
        mode: 'spread',
        tensions: ['BT', 'MT'],
        spread: { BT: 0.04440, MT: 0.04229 },
        pcv: 15.00
    },
    {
        id: 'beRelax2026',
        label: 'BE RELAX - BRELAX2026 (VARIABILE)',
        segment: 'business',
        mode: 'spread',
        tensions: ['BT', 'MT'],
        spread: { BT: 0.04455, MT: 0.04204 },
        pcv: 15.00
    },
    {
        id: 'beSmileBusiness',
        label: 'BE SMILE Business - SMIL1126 (VARIABILE)',
        segment: 'business',
        mode: 'spread',
        tensions: ['BT', 'MT'],
        spread: { BT: 0.03905, MT: 0.03685 },
        pcv: 15.00
    },
    {
        id: 'aziendaPro',
        label: 'AZIENDA PRO - AZIENDAPROTETTA (VARIABILE)',
        segment: 'business',
        mode: 'spread',
        tensions: ['BT'],
        spread: { BT: 0.04455 },
        pcv: 15.00
    },
    {
        id: 'beSmart',
        label: 'Be Smart (VARIABILE)',
        segment: 'business',
        mode: 'spread',
        tensions: ['BT', 'MT'],
        spread: { BT: 0.02620, MT: 0.02515 },
        pcv: 15.00
    },
    {
        id: 'beSmartMt',
        label: 'Be Smart per MT (VARIABILE)',
        segment: 'business',
        mode: 'spread',
        tensions: ['MT'],
        spread: { MT: 0.02515 },
        pcv: 15.00
    },
    {
        id: 'beSpecialNew',
        label: 'Be Special NEW >50.000 (VARIABILE)',
        segment: 'business',
        mode: 'spread',
        tensions: ['BT', 'MT'],
        spread: { BT: 0.01930, MT: 0.01849 },
        pcv: 15.00
    },
    {
        id: 'beStrongMt',
        label: 'Be STRONG PER MT (VARIABILE)',
        segment: 'business',
        mode: 'spread',
        tensions: ['MT'],
        spread: { MT: 0.01849 },
        pcv: 15.00
    },
    {
        id: 'beStrong80k',
        label: 'Be STRONG >80.000 Kwh/A (VARIABILE)',
        segment: 'business',
        mode: 'spread',
        tensions: ['BT', 'MT'],
        spread: { BT: 0.01930, MT: 0.01849 },
        pcv: 15.00
    },
    {
        id: 'beTop',
        label: 'BE TOP (VARIABILE)',
        segment: 'business',
        mode: 'spread',
        tensions: ['BT', 'MT'],
        spread: { BT: 0.03170, MT: 0.03034 },
        pcv: 15.00
    },
    {
        id: 'bpTiPremiaCap',
        label: 'BPTIPREMIA - Be FIX CAP (FISSO)',
        segment: 'business',
        mode: 'capFloor',
        tensions: ['BT'],
        capThreshold: 0.148,
        fixedPrice: { BT: 0.21780 },
        floorSpread: { BT: 0.01100 },
        pcv: 15.00
    },
    {
        id: 'capFixB2b36',
        label: 'CAP FIX B2B 36 Mesi - CAPFIXBUSINESS1 (FISSO)',
        segment: 'business',
        mode: 'capFloor',
        tensions: ['BT', 'MT'],
        capThreshold: 0.148,
        fixedPrice: { BT: 0.22595, MT: 0.22505 },
        floorSpread: { BT: 0.01100, MT: 0.01038 },
        pcv: 15.00
    },
    {
        id: 'capFixB2b24',
        label: 'CAP FIX B2B 24 Mesi - CAPFIXBUSINESS1 (FISSO)',
        segment: 'business',
        mode: 'capFloor',
        tensions: ['BT'],
        capThreshold: 0.148,
        fixedPrice: { BT: 0.23495 },
        floorSpread: { BT: 0.01100 },
        pcv: 15.00
    },

    // Condominio
    {
        id: 'condomini25',
        label: 'CONDOMINI - CONDOMINI25 (VARIABILE)',
        segment: 'condominio',
        mode: 'spread',
        tensions: ['BT'],
        spread: { BT: 0.02200 },
        pcv: 15.00
    }
];

const OFFERTE_GAS = [
    // Residenziale Gas
    {
        id: 'gasFamily26',
        label: 'GAS FAMILY 26 - ORGFAM26 (VARIABILE)',
        segment: 'consumer',
        spread: 0.180,
        pcv: 14.00
    },
    // Business Gas
    {
        id: 'gasTop26',
        label: 'GAS TOP 26 - BTOPGAS26 (VARIABILE)',
        segment: 'business',
        spread: 0.159,
        pcv: 15.00
    },
    {
        id: 'beStrongGas',
        label: 'BE STRONG GAS da 3500 smc - BESTRONG26 (VARIABILE)',
        segment: 'business',
        spread: 0.109,
        pcv: 15.00,
        minSmc: 3500
    },
    {
        id: 'gasRelax',
        label: 'Gas Relax - BRELAXGAS (VARIABILE)',
        segment: 'business',
        spread: 0.209,
        pcv: 15.00
    },
    // Condominio Gas
    {
        id: 'gasCondomini',
        label: 'Gas CONDOMINI - CONDOMINIGAS (VARIABILE)',
        segment: 'condominio',
        spread: 0.263,
        pcv: 15.00
    }
];

const months = [
    { v: '01', t: 'Gennaio 2026' },
    { v: '02', t: 'Febbraio 2026' },
    { v: '03', t: 'Marzo 2026' },
    { v: '04', t: 'Aprile 2026' },
    { v: '05', t: 'Maggio 2026' },
    { v: '06', t: 'Giugno 2026' },
    { v: '07', t: 'Luglio 2026' },
    { v: '08', t: 'Agosto 2026' },
    { v: '09', t: 'Settembre 2026' },
    { v: '10', t: 'Ottobre 2026' },
    { v: '11', t: 'Novembre 2026' }
];

function getLuceOfferById(id) {
    return OFFERTE_LUCE.find(o => o.id === id) || null;
}

function getGasOfferById(id) {
    return OFFERTE_GAS.find(o => o.id === id) || null;
}

function getEffectiveLuceUnitPrice(offer, tension, punValue) {
    if (!offer) return punValue + 0.02200;
    const t = offer.segment === 'consumer' ? 'BT' : tension;

    if (offer.mode === 'fixed') {
        return offer.fixedPrice[t] ?? offer.fixedPrice.BT;
    }

    if (offer.mode === 'capFloor') {
        const threshold = offer.capThreshold ?? 0.148;
        if (punValue < threshold) {
            const sp = offer.floorSpread[t] ?? offer.floorSpread.BT;
            return punValue + sp;
        }
        return offer.fixedPrice[t] ?? offer.fixedPrice.BT;
    }

    const sp = offer.spread[t] ?? offer.spread.BT ?? offer.spread.MT;
    return punValue + sp;
}

function toggleSections() {
    const u = document.getElementById('utilityType').value;
    const l = document.getElementById('tipoLettura').value;
    const fL = document.getElementById('freqLuce').value;
    const fG = document.getElementById('freqGas').value;
    const userType = document.getElementById('userType').value;

    document.getElementById('light-section').style.display = (u === 'light' || u === 'lightAndGas') ? 'block' : 'none';
    document.getElementById('gas-section').style.display = (u === 'gas' || u === 'lightAndGas') ? 'block' : 'none';

    const tensionCol = document.getElementById('tension-col');
    if (tensionCol) {
        tensionCol.style.display = (userType === 'business') ? 'block' : 'none';
    }

    const offersSection = document.getElementById('offers-section');
    if (offersSection) {
        offersSection.style.display = (u === 'light' || u === 'gas' || u === 'lightAndGas') ? 'block' : 'none';
    }

    if (document.getElementById('offer-light-row')) {
        document.getElementById('offer-light-row').style.display = (u === 'light' || u === 'lightAndGas') ? 'flex' : 'none';
    }
    if (document.getElementById('offer-gas-row')) {
        document.getElementById('offer-gas-row').style.display = (u === 'gas' || u === 'lightAndGas') ? 'flex' : 'none';
    }

    if (fL === '2' && (u === 'light' || u === 'lightAndGas')) {
        document.getElementById('light-mese2').classList.remove('hidden');
    } else {
        document.getElementById('light-mese2').classList.add('hidden');
    }

    if (fG === '2' && (u === 'gas' || u === 'lightAndGas')) {
        document.getElementById('gas-mese2').classList.remove('hidden');
    } else {
        document.getElementById('gas-mese2').classList.add('hidden');
    }

    if (l === 'fasce') {
        document.getElementById('div-fasce1').classList.remove('hidden');
        document.getElementById('div-mono1').classList.add('hidden');
        document.getElementById('div-fasce2').classList.remove('hidden');
        document.getElementById('div-mono2').classList.add('hidden');
    } else {
        document.getElementById('div-fasce1').classList.add('hidden');
        document.getElementById('div-mono1').classList.remove('hidden');
        document.getElementById('div-fasce2').classList.add('hidden');
        document.getElementById('div-mono2').classList.remove('hidden');
    }
}

function updateOffersDropdown() {
    const segment = document.getElementById('userType').value;
    const tension = segment === 'business' ? (document.getElementById('tensionType')?.value || 'BT') : 'BT';
    const annGas = parseFloat(document.getElementById('annuoGas')?.value) || 0;

    const sL = document.getElementById('selectedOfferLuce');
    const sG = document.getElementById('selectedOfferGas');

    if (sL) {
        const prevVal = sL.value;
        sL.innerHTML = '<option value="">-- Seleziona offerta Luce --</option>';

        OFFERTE_LUCE.filter(o => {
            if (o.segment !== segment) return false;
            if (segment === 'business' && Array.isArray(o.tensions)) {
                return o.tensions.includes(tension);
            }
            return true;
        }).forEach(o => {
            const opt = new Option(o.label, o.id);
            sL.add(opt);
        });

        if (Array.from(sL.options).some(opt => opt.value === prevVal)) {
            sL.value = prevVal;
        } else if (segment === 'condominio' && sL.options.length === 2) {
            sL.selectedIndex = 1;
        }
    }

    if (sG) {
        const prevValG = sG.value;
        sG.innerHTML = '<option value="">-- Seleziona offerta Gas --</option>';

        OFFERTE_GAS.filter(o => {
            if (o.segment !== segment) return false;
            if (o.minSmc && annGas < o.minSmc) return false;
            return true;
        }).forEach(o => {
            const opt = new Option(o.label, o.id);
            sG.add(opt);
        });

        if (Array.from(sG.options).some(opt => opt.value === prevValG)) {
            sG.value = prevValG;
        } else if (segment === 'condominio' && sG.options.length === 2) {
            sG.selectedIndex = 1;
        }
    }
}
document.addEventListener('DOMContentLoaded', () => {
    ['monthLuce1', 'monthLuce2', 'monthGas1', 'monthGas2'].forEach(id => {
        const el = document.getElementById(id);
        if (el) {
            months.forEach(m => el.add(new Option(m.t, m.v)));
            el.value = '11';
        }
    });

    ['utilityType', 'tipoLettura', 'freqLuce', 'freqGas'].forEach(id => {
        document.getElementById(id).addEventListener('change', toggleSections);
    });

    document.getElementById('userType').addEventListener('change', () => {
        toggleSections();
        updateOffersDropdown();
    });

    document.getElementById('tensionType').addEventListener('change', updateOffersDropdown);

    const annGasInput = document.getElementById('annuoGas');
    if (annGasInput) {
        annGasInput.addEventListener('input', updateOffersDropdown);
    }

    toggleSections();
    updateOffersDropdown();
});

document.getElementById('calculator-form').onsubmit = function(e) {
    e.preventDefault();

    const utente = document.getElementById('clientName').value.trim();
    const utility = document.getElementById('utilityType').value;
    const segment = document.getElementById('userType').value;
    const tension = segment === 'business' ? (document.getElementById('tensionType').value || 'BT') : 'BT';

    const oL = document.getElementById('selectedOfferLuce').value;
    const offerL = getLuceOfferById(oL);
    const nL = offerL ? offerL.label : 'Offerta Luce';

    const oG = document.getElementById('selectedOfferGas').value;
    const offerG = getGasOfferById(oG);
    const nG = offerG ? offerG.label : 'Offerta Gas';

    const oggi = new Date();
    const uG = new Date(oggi.getFullYear(), oggi.getMonth() + 1, 0);
    const dS = `${String(uG.getDate()).padStart(2, '0')}/${String(uG.getMonth() + 1).padStart(2, '0')}/${uG.getFullYear()}`;

    let totSave = 0;

    let rHtml = `
        <div id="report-box" style="padding:30px; border:3px solid #2e7d32; background:white; border-radius:10px; font-family:'Roboto',sans-serif;">
            <div style="text-align:center; border-bottom:2px solid #eee; padding-bottom:15px; margin-bottom:20px;">
                <h2 style="color:#2e7d32; margin-bottom:5px;">Simulazione di Risparmio</h2>
                <p style="font-size:1.2em; margin:5px 0;">Cliente: <strong>${utente}</strong></p>
                <p style="font-size:0.95em; color:#d32f2f;"><strong>Scadenza: ${dS}</strong></p>
            </div>
    `;

    function fRes(vM, vA, et, sA, sN, nO, fr) {
        const isR = vA <= 0;
        const col = isR ? '#1b5e20' : '#d32f2f';
        const bg = isR ? '#f1f8e9' : '#ffebee';
        const bCol = isR ? 'green' : 'red';
        const seg = isR ? '-' : '+';
        const lbl = isR ? 'Proiezione di Risparmio' : 'Proiezione di Differenza';
        const tP = (fr === 1) ? 'Mensile' : 'Bimestrale';

        return `
            <div style="margin-bottom: 20px; padding: 15px; border-left: 4px solid ${bCol}; background: ${bg}; border-radius: 0 5px 5px 0;">
                <p style="font-size:1.15em; margin: 5px 0; color: ${col}; text-transform: uppercase;"><strong>${et}</strong></p>
                <div style="font-size:0.95em; color: #444; margin-bottom: 10px;">
                    <p style="margin: 2px 0;">Attuale (${tP}): <strong>€ ${sA.toFixed(2)}</strong></p>
                    <p style="margin: 2px 0;">Con ${nO} (${tP}): <strong>€ ${sN.toFixed(2)}</strong></p>
                </div>
                <div style="border-top: 1px dotted #ccc; padding-top: 10px;">
                    <p style="margin: 3px 0; font-size: 1.05em;">${lbl} Mensile: <strong style="color:${bCol};">€ ${seg}${Math.abs(vM).toFixed(2)}</strong></p>
                    <p style="margin: 3px 0; font-size: 1.05em;">${lbl} Annuo: <strong style="color:${bCol};">€ ${seg}${Math.abs(vA).toFixed(2)}</strong></p>
                </div>
            </div>
        `;
    }

    if (utility === 'light' || utility === 'lightAndGas') {
        const fr = parseInt(document.getElementById('freqLuce').value, 10);
        const ann = parseFloat(document.getElementById('annuoLuce').value) || 0;
        const sP = parseFloat(document.getElementById('costMateriaLuce').value) || 0;
        const pP = parseFloat(document.getElementById('pcvAttualeLuce').value) || 0;
        const tL = document.getElementById('tipoLettura').value;

        const pcv = offerL ? offerL.pcv : 10.00;

        const f1M1 = parseFloat(document.getElementById('kWhF1_M1').value) || 0;
        const f2M1 = parseFloat(document.getElementById('kWhF2_M1').value) || 0;
        const f3M1 = parseFloat(document.getElementById('kWhF3_M1').value) || 0;
        const totM1 = parseFloat(document.getElementById('kWhTot1').value) || 0;

        const f1M2 = parseFloat(document.getElementById('kWhF1_M2').value) || 0;
        const f2M2 = parseFloat(document.getElementById('kWhF2_M2').value) || 0;
        const f3M2 = parseFloat(document.getElementById('kWhF3_M2').value) || 0;
        const totM2 = parseFloat(document.getElementById('kWhTot2').value) || 0;

        let cT = 0;
        if (tL === 'fasce') {
            cT += f1M1 + f2M1 + f3M1;
            if (fr === 2) cT += f1M2 + f2M2 + f3M2;
        } else {
            cT += totM1;
            if (fr === 2) cT += totM2;
        }

        let cE = 0;
        const m1 = document.getElementById('monthLuce1').value;
        const p1 = DB_PRICES.pun[m1];

        if (tL === 'fasce') {
            cE += f1M1 * getEffectiveLuceUnitPrice(offerL, tension, p1.f1);
            cE += f2M1 * getEffectiveLuceUnitPrice(offerL, tension, p1.f2);
            cE += f3M1 * getEffectiveLuceUnitPrice(offerL, tension, p1.f3);
        } else {
            cE += totM1 * getEffectiveLuceUnitPrice(offerL, tension, p1.mono);
        }

        if (fr === 2) {
            const m2 = document.getElementById('monthLuce2').value;
            const p2 = DB_PRICES.pun[m2];
            if (tL === 'fasce') {
                cE += f1M2 * getEffectiveLuceUnitPrice(offerL, tension, p2.f1);
                cE += f2M2 * getEffectiveLuceUnitPrice(offerL, tension, p2.f2);
                cE += f3M2 * getEffectiveLuceUnitPrice(offerL, tension, p2.f3);
            } else {
                cE += totM2 * getEffectiveLuceUnitPrice(offerL, tension, p2.mono);
            }
        }

        const sAt = sP + (pP * fr);
        const sUG = cE + (pcv * fr);

        const diffPeriodo = sAt - sUG;
        const svM = -(diffPeriodo / fr);
        const svA = -(((sAt - sUG) / (cT || 1)) * ann);

        totSave += svA;
        const labelLuce = segment === 'business'
            ? `⚡ Fornitura Luce (${tension})`
            : (segment === 'condominio' ? '⚡ Fornitura Luce Condominio (BT)' : '⚡ Fornitura Luce');
        rHtml += fRes(svM, svA, labelLuce, sAt, sUG, nL, fr);
    }

    if (utility === 'gas' || utility === 'lightAndGas') {
        const fr = parseInt(document.getElementById('freqGas').value, 10);
        const ann = parseFloat(document.getElementById('annuoGas').value) || 0;
        const sP = parseFloat(document.getElementById('costMateriaGas').value) || 0;
        const pP = parseFloat(document.getElementById('pcvAttualeGas').value) || 0;

        const pcvGas = offerG ? offerG.pcv : 14.00;
        const spreadGas = offerG ? offerG.spread : 0.180;

        let cT = 0;
        let cG = 0;

        const m1 = document.getElementById('monthGas1').value;
        const c1 = parseFloat(document.getElementById('smcTot1').value) || 0;
        cT += c1;
        cG += c1 * (DB_PRICES.psv[m1] + spreadGas);

        if (fr === 2) {
            const m2 = document.getElementById('monthGas2').value;
            const c2 = parseFloat(document.getElementById('smcTot2').value) || 0;
            cT += c2;
            cG += c2 * (DB_PRICES.psv[m2] + spreadGas);
        }

        const sAt = sP + (pP * fr);
        const sUG = cG + (pcvGas * fr);

        const diffPeriodo = sAt - sUG;
        const svM = -(diffPeriodo / fr);
        const svA = -(((sAt - sUG) / (cT || 1)) * ann);

        totSave += svA;
        rHtml += fRes(svM, svA, '🔥 Fornitura Gas', sAt, sUG, nG, fr);
    }

    let tSt = '';
    let tTx = '';
    if (totSave < 0) {
        tSt = 'background:#2e7d32; color:white;';
        tTx = `RISPARMIO ANNUO STIMATO<br><span style='font-size:2.5em; font-weight:bold;'>€ -${Math.abs(totSave).toFixed(2)}</span>`;
    } else if (totSave > 0) {
        tSt = 'background:#d32f2f; color:white;';
        tTx = `DIFFERENZA ANNUALE<br><span style='font-size:2.5em; font-weight:bold;'>+€ ${Math.abs(totSave).toFixed(2)}</span>`;
    } else {
        tSt = 'background:#757575; color:white;';
        tTx = `RISPARMIO ANNUO<br><span style='font-size:2.5em; font-weight:bold;'>€ 0.00</span>`;
    }

    rHtml += `<div style="${tSt} padding:20px; text-align:center; border-radius:8px; margin-top:20px;"><span style='text-transform:uppercase; font-size:0.9em;'>${tTx}</span></div></div>`;

    document.getElementById('result').innerHTML = rHtml;
    document.getElementById('result').style.display = 'block';
    document.getElementById('export-actions').classList.remove('hidden');
    document.getElementById('export-actions').style.display = 'block';
};

window.exportDoc = function(t) {
    const el = document.getElementById('report-box');
    if (!el) return;

    if (t === 'pdf') {
        window.print();
    } else if (t === 'png') {
        html2canvas(el, { scale: 2, backgroundColor: '#ffffff' }).then(canvas => {
            const link = document.createElement('a');
            link.download = 'Analisi_Risparmio_BPower.png';
            link.href = canvas.toDataURL('image/png');
            link.click();
        }).catch(err => {
            console.error("Errore durante la generazione dell'immagine:", err);
            alert("Impossibile generare l'immagine PNG.");
        });
    }
};
