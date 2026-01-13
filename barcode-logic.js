let scanner = null;

function toggleTab(type) {
    document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    
    if(type === 'gen') {
        document.getElementById('generator-section').classList.add('active');
        document.getElementById('genTab').classList.add('active');
        if(scanner) scanner.stop();
    } else {
        document.getElementById('scanner-section').classList.add('active');
        document.getElementById('scanTab').classList.add('active');
        startScanning();
    }
}

function createQR() {
    const txt = document.getElementById('qrText').value;
    const box = document.getElementById('qr-result-box');
    box.innerHTML = "";
    if(txt) {
        new QRCode(box, { text: txt, width: 180, height: 180, colorDark: "#000", colorLight: "#fff" });
    }
}

function startScanning() {
    scanner = new Html5Qrcode("interactive-reader");
    scanner.start(
        { facingMode: "environment" },
        { fps: 10, qrbox: 250 },
        (decodedText) => {
            document.getElementById('scan-feedback').innerHTML = `<strong>النتيجة:</strong> <br> ${decodedText}`;
        }
    ).catch(err => console.error("Camera Error", err));
}