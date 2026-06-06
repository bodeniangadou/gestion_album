package com.project.api.services;

import com.project.api.entities.Album;
import com.project.api.entities.Morceau;
import com.project.api.repositories.AlbumRepository;
import com.project.api.repositories.MorceauRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class MorceauService {

    private final MorceauRepository morceauRepository;
    private final AlbumRepository albumRepository; // <--- On ajoute le repository de l'album
    public MorceauService(MorceauRepository morceauRepository, AlbumRepository albumRepository) {
        this.morceauRepository = morceauRepository;
        this.albumRepository = albumRepository;
    }

    public List<Morceau> getAllMorceaux() {
        return morceauRepository.findAll();
    }
    public Morceau saveMorceau(Morceau morceau) {
        // Si un album est lié au morceau, on cherche l'album complet dans la BDD
        if (morceau.getAlbum() != null && morceau.getAlbum().getId() != null) {
            Album album = albumRepository.findById(morceau.getAlbum().getId())
                    .orElseThrow(() -> new RuntimeException("Album non trouvé"));
            morceau.setAlbum(album); // On lie l'objet complet
        }
        return morceauRepository.save(morceau);
    }
    public void deleteMorceau(Long id) {
        if (!morceauRepository.existsById(id)) {
            throw new IllegalArgumentException("Le morceau à supprimer n'existe pas.");
        }
        morceauRepository.deleteById(id);
    }
}