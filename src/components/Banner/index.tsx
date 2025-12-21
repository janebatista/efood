import { Titulo, Iconografia } from './styles'
import bannerImg from '../../assets/images/header.svg'
import logo from '../../assets/images/logo.svg'

const Banner = () => (
  <Iconografia style={{ backgroundImage: `url(${bannerImg})` }}>
    <div className="container">
      <img src={logo} alt="efood" />
      <Titulo>Viva experiências gastronômicas no conforto da sua casa</Titulo>
    </div>
  </Iconografia>
)

export default Banner
