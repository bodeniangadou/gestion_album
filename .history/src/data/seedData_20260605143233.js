import { v4 as uuidv4 } from 'uuid'

export const artistesInitiaux = [
  {
    id: uuidv4(),
    nom: "Jul",
    genre: "Rap",
    biographie: "Rappeur marseillais, figure emblématique du rap français",
    image_url: "https://via.placeholder.com/200x200?text=Jul"
  },
  {
    id: uuidv4(),
    nom: "Aya Nakamura",
    genre: "R&B",
    biographie: "Chanteuse française d'origine malienne",
    image_url: "https://via.placeholder.com/200x200?text=Aya+Nakamura"
  },
  {
    id: uuidv4(),
    nom: "Booba",
    genre: "Rap",
    biographie: "Rappeur français, icône du rap",
    image_url: "https://via.placeholder.com/200x200?text=Booba"
  }
]

export const albumsInitiaux = [
  {
    id: uuidv4(),
    titre: "C'est quand qu'il s'éteint ?",
    date_sortie: 2020,
    cover_url: "https://via.placeholder.com/200x200?text=Album",
    artiste_id: artistesInitiaux[0].id
  },
  {
    id: uuidv4(),
    titre: "Extraterrestre",
    date_sortie: 2018,
    cover_url: "https://via.placeholder.com/200x200?text=Album",
    artiste_id: artistesInitiaux[0].id
  },
  {
    id: uuidv4(),
    titre: "Nakamura",
    date_sortie: 2018,
    cover_url: "https://via.placeholder.com/200x200?text=Album",
    artiste_id: artistesInitiaux[1].id
  },
  {
    id: uuidv4(),
    titre: "ULTRA",
    date_sortie: 2021,
    cover_url: "https://via.placeholder.com/200x200?text=Album",
    artiste_id: artistesInitiaux[2].id
  }
]

export const morceauxInitiaux = [
  {
    id: uuidv4(),
    titre: "Mon son",
    duree: 180,
    numero_piste: 1,
    audio_url: null,
    album_id: albumsInitiaux[0].id
  },
  {
    id: uuidv4(),
    titre: "La machine",
    duree: 210,
    numero_piste: 2,
    audio_url: null,
    album_id: albumsInitiaux[0].id
  },
  {
    id: uuidv4(),
    titre: "Djadja",
    duree: 195,
    numero_piste: 1,
    audio_url: null,
    album_id: albumsInitiaux[2].id
  }
]