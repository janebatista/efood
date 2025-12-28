import styled from 'styled-components'
import { breakpoints, colors } from '../../styles'

export const Card = styled.div`
  background-color: ${colors.primary};
  padding: 8px;
  position: relative;
  weight: 100%;

  img {
    width: 304px;
    height: 167px;
    object-fit: cover;

    @media (max-width: ${breakpoints.tablet}) {
      width: 100%;
  }
`

export const Title = styled.h3`
  font-weight: bold;
  font-size: 16px;
  display: block;
  margin-top: 8px;
  color: ${colors.secondary};
`

export const Description = styled.p`
  font-size: 14px;
  line-height: 22px;
  display: block;
  margin-top: 8px;
  margin-bottom: 8px;
  color: ${colors.secondary};
`

export const Modal = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  display: none;
  align-items: center;
  justify-content: center;
  z-index: 2;

  &.visivel {
    display: flex;
  }
`

export const Overlay = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.8);
`

export const ModalContent = styled.div`
  max-width: 1024px;
  position: relative;
  z-index: 2;
  background-color: ${colors.primary};
  color: ${colors.white};
  padding: 32px;

  header {
    display: flex;
    justify-content: flex-end;

    img {
      position: absolute;
      top: 8px;
      right: 8px;
      cursor: pointer;
    }
  }
`

export const Details = styled.div`
  display: flex;
  gap: 24px;

  img {
    width: 280px;
    height: 280px;
    object-fit: cover;
  }

  div {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }

  h4 {
    font-size: 18px;
  }

  p {
    font-size: 14px;
    line-height: 22px;
  }

  button {
    max-width: 240px;
  }

  @media (max-width: ${breakpoints.mobile}) {
    flex-direction: column;

    img {
      width: 100%;
      height: auto;
    }

    p {
      margin-bottom: 8px;
      margin-top: 8px;
    }
  }
`
