import styled from 'styled-components'
import { colors } from '../../styles'
import remove from '../../assets/images/lixeira.png'

export const Overlay = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: #000;
  opacity: 0.7;
`

export const CartContainer = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  display: none;
  justify-content: flex-end;
  z-index: 3;

  &.is-open {
    display: flex;
  }
`

export const Sidebar = styled.aside`
  background: ${colors.primary};
  max-width: 360px;
  width: 100%;
  z-index: 3;
  padding: 32px 8px 0px 8px;

  .empty-text {
    font-size: 14px;
    color: ${colors.white};
    text-align: center;
    line-height: 22px;
    margin-bottom: 16px;
  }
`
export const Price = styled.p`
  font-size: 16px;
  font-weight: 700;
  color: ${colors.secondary};
  margin-top: 40px;
  margin-bottom: 16px;

  span {
    float: right;
  }
`
export const CartItem = styled.li`
  background: ${colors.secondary};
  display: flex;
  padding: 8px 8px 12px 8px;
  margin-bottom: 16px;
  position: relative;

  img {
    width: 80px;
    height: 80px;
    margin-right: 8px;
    object-fit: cover;
  }

  h3 {
    font-size: 18px;
    font-weight: 900;
  }

  p {
    margin-top: 16px;
    font-size: 14px;
    font-weight: 400;
  }

  button {
    background-image: url(${remove});
    width: 16px;
    height: 16px;
    border: none;
    cursor: pointer;
    background-color: transparent;
    position: absolute;
    bottom: 8px;
    right: 8px;
  }
`
