const API_BASE_URL = "http://localhost:8080/api";

// Helper pour gérer les erreurs de fetch et les réponses
const handleFetch = async (url, options = {}) => {
    try {
        console.log(`📤 Requête: ${options.method || 'GET'} ${url}`);
        const response = await fetch(url, options);
        
        if (!response.ok) {
            try {
                const errorData = await response.json();
                const errorMsg = errorData.message || errorData.error || `Erreur ${response.status}`;
                throw new Error(errorMsg);
            } catch (e) {
                throw new Error(`Erreur ${response.status}: ${response.statusText}`);
            }
        }
        
        const data = await response.json();
        console.log(`✅ Succès: ${options.method || 'GET'} ${url}`, data);
        return data;
    } catch (error) {
        console.error(`❌ Erreur fetch: ${url}`, error.message);
        // Vérifier si c'est une erreur de connexion
        if (error.message.includes('Failed to fetch')) {
            throw new Error(`Impossible de se connecter à ${API_BASE_URL}. Le serveur est-il lancé? (Port 8080)`);
        }
        throw error;
    }
};

export const artisteService = {
    // Récupérer tous les artistes (GET)
    getAll: async () => {
        return handleFetch(`${API_BASE_URL}/artistes`);
    },
    // Ajouter un artiste (POST)
    create: async (artisteData) => {
        return handleFetch(`${API_BASE_URL}/artistes`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(artisteData)
        });
    },
    // Mettre à jour un artiste (PUT)
    update: async (id, artisteData) => {
        return handleFetch(`${API_BASE_URL}/artistes/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(artisteData)
        });
    },
    // Supprimer un artiste (DELETE)
    delete: async (id) => {
        return handleFetch(`${API_BASE_URL}/artistes/${id}`, {
            method: 'DELETE'
        });
    }
};

export const albumService = {
    getAll: async () => {
        const response = await fetch(`${API_BASE_URL}/albums`);
        if (!response.ok) throw new Error("Erreur lors de la récupération des albums");
        return await response.json();
    },
    create: async (albumData) => {
        const response = await fetch(`${API_BASE_URL}/albums`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(albumData)
        });
        if (!response.ok) throw new Error("Erreur lors de la création de l'album");
        return await response.json();
    },
    // Mettre à jour un album (PUT)
    update: async (id, albumData) => {
        const response = await fetch(`${API_BASE_URL}/albums/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(albumData)
        });
        if (!response.ok) {
            try {
                const errorData = await response.json();
                throw new Error(errorData.message || `Erreur ${response.status}: ${response.statusText}`);
            } catch (e) {
                throw new Error(`Erreur ${response.status}: ${response.statusText}`);
            }
        }
        return await response.json();
    },
    // Supprimer un album (DELETE)
    delete: async (id) => {
        const response = await fetch(`${API_BASE_URL}/albums/${id}`, {
            method: 'DELETE'
        });
        if (!response.ok) {
            try {
                const errorData = await response.json();
                throw new Error(errorData.message || `Erreur ${response.status}: ${response.statusText}`);
            } catch (e) {
                throw new Error(`Erreur ${response.status}: ${response.statusText}`);
            }
        }
        return await response.json();
    }
};

export const morceauxService = {
    getAll: async () => {
        const response = await fetch(`${API_BASE_URL}/morceaux`);
        if (!response.ok) throw new Error("Erreur lors de la récupération des morceaux");
        return await response.json();
    },
    create: async (morceauxData) => {
        const response = await fetch(`${API_BASE_URL}/morceaux`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(morceauxData)
        });
        if (!response.ok) throw new Error("Erreur lors de la création du morceau");
        return await response.json();
    },
    // Mettre à jour un morceau (PUT)
    update: async (id, morceauxData) => {
        const response = await fetch(`${API_BASE_URL}/morceaux/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(morceauxData)
        });
        if (!response.ok) {
            try {
                const errorData = await response.json();
                throw new Error(errorData.message || `Erreur ${response.status}: ${response.statusText}`);
            } catch (e) {
                throw new Error(`Erreur ${response.status}: ${response.statusText}`);
            }
        }
        return await response.json();
    },
    // Supprimer un morceau (DELETE)
    delete: async (id) => {
        const response = await fetch(`${API_BASE_URL}/morceaux/${id}`, {
            method: 'DELETE'
        });
        if (!response.ok) {
            try {
                const errorData = await response.json();
                throw new Error(errorData.message || `Erreur ${response.status}: ${response.statusText}`);
            } catch (e) {
                throw new Error(`Erreur ${response.status}: ${response.statusText}`);
            }
        }
        return await response.json();
    },
    createWithFile: async (formData) => {
        const response = await fetch(`${API_BASE_URL}/morceaux/upload`, {
            method: 'POST',
            body: formData
        });
        if (!response.ok) throw new Error("Erreur lors de la création du morceau avec fichier");
        return await response.json();
    }
};