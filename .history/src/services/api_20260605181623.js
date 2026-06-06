const API_BASE_URL = "http://localhost:8080/api";

export const artisteService = {
    // Récupérer tous les artistes (GET)
    getAll: async () => {
        const response = await fetch(`${API_BASE_URL}/artistes`);
        if (!response.ok) throw new Error("Erreur lors de la récupération des artistes");
        return await response.json();
    },
    // Ajouter un artiste (POST)
    create: async (artisteData) => {
        const response = await fetch(`${API_BASE_URL}/artistes`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(artisteData)
        });
        if (!response.ok) throw new Error("Erreur lors de la création de l'artiste");
        return await response.json();
    }
};

const API_BASE_URL = "http://localhost:8080/api";

export const artisteService = {
    // Récupérer tous les artistes (GET)
    getAll: async () => {
        const response = await fetch(`${API_BASE_URL}/artistes`);
        if (!response.ok) throw new Error("Erreur lors de la récupération des artistes");
        return await response.json();
    },
    // Ajouter un artiste (POST)
    create: async (artisteData) => {
        const response = await fetch(`${API_BASE_URL}/artistes`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(artisteData)
        });
        if (!response.ok) throw new Error("Erreur lors de la création de l'artiste");
        return await response.json();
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
    }
};