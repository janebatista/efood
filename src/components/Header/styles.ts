import styled from 'styled-components'
import { breakpoints, cores } from '../../styles'

export const Iconografia = styled.div`
  width: 100%;
  height: 184px;
  display: flex;

  div {
    display: flex;
    align-items: center;
    font-size: 18px;
    justify-content: space-between;

    @media (max-width: ${breakpoints.mobile}) {
      flex-direction: column;
      padding: 16px 0;
    }
  }

  a {
    color: ${cores.principal};
    font-weight: bold;
  }
`
