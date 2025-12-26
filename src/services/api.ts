import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import { Restaurant } from '../types'

const api = createApi({
  baseQuery: fetchBaseQuery({
    baseUrl: 'https://fake-api-havokk.vercel.app/api/efood'
  }),
  endpoints: (builder) => ({
    getListRestaurant: builder.query<Restaurant[], void>({
      query: () => 'restaurantes'
    }),
    getMenuRestaurant: builder.query<Restaurant, string>({
      query: (id) => `restaurantes/${id}`
    })
  })
})

export const { useGetListRestaurantQuery, useGetMenuRestaurantQuery } = api
export default api
