package com.project.api.repositories;

import com.project.api.entities.Album;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface AlbumRepository extends JpaRepository<Album, Long> {
    boolean existsByArtisteId(Long artisteId);}