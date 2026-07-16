
function showMessage(text) {
    document.getElementById('customMessageText').innerText = text;
    document.getElementById('customMessageBox').style.display = 'flex';
}

function closeMessageBox() {
    document.getElementById('customMessageBox').style.display = 'none';
}

function openLangModal() {
    document.getElementById('languageModalOverlay').style.display = 'flex';
}

function closeLangModal() {
    document.getElementById('languageModalOverlay').style.display = 'none';
}

function openLoginModal() {
    document.getElementById('loginModalOverlay').style.display = 'flex';
}

function closeLoginModal() {
    document.getElementById('loginModalOverlay').style.display = 'none';
}

function closeModalOnOutsideClick(event) {
    if (event.target.id === 'languageModalOverlay') {
        closeLangModal();
    }
    if (event.target.id === 'loginModalOverlay') {
        closeLoginModal();
    }
}

function confirmLanguage() {
    const selectedLang = document.querySelector('input[name="language"]:checked').value;

    document.getElementById('currentLang').innerText = selectedLang;
    
    closeLangModal();
    
    const langName = selectedLang === 'ID' ? 'Indonesia' : 'English';
    showMessage(`Bahasa berhasil diubah menjadi: ${langName}`);
}

function processLogin() {
    const phone = document.getElementById('loginPhoneInput').value.trim();
    if(!phone) {
        showMessage("Silakan masukkan nomor telepon Anda.");
        return;
    }
    closeLoginModal();
    showMessage(`Login/Daftar diproses untuk nomor: +62 ${phone}`);
}

function processGoogleLogin() {
    closeLoginModal();
    showMessage("Mengarahkan ke sistem login Google...");
}

function toggleDestDropdown() {
    const dropdown = document.getElementById('tujuanDropdown');
    dropdown.style.display = dropdown.style.display === 'block' ? 'none' : 'block';
}

function selectDestination(value) {
    document.getElementById('tujuan').value = value;
    document.getElementById('tujuanDropdown').style.display = 'none';
}

document.addEventListener('click', function(event) {
    const dropdown = document.getElementById('tujuanDropdown');
    const inputTujuan = document.getElementById('tujuan');
    if (dropdown && event.target !== inputTujuan && !dropdown.contains(event.target)) {
        dropdown.style.display = 'none';
    }
});

document.addEventListener('DOMContentLoaded', function() {
    const tglPergiInput = document.getElementById('tglPergi');
    if (tglPergiInput) {
        const hariIni = new Date().toISOString().split('T')[0];
        tglPergiInput.value = hariIni;
    }

    const btnCari = document.getElementById('btnCari');
    if (btnCari) {
        btnCari.addEventListener('click', function() {
            const asal = document.getElementById('asal').value.trim();
            const tujuan = document.getElementById('tujuan').value.trim();
            const tanggal = document.getElementById('tglPergi').value;

            if (!asal || !tujuan) {
                showMessage('Silakan masukkan lokasi Asal dan Tujuan terlebih dahulu!');
                return;
            }

            showMessage(`Mencari tiket bus aktif...\n\nRute: ${asal} ➔ ${tujuan}\nTanggal Keberangkatan: ${tanggal}`);
        });
    }
});
