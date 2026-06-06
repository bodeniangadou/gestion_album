package com.project.api.entities;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

@Entity
@Table(name = "morceaux")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Morceau {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 150)
    private String titre;

    private Integer numeroPiste;

    @Column(name = "audio_url")
    private String audioUrl;

    @ManyToOne
    @JoinColumn(name = "album_id", nullable = false)
    @JsonIgnoreProperties("morceaux")
    private Album album;
}