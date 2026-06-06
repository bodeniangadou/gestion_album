const API_BASE_URL = "http://localhost:8080/api";

// Helper pour gérer les erreurs de fetch et les réponses
// Dans src/services/api.js

const handleFetch = async (url, options = {}) => {
    // 1. On effectue la requête
    const response = await fetch(url, {
        ...options,
        headers: {
            'Content-Type': 'application/json',
            ...options.headers
        }
    });

    // 2. On vérifie si la réponse est en erreur (code 400, 500, etc.)
    if (!response.ok) {
        // On récupère le message d'erreur envoyé par le backend (ton exception)
        const errorText = await response.text();
        throw new Error(errorText || `Erreur serveur: ${response.status}`);
    }

    // 3. On vérifie si la réponse contient du contenu avant de parser en JSON
    // (Parfois DELETE ou PUT renvoient du vide)
    const text = await response.text();
    return text ? JSON.parse(text) : null;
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
        return handleFetch(`${API_BASE_URL}/albums`);
    },
    create: async (albumData) => {
        return handleFetch(`${API_BASE_URL}/albums`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(albumData)
        });
    },
    // Mettre à jour un album (PUT)
    update: async (id, albumData) => {
        return handleFetch(`${API_BASE_URL}/albums/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(albumData)
        });
    },
    // Supprimer un album (DELETE)
    delete: async (id) => {
        return handleFetch(`${API_BASE_URL}/albums/${id}`, {
            method: 'DELETE'
        });
    }
};

export const morceauxService = {
    getAll: async () => {
        return handleFetch(`${API_BASE_URL}/morceaux`);
    },
    create: async (morceauxData) => {
        return handleFetch(`${API_BASE_URL}/morceaux`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(morceauxData)
        });
    },
    // Mettre à jour un morceau (PUT)
    update: async (id, morceauxData) => {
        return handleFetch(`${API_BASE_URL}/morceaux/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(morceauxData)
        });
    },
    // Supprimer un morceau (DELETE)
    delete: async (id) => {
        return handleFetch(`${API_BASE_URL}/morceaux/${id}`, {
            method: 'DELETE'
        });
    },
    createWithFile: async (formData) => {
        return handleFetch(`${API_BASE_URL}/morceaux/upload`, {
            method: 'POST',
            body: formData
        });
    }
};