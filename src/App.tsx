import { useInitSpells } from './hooks/useSpells'
import { useSpellStore } from './store/spellStore'
import { SpellCard } from './components'
import { Flex, message } from 'antd'

// ─── Wiring de exemplo ────────────────────────────────────────────────────────
// Este arquivo mostra como conectar o CSV ao store na inicialização
// e como consumir os dados em qualquer componente.

export default function App() {
  // 1. Carrega /public/spells.csv automaticamente ao montar
  useInitSpells()
  const [messageApi, contextHolder] = message.useMessage();

  const isLoading = useSpellStore(s => s.isLoading)
  const loadError = useSpellStore(s => s.loadError)
  const getFiltered = useSpellStore(s => s.getFilteredSpells)

  if (isLoading) return <div>Carregando grimório…</div>
  if (loadError) return <div>Erro: {loadError}</div>

  var filtered = getFiltered();

  const filterLevel = (level: number) => {
    messageApi.open({
      type: 'success',
      content: 'Successfully filtered by level ' + level + '!',
    });
  }

  const openSpellDetails = (id: string) => {
    messageApi.open({
      type: 'success',
      content: 'Successfully opened details for spell ' + id + '!',
    });
  }

  return (
    <div style = {{ padding: '20px' }}>
      {contextHolder}
      {/* Exemplo: listar feitiços filtrados */}
      <Flex wrap="wrap" gap="30px" style={{ marginTop: '20px', justifyContent: 'center', alignItems: 'center' }}>
        {filtered.map(spell => (
          <SpellCard key={spell.id} spell={spell} onLevelClick={filterLevel} onSpellClick={openSpellDetails} />
        ))}
      </Flex>
    </div>
  )
}