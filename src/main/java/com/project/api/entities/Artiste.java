package com.project.api.entities;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;
import java.util.List;
import com.fasterxml.jackson.annotation.JsonIgnore;

@Entity
@Table(name = "artistes")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Artiste {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 100)
    private String nom;

    @Column(length = 50)
    private String genre;

    @Column(columnDefinition = "TEXT")
    private String bio;
    @Column(name = "image_url")
    @com.fasterxml.jackson.annotation.JsonProperty("image_url")
    private String imageUrl;

    // Un artiste a plusieurs albums. On met @JsonIgnore pour éviter les boucles infinies lors de l'envoi en JSON.
    @OneToMany(mappedBy = "artiste", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    @JsonIgnore
    private List<Album> albums;
}