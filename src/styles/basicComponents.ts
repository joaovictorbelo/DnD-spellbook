import styled from "styled-components";

export const PrimaryContainer = styled.div`
  background-color: ${props => props.theme?.primaryBackground};
  color: ${props => props.theme?.primaryText};
  min-height: 100vh;
`;