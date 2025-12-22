import { Banner, Box, Categoria, Overlay, Titulo } from './styles'
import { Restaurant } from '../../pages/Home'

type Props = {
  restaurant: Restaurant
}

const BannerRestaurante = ({ restaurant }: Props) => (
  <Banner
    style={{
      backgroundImage: `url(${restaurant.capa})`,
      backgroundSize: 'cover'
    }}
  >
    <Overlay />
    <Box className="container">
      <Categoria>{restaurant.tipo}</Categoria>
      <Titulo>{restaurant.titulo}</Titulo>
    </Box>
  </Banner>
)

export default BannerRestaurante
