package com.project.api.repositories;

import com.project.api.entities.Morceau;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface MorceauRepository extends JpaRepository<Morceau, Long> {

    boolean existsByAudioUrl(String audioUrl);
    boolean existsByAlbumId(Long albumId);
}