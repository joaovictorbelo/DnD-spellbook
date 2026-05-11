import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'
import type { Spell, SpellFilters, Preferences, Level } from '../types/spell'
import { DEFAULT_FILTERS } from '../types/spell'

// ─── Tipos do store ───────────────────────────────────────────────────────────

interface SpellStore {
  // ── Estado base ────────────────────────────────────────────────────────────
  /** Todos os feitiços carregados do CSV */
  allSpells: Spell[]
  /** Feitiços no spellbook do personagem ativo */
  spellbookIds: Set<string>
  /** Feitiços preparados hoje */
  preparedIds: Set<string>
  /** Filtros ativos */
  filters: SpellFilters
  /** Modo de visualização */
  view: Preferences
  /** ID do feitiço aberto no painel de detalhe */
  selectedSpellId: string | null
  /** true enquanto o CSV está sendo carregado/parseado */
  isLoading: boolean
  /** Mensagem de erro de carregamento, se houver */
  loadError: string | null

  // ── Ações — dados ──────────────────────────────────────────────────────────
  loadSpells: (spells: Spell[]) => void
  clearSpells: () => void

  // ── Ações — spellbook ──────────────────────────────────────────────────────
  addToSpellbook:      (id: string) => void
  removeFromSpellbook: (id: string) => void
  toggleSpellbook:     (id: string) => void

  // ── Ações — preparados ─────────────────────────────────────────────────────
  prepareSpell:   (id: string) => void
  unprepareSpell: (id: string) => void
  togglePrepared: (id: string) => void
  /** Limpa todos os preparados (Long Rest) */
  clearPrepared:  () => void

  // ── Ações — filtros ────────────────────────────────────────────────────────
  setFilter:    <K extends keyof SpellFilters>(key: K, value: SpellFilters[K]) => void
  toggleFilter: <K extends keyof SpellFilters>(
    key: K,
    value: SpellFilters[K] extends (infer T)[] ? T : never
  ) => void
  resetFilters: () => void

  // ── Ações — UI ─────────────────────────────────────────────────────────────
  setView:          (prefs: Partial<Preferences>) => void
  selectSpell:      (id: string | null) => void
  setLoading:       (v: boolean) => void
  setLoadError:     (msg: string | null) => void

  // ── Seletores derivados ────────────────────────────────────────────────────
  getFilteredSpells: () => Spell[]
  getSpellById:      (id: string) => Spell | undefined
  getSpellsByLevel:  (level: Level) => Spell[]
}

// ─── Lógica de filtragem ──────────────────────────────────────────────────────

function applyFilters(spells: Spell[], filters: SpellFilters, preparedIds: Set<string>): Spell[] {
  const {
    search, levels, schools, classes, castingTime,
    onlyRitual, onlyConcentration, onlyPrepared,
  } = filters

  const searchLower = search.toLowerCase()

  return spells.filter(spell => {
    if (search && !spell.name.toLowerCase().includes(searchLower) &&
        !spell.text.toLowerCase().includes(searchLower)) return false

    if (levels.length && !levels.includes(spell.levelNumber)) return false
    if (schools.length && !schools.includes(spell.school)) return false
    if (castingTime.length && !castingTime.includes(spell.castingTime as never)) return false

    if (classes.length) {
      if (!spell.classes.some(c => classes.includes(c))) return false
    }

    if (onlyRitual && !spell.isRitual) return false
    if (onlyConcentration && !spell.isConcentration) return false
    if (onlyPrepared && !preparedIds.has(spell.id)) return false

    return true
  })
}

// ─── Store ───────────────────────────────────────────────────────────────────

