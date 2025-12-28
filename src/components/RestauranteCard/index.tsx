import { Link } from 'react-router-dom'

import Tag from '../Tag'
import estrela from '../../assets/images/star_favorite.svg'

import * as S from './styles'

type Props = {
  id: number
  image: string
  infos: string[]
  title: string
  score: number
  description: string
}

const Restaurante = ({
  id,
  image,
  infos,
  title,
  score,
  description
}: Props) => {
  const getDescricao = (descricao: string) => {
    if (descricao.length > 248) {
      return descricao.slice(0, 245) + '...'
    }
    return descricao
  }

  return (
    <S.Card>
      <img src={image} alt={title} />
      <S.Infos>
        {infos.map((info) => (
          <Tag key={info}>{info}</Tag>
        ))}
      </S.Infos>
      <S.Content>
        <S.Highlight>
          <S.Title>{title}</S.Title>
          <div>
            <S.Score>{score}</S.Score>
            <img src={estrela} alt="Pontuação" />
          </div>
        </S.Highlight>
        <S.Description>{getDescricao(description)}</S.Description>
        <S.More>
          <Link to={`/perfil/${id}`}>Saiba mais</Link>
        </S.More>
      </S.Content>
    </S.Card>
  )
}

export default Restaurante
