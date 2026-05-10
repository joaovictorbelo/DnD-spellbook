// import { useInitSpells } from './hooks/useSpells'
import { useSpellStore }  from './store/spellstore'
 
// ─── Wiring de exemplo ────────────────────────────────────────────────────────
// Este arquivo mostra como conectar o CSV ao store na inicialização
// e como consumir os dados em qualquer componente.
 
export default function App() {
  // 1. Carrega /public/spells.csv automaticamente ao montar
  // useInitSpells()
 
  const isLoading      = useSpellStore(s => s.isLoading)
  const loadError      = useSpellStore(s => s.loadError)
  const allSpells      = useSpellStore(s => s.allSpells)
  const getFiltered    = useSpellStore(s => s.getFilteredSpells)
  const toggleFilter   = useSpellStore(s => s.toggleFilter)
  const togglePrepared = useSpellStore(s => s.togglePrepared)
  const preparedIds    = useSpellStore(s => s.preparedIds)
 
  if (isLoading) return <div>Carregando grimório…</div>
  if (loadError) return <div>Erro: {loadError}</div>
 
  const filtered = getFiltered()
 
  return (
    <div>
      <h1>Grimório — {allSpells.length} feitiços</h1>
 
      {/* Exemplo: filtrar por escola */}
      <button onClick={() => toggleFilter('schools', 'Necromancia')}>
        Toggle Necromancia
      </button>
 
      {/* Exemplo: listar feitiços filtrados */}
      <ul>
        {filtered.map(spell => (
          <li key={spell.id}>
            <strong>{spell.name}</strong> — Lv {spell.level} {spell.school}
            <button onClick={() => togglePrepared(spell.id)}>
              {preparedIds.has(spell.id) ? '✓ Preparado' : 'Preparar'}
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}