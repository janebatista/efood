import { useState } from 'react'

import Button from '../Button'
import close from '../../assets/images/close.png'

import * as S from './styles'
import { MenuItem } from '../../types'
import { useDispatch } from 'react-redux'
import { add, open } from '../../store/reducers/cart'

type Props = {
  item: MenuItem
}

export const formataPreco = (preco: number) => {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  }).format(preco)
}

const Product = ({ item }: Props) => {
  const [modalAberto, setModalAberto] = useState(false)

  const getDescricao = (descricao: string) => {
    if (descricao.length > 156) {
      return descricao.slice(0, 153) + '...'
    }
    return descricao
  }

  const dispatch = useDispatch()

  const addToCart = () => {
    dispatch(add(item))
    dispatch(open())
  }

  return (
    <>
      <S.Card>
        <img src={item.foto} alt={item.nome} />
        <S.Titulo>{item.nome}</S.Titulo>
        <S.Descricao>{getDescricao(item.descricao)}</S.Descricao>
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
            <img src={item.foto} alt={item.nome} />
            <div>
              <h4>{item.nome}</h4>
              <p>{item.descricao}</p>
              <p>Serve: {item.porcao}</p>
              <Button
                type="button"
                title="Adicionar ao carrinho"
                onClick={addToCart}
              >
                {`Adicionar ao carrinho - ${formataPreco(item.preco)}`}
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
