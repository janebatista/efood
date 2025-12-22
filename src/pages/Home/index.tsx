import Banner from '../../components/Banner'
import RestauranteList from '../../components/RestauranteList'
import { useEffect, useState } from 'react'

export interface MenuItem {
  id: number
  foto: string
  preco: number
  nome: string
  descricao: string
  porcao: string
}

export interface Restaurant {
  id: number
  titulo: string
  destacado: boolean
  tipo: string
  avaliacao: number
  descricao: string
  capa: string
  cardapio: MenuItem[]
}

const Home = () => {
  const [lista, setLista] = useState<Restaurant[]>([])

  useEffect(() => {
    fetch('https://api-ebac.vercel.app/api/efood/restaurantes')
      .then((res) => res.json())
      .then((res) => setLista(res))
  }, [])

  return (
    <>
      <Banner />
      <div className="container">
        <RestauranteList restaurants={lista} />
      </div>
    </>
  )
}

export default Home
