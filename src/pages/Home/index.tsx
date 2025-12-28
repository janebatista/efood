import Banner from '../../components/Banner'
import Loader from '../../components/Loader'
import RestauranteList from '../../components/RestauranteList'

import { useGetListRestaurantQuery } from '../../services/api'

const Home = () => {
  const { data: listRestaurant = [], isLoading } = useGetListRestaurantQuery()

  if (isLoading) {
    return <Loader />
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
