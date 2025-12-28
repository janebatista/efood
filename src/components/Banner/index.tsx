import bannerImg from '../../assets/images/header.svg'
import logo from '../../assets/images/logo.svg'
import * as S from './styles'

const Banner = () => (
  <S.Iconography style={{ backgroundImage: `url(${bannerImg})` }}>
    <div className="container">
      <h1>
        <img src={logo} alt="efood" />
      </h1>
      <S.Title>Viva experiências gastronômicas no conforto da sua casa</S.Title>
    </div>
  </S.Iconography>
)

export default Banner
