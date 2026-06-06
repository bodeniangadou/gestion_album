package com.project.api.services;

import com.project.api.entities.Artiste;
import com.project.api.repositories.ArtisteRepository;
import com.project.api.repositories.AlbumRepository; // 1. OBLIGATOIRE : L'import
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ArtisteService {

    private final ArtisteRepository artisteRepository;
    private final AlbumRepository albumRepository; // 2. OBLIGATOIRE : Déclaration du champ

    // 3. OBLIGATOIRE : Injection via le constructeur
    public ArtisteService(ArtisteRepository artisteRepository, AlbumRepository albumRepository) {
        this.artisteRepository = artisteRepository;
        this.albumRepository = albumRepository;
    }

    public List<Artiste> getAllArtistes() {
        return artisteRepository.findAll();
    }

    public Artiste saveArtiste(Artiste artiste) {
        return artisteRepository.save(artiste);
    }

    public void deleteArtiste(Long id) {
        // C'est ici que la vérification se fait
        if (albumRepository.existsByArtisteId(id)) {
            throw new IllegalArgumentException("Impossible de supprimer cet artiste : il possède des albums.");
        }
        artisteRepository.deleteById(id);
    }
}