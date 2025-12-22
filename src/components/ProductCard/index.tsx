import { useState } from 'react'

import Button from '../Button'
import close from '../../assets/images/close.png'

import * as S from './styles'

type Props = {
  foto: string
  price: number
  name: string
  details: string
  feeds: string
}

const Product = ({ foto, price, name, details, feeds }: Props) => {
  const [modalAberto, setModalAberto] = useState(false)

  const getDescricao = (descricao: string) => {
    if (descricao.length > 156) {
      return descricao.slice(0, 153) + '...'
    }
    return descricao
  }

  const formataPreco = (preco: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(preco)
  }

  return (
    <>
      <S.Card>
        <img src={foto} alt={name} />
        <S.Titulo>{name}</S.Titulo>
        <S.Descricao>{getDescricao(details)}</S.Descricao>
        <Button
          type="button"
          title="Mais detalhes"
          onClick={() => setModalAberto(true)}
        >
          Mais detalhes
        </Button>
      </S.Card>
      <S.Modal className={modalAberto ? 'visivel' : ''}>
        <S.ModalContent className="container">
          <header>
            <img src={close} onClick={() => setModalAberto(false)} />
          </header>
          <S.Detalhes>
            <img src={foto} alt={name} />
            <div>
              <h4>{name}</h4>
              <p>{details}</p>
              <p>Serve: {feeds}</p>
              <Button type="link" title="Adicionar ao carrinho">
                {`Adicionar ao carrinho - ${formataPreco(price)}`}
              </Button>
            </div>
          </S.Detalhes>
        </S.ModalContent>
        <S.Overlay onClick={() => setModalAberto(false)} />
      </S.Modal>
    </>
  )
}

export default Product
