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
    },
    // Mettre à jour un artiste (PUT)
    update: async (id, artisteData) => {
        const response = await fetch(`${API_BASE_URL}/artistes/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(artisteData)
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
    // Supprimer un artiste (DELETE)
    delete: async (id) => {
        const response = await fetch(`${API_BASE_URL}/artistes/${id}`, {
            method: 'DELETE'
        });
        if (!response.ok) throw new Error("Erreur lors de la suppression de l'artiste");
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