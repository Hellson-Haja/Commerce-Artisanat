// === GESTION DES VENTES ===

let ventePanier = [];

function loadVentePage() {
    // Remplir les sélecteurs
    updateClientSelects();
    remplirArticlesSelect();
    afficherPanier();
}

function remplirArticlesSelect() {
    const articles = storage.getArticles();
    const select = document.getElementById('venteArticle');
    select.innerHTML = '<option value="">Sélectionner un article</option>';
    
    articles.forEach(article => {
        const option = document.createElement('option');
        option.value = article.id;
        option.textContent = `${article.nom} (Stock: ${article.stock})`;
        select.appendChild(option);
    });
}

function ajouterArticleVente() {
    const clientId = parseInt(document.getElementById('venteClient').value);
    const articleId = parseInt(document.getElementById('venteArticle').value);
    const quantite = parseInt(document.getElementById('venteQuantite').value);

    if (!clientId || !articleId || !quantite) {
        alert('Veuillez remplir tous les champs');
        return;
    }

    const article = storage.getArticleById(articleId);
    const client = storage.getClientById(clientId);
    const typeVente = document.getElementById('typeVente').value;

    if (!article) {
        alert('Article non trouvé');
        return;
    }

    if (quantite > article.stock) {
        alert('Stock insuffisant. Stock disponible: ' + article.stock);
        return;
    }

    // Vérifier la quantité minimale pour le gros
    if (typeVente === 'gros' && quantite < article.quantite_min_gros) {
        alert(`Quantité minimale pour le gros: ${article.quantite_min_gros}`);
        return;
    }

    // Déterminer le prix
    const prixUnitaire = typeVente === 'detail' ? article.prix_detail : article.prix_gros;
    const montantTotal = prixUnitaire * quantite;

    // Vérifier le crédit du client
    if (client.credit > 0 && client.credit + montantTotal > client.limite_credit) {
        alert(`Crédit insuffisant. Crédit actuel: ${client.credit} Ar, Limite: ${client.limite_credit} Ar`);
        return;
    }

    // Ajouter au panier
    const itemExistant = ventePanier.find(item => item.articleId === articleId);
    if (itemExistant) {
        itemExistant.quantite += quantite;
        itemExistant.montantTotal += montantTotal;
    } else {
        ventePanier.push({
            articleId: articleId,
            article: article,
            quantite: quantite,
            prixUnitaire: prixUnitaire,
            montantTotal: montantTotal
        });
    }

    // Réinitialiser les champs
    document.getElementById('venteArticle').value = '';
    document.getElementById('venteQuantite').value = '1';

    // Afficher le panier
    afficherPanier();
}

function afficherPanier() {
    const tbody = document.getElementById('ventePanier');
    tbody.innerHTML = '';

    let totalMontant = 0;

    ventePanier.forEach((item, index) => {
        const row = tbody.insertRow();
        row.innerHTML = `
            <td>${item.article.nom}</td>
            <td>${item.quantite}</td>
            <td>${item.prixUnitaire} Ar</td>
            <td>${item.montantTotal} Ar</td>
            <td>
                <button class="btn btn-danger" style="padding: 0.25rem 0.5rem;" onclick="supprimerDuPanier(${index})">🗑️</button>
            </td>
        `;
        totalMontant += item.montantTotal;
    });

    document.getElementById('venteTotalMontant').textContent = totalMontant;
}

function supprimerDuPanier(index) {
    ventePanier.splice(index, 1);
    afficherPanier();
}

function finaliserVente() {
    if (ventePanier.length === 0) {
        alert('Le panier est vide');
        return;
    }

    const clientId = parseInt(document.getElementById('venteClient').value);
    const typeVente = document.getElementById('typeVente').value;

    if (!clientId) {
        alert('Veuillez sélectionner un client');
        return;
    }

    const client = storage.getClientById(clientId);
    const montantTotal = ventePanier.reduce((sum, item) => sum + item.montantTotal, 0);

    // Déduire du stock
    ventePanier.forEach(item => {
        storage.updateArticle(item.articleId, {
            stock: item.article.stock - item.quantite
        });
    });

    // Créer la vente
    const vente = {
        id: null,
        idClient: clientId,
        type: typeVente,
        articles: ventePanier,
        montantTotal: montantTotal,
        date: new Date().toISOString(),
        vendeurId: auth.getCurrentUser().id
    };

    storage.addVente(vente);

    // Créer la facture
    const facture = {
        id: null,
        idClient: clientId,
        idVente: vente.id,
        numero: 'FAC-' + Date.now(),
        montant: montantTotal,
        articles: ventePanier,
        statut: 'payée',
        date: new Date().toISOString(),
        vendeurId: auth.getCurrentUser().id
    };

    storage.addFacture(facture);

    // Mettre à jour le crédit client si gros
    if (typeVente === 'gros') {
        storage.updateClient(clientId, {
            credit: client.credit + montantTotal
        });
    }

    alert('Vente finalisée!\nFacture: ' + facture.numero + '\nMontant: ' + montantTotal + ' Ar');

    annulerVente();
    loadDashboard();
}

function annulerVente() {
    ventePanier = [];
    document.getElementById('venteArticle').value = '';
    document.getElementById('venteQuantite').value = '1';
    document.getElementById('venteClient').value = '';
    afficherPanier();
}
