// ============================================================
// Grimório Digital — Tipos base (PT-BR)
// ============================================================

export type school =
  | 'Abjuração'
  | 'Adivinhação'
  | 'Conjuração'
  | 'Encantamento'
  | 'Evocação'
  | 'Ilusão'
  | 'Necromancia'
  | 'Transmutação'

export type characterClass =
  | 'Artífice'
  | 'Bardo'
  | 'Clérigo'
  | 'Druida'
  | 'Feiticeiro'
  | 'Mago'
  | 'Paladino'
  | 'Ranger'
  | 'Bruxo'

export type castingTime =
  | 'Ação'
  | 'Bônus'
  | 'Reação'
  | '1 minuto.'
  | '10 minutos.'
  | '1 hora.'
  | '8 horas.'
  | '12 horas.'
  | '24 horas.'

/** 0 = Truque, 1–9 = níveis de magia */
export type level = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9

// ============================================================
// Componentes de conjuração
// ============================================================

export interface Components {
  verbal: boolean
  somatico: boolean
  material: boolean
  /** Ex: "um pouco de esponja", null se não tiver */
  descricaoMaterial: string | null
}

// ============================================================
// Modelo de um feitiço
// ============================================================

export interface Spell {
  /** Slug gerado do nome: "bola-de-fogo" */
  id: number
  name: string
  source: string
  page: number
  /** Texto original do level: "1º", "Truques", etc. */
  level: string
  /** Número para ordenação/filtro: 0–9 */
  levelNumber: level
  school: school
  isRitual: boolean
  castingTime: castingTime | string
  rangeFeet: string
  rangeMeters: string
  duration: string
  isConcentration: boolean
  components: Components
  classes: characterClass[]
  subclasses: string
  text: string
  atHigherLevels: string | null
}

// ============================================================
// Spell Slots — tabela oficial full-caster (PHB)
// ============================================================

export const SLOTS_FULL_CASTER: Record<number, Partial<Record<level, number>>> = {
  1:  { 1: 2 },
  2:  { 1: 3 },
  3:  { 1: 4, 2: 2 },
  4:  { 1: 4, 2: 3 },
  5:  { 1: 4, 2: 3, 3: 2 },
  6:  { 1: 4, 2: 3, 3: 3 },
  7:  { 1: 4, 2: 3, 3: 3, 4: 1 },
  8:  { 1: 4, 2: 3, 3: 3, 4: 2 },
  9:  { 1: 4, 2: 3, 3: 3, 4: 3, 5: 1 },
  10: { 1: 4, 2: 3, 3: 3, 4: 3, 5: 2 },
  11: { 1: 4, 2: 3, 3: 3, 4: 3, 5: 2, 6: 1 },
  12: { 1: 4, 2: 3, 3: 3, 4: 3, 5: 2, 6: 1 },
  13: { 1: 4, 2: 3, 3: 3, 4: 3, 5: 2, 6: 1, 7: 1 },
  14: { 1: 4, 2: 3, 3: 3, 4: 3, 5: 2, 6: 1, 7: 1 },
  15: { 1: 4, 2: 3, 3: 3, 4: 3, 5: 2, 6: 1, 7: 1, 8: 1 },
  16: { 1: 4, 2: 3, 3: 3, 4: 3, 5: 2, 6: 1, 7: 1, 8: 1 },
  17: { 1: 4, 2: 3, 3: 3, 4: 3, 5: 2, 6: 1, 7: 1, 8: 1, 9: 1 },
  18: { 1: 4, 2: 3, 3: 3, 4: 3, 5: 3, 6: 1, 7: 1, 8: 1, 9: 1 },
  19: { 1: 4, 2: 3, 3: 3, 4: 3, 5: 3, 6: 2, 7: 1, 8: 1, 9: 1 },
  20: { 1: 4, 2: 3, 3: 3, 4: 3, 5: 3, 6: 2, 7: 2, 8: 1, 9: 1 },
}

// ============================================================
// Estado de slots de um personagem
// ============================================================

export interface slotsState {
  total: number
  usados: number
}

export interface Charcter {
  id: string
  nome: string
  classe: characterClass
  nivel: number
  /** Slots customizáveis por nível (preenchidos a partir de SLOTS_FULL_CASTER) */
  slots: Partial<Record<level, slotsState>>
  /** IDs de magias no grimório */
  grimorio: string[]
  /** IDs de magias preparadas hoje */
  preparadas: string[]
  criadoEm: string
  atualizadoEm: string
}

// ============================================================
// Filtros da listagem
// ============================================================

export interface SpellFilters {
  busca: string
  niveis: level[]
  escolas: school[]
  classes: characterClass[]
  tempoConjuracao: string[]
  apenasRitual: boolean
  apenasConcentracao: boolean
  apenasPreparadas: boolean
}

export const FILTROS_PADRAO: SpellFilters = {
  busca: '',
  niveis: [],
  escolas: [],
  classes: [],
  tempoConjuracao: [],
  apenasRitual: false,
  apenasConcentracao: false,
  apenasPreparadas: false,
}

// ============================================================
// Preferências de visualização
// ============================================================

export type Visualization = 'cards' | 'lista'

export interface Preferences {
  modo: Visualization
  ordenarPor: 'nome' | 'nivel' | 'escola' | 'tempoConjuracao'
  direcao: 'asc' | 'desc'
}