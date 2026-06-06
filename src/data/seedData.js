export const seedArtists = [
  { 
    id: 1, 
    nom: 'Sidiki Diabaté', 
    genre: 'Mandingue', 
    bio: 'Artiste international malien, virtuose de la kora et producteur de génie.', 
    image_url: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=400' 
  },
  { 
    id: 2, 
    nom: 'Wally Seck', 
    genre: 'Mbalax', 
    bio: 'Le prince de la musique sénégalaise contemporaine, leader du Raam Daan.', 
    image_url: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=400' 
  }
];

export const seedAlbums = [
  { id: 101, titre: 'Prestige', date_sortie: 2024, cover_url: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=400', artiste_id: 1 },
  { id: 102, titre: 'I Love You', date_sortie: 2025, cover_url: 'https://images.unsplash.com/photo-1506157786151-b8491531f063?w=400', artiste_id: 2 }
];

export const seedTracks = [
  { id: 201, titre: 'Kora King', numero_piste: 1, album_id: 101, audio_url: '' },
  { id: 202, titre: 'Bandiagara', numero_piste: 2, album_id: 101, audio_url: '' },
  { id: 203, titre: 'Amour Secret', numero_piste: 1, album_id: 102, audio_url: '' }
];