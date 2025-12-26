import { Container, List } from './styles'
import Product from '../ProductCard'
import { Restaurant, MenuItem } from '../../types'

type Props = {
  restaurante: Restaurant
}

const ProductsList = ({ restaurante }: Props) => (
  <Container>
    <div className="container">
      <List>
        {restaurante.cardapio.map((item: MenuItem) => (
          <Product key={item.id} item={item} />
        ))}
      </List>
    </div>
  </Container>
)

export default ProductsList
