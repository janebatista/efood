import styled from 'styled-components'
import { colors } from '../../styles'

export const Banner = styled.div`
  width: 100%;
  height: 280px;
  display: block;
  position: relative;
`

export const Overlay = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.5);
  z-index: 1;
`

export const Box = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  height: 100%;
  padding: 24px 32px;
  z-index: 2;
`

export const Category = styled.span`
  font-size: 32px;
  color: ${colors.white};
  font-weight: 100;
  z-index: 2;
`

export const Title = styled.h2`
  font-size: 36px;
  color: ${colors.white};
  z-index: 2;
`