export const useSpellStore = create<SpellStore>()(
  persist(
    (set, get) => ({
      // Estado inicial
      allSpells:      [],
      spellbookIds:   new Set(),
      preparedIds:    new Set(),
      filters:        DEFAULT_FILTERS,
      view:           { mode: 'cards', sortBy: 'level', sortDir: 'asc' },
      selectedSpellId: null,
      isLoading:      false,
      loadError:      null,

      // ── Dados ───────────────────────────────────────────────────────────────
      loadSpells: (spells) => set({ allSpells: spells, loadError: null }),
      clearSpells: () => set({ allSpells: [], spellbookIds: new Set(), preparedIds: new Set() }),

      // ── Spellbook ───────────────────────────────────────────────────────────
      addToSpellbook: (id) =>
        set(s => ({ spellbookIds: new Set([...s.spellbookIds, id]) })),

      removeFromSpellbook: (id) =>
        set(s => {
          const next = new Set(s.spellbookIds)
          next.delete(id)
          const prepared = new Set(s.preparedIds)
          prepared.delete(id) // remove de preparados também
          return { spellbookIds: next, preparedIds: prepared }
        }),

      toggleSpellbook: (id) => {
        const { spellbookIds, addToSpellbook, removeFromSpellbook } = get()
        spellbookIds.has(id) ? removeFromSpellbook(id) : addToSpellbook(id)
      },

      // ── Preparados ──────────────────────────────────────────────────────────
      prepareSpell: (id) =>
        set(s => ({ preparedIds: new Set([...s.preparedIds, id]) })),

      unprepareSpell: (id) =>
        set(s => {
          const next = new Set(s.preparedIds)
          next.delete(id)
          return { preparedIds: next }
        }),

      togglePrepared: (id) => {
        const { preparedIds, prepareSpell, unprepareSpell } = get()
        preparedIds.has(id) ? unprepareSpell(id) : prepareSpell(id)
      },

      clearPrepared: () => set({ preparedIds: new Set() }),

      // ── Filtros ─────────────────────────────────────────────────────────────
      setFilter: (key, value) =>
        set(s => ({ filters: { ...s.filters, [key]: value } })),

      toggleFilter: (key, value) =>
        set(s => {
          const current = s.filters[key] as unknown[]
          const exists  = current.includes(value)
          return {
            filters: {
              ...s.filters,
              [key]: exists
                ? current.filter(v => v !== value)
                : [...current, value],
            },
          }
        }),

      resetFilters: () => set({ filters: DEFAULT_FILTERS }),

      // ── UI ──────────────────────────────────────────────────────────────────
      setView:      (prefs) => set(s => ({ view: { ...s.view, ...prefs } })),
      selectSpell:  (id)    => set({ selectedSpellId: id }),
      setLoading:   (v)     => set({ isLoading: v }),
      setLoadError: (msg)   => set({ loadError: msg }),

      // ── Seletores ───────────────────────────────────────────────────────────
      getFilteredSpells: () => {
        const { allSpells, filters, preparedIds, view } = get()
        const filtered = applyFilters(allSpells, filters, preparedIds)

        return [...filtered].sort((a, b) => {
          let cmp = 0
          switch (view.sortBy) {
            case 'name':        cmp = a.name.localeCompare(b.name);   break
            case 'level':       cmp = a.levelNumber - b.levelNumber; break
            case 'school':      cmp = a.school.localeCompare(b.school); break
            case 'castingTime': cmp = a.castingTime.localeCompare(b.castingTime); break
          }
          return view.sortDir === 'asc' ? cmp : -cmp
        })
      },

      getSpellById:     (id) => get().allSpells.find(s => s.id === id),
      getSpellsByLevel: (level) => get().allSpells.filter(s => s.levelNumber === level),
    }),

    {
      name: 'grimorio-spells',
      storage: createJSONStorage(() => localStorage),
      // Não persiste os feitiços em si (são grandes) — só o spellbook e preferências.
      // Os feitiços são recarregados do CSV/public na inicialização.
      partialize: (state) => ({
        spellbookIds: [...state.spellbookIds],   // Set não serializa direto
        preparedIds:  [...state.preparedIds],
        filters:      state.filters,
        view:         state.view,
      }),
      // Rehydrate: arrays de volta para Set
      onRehydrateStorage: () => (state) => {
        if (state) {
          state.spellbookIds = new Set(state.spellbookIds as unknown as string[])
          state.preparedIds  = new Set(state.preparedIds  as unknown as string[])
        }
      },
    }
  )
)