import BannerTrattoria from '../../components/BannerTrattoria'
import Header from '../../components/Header'
import ProductsList from '../../components/ProductList'

const Perfil = () => (
  <>
    <Header />
    <BannerTrattoria />
    <div className="container">
      <ProductsList />
    </div>
  </>
)

export default Perfil
