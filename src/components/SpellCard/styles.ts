import { Card, Tag, Badge, Flex } from 'antd';
import styled from 'styled-components';

export const SpellCardBack = styled(Card)<{ color: string }>`
    background-color: ${(props) => props.theme.secondaryBackground};
    color: ${(props) => props.theme.primaryText};
    border: 1px solid ${(props) => props.theme.lightBorder};
    transition: all 0.3s ease;

    &:hover {
        border-color: ${(props) => props.theme.schoolColors[props.color as keyof typeof props.theme.schoolColors]};
        box-shadow: 0 0px 10px ${(props) => props.theme.schoolColors[props.color as keyof typeof props.theme.schoolColors]}70;
    }
`;

export const CardTitle = styled.h3`
    font-size: ${(props) => props.theme.primaryTextSize};
    margin-top: 20px;
    font-weight: 600;
`;

export const CardSummary = styled.p`
    font-size: ${(props) => props.theme.secondaryTextSize};
    color: ${(props) => props.theme.secondaryText};
    position: relative;
    width: 100%;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
`;

export const LevelTag = styled(Tag)`
    background-color: ${(props) => props.theme.lightGreyButton};
    color: ${(props) => props.theme.primaryText};
    font-size: ${(props) => props.theme.auxiliaryTextSize};
    font-weight: 500;

    &:hover {
        background-color: ${(props) => props.theme.darkGreyButton};
        color: ${(props) => props.theme.primaryText};
    }
`;

export const SchoolBadge = styled(Badge.Ribbon)`
    color: ${(props) => props.theme.primaryText};
    font-size: ${(props) => props.theme.auxiliaryTextSize};
    font-weight: 500;
    margin-left: 8px;
    z-index: 1;
`;

export const SpellCardDetails = styled(Flex)`
    align-items: center;
    justify-content: space-between;
`;

export const ComponentList = styled.p`
    font-size: ${(props) => props.theme.primaryTextSize};
    color: ${(props) => props.theme.secondaryText};
    opacity: 0.8;
    margin: 0;
    align-items: center;
`;