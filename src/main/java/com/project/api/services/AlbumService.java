package com.project.api.services;

import com.project.api.entities.Album;
import com.project.api.repositories.AlbumRepository;
import com.project.api.repositories.MorceauRepository; // 1. OBLIGATOIRE : L'import
import org.springframework.stereotype.Service;
import java.util.Optional; // <--- AJOUTE CETTE LIGNE
import java.util.List;

@Service
public class AlbumService {

    private final AlbumRepository albumRepository;
    private final MorceauRepository morceauRepository; // 2. OBLIGATOIRE : La déclaration du champ

    // 3. OBLIGATOIRE : L'injection via le constructeur
    public AlbumService(AlbumRepository albumRepository, MorceauRepository morceauRepository) {
        this.albumRepository = albumRepository;
        this.morceauRepository = morceauRepository;
    }
    public Optional<Album> getAlbumById(Long id) {
        return albumRepository.findById(id);
    }
    public List<Album> getAllAlbums() {
        return albumRepository.findAll();
    }

    public Album saveAlbum(Album album) {
        return albumRepository.save(album);
    }

    public void deleteAlbum(Long id) {
        // C'est ici que tu utilisais la variable qui posait problème
        if (morceauRepository.existsByAlbumId(id)) {
            throw new IllegalArgumentException("Impossible de supprimer cet album : il contient des morceaux.");
        }
        albumRepository.deleteById(id);
    }
}