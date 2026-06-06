package com.project.api.controllers;

import com.project.api.entities.Album;
import com.project.api.services.AlbumService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/albums")
@CrossOrigin(origins = "http://localhost:5173") // AJOUTE CETTE LIGNE
public class AlbumController {

    private final AlbumService albumService;

    public AlbumController(AlbumService albumService) {
        this.albumService = albumService;
    }

    @GetMapping
    public List<Album> getAllAlbums() {
        return albumService.getAllAlbums();
    }

    @PostMapping
    public Album createAlbum(@RequestBody Album album) {
        return albumService.saveAlbum(album);
    }
    @PutMapping("/{id}")
    public Album updateAlbum(@PathVariable Long id, @RequestBody Album albumDetails) {
        return albumService.getAlbumById(id)
                .map(albumExistant -> {
                    albumExistant.setTitre(albumDetails.getTitre());
                    albumExistant.setCoverUrl(albumDetails.getCoverUrl());
                    albumExistant.setDateSortie(albumDetails.getDateSortie());

                    if (albumDetails.getArtiste() != null) {
                        albumExistant.setArtiste(albumDetails.getArtiste());
                    }

                    return albumService.saveAlbum(albumExistant);
                })
                .orElseThrow(() -> new RuntimeException("Album non trouvé avec l'id : " + id));
    }
    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteAlbum(@PathVariable Long id) {
        try {
            albumService.deleteAlbum(id);
            return ResponseEntity.ok("{\"message\": \"Album supprimé\"}");
        } catch (IllegalArgumentException e) {
            return ResponseEntity.status(HttpStatus.CONFLICT).body("{\"error\": \"" + e.getMessage() + "\"}");
        }
    }
}