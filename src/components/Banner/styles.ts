import styled from 'styled-components'
import { breakpoints } from '../../styles'

export const Iconografia = styled.div`
  width: 100%;
  height: 352px;
  display: block;

  div {
    display: flex;
    flex-direction: column;
    align-items: center;
  }

  img {
    margin-top: 64px;
  }
`

export const Titulo = styled.h1`
  font-size: 36px;
  width: 540px;
  margin-top: 120px;
  text-align: center;

  @media (max-width: ${breakpoints.mobile}) {
    width: 400px;
    margin-top: 64px;
  }
`
