import { Restaurant } from '../../pages/Home'
import Restaurante from '../RestauranteCard'
import { Container, List } from './styles'

export type Props = {
  restaurants: Restaurant[]
}

const RestauranteList = ({ restaurants }: Props) => {
  const getRestaurantTags = (restaurant: Restaurant) => {
    const tags = []

    if (restaurant.destacado) {
      tags.push('Destaque da semana')
    }

    if (restaurant.tipo) {
      tags.push(restaurant.tipo)
    }
    return tags
  }

  return (
    <Container>
      <div className="container">
        <List>
          {restaurants.map((restaurant) => (
            <Restaurante
              key={restaurant.id}
              id={restaurant.id}
              image={restaurant.capa}
              infos={getRestaurantTags(restaurant)}
              title={restaurant.titulo}
              score={restaurant.avaliacao}
              description={restaurant.descricao}
            />
          ))}
        </List>
      </div>
    </Container>
  )
}

export default RestauranteList
