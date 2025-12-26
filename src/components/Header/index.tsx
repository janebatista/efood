import { Link } from 'react-router-dom'

import { Iconografia } from './styles'
import bannerImg from '../../assets/images/header.svg'
import logo from '../../assets/images/logo.svg'

import { open } from '../../store/reducers/cart'
import { useDispatch, useSelector } from 'react-redux'
import { RootReducer } from '../../store'

const Header = () => {
  const dispatch = useDispatch()
  const { items } = useSelector((state: RootReducer) => state.cart)

  const openCart = () => {
    dispatch(open())
  }

  return (
    <Iconografia style={{ backgroundImage: `url(${bannerImg})` }}>
      <div className="container">
        <h3>Restaurantes</h3>
        <Link to="/">
          <img src={logo} alt="efood" />
        </Link>
        <a onClick={openCart}>{items.length} produto(s) no carrinho</a>
      </div>
    </Iconografia>
  )
}

export default Header
