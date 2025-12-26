import Banner from '../../components/Banner'
import RestauranteList from '../../components/RestauranteList'

import { useGetListRestaurantQuery } from '../../services/api'

const Home = () => {
  const { data: listRestaurant, isLoading } = useGetListRestaurantQuery()

  if (!listRestaurant) {
    return <h3>Carregando...</h3>
  }

  return (
    <>
      <Banner />
      <div className="container">
        <RestauranteList restaurants={listRestaurant} />
      </div>
    </>
  )
}

export default Home
