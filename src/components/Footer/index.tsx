import logo from '../../assets/images/logo.svg'
import instagram from '../../assets/images/instagram.png'
import facebook from '../../assets/images/facebook.png'
import twitter from '../../assets/images/twitter.png'
import { Container, Rede, Texto, Links } from './styles'

const Footer = () => (
  <Container>
    <div className="container">
      <img src={logo} alt="efood" />
      <Links>
        <Rede>
          <img src={instagram} alt="instagram" />
        </Rede>
        <Rede>
          <img src={facebook} alt="facebook" />
        </Rede>
        <Rede>
          <img src={twitter} alt="twitter" />
        </Rede>
      </Links>
      <Texto>
        A efood é uma plataforma para divulgação de estabelecimentos, a
        responsabilidade pela entrega, qualidade dos produtos é toda do
        estabelecimento contratado.
      </Texto>
    </div>
  </Container>
)

export default Footer
