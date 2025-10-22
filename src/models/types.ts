export interface City {
  id: number;
  name: string;
  description?: string;
  created_at: string;
  updated_at: string;
}

export interface CardType {
  id: number;
  name: string;
  description?: string;
  element: string;
  created_at: string;
  updated_at: string;
}

export interface Card {
  id: number;
  name: string;
  card_type_id: number;
  power_level: number;
  city_id: number;
  image_url: string;
  description?: string;
  created_at: string;
  updated_at: string;
}

export interface CardWithDetails extends Card {
  card_type: CardType;
  city: City;
}

// DTOs para crear/actualizar
export interface CreateCardDTO {
  name: string;
  card_type_id: number;
  power_level: number;
  city_id: number;
  image_url: string;
  description?: string;
}

export interface UpdateCardDTO {
  name?: string;
  card_type_id?: number;
  power_level?: number;
  city_id?: number;
  image_url?: string;
  description?: string;
}

export interface CreateCityDTO {
  name: string;
  description?: string;
}

export interface CreateCardTypeDTO {
  name: string;
  element: string;
  description?: string;
}
