import styled from 'styled-components'
import { cores } from '../../styles'

import { Props } from '.'

export const TagContainer = styled.div<Props>`
  background-color: ${cores.principal};
  color: ${cores.secundaria};
  font-size: ${(props) => (props.size === 'big' ? '14px' : '12px')};
  font-weight: bold;
  padding: 6px;
  margin-left: ${(props) => (props.size === 'big' ? '0px' : '8px')};
  display: inline-block;
`
