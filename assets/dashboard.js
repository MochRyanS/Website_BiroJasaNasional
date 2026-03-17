document.addEventListener('DOMContentLoaded', function () {
    // Check authentication
    if (localStorage.getItem('bjn_admin_logged_in') !== 'true') {
        window.location.href = 'login.html';
        return;
    }

    initLogout();
    initAddServiceForm();
    renderServiceList();
});

// --- Default Services (read-only display) ---
const DEFAULT_SERVICES = [
    { id: 'ktp', icon: '🪪', title: 'Cetak KTP', description: 'Pencetakan KTP Elektronik baru/penggantian', isDefault: true },
    { id: 'siak', icon: '🖥️', title: 'Cek SIAK', description: 'Pengecekan data kependudukan SIAK', isDefault: true },
    { id: 'bi-checking', icon: '🏦', title: 'BI Checking', description: 'Pengecekan riwayat kredit SLIK OJK', isDefault: true },
    { id: 'nib', icon: '📄', title: 'Pembuatan NIB', description: 'Pengurusan Nomor Induk Berusaha via OSS', isDefault: true },
    { id: 'npwp', icon: '🧾', title: 'Pembuatan NPWP', description: 'Pembuatan NPWP pribadi/badan usaha', isDefault: true }
];

// --- Logout ---
function initLogout() {
    const logoutBtn = document.getElementById('logoutBtn');
    logoutBtn.addEventListener('click', function () {
        localStorage.removeItem('bjn_admin_logged_in');
        localStorage.removeItem('bjn_admin_login_time');
        window.location.href = 'login.html';
    });
}

// --- Get Custom Services ---
function getCustomServices() {
    return JSON.parse(localStorage.getItem('bjn_custom_services') || '[]');
}

// --- Save Custom Services ---
function saveCustomServices(services) {
    localStorage.setItem('bjn_custom_services', JSON.stringify(services));
}

// --- Add Service Form ---
function initAddServiceForm() {
    const form = document.getElementById('addServiceForm');
    const successMsg = document.getElementById('successMsg');

    form.addEventListener('submit', function (e) {
        e.preventDefault();

        const name = document.getElementById('serviceName').value.trim();
        const icon = document.getElementById('serviceIcon').value;
        const desc = document.getElementById('serviceDesc').value.trim();

        if (!name || !desc) return;

        const newService = {
            id: 'custom-' + Date.now(),
            icon: icon,
            title: name,
            description: desc,
            waMessage: 'Halo, saya ingin memesan jasa ' + name + '. Mohon informasi lebih lanjut.',
            isDefault: false,
            createdAt: new Date().toLocaleString('id-ID')
        };

        const customServices = getCustomServices();
        customServices.push(newService);
        saveCustomServices(customServices);

        // Show success message
        successMsg.classList.add('show');
        setTimeout(() => successMsg.classList.remove('show'), 3000);

        // Reset form
        form.reset();

        // Re-render list
        renderServiceList();
    });
}

// --- Render Service List ---
function renderServiceList() {
    const listEl = document.getElementById('serviceList');
    const customServices = getCustomServices();
    const allServices = [...DEFAULT_SERVICES, ...customServices];

    if (allServices.length === 0) {
        listEl.innerHTML = `
            <div class="empty-state">
                <span>📭</span>
                <p>Belum ada jasa yang ditambahkan</p>
            </div>
        `;
        return;
    }

    listEl.innerHTML = '';

    allServices.forEach(service => {
        const item = document.createElement('div');
        item.className = 'service-list-item';

        const badgeClass = service.isDefault ? '' : ' custom';
        const badgeText = service.isDefault ? 'Default' : 'Custom';
        const deleteBtn = service.isDefault
            ? ''
            : `<button class="btn-delete" data-id="${service.id}">Hapus</button>`;

        item.innerHTML = `
            <div class="service-list-item-info">
                <strong>${service.icon} ${escapeHtml(service.title)}</strong>
                <span>${escapeHtml(service.description)}</span>
            </div>
            <span class="service-list-item-badge${badgeClass}">${badgeText}</span>
            ${deleteBtn}
        `;

        listEl.appendChild(item);
    });

    // Attach delete handlers
    listEl.querySelectorAll('.btn-delete').forEach(btn => {
        btn.addEventListener('click', function () {
            const id = this.getAttribute('data-id');
            deleteCustomService(id);
        });
    });
}

// --- Delete Custom Service ---
function deleteCustomService(id) {
    if (!confirm('Apakah Anda yakin ingin menghapus jasa ini?')) return;

    let customServices = getCustomServices();
    customServices = customServices.filter(s => s.id !== id);
    saveCustomServices(customServices);
    renderServiceList();
}

// --- Utility: Escape HTML ---
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}