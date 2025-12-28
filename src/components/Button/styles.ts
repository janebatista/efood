import styled from 'styled-components'
import { Link } from 'react-router-dom'

import { colors } from '../../styles'

export const ButtonContainer = styled.button`
  color: ${colors.primary};
  background-color: ${colors.secondary};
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
  color: ${colors.primary};
  background-color: ${colors.secondary};
  font-size: 14px;
  font-weight: bold;
  padding: 4px;
  display: block;
  width: 100%;
  text-align: center;
  border: none;
  cursor: pointer;
`
