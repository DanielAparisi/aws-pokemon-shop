export interface Pokemon {
  id: number
  name: string
  image: string
  types: string[]
  price: number
}

export interface CartItem extends Pokemon {
  quantity: number
}

export interface PokeApiListResponse {
  results: { name: string; url: string }[]
}

export interface PokeApiDetailResponse {
  id: number
  name: string
  base_experience: number | null
  sprites: {
    front_default: string | null
    other?: {
      'official-artwork'?: {
        front_default: string | null
      }
    }
  }
  types: { type: { name: string } }[]
}
