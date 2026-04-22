// === GESTION DE L'INTERFACE UTILISATEUR ===

let currentPage = 'dashboard';

// === HAMBURGER MENU ===
const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');

if (menuToggle) {
    menuToggle.addEventListener('click', function() {
        navMenu.classList.toggle('active');
        this.classList.toggle('active');
    });
}

// Fermer le menu après clic sur un bouton nav
document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        const page = this.getAttribute('data-page');
        navigateTo(page);
        
        // Fermer le menu hamburger sur mobile
        if (window.innerWidth < 600) {
            navMenu.classList.remove('active');
            if (menuToggle) menuToggle.classList.remove('active');
        }
    });
});

function navigateTo(page) {
    // Masquer toutes les pages
    document.querySelectorAll('.content-section').forEach(section => {
        section.classList.remove('active');
    });

    // Afficher la page demandée
    const section = document.getElementById(page);
    if (section) {
        section.classList.remove('hidden');
        section.classList.add('active');
    }

    // Mettre à jour le bouton actif
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    document.querySelector(`[data-page="${page}"]`).classList.add('active');

    currentPage = page;

    // Charger les données correspondantes
    switch(page) {
        case 'dashboard':
            loadDashboard();
            break;
        case 'stock':
            loadStock();
            break;
        case 'vente':
            loadVentePage();
            break;
        case 'factures':
            loadFactures();
            break;
        case 'clients':
            loadClients();
            break;
    }
}

// === DASHBOARD ===
function loadDashboard() {
    // Mettre à jour les statistiques
    document.getElementById('totalStock').textContent = 
        storage.getArticles().reduce((sum, a) => sum + a.stock, 0);
    
    document.getElementById('totalClients').textContent = 
        storage.getClients().length;

    // Charger les dernières transactions
    const recentTransactions = storage.getVentes().slice(-5).reverse();
    const tbody = document.getElementById('recentTransactions');
    tbody.innerHTML = '';

    if (recentTransactions.length === 0) {
        tbody.innerHTML = '<tr><td colspan="4" class="empty">Aucune transaction</td></tr>';
    } else {
        recentTransactions.forEach(vente => {
            const client = storage.getClientById(vente.idClient);
            const row = tbody.insertRow();
            row.innerHTML = `
                <td>${new Date(vente.date).toLocaleDateString()}</td>
                <td>${vente.type === 'detail' ? 'Détail' : 'Gros'}</td>
                <td>${vente.montantTotal} Ar</td>
                <td>${client ? client.nom : 'N/A'}</td>
            `;
        });
    }
}

// === STOCK ===
function loadStock() {
    const articles = storage.getArticles();
    const tbody = document.getElementById('stockTable');
    tbody.innerHTML = '';

    articles.forEach(article => {
        const row = tbody.insertRow();
        row.innerHTML = `
            <td>${article.nom}</td>
            <td>${article.categorie}</td>
            <td><strong>${article.stock}</strong></td>
            <td>${article.prix_detail} Ar</td>
            <td>${article.prix_gros} Ar</td>
            <td>
                <button class="btn btn-secondary" onclick="editArticle(${article.id})">✏️</button>
                <button class="btn btn-danger" onclick="deleteArticleConfirm(${article.id})">🗑️</button>
            </td>
        `;
    });

    // Recherche
    document.getElementById('stockSearch').addEventListener('input', function(e) {
        const query = e.target.value;
        const filtered = storage.searchArticles(query);
        tbody.innerHTML = '';
        filtered.forEach(article => {
            const row = tbody.insertRow();
            row.innerHTML = `
                <td>${article.nom}</td>
                <td>${article.categorie}</td>
                <td><strong>${article.stock}</strong></td>
                <td>${article.prix_detail} Ar</td>
                <td>${article.prix_gros} Ar</td>
                <td>
                    <button class="btn btn-secondary" onclick="editArticle(${article.id})">✏️</button>
                    <button class="btn btn-danger" onclick="deleteArticleConfirm(${article.id})">🗑️</button>
                </td>
            `;
        });
    });
}

function editArticle(id) {
    const article = storage.getArticleById(id);
    const newStock = prompt(`Nouveau stock pour "${article.nom}" (actuellement: ${article.stock}):`, article.stock);
    if (newStock !== null && !isNaN(newStock)) {
        storage.updateArticle(id, { stock: parseInt(newStock) });
        loadStock();
    }
}

function deleteArticleConfirm(id) {
    const article = storage.getArticleById(id);
    if (confirm(`Supprimer l'article "${article.nom}"?`)) {
        storage.deleteArticle(id);
        loadStock();
    }
}

function submitAddStock(event) {
    event.preventDefault();
    const form = event.target;
    const inputs = form.querySelectorAll('input');
    
    const article = {
        nom: inputs[0].value,
        categorie: inputs[1].value,
        prix_detail: parseFloat(inputs[2].value),
        prix_gros: parseFloat(inputs[3].value),
        stock: parseInt(inputs[4].value),
        description: '',
        quantite_min_gros: 1
    };

    storage.addArticle(article);
    closeModal('addStockModal');
    form.reset();
    loadStock();
}

// === CLIENTS ===
function loadClients() {
    const clients = storage.getClients();
    const tbody = document.getElementById('clientTable');
    tbody.innerHTML = '';

    clients.forEach(client => {
        const row = tbody.insertRow();
        row.innerHTML = `
            <td>${client.nom}</td>
            <td>${client.type === 'detail' ? '🛍️ Détail' : '📦 Gros'}</td>
            <td>${client.telephone}</td>
            <td>${client.credit} Ar</td>
            <td>${client.limite_credit} Ar</td>
            <td>
                <button class="btn btn-secondary" onclick="editClient(${client.id})">✏️</button>
                <button class="btn btn-danger" onclick="deleteClientConfirm(${client.id})">🗑️</button>
            </td>
        `;
    });

    // Recherche
    document.getElementById('clientSearch').addEventListener('input', function(e) {
        const query = e.target.value;
        const filtered = storage.searchClients(query);
        tbody.innerHTML = '';
        filtered.forEach(client => {
            const row = tbody.insertRow();
            row.innerHTML = `
                <td>${client.nom}</td>
                <td>${client.type === 'detail' ? '🛍️ Détail' : '📦 Gros'}</td>
                <td>${client.telephone}</td>
                <td>${client.credit} Ar</td>
                <td>${client.limite_credit} Ar</td>
                <td>
                    <button class="btn btn-secondary" onclick="editClient(${client.id})">✏️</button>
                    <button class="btn btn-danger" onclick="deleteClientConfirm(${client.id})">🗑️</button>
                </td>
            `;
        });
    });

    // Remplir le dropdown des clients
    updateClientSelects();
}

function updateClientSelects() {
    const clients = storage.getClients();
    const select = document.getElementById('venteClient');
    const currentValue = select.value;
    
    select.innerHTML = '<option value="">Sélectionner un client</option>';
    clients.forEach(client => {
        const option = document.createElement('option');
        option.value = client.id;
        option.textContent = client.nom + ' (' + (client.type === 'detail' ? 'Détail' : 'Gros') + ')';
        select.appendChild(option);
    });
    
    select.value = currentValue;
}

function editClient(id) {
    openModal('editClientModal');
    // TODO: Implémenter l'édition
}

function deleteClientConfirm(id) {
    const client = storage.getClientById(id);
    if (confirm(`Supprimer le client "${client.nom}"?`)) {
        storage.deleteClient(id);
        loadClients();
    }
}

function submitAddClient(event) {
    event.preventDefault();
    const form = event.target;
    const inputs = form.querySelectorAll('input, select, textarea');
    
    const client = {
        nom: inputs[0].value,
        type: inputs[1].value,
        telephone: inputs[2].value,
        email: inputs[3].value,
        adresse: inputs[4].value,
        credit: 0,
        limite_credit: inputs[1].value === 'gros' ? 5000 : 0
    };

    storage.addClient(client);
    closeModal('addClientModal');
    form.reset();
    loadClients();
}

// === FACTURES ===
function loadFactures() {
    const factures = storage.getFactures();
    const tbody = document.getElementById('invoiceTable');
    tbody.innerHTML = '';

    if (factures.length === 0) {
        tbody.innerHTML = '<tr><td colspan="6" class="empty">Aucune facture</td></tr>';
    } else {
        factures.forEach(facture => {
            const client = storage.getClientById(facture.idClient);
            const row = tbody.insertRow();
            row.innerHTML = `
                <td>${facture.numero}</td>
                <td>${new Date(facture.date).toLocaleDateString()}</td>
                <td>${client ? client.nom : 'N/A'}</td>
                <td>${facture.montant} Ar</td>
                <td><span class="badge">${facture.statut}</span></td>
                <td>
                    <button class="btn btn-secondary" onclick="viewInvoice(${facture.id})">👁️</button>
                    <button class="btn btn-primary" onclick="printInvoice(${facture.id})">🖨️</button>
                </td>
            `;
        });
    }

    // Recherche
    document.getElementById('invoiceSearch').addEventListener('input', function(e) {
        const query = e.target.value.toLowerCase();
        tbody.innerHTML = '';
        factures.filter(f => f.numero.toLowerCase().includes(query)).forEach(facture => {
            const client = storage.getClientById(facture.idClient);
            const row = tbody.insertRow();
            row.innerHTML = `
                <td>${facture.numero}</td>
                <td>${new Date(facture.date).toLocaleDateString()}</td>
                <td>${client ? client.nom : 'N/A'}</td>
                <td>${facture.montant} Ar</td>
                <td><span class="badge">${facture.statut}</span></td>
                <td>
                    <button class="btn btn-secondary" onclick="viewInvoice(${facture.id})">👁️</button>
                    <button class="btn btn-primary" onclick="printInvoice(${facture.id})">🖨️</button>
                </td>
            `;
        });
    });
}

function viewInvoice(id) {
    const facture = storage.getFactures().find(f => f.id === id);
    if (facture) {
        console.log(facture);
        alert('Facture:\n' + JSON.stringify(facture, null, 2));
    }
}

function printInvoice(id) {
    alert('Impression de facture: ' + id);
}

function generateInvoice() {
    alert('Fonction de génération de facture');
}

// === MODALS ===
function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove('hidden');
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.add('hidden');
    }
}

// Fermer les modals en cliquant sur le X ou en dehors
document.querySelectorAll('.modal').forEach(modal => {
    modal.addEventListener('click', function(e) {
        if (e.target === this || e.target.classList.contains('close')) {
            this.classList.add('hidden');
        }
    });
});

// Affiche le premier onglet
window.addEventListener('DOMContentLoaded', function() {
    setTimeout(() => {
        if (auth.isLoggedIn()) {
            navigateTo('dashboard');
        }
    }, 100);
});
