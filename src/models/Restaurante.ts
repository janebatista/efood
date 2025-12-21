class Restaurant {
  image: string
  infos: string[]
  title: string
  score: string
  description: string
  id: number

  constructor(
    image: string,
    infos: string[],
    title: string,
    score: string,
    description: string,
    id: number
  ) {
    this.image = image
    this.infos = infos
    this.title = title
    this.score = score
    this.description = description
    this.id = id
  }
}

export default Restaurant
