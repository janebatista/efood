import { useParams } from 'react-router-dom'
import BannerRestaurante from '../../components/BannerRestaurante'
import { useEffect, useState } from 'react'
import Header from '../../components/Header'
import ProductsList from '../../components/ProductList'
import { Restaurant } from '../Home'

const Perfil = () => {
  const { id } = useParams()

  const [lista, setLista] = useState<Restaurant>()

  useEffect(() => {
    fetch(`https://api-ebac.vercel.app/api/efood/restaurantes/${id}`)
      .then((res) => res.json())
      .then((res) => setLista(res))
  }, [id])

  if (!lista) {
    return <h3>Carregando...</h3>
  }

  return (
    <>
      <Header />
      <BannerRestaurante restaurant={lista} />
      <div className="container">
        <ProductsList restaurante={lista} />
      </div>
    </>
  )
}

export default Perfil
