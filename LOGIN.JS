
let isLoggedIn = false;
let currentUser = "";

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

function handleAkunClick() {
    if (isLoggedIn) {
        document.getElementById('logoutModalOverlay').style.display = 'flex';
    } else {
        openLoginModal();
    }
}

function openLoginModal() {
    document.getElementById('loginModalOverlay').style.display = 'flex';
}

function closeLoginModal() {
    document.getElementById('loginModalOverlay').style.display = 'none';
}

function closeLogoutModal() {
    document.getElementById('logoutModalOverlay').style.display = 'none';
}

function processLogout() {
    isLoggedIn = false;
    currentUser = "";
    document.getElementById('akunToggle').innerHTML = `👤 Akun`;
    document.getElementById('loginPhoneInput').value = ''; // Kosongkan input nomor HP
    closeLogoutModal();
    showMessage("Anda telah berhasil keluar (Logout).");
}

function closeModalOnOutsideClick(event) {
    if (event.target.id === 'languageModalOverlay') {
        closeLangModal();
    }
    if (event.target.id === 'loginModalOverlay') {
        closeLoginModal();
    }
    if (event.target.id === 'googleLoginOverlay') {
        closeGoogleModal();
    }
    if (event.target.id === 'logoutModalOverlay') {
        closeLogoutModal();
    }
}

function processLogin() {
    const phone = document.getElementById('loginPhoneInput').value.trim();
    if(!phone) {
        showMessage("Silakan masukkan nomor telepon Anda.");
        return;
    }
    
    isLoggedIn = true;
    currentUser = `+62 ${phone}`;
    document.getElementById('akunToggle').innerHTML = `👤 ${currentUser}`;
    
    closeLoginModal();
    showMessage(`Berhasil login dengan nomor:\n+62 ${phone}`);
}

function processGoogleLogin() {
    closeLoginModal();
    document.getElementById('googleLoginOverlay').style.display = 'flex';
}

function closeGoogleModal() {
    document.getElementById('googleLoginOverlay').style.display = 'none';
}

function selectGoogleAccount(userName) {
    isLoggedIn = true;
    currentUser = userName;

    closeGoogleModal();
 
    document.getElementById('akunToggle').innerHTML = `👤 ${userName}`;

    showMessage(`Berhasil login menggunakan akun Google:\n${userName}`);
}

function confirmLanguage() {
    const selectedLang = document.querySelector('input[name="language"]:checked').value;

    document.getElementById('currentLang').innerText = selectedLang;

    closeLangModal();

    const langName = selectedLang === 'ID' ? 'Indonesia' : 'English';
    showMessage(`Bahasa berhasil diubah menjadi: ${langName}`);
}

function toggleAsalDropdown() {
    const dropdown = document.getElementById('asalDropdown');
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
