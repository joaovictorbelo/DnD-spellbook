import { useInitSpells } from './hooks/useSpells'
import { useSpellStore } from './store/spellStore'
import { SpellCard } from './components'
import { Flex } from 'antd'

// ─── Wiring de exemplo ────────────────────────────────────────────────────────
// Este arquivo mostra como conectar o CSV ao store na inicialização
// e como consumir os dados em qualquer componente.

export default function App() {
  // 1. Carrega /public/spells.csv automaticamente ao montar
  useInitSpells()

  const isLoading = useSpellStore(s => s.isLoading)
  const loadError = useSpellStore(s => s.loadError)
  const getFiltered = useSpellStore(s => s.getFilteredSpells)

  if (isLoading) return <div>Carregando grimório…</div>
  if (loadError) return <div>Erro: {loadError}</div>

  var filtered = getFiltered();

  return (
    <div style = {{ padding: '20px' }}>
      {/* Exemplo: listar feitiços filtrados */}
      <Flex wrap="wrap" gap="30px" style={{ marginTop: '20px', justifyContent: 'center', alignItems: 'center' }}>
        {filtered.map(spell => (
          <SpellCard key={spell.id} {...spell} />
        ))}
      </Flex>
    </div>
  )
}