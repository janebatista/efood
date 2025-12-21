import Button from '../Button'
import pizza from '../../assets/images/pizza.png'

import { Card, Descricao, Titulo } from './styles'

const Product = () => (
  <Card>
    <img src={pizza} alt="pizza" />
    <Titulo>Pizza Marguerita</Titulo>
    <Descricao>
      A clássica Marguerita: molho de tomate suculento, mussarela derretida,
      manjericão fresco e um toque de azeite. Sabor e simplicidade!
    </Descricao>
    <Button type="link" to="" title="Adicionar ao carrinho">
      Adicionar ao carrinho
    </Button>
  </Card>
)

export default Product
