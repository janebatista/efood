import styled from 'styled-components'
import { cores } from '../../styles'

export const Iconografia = styled.div`
  width: 100%;
  height: 184px;
  display: flex;

  div {
    display: flex;
    align-items: center;
    font-size: 18px;
    justify-content: space-between;
  }

  a {
    color: ${cores.principal};
    font-weight: bold;
  }
`
