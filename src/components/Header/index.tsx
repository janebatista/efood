import { useDispatch, useSelector } from 'react-redux'
import { RootReducer } from '../../store'
import { Link } from 'react-router-dom'

import { open } from '../../store/reducers/cart'
import { Banner } from './styles'
import bannerImg from '../../assets/images/header.svg'
import logo from '../../assets/images/logo.svg'

const Header = () => {
  const dispatch = useDispatch()
  const { items } = useSelector((state: RootReducer) => state.cart)

  const openCart = () => {
    dispatch(open())
  }

  return (
    <Banner style={{ backgroundImage: `url(${bannerImg})` }}>
      <div className="container">
        <h3>Restaurante</h3>
        <Link title="Clique aqui para ir para a Home" to="/">
          <img src={logo} alt="efood" />
        </Link>
        <a title="Clique aqui para ir para o carrinho" onClick={openCart}>
          {items.length} produto(s) no carrinho
        </a>
      </div>
    </Banner>
  )
}

export default Header
