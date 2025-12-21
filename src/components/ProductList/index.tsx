import { Container, List } from './styles'
import Product from '../ProductCard'

const ProductsList = () => (
  <Container>
    <div className="container">
      <List>
        <Product />
        <Product />
        <Product />
        <Product />
        <Product />
        <Product />
      </List>
    </div>
  </Container>
)

export default ProductsList
