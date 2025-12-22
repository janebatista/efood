import { Container, List } from './styles'
import Product from '../ProductCard'
import { Restaurant, MenuItem } from '../../pages/Home'

type Props = {
  restaurante: Restaurant
}

const ProductsList = ({ restaurante }: Props) => (
  <Container>
    <div className="container">
      <List>
        {restaurante.cardapio.map((item: MenuItem) => (
          <Product
            key={item.id}
            foto={item.foto}
            price={item.preco}
            name={item.nome}
            details={item.descricao}
            feeds={item.porcao}
          />
        ))}
      </List>
    </div>
  </Container>
)

export default ProductsList
