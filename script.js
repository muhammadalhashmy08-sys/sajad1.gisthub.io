function login() {
    const u = document.getElementById('username').value;
    const p = document.getElementById('password').value;
    if(u === "admin" && p === "1234") {
        document.getElementById('login-page').style.display = 'none';
        document.getElementById('app-container').style.display = 'flex';
    } else { alert("بيانات خاطئة!"); }
}

function handleCrypto(mode) {
    const input = document.getElementById('mainInput').value;
    const key = parseInt(document.getElementById('secretKey').value) || 0;
    let result = "";

    if(mode === 'encrypt') {
        for(let i=0; i<input.length; i++) {
            let code = input.charCodeAt(i) + key;
            result += code.toString(16).toUpperCase() + " ";
        }
    } else {
        try {
            let hexParts = input.trim().split(" ");
            hexParts.forEach(h => {
                let code = parseInt(h, 16) - key;
                result += String.fromCharCode(code);
            });
        } catch(e) { result = "خطأ في الكود!"; }
    }
    document.getElementById('mainOutput').innerText = result;
}

function copyText() {
    const txt = document.getElementById('mainOutput').innerText;
    navigator.clipboard.writeText(txt);
    alert("تم النسخ!");
}