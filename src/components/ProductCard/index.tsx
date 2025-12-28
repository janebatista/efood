import { useState } from 'react'
import { useDispatch } from 'react-redux'

import Button from '../Button'

import { add, open } from '../../store/reducers/cart'
import { parseToBrl } from '../../utils'
import close from '../../assets/images/close.png'
import * as S from './styles'
import Loader from '../Loader'

type Props = {
  item: MenuItem
  isLoading?: boolean
}

const Product = ({ item, isLoading }: Props) => {
  const [modalAberto, setModalAberto] = useState(false)

  const getDescription = (text: string) => {
    if (text.length > 156) {
      return text.slice(0, 153) + '...'
    }
    return text
  }

  const dispatch = useDispatch()

  const addToCart = () => {
    dispatch(add(item))
    dispatch(open())
  }

  if (isLoading) {
    return <Loader />
  }

  return (
    <>
      <S.Card>
        <img src={item.foto} alt={item.nome} />
        <S.Title>{item.nome}</S.Title>
        <S.Description>{getDescription(item.descricao)}</S.Description>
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
          <S.Details>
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
                {`Adicionar ao carrinho - ${parseToBrl(item.preco)}`}
              </Button>
            </div>
          </S.Details>
        </S.ModalContent>
        <S.Overlay onClick={() => setModalAberto(false)} />
      </S.Modal>
    </>
  )
}

export default Product
