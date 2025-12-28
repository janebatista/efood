import styled from 'styled-components'
import { colors } from '../../styles'
import { TagContainer } from '../Tag/styles'

export const Card = styled.div`
  background-color: ${colors.white};
  position: relative;
  max-width: 472px;
  overflow: hidden;

  ${TagContainer} {
    margin-right: 8px;
  }

  > img {
    width: 100%;
    height: 217px;
    display: block;
    object-fit: cover;
  }
`

export const Highlight = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;

  > div {
    display: flex;
    align-items: center;
  }
`

export const Title = styled.h3`
  font-weight: bold;
  font-size: 18px;
  align-items: ;
`

export const Score = styled.span`
  font-weight: bold;
  font-size: 18px;
  margin-right: 8px;
  align-items: center;
`

export const Description = styled.p`
  font-size: 14px;
  line-height: 22px;
  display: block;
  margin-top: 16px;
  margin-bottom: 16px;
`

export const Infos = styled.div`
  position: absolute;
  top: 16px;
  right: 16px;
`

export const Content = styled.div`
  padding: 8px;
  border: 1px solid ${colors.primary};
  border-top: none;
  height: auto;
`

export const More = styled.div`
  background-color: ${colors.primary};
  font-size: 14px;
  font-weight: bold;
  padding: 6px;
  display: inline-block;

  a {
    color: ${colors.secondary};
  }
`
