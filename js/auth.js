// === AUTHENTIFICATION ===

class AuthManager {
    constructor() {
        this.currentUser = null;
        this.users = [];
        this.init();
    }

    async init() {
        await this.loadUsers();
        this.checkAuth();
    }

    async loadUsers() {
        try {
            const data = await fetch('data/users.json');
            const jsonData = await data.json();
            this.users = jsonData.users;
        } catch (e) {
            console.log('Utilisation des données en localStorage');
            this.users = JSON.parse(localStorage.getItem('users')) || [];
        }
    }

    login(username, password) {
        const user = this.users.find(u => u.nomUtilisateur === username && u.motDePasse === password);
        if (user) {
            this.currentUser = user;
            localStorage.setItem('currentUser', JSON.stringify(user));
            return true;
        }
        return false;
    }

    logout() {
        this.currentUser = null;
        localStorage.removeItem('currentUser');
    }

    checkAuth() {
        const stored = localStorage.getItem('currentUser');
        if (stored) {
            this.currentUser = JSON.parse(stored);
        }
    }

    isLoggedIn() {
        return this.currentUser !== null;
    }

    isGerant() {
        return this.currentUser && this.currentUser.role === 'gerant';
    }

    getCurrentUser() {
        return this.currentUser;
    }
}

// Initialisation
const auth = new AuthManager();

// Événements de login
document.getElementById('loginForm').addEventListener('submit', async function(e) {
    e.preventDefault();
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;

    if (auth.login(username, password)) {
        await showDashboard();
    } else {
        alert('Nom d\'utilisateur ou mot de passe incorrect');
    }
});

// Événement logout
document.getElementById('logoutBtn').addEventListener('click', function() {
    auth.logout();
    showLogin();
});

// Fonctions de navigation
function showLogin() {
    document.getElementById('loginPage').classList.remove('hidden');
    document.getElementById('dashboardPage').classList.add('hidden');
    document.getElementById('username').focus();
}

async function showDashboard() {
    // Attendre que le storage soit prêt avant d'afficher le dashboard
    if (storage && storage.dataReady) {
        await storage.dataReady;
    }
    
    document.getElementById('loginPage').classList.add('hidden');
    document.getElementById('dashboardPage').classList.remove('hidden');
    
    // Afficher le nom d'utilisateur
    document.getElementById('userName').textContent = auth.getCurrentUser().nom;
    
    // Afficher/masquer les paramètres pour gestionnaire
    if (auth.isGerant()) {
        document.querySelectorAll('.gerant-only').forEach(el => {
            el.classList.add('show');
        });
    } else {
        document.querySelectorAll('.gerant-only').forEach(el => {
            el.classList.remove('show');
        });
    }
    
    // Afficher directement le tableau de bord
    navigateTo('dashboard');
}

// Vérifier l'authentification au chargement
window.addEventListener('DOMContentLoaded', async function() {
    if (auth.isLoggedIn()) {
        await showDashboard();
    } else {
        showLogin();
    }
});
