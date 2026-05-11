import type { Spell } from '../../types/spell'
import { SpellCardBack, CardTitle, CardSummary, LevelTag, SchoolBadge, SpellCardDetails, ComponentList } from './styles.ts'
import { themeDark } from '../../styles/theme.ts'
import { CircleDot } from 'lucide-react';
import { Tooltip } from 'antd';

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
            <SpellCardBack color={spell.school} hoverable>
                <Tooltip title="Filtrar por nivel de feitiço" color="grey">
                    <LevelTag>{getLevel(spell.levelNumber)}</LevelTag>
                </Tooltip>
                <CardTitle>{spell.name}</CardTitle>
                <CardSummary>{spell.text}</CardSummary>
                <SpellCardDetails>
                    {/* Additional details can be added here */}
                    <ComponentList>{getComponents(spell.components)}</ComponentList>

                    {spell.isConcentration && 
                    <Tooltip title="Requer concentração" color="grey">
                        <CircleDot size={12} />
                    </Tooltip>}
                </SpellCardDetails>
            </SpellCardBack>
        </div>
    )
}