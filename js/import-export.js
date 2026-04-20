// === IMPORT/EXPORT ===

// Import articles
document.getElementById('importArticles').addEventListener('change', function(e) {
    handleImport(e.target.files[0], 'articles');
});

// Import clients
document.getElementById('importClients').addEventListener('change', function(e) {
    handleImport(e.target.files[0], 'clients');
});

function handleImport(file, type) {
    if (!file) return;

    const reader = new FileReader();
    reader.onload = function(event) {
        try {
            let data;

            if (file.name.endsWith('.json')) {
                data = JSON.parse(event.target.result);
            } else if (file.name.endsWith('.csv')) {
                data = parseCSV(event.target.result);
            } else {
                alert('Format de fichier non supporté. Utilisez CSV ou JSON.');
                return;
            }

            if (type === 'articles') {
                importArticles(data);
            } else if (type === 'clients') {
                importClients(data);
            }

            alert('Import réussi!');
            
            // Rafraîchir l'affichage
            if (type === 'articles') {
                loadStock();
            } else {
                loadClients();
            }

        } catch (error) {
            alert('Erreur lors de l\'import: ' + error.message);
        }
    };

    reader.readAsText(file);
}

function parseCSV(csvText) {
    const lines = csvText.split('\n');
    const headers = lines[0].split(',').map(h => h.trim());
    const data = [];

    for (let i = 1; i < lines.length; i++) {
        if (lines[i].trim() === '') continue;

        const values = lines[i].split(',').map(v => v.trim());
        const obj = {};

        headers.forEach((header, index) => {
            obj[header] = values[index];
        });

        data.push(obj);
    }

    return data;
}

function importArticles(data) {
    const articles = Array.isArray(data) ? data : data.articles;

    if (!articles || !Array.isArray(articles)) {
        throw new Error('Format d\'articles invalide');
    }

    articles.forEach(article => {
        const newArticle = {
            nom: article.nom,
            categorie: article.categorie,
            prix_detail: parseFloat(article.prix_detail),
            prix_gros: parseFloat(article.prix_gros),
            stock: parseInt(article.stock),
            description: article.description || '',
            quantite_min_gros: parseInt(article.quantite_min_gros) || 1
        };

        storage.addArticle(newArticle);
    });
}

function importClients(data) {
    const clients = Array.isArray(data) ? data : data.clients;

    if (!clients || !Array.isArray(clients)) {
        throw new Error('Format de clients invalide');
    }

    clients.forEach(client => {
        const newClient = {
            nom: client.nom,
            type: client.type,
            telephone: client.telephone,
            email: client.email || '',
            adresse: client.adresse || '',
            credit: parseInt(client.credit) || 0,
            limite_credit: parseInt(client.limite_credit) || 0
        };

        storage.addClient(newClient);
    });
}

function exportData(format) {
    if (format === 'json') {
        exportJSON();
    } else if (format === 'csv') {
        exportCSV();
    }
}

function exportJSON() {
    const data = storage.exportJSON();
    const filename = 'commerce-artisanal-export-' + new Date().toISOString().slice(0, 10) + '.json';
    downloadFile(JSON.stringify(data, null, 2), filename, 'application/json');
}

function exportCSV() {
    // Export articles
    const articlesCSV = exportArticlesCSV();
    downloadFile(articlesCSV, 'articles-export.csv', 'text/csv');

    // Export clients
    const clientsCSV = exportClientsCSV();
    downloadFile(clientsCSV, 'clients-export.csv', 'text/csv');
}

function exportArticlesCSV() {
    const articles = storage.getArticles();
    let csv = 'id,nom,categorie,prix_detail,prix_gros,stock,description,quantite_min_gros\n';

    articles.forEach(article => {
        csv += `${article.id},"${article.nom}","${article.categorie}",${article.prix_detail},${article.prix_gros},${article.stock},"${article.description}",${article.quantite_min_gros}\n`;
    });

    return csv;
}

function exportClientsCSV() {
    const clients = storage.getClients();
    let csv = 'id,nom,type,telephone,email,adresse,credit,limite_credit\n';

    clients.forEach(client => {
        csv += `${client.id},"${client.nom}","${client.type}","${client.telephone}","${client.email}","${client.adresse}",${client.credit},${client.limite_credit}\n`;
    });

    return csv;
}

function downloadFile(content, filename, type) {
    const blob = new Blob([content], { type: type });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
}

function resetData() {
    if (confirm('Cette action supprimera toutes les données. Êtes-vous sûr?')) {
        storage.reset();
        alert('Données réinitialisées');
        location.reload();
    }
}
