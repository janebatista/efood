import styled from 'styled-components'
import { cores } from '../../styles'
import { TagContainer } from '../Tag/styles'

export const Card = styled.div`
  background-color: ${cores.branco};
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

export const Destaque = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;

  > div {
    display: flex;
    align-items: center;
  }
`

export const Titulo = styled.h3`
  font-weight: bold;
  font-size: 18px;
  align-items: ;
`

export const Nota = styled.span`
  font-weight: bold;
  font-size: 18px;
  margin-right: 8px;
  align-items: center;
`

export const Descricao = styled.p`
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

export const Conteudo = styled.div`
  padding: 8px;
  border: 1px solid ${cores.principal};
  border-top: none;
`

export const Rota = styled.div`
  background-color: ${cores.principal};
  font-size: 14px;
  font-weight: bold;
  padding: 6px;
  display: inline-block;

  a {
    color: ${cores.secundaria};
  }
`
