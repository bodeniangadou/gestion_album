package com.project.api.entities;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;
import java.util.List;
import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.annotation.JsonProperty;
@Entity
@Table(name = "albums")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Album {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 150)
    private String titre;
    @JsonProperty("date_sortie") // 👈 Force Spring à lire "date_sortie" venant du JSON de React
    private Integer dateSortie;

    @JsonProperty("cover_url")   // 👈 Force Spring à lire "cover_url" venant du JSON de React
    private String coverUrl;

    // Plusieurs albums appartiennent à un seul artiste
    @ManyToOne
    @JoinColumn(name = "artiste_id", nullable = false)
    private Artiste artiste;

    // Un album contient plusieurs morceaux
    @OneToMany(mappedBy = "album", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    @JsonIgnore
    private List<Morceau> morceaux;
}