export type Pokemon = {
  name: string;
  url: string;
};

export interface PokemonReponse {
  count: number;
  next: string;
  previous: string;
  results: Pokemon[];
}

export interface PokemonCardProps {
  item: Pokemon;
  index: number;
}

export interface Stat {
  base_stat: number;
  stat: { name: string };
}

export interface Ability {
  ability: { name: string };
}

export interface Type {
  type: { name: string };
}

export interface PokemonResponse {
  id: number;
  name: string;
  height: number;
  weight: number;
  base_experience: number;
  sprites: any;
  abilities: Ability[];
  stats: Stat[];
  types: Type[];
}
