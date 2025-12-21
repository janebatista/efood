import { Iconografia } from './styles'
import bannerImg from '../../assets/images/header.svg'
import logo from '../../assets/images/logo.svg'
import { Link } from 'react-router-dom'

const Header = () => (
  <Iconografia style={{ backgroundImage: `url(${bannerImg})` }}>
    <div className="container">
      <h3>Restaurantes</h3>
      <Link to="/">
        <img src={logo} alt="efood" />
      </Link>
      <a href="#">0 produto(s) no carrinho</a>
    </div>
  </Iconografia>
)

export default Header
