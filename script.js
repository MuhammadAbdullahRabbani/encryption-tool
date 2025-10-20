// Caesar Cipher Encryption
function caesarCipher(text, shift = 3, decrypt = false) {
    if (decrypt) shift = -shift;
    return text.split('').map(char => {
        if (char.match(/[a-z]/i)) {
            const code = char.charCodeAt(0);
            const base = code >= 65 && code <= 90 ? 65 : 97;
            return String.fromCharCode(((code - base + shift) % 26 + 26) % 26 + base);
        }
        return char;
    }).join('');
}

// Encrypt Function
function encryptText() {
    const plainText = document.getElementById('plainText').value;
    const method = document.getElementById('encryptionMethod').value;
    const resultBox = document.getElementById('resultText');

    // Validation
    if (!plainText.trim()) {
        alert('⚠️ Please enter some text!');
        return;
    }

    if (!method) {
        alert('⚠️ Please select an encryption method!');
        return;
    }

    let result = '';

    // Apply selected encryption
    switch(method) {
        case 'caesar':
            result = caesarCipher(plainText, 3);
            break;
        
        case 'base64':
            result = CryptoJS.enc.Base64.stringify(CryptoJS.enc.Utf8.parse(plainText));
            break;
        
        case 'aes':
            const key = 'my-secret-key-123'; // Simple key for demo
            result = CryptoJS.AES.encrypt(plainText, key).toString();
            break;
        
        case 'sha256':
            result = CryptoJS.SHA256(plainText).toString();
            break;
    }

    resultBox.value = result;
}

// Decrypt Function
function decryptText() {
    const encryptedText = document.getElementById('resultText').value;
    const method = document.getElementById('encryptionMethod').value;
    const resultBox = document.getElementById('resultText');

    if (!encryptedText.trim()) {
        alert('⚠️ Nothing to decrypt!');
        return;
    }

    if (!method) {
        alert('⚠️ Please select the encryption method used!');
        return;
    }

    let result = '';

    try {
        switch(method) {
            case 'caesar':
                result = caesarCipher(encryptedText, 3, true);
                break;
            
            case 'base64':
                result = CryptoJS.enc.Base64.parse(encryptedText).toString(CryptoJS.enc.Utf8);
                break;
            
            case 'aes':
                const key = 'my-secret-key-123';
                result = CryptoJS.AES.decrypt(encryptedText, key).toString(CryptoJS.enc.Utf8);
                break;
            
            case 'sha256':
                alert('⚠️ SHA-256 is a one-way hash - it cannot be decrypted!');
                return;
        }

        resultBox.value = result || 'Decryption failed!';
    } catch (error) {
        alert('❌ Decryption failed! Make sure you selected the correct method.');
    }
}

// Copy to Clipboard Function
function copyText() {
    const resultBox = document.getElementById('resultText');
    
    if (!resultBox.value) {
        alert('⚠️ Nothing to copy!');
        return;
    }

    resultBox.select();
    document.execCommand('copy');
    alert('✅ Copied to clipboard!');
}