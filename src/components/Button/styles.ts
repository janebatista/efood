import styled from 'styled-components'
import { Link } from 'react-router-dom'

import { cores } from '../../styles'

export const ButtonContainer = styled.button`
  color: ${cores.principal};
  background-color: ${cores.secundaria};
  font-size: 14px;
  font-weight: bold;
  padding: 4px;
  display: block;
  width: 100%;
  text-align: center;
  border: none;
  cursor: pointer;
`

export const ButtonLink = styled(Link)`
  color: ${cores.principal};
  background-color: ${cores.secundaria};
  font-size: 14px;
  font-weight: bold;
  padding: 4px;
  display: block;
  width: 100%;
  text-align: center;
  border: none;
  cursor: pointer;
`
