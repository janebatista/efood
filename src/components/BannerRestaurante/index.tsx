import * as S from './styles'

type Props = {
  restaurant: Restaurant
}

const BannerRestaurante = ({ restaurant }: Props) => (
  <S.Banner
    style={{
      backgroundImage: `url(${restaurant.capa})`,
      backgroundSize: 'cover'
    }}
  >
    <S.Overlay />
    <S.Box className="container">
      <S.Category>{restaurant.tipo}</S.Category>
      <S.Title>{restaurant.titulo}</S.Title>
    </S.Box>
  </S.Banner>
)

export default BannerRestaurante
