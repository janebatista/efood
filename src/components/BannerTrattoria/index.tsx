import { Banner, Box, Categoria, Overlay, Titulo } from './styles'
import bannerImg from '../../assets/images/Trattoria.png'

const BannerTrattoria = () => (
  <Banner
    style={{ backgroundImage: `url(${bannerImg})`, backgroundSize: 'cover' }}
  >
    <Overlay />
    <Box className="container">
      <Categoria>Italiana</Categoria>
      <Titulo>La Dolce Vita Trattoria</Titulo>
    </Box>
  </Banner>
)

export default BannerTrattoria
