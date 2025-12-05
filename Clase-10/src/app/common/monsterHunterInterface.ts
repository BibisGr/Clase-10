export interface Monster {
  id: number
  type: string
  species: string
  elements: string[]
  name: string
  description: string
  ailments: Ailment[]
  locations: Location[]
  resistances: Resistance[]
  weaknesses: Weakness[]
  rewards: Reward[]
}

export interface Ailment {
  id: number
  name: string
  description: string
  recovery: Recovery
  protection: Protection
}

export interface Recovery {
  actions: string[]
  items: Item[]
}

export interface Item {
  id: number
  rarity: number
  value: number
  carryLimit: number
  name: string
  description: string
}

export interface Protection {
  skills: Skill[]
  items: Item2[]
}

export interface Skill {
  id: number
  name: string
  description: string
}

export interface Item2 {
  id: number
  rarity: number
  value: number
  carryLimit: number
  name: string
  description: string
}

export interface Location {
  id: number
  zoneCount: number
  name: string
}

export interface Resistance {
  element: string
  condition?: string
}

export interface Weakness {
  element: string
  stars: number
  condition?: string
}

export interface Reward {
  id: number
  item: Item3
  conditions: Condition[]
}

export interface Item3 {
  id: number
  rarity: number
  carryLimit: number
  value: number
  name: string
  description: string
}

export interface Condition {
  type: string
  rank: string
  quantity: number
  chance: number
  subtype?: string
}
