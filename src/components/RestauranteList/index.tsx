import Restaurant from '../../models/Restaurante'
import Restaurante from '../RestauranteCard'
import { Container, List } from './styles'

export type Props = {
  restaurants: Restaurant[]
}

const RestauranteList = ({ restaurants }: Props) => (
  <Container>
    <div className="container">
      <List>
        {restaurants.map((restaurant) => (
          <Restaurante
            key={restaurant.id}
            image={restaurant.image}
            infos={restaurant.infos}
            title={restaurant.title}
            score={restaurant.score}
            description={restaurant.description}
          />
        ))}
      </List>
    </div>
  </Container>
)

export default RestauranteList
