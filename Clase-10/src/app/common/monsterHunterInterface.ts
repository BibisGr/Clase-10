export interface MonsterHunterInterface{
 total: number
  monsters: Monster[]
}

export interface Monster {
  monster_id: string
  name: string
  element: string
  another_name: string
  category: string
  title: string[]
  ranking: Ranking[]
  image_url: string
  bgm: Bgm[]
}

export interface Ranking {
  ranking: string
  vote_year: string
}

export interface Bgm {
  name?: string
  url: string
}
