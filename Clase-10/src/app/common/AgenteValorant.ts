export interface AgenteValorantInterface{
  status: number
  data: Data
}

export interface Data {
  uuid: string
  displayName: string
  description: string
  developerName: string
  releaseDate: string
  characterTags: any
  displayIcon: string
  displayIconSmall: string
  bustPortrait: string
  fullPortrait: string
  fullPortraitV2: string
  killfeedPortrait: string
  minimapPortrait: string
  homeScreenPromoTileImage: any
  background: string
  backgroundGradientColors: string[]
  assetPath: string
  isFullPortraitRightFacing: boolean
  isPlayableCharacter: boolean
  isAvailableForTest: boolean
  isBaseContent: boolean
  role: Role
  recruitmentData: any
  abilities: Ability[]
  voiceLine: any
}

export interface Role {
  uuid: string
  displayName: string
  description: string
  displayIcon: string
  assetPath: string
}

export interface Ability {
  slot: string
  displayName: string
  description: string
  displayIcon: string
}
