import { useParams } from 'react-router-dom'
import BannerRestaurante from '../../components/BannerRestaurante'
import Header from '../../components/Header'
import ProductsList from '../../components/ProductList'
import { useGetMenuRestaurantQuery } from '../../services/api'

const Perfil = () => {
  const { id } = useParams()
  const { data: restaurant } = useGetMenuRestaurantQuery(id!)
  // verificar se pode ficar esse data asssim ou dever ser outro nome diferente de restaurant

  if (!restaurant) {
    return <h3>Carregando...</h3>
  }

  return (
    <>
      <Header />
      <BannerRestaurante restaurant={restaurant} />
      <div className="container">
        <ProductsList restaurante={restaurant} />
      </div>
    </>
  )
}

export default Perfil
