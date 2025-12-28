import { useDispatch, useSelector } from 'react-redux'
import { RootReducer } from '../../store'
import { useState } from 'react'

import { close, remove } from '../../store/reducers/cart'
import { getTotalPrice, parseToBrl } from '../../utils'
import Button from '../Button'
import Checkout from '../Checkout'
import * as S from './styles'

const Cart = () => {
  const { isOpen, items } = useSelector((state: RootReducer) => state.cart)

  const [isCheckout, setIsCheckout] = useState(false)

  const dispatch = useDispatch()

  const closeCart = () => {
    dispatch(close())
  }

  const removeItem = (id: number) => {
    dispatch(remove(id))
  }

  const handleContinue = () => {
    if (items.length > 0) {
      setIsCheckout(true)
    } else {
      closeCart()
    }
  }

  return (
    <S.CartContainer className={isOpen ? 'is-open' : ''}>
      <S.Overlay onClick={closeCart} />
      <S.Sidebar>
        {!isCheckout ? (
          <>
            {items.length > 0 ? (
              <>
                <ul>
                  {items.map((item) => (
                    <S.CartItem key={item.id}>
                      <img src={item.foto} alt={item.nome} />
                      <div>
                        <h3>{item.nome}</h3>
                        <p>{parseToBrl(item.preco)}</p>
                      </div>
                      <button
                        onClick={() => removeItem(item.id)}
                        type="button"
                      />
                    </S.CartItem>
                  ))}
                </ul>
                <S.Price>
                  Valor total <span>{parseToBrl(getTotalPrice(items))}</span>
                </S.Price>
              </>
            ) : (
              <p className="empty-text">
                O carrinho está vazio. Adicione pelo menos um produto para
                continuar com a compra.
              </p>
            )}
            <Button
              type="button"
              title="Clique para continuar com a entrega"
              onClick={handleContinue}
            >
              {items.length > 0
                ? 'Continuar com a entrega'
                : 'Voltar para a loja'}
            </Button>
          </>
        ) : (
          <Checkout onBack={() => setIsCheckout(false)} />
        )}
      </S.Sidebar>
    </S.CartContainer>
  )
}

export default Cart
