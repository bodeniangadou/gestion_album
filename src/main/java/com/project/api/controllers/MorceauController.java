package com.project.api.controllers;

import com.project.api.entities.Morceau;
import com.project.api.services.MorceauService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import com.project.api.repositories.MorceauRepository; // N'oublie pas l'import
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/morceaux")
@CrossOrigin(origins = "http://localhost:5173") // AJOUTE CETTE LIGNE
public class MorceauController {

    private final MorceauService morceauService;

    public MorceauController(MorceauService morceauService) {
        this.morceauService = morceauService;
    }

    @GetMapping
    public List<Morceau> getAllMorceaux() {
        return morceauService.getAllMorceaux();
    }
    @PostMapping
    public Morceau createMorceau(@RequestBody Morceau morceau) {
        return morceauService.saveMorceau(morceau);
    }

    @PutMapping("/{id}")
    public Morceau updateMorceau(@PathVariable Long id, @RequestBody Morceau morceauDetails) {
        morceauDetails.setId(id);
        return morceauService.saveMorceau(morceauDetails);
    }
    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteMorceau(@PathVariable Long id) {
        try {
            morceauService.deleteMorceau(id);
            return ResponseEntity.ok("{\"message\": \"Morceau supprimé\"}");
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body("{\"error\": \"" + e.getMessage() + "\"}");
        }
    }

}