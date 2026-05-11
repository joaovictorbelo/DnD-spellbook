import type { Spell } from '../../types/spell'
import { SpellCardBack, CardTitle, CardSummary, LevelTag, SchoolBadge, SpellCardDetails } from './styles.ts'
import { themeDark } from '../../styles/theme.ts'

export default function SpellCard(spell: Spell) {
    const getLevel = (level: number): string => {
        if (level === 0) return 'Truque'
        return 'Nv ' + level
    }

    const getComponents = (components: { verbal: boolean; somatico: boolean; material: boolean; descricaoMaterial: string | null }) => {
        const compList = []
        if (components.verbal) compList.push('V');
        if (components.somatico) compList.push('S');
        if (components.material) compList.push('M');

        console.log(components)

        return compList.join(' · ')
    }

    return (
        <div style={{ maxWidth: '300px' }}>
            <SchoolBadge text={spell.school} color={themeDark.schoolColors[spell.school as keyof typeof themeDark.schoolColors]} />
            <SpellCardBack>
                <LevelTag>{getLevel(spell.levelNumber)}</LevelTag>
                <CardTitle>{spell.name}</CardTitle>
                <CardSummary>{spell.text}</CardSummary>
            </SpellCardBack>
        </div>
    )
}