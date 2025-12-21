import { Link } from 'react-router-dom'

import Tag from '../Tag'
import estrela from '../../assets/images/estrela.png'

import * as S from './styles'

type Props = {
  image: string
  infos: string[]
  title: string
  score: string
  description: string
}

const Restaurante = ({ image, infos, title, score, description }: Props) => (
  <S.Card>
    <img src={image} alt={title} />
    <S.Infos>
      {infos.map((info) => (
        <Tag key={info}>{info}</Tag>
      ))}
    </S.Infos>
    <S.Conteudo>
      <S.Destaque>
        <S.Titulo>{title}</S.Titulo>
        <div>
          <S.Nota>{score}</S.Nota>
          <img src={estrela} alt="estrela" />
        </div>
      </S.Destaque>
      <S.Descricao>{description}</S.Descricao>
      <S.Rota>
        <Link to="/perfil">Saiba mais</Link>
      </S.Rota>
    </S.Conteudo>
  </S.Card>
)

export default Restaurante
