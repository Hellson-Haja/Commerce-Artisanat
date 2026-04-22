// === GESTION DU STOCKAGE ===

class StorageManager {
    constructor() {
        this.articles = [];
        this.clients = [];
        this.ventes = [];
        this.factures = [];
        this.dataReady = this.init();
    }

    async init() {
        await this.loadData();
    }

    async loadData() {
        try {
            // Charger articles
            const articlesData = await fetch('data/articles.json');
            const articlesJson = await articlesData.json();
            this.articles = articlesJson.articles;

            // Charger clients
            const clientsData = await fetch('data/clients.json');
            const clientsJson = await clientsData.json();
            this.clients = clientsJson.clients;
        } catch (e) {
            console.log('Utilisation des données en localStorage');
            this.articles = JSON.parse(localStorage.getItem('articles')) || [];
            this.clients = JSON.parse(localStorage.getItem('clients')) || [];
            this.ventes = JSON.parse(localStorage.getItem('ventes')) || [];
            this.factures = JSON.parse(localStorage.getItem('factures')) || [];
        }

        // Toujours charger depuis localStorage pour les ventes et factures
        this.ventes = JSON.parse(localStorage.getItem('ventes')) || [];
        this.factures = JSON.parse(localStorage.getItem('factures')) || [];
    }

    saveArticles() {
        localStorage.setItem('articles', JSON.stringify(this.articles));
    }

    saveClients() {
        localStorage.setItem('clients', JSON.stringify(this.clients));
    }

    saveVentes() {
        localStorage.setItem('ventes', JSON.stringify(this.ventes));
    }

    saveFactures() {
        localStorage.setItem('factures', JSON.stringify(this.factures));
    }

    // Articles
    getArticles() {
        return this.articles;
    }

    addArticle(article) {
        const newId = this.articles.length > 0 ? Math.max(...this.articles.map(a => a.id)) + 1 : 1;
        article.id = newId;
        this.articles.push(article);
        this.saveArticles();
        return article;
    }

    updateArticle(id, updates) {
        const article = this.articles.find(a => a.id === id);
        if (article) {
            Object.assign(article, updates);
            this.saveArticles();
        }
        return article;
    }

    deleteArticle(id) {
        this.articles = this.articles.filter(a => a.id !== id);
        this.saveArticles();
    }

    // Clients
    getClients() {
        return this.clients;
    }

    addClient(client) {
        const newId = this.clients.length > 0 ? Math.max(...this.clients.map(c => c.id)) + 1 : 1;
        client.id = newId;
        this.clients.push(client);
        this.saveClients();
        return client;
    }

    updateClient(id, updates) {
        const client = this.clients.find(c => c.id === id);
        if (client) {
            Object.assign(client, updates);
            this.saveClients();
        }
        return client;
    }

    deleteClient(id) {
        this.clients = this.clients.filter(c => c.id !== id);
        this.saveClients();
    }

    // Ventes
    addVente(vente) {
        const newId = this.ventes.length > 0 ? Math.max(...this.ventes.map(v => v.id)) + 1 : 1;
        vente.id = newId;
        vente.date = new Date().toISOString();
        this.ventes.push(vente);
        this.saveVentes();
        return vente;
    }

    getVentes() {
        return this.ventes;
    }

    // Factures
    addFacture(facture) {
        const newId = this.factures.length > 0 ? Math.max(...this.factures.map(f => f.id)) + 1 : 1;
        facture.id = newId;
        facture.numero = 'FAC-' + new Date().getTime();
        facture.date = new Date().toISOString();
        this.factures.push(facture);
        this.saveFactures();
        return facture;
    }

    getFactures() {
        return this.factures;
    }

    // Utilitaires
    searchArticles(query) {
        return this.articles.filter(a =>
            a.nom.toLowerCase().includes(query.toLowerCase())
        );
    }

    searchClients(query) {
        return this.clients.filter(c =>
            c.nom.toLowerCase().includes(query.toLowerCase())
        );
    }

    getArticleById(id) {
        return this.articles.find(a => a.id === id);
    }

    getClientById(id) {
        return this.clients.find(c => c.id === id);
    }

    reset() {
        this.articles = [];
        this.clients = [];
        this.ventes = [];
        this.factures = [];
        localStorage.clear();
        this.init();
    }

    exportJSON() {
        return {
            articles: this.articles,
            clients: this.clients,
            ventes: this.ventes,
            factures: this.factures,
            exportDate: new Date().toISOString()
        };
    }
}

// Initialisation
const storage = new StorageManager();
