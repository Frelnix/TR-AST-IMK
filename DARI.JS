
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

function toggleAsalDropdown() {
    const dropdown = document.getElementById('asalDropdown');
    // Menutup dropdown tujuan jika sedang terbuka
    document.getElementById('tujuanDropdown').style.display = 'none';
    dropdown.style.display = dropdown.style.display === 'block' ? 'none' : 'block';
}

function selectOrigin(value) {
    document.getElementById('asal').value = value;
    document.getElementById('asalDropdown').style.display = 'none';
}

function toggleDestDropdown() {
    const dropdown = document.getElementById('tujuanDropdown');

    document.getElementById('asalDropdown').style.display = 'none';
    dropdown.style.display = dropdown.style.display === 'block' ? 'none' : 'block';
}

function selectDestination(value) {
    document.getElementById('tujuan').value = value;
    document.getElementById('tujuanDropdown').style.display = 'none';
}

document.addEventListener('click', function(event) {
    const tujuanDropdown = document.getElementById('tujuanDropdown');
    const inputTujuan = document.getElementById('tujuan');
    if (tujuanDropdown && event.target !== inputTujuan && !tujuanDropdown.contains(event.target)) {
        tujuanDropdown.style.display = 'none';
    }

    const asalDropdown = document.getElementById('asalDropdown');
    const inputAsal = document.getElementById('asal');
    if (asalDropdown && event.target !== inputAsal && !asalDropdown.contains(event.target)) {
        asalDropdown.style.display = 'none';
    }
});

document.addEventListener('DOMContentLoaded', function() {
    // 1. Otomatis mengisi tanggal pergi ke tanggal hari ini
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
