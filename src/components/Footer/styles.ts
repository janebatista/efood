import styled from 'styled-components'
import { breakpoints, colors } from '../../styles'

export const Container = styled.footer`
  background-color: ${colors.secondary};
  margin-top: 120px;

  div {
    display: flex;
    flex-direction: column;
    align-items: center;
  }

  img {
    margin-top: 40px;
  }
`

export const Text = styled.p`
  font-size: 10px;
  width: 480px;
  margin-top: 80px;
  margin-bottom: 40px;
  text-align: center;

  @media (max-width: ${breakpoints.mobile}) {
    width: 300px;
    margin-top: 40px;
  }
`
export const Links = styled.ul`
  display: flex;
  margin-top: 32px;
`
export const SocialNetwork = styled.li`
  margin: 0 8px;
  cursor: pointer;
`
