package com.project.api.controllers;

import com.project.api.entities.Artiste;
import com.project.api.services.ArtisteService;
import org.springframework.web.bind.annotation.*;
import org.springframework.http.ResponseEntity;
import java.util.List;
import org.springframework.http.HttpStatus;
@RestController
@RequestMapping("/api/artistes")
@CrossOrigin(origins = "http://localhost:5173") // AJOUTE CETTE LIGNE
public class ArtisteController {

    private final ArtisteService artisteService;

    public ArtisteController(ArtisteService artisteService) {
        this.artisteService = artisteService;
    }

    @GetMapping
    public List<Artiste> getAllArtistes() {
        return artisteService.getAllArtistes();
    }

    @PostMapping
    public Artiste createArtiste(@RequestBody Artiste artiste) {
        return artisteService.saveArtiste(artiste);
    }

    @PutMapping("/{id}")
    public Artiste updateArtiste(@PathVariable Long id, @RequestBody Artiste artisteDetails) {
        Artiste artiste = artisteService.getAllArtistes().stream()
                .filter(a -> a.getId().equals(id))
                .findFirst()
                .orElseThrow(() -> new RuntimeException("Artiste introuvable avec l'id : " + id));

        artiste.setNom(artisteDetails.getNom());
        artiste.setGenre(artisteDetails.getGenre());
        artiste.setBio(artisteDetails.getBio());
        artiste.setImageUrl(artisteDetails.getImageUrl());

        return artisteService.saveArtiste(artiste);
    }
    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteArtiste(@PathVariable Long id) {
        try {
            artisteService.deleteArtiste(id);
            return ResponseEntity.ok().body("Artiste supprimé avec succès");
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.CONFLICT)
                    .body("Impossible de supprimer cet artiste car il possède encore des albums liés.");
        }
    }
}