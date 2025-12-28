import styled from 'styled-components'
import { colors } from '../../styles'

type InputGroupProps = {
  maxWidth?: string
}

export const Card = styled.div`
  color: ${colors.secondary};

  h3 {
    font-size: 16px;
    margin-bottom: 16px;
  }

  button {
    margin-bottom: 8px;
  }

  p {
    font-size: 14px;
    font-weight: 400;
    line-height: 22px;
    margin-bottom: 16px;
  }
`
export const Row = styled.div`
  display: flex;
  margin-bottom: 24px;
  justify-content: space-between;
  gap: 0px 16px;
  flex-wrap: wrap;
  alin-items: flex-end;
`

export const InputGroup = styled.div<InputGroupProps>`
  flex: auto;
  max-width: ${(props) => props.maxWidth || '100%'};

  label {
    font-size: 14px;
    font-weight: 700;
    margin-bottom: 8px;
    display: block;
    margin-top: 8px;
  }

  input {
    background: ${colors.secondary};
    height: 32px;
    padding: 0 8px;
    border: 1px solid ${colors.secondary};
    width: 100%;
    color: ${colors.gray};
    font-size: 14px;
    font-weight: 700;

    &.error {
      border: 3px solid yellow;
    }
  }
`
