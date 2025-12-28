import { Link } from 'react-router-dom'
import logo from '../../assets/images/logo.svg'
import instagram from '../../assets/images/instagram.png'
import facebook from '../../assets/images/facebook.png'
import twitter from '../../assets/images/twitter.png'
import * as S from './styles'

const Footer = () => (
  <S.Container>
    <div className="container">
      <Link
        title="Clique aqui para ir para a Home"
        to="/"
        onClick={() => window.scrollTo(0, 0)}
      >
        <img src={logo} alt="efood" />
      </Link>
      <S.Links>
        <S.SocialNetwork>
          <img src={instagram} alt="instagram" />
        </S.SocialNetwork>
        <S.SocialNetwork>
          <img src={facebook} alt="facebook" />
        </S.SocialNetwork>
        <S.SocialNetwork>
          <img src={twitter} alt="twitter" />
        </S.SocialNetwork>
      </S.Links>
      <S.Text>
        A efood é uma plataforma para divulgação de estabelecimentos, a
        responsabilidade pela entrega, qualidade dos produtos é toda do
        estabelecimento contratado.
      </S.Text>
    </div>
  </S.Container>
)

export default Footer
