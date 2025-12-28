import { useParams } from 'react-router-dom'
import BannerRestaurante from '../../components/BannerRestaurante'
import Header from '../../components/Header'
import ProductsList from '../../components/ProductList'
import Loader from '../../components/Loader'
import { useGetMenuRestaurantQuery } from '../../services/api'

const Perfil = () => {
  const { id } = useParams()
  const { data: restaurant } = useGetMenuRestaurantQuery(id!)

  if (!restaurant) {
    return <Loader />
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
