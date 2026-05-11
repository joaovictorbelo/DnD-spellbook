import { useEffect } from 'react'
import { useSpellStore } from '../store/spellStore'
import type { Spell } from '../types/spell'
import spells from '../spells.json' // Vite tem suporte nativo para importar arquivos como texto

// ─── preparing the data from the JSON file ────────────────────────────────────
function formatSpells(raw: any[]): Spell[] {
  return raw.map(item => ({
    id: (item.id).toString(),
    name: item.name,
    source: item.source,
    page: item.page,
    level: item.level,
    levelNumber: item.level_number,
    school: item.school,
    isRitual: item.is_ritual,
    castingTime: item.casting_time,
    rangeFeet: item.range_feet,
    rangeMeters: item.range_meters,
    duration: item.duration,
    isConcentration: item.is_concentration,
    components: {
        verbal: item.components.includes('V'),
        somatico: item.components.includes('S'),
        material: item.components.includes('M'),
        descricaoMaterial: item.material_components
    },
    classes: item.classes,
    subclasses: item.subclasses,
    text: item.text,
    atHigherLevels: item.at_higher_levels,
  }))
}

// ─── Opção A: carrega o CSV de /public na inicialização ───────────────────────
// Coloque o arquivo em /public/spells.csv e use este hook no App.tsx

export function useInitSpells() {
  const { allSpells, loadSpells, setLoading, setLoadError } = useSpellStore()

  useEffect(() => {
    // Já tem dados? Não recarrega (vem do localStorage ou carregamento anterior)
    if (allSpells.length > 0) return

    async function load() {
      setLoading(true)
      try {
        loadSpells(formatSpells(spells))
      } catch (err) {
        setLoadError(err instanceof Error ? err.message : 'Erro desconhecido')
      } finally {
        setLoading(false)
      }
    }

    load()
  }, []) // roda uma única vez
}

// ─── Seletores prontos para uso em componentes ───────────────────────────────
 
export function useMagiasFiltradas() {
  return useSpellStore(s => s.getFilteredSpells())
}
 
export function useMagiaSelecionada() {
  const id = useSpellStore(s => s.selectedSpellId)
  const getMagia = useSpellStore(s => s.getSpellById)
  return id ? getMagia(id) : null
}
 
export function useStatusCarregamento() {
  const carregando = useSpellStore(s => s.isLoading)
  const erro       = useSpellStore(s => s.loadError)
  const total      = useSpellStore(s => s.allSpells.length)
  return { carregando, erro, total }
}