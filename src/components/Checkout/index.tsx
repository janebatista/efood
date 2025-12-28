import { useDispatch, useSelector } from 'react-redux'
import { useEffect, useState } from 'react'
import { useFormik } from 'formik'
import * as Yup from 'yup'
import InputMask from 'react-input-mask'

import { RootReducer } from '../../store'
import { usePurchaseMutation } from '../../services/api'
import { clear } from '../../store/reducers/cart'

import Button from '../Button'
import * as S from './styles'
import { getTotalPrice, parseToBrl } from '../../utils'

type Props = {
  onBack: () => void
}

const Checkout = ({ onBack }: Props) => {
  const { items } = useSelector((state: RootReducer) => state.cart)
  const [step, setStep] = useState<'delivery' | 'payment' | 'confirm'>(
    'delivery'
  )
  const [purchase, { data, isSuccess, isLoading }] = usePurchaseMutation()
  const dispatch = useDispatch()

  const form = useFormik({
    initialValues: {
      receiver: '',
      description: '',
      city: '',
      zipCode: '',
      addressNumber: '',
      complement: '',
      cardName: '',
      cardNumber: '',
      cardCode: '',
      expiresMonth: '',
      expiresYear: ''
    },
    validationSchema: Yup.object({
      receiver: Yup.string()
        .min(5, 'O nome precisa ter pelo menos 5 caracteres')
        .required('Campo obrigatório'),
      description: Yup.string().required('Campo obrigatório'),
      city: Yup.string().required('Campo obrigatório'),
      zipCode: Yup.string()
        .typeError('Digite um número válido')
        .required('Campo obrigatório'),
      addressNumber: Yup.number()
        .typeError('Digite um número válido')
        .required('Campo obrigatório'),
      cardName: Yup.string()
        .min(5, 'O nome precisa ter pelo menos 5 caracteres')
        .required('Campo obrigatório'),
      cardNumber: Yup.string()
        .min(16, 'O número do cartão precisa ter 16 dígitos')
        .required('Campo obrigatório'),
      cardCode: Yup.number()
        .typeError('Digite um número válido')
        .required('Campo obrigatório'),
      expiresMonth: Yup.number()
        .typeError('Digite um número válido')
        .required('Campo obrigatório'),
      expiresYear: Yup.number()
        .typeError('Digite um número válido')
        .required('Campo obrigatório')
    }),
    onSubmit: (values) => {
      purchase({
        delivery: {
          receiver: values.receiver,
          address: {
            description: values.description,
            city: values.city,
            zipCode: values.zipCode,
            number: Number(values.addressNumber),
            complement: values.complement
          }
        },
        payment: {
          card: {
            name: values.cardName,
            number: values.cardNumber,
            code: Number(values.cardCode),
            expires: {
              month: Number(values.expiresMonth),
              year: Number(values.expiresYear)
            }
          }
        },
        products: items.map((item) => ({
          id: item.id,
          price: item.preco
        }))
      })
    }
  })

  const checkInputHasError = (fieldName: string) => {
    const isTouched = fieldName in form.touched
    const isInvalid = fieldName in form.errors
    const hasError = isTouched && isInvalid

    return hasError
  }

  useEffect(() => {
    if (isSuccess) {
      dispatch(clear())
    }
  }, [isSuccess, dispatch])

  return (
    <div>
      {isSuccess && data ? (
        <S.Card title="confirm">
          <>
            <h3>Pedido realizado - {data.orderId}</h3>
            <S.Row>
              <p>
                Estamos felizes em informar que seu pedido já está em processo
                de preparação e, em breve, será entregue no endereço fornecido.
              </p>
              <p>
                Gostaríamos de ressaltar que nossos entregadores não estão
                autorizados a realizar cobranças extras.
              </p>
              <p>
                Lembre-se da importância de higienizar as mãos após o
                recebimento do pedido, garantindo assim sua segurança e
                bem-estar durante a refeição.
              </p>
              <p>
                Esperamos que desfrute de uma deliciosa e agradável experiência
                gastronômica. Bom apetite!
              </p>
            </S.Row>
            <Button type="button" title="Concluir" onClick={onBack}>
              Concluir
            </Button>
          </>
        </S.Card>
      ) : (
        <form onSubmit={form.handleSubmit}>
          <S.Card>
            {step === 'delivery' && (
              <>
                <h3>Entrega</h3>
                <S.Row>
                  <S.InputGroup>
                    <label htmlFor="receiver">Quem irá receber</label>
                    <input
                      id="receiver"
                      type="text"
                      name="receiver"
                      value={form.values.receiver}
                      onChange={form.handleChange}
                      onBlur={form.handleBlur}
                      className={checkInputHasError('receiver') ? 'error' : ''}
                    />
                  </S.InputGroup>
                  <S.InputGroup>
                    <label htmlFor="description">Endereço</label>
                    <input
                      id="description"
                      type="text"
                      name="description"
                      value={form.values.description}
                      onChange={form.handleChange}
                      onBlur={form.handleBlur}
                      className={
                        checkInputHasError('description') ? 'error' : ''
                      }
                    />
                  </S.InputGroup>
                  <S.InputGroup>
                    <label htmlFor="city">Cidade</label>
                    <input
                      id="city"
                      type="text"
                      name="city"
                      value={form.values.city}
                      onChange={form.handleChange}
                      onBlur={form.handleBlur}
                      className={checkInputHasError('city') ? 'error' : ''}
                    />
                  </S.InputGroup>
                  <S.InputGroup maxWidth="155px">
                    <label htmlFor="zipCode">CEP</label>
                    <InputMask
                      id="zipCode"
                      type="text"
                      name="zipCode"
                      value={form.values.zipCode}
                      onChange={form.handleChange}
                      onBlur={form.handleBlur}
                      className={checkInputHasError('zipCode') ? 'error' : ''}
                      mask="99999-999"
                    />
                  </S.InputGroup>
                  <S.InputGroup maxWidth="155px">
                    <label htmlFor="addressNumber">Número</label>
                    <input
                      id="addressNumber"
                      type="number"
                      name="addressNumber"
                      value={form.values.addressNumber}
                      onChange={form.handleChange}
                      onBlur={form.handleBlur}
                      className={
                        checkInputHasError('addressNumber') ? 'error' : ''
                      }
                    />
                  </S.InputGroup>
                  <S.InputGroup>
                    <label htmlFor="complement">Complemento (opcional)</label>
                    <input
                      id="complement"
                      type="text"
                      name="complement"
                      value={form.values.complement}
                      onChange={form.handleChange}
                      onBlur={form.handleBlur}
                      className={
                        checkInputHasError('complement') ? 'error' : ''
                      }
                    />
                  </S.InputGroup>
                </S.Row>
                <Button
                  type="button"
                  title="Ir para pagamento"
                  onClick={() => setStep('payment')}
                >
                  Continuar com o pagamento
                </Button>
                <Button type="button" title="Para entrega" onClick={onBack}>
                  Voltar para o carrinho
                </Button>
              </>
            )}

            {step === 'payment' && (
              <>
                <h3>
                  Pagamento - Valor a pagar {parseToBrl(getTotalPrice(items))}
                </h3>
                <S.Row>
                  <S.InputGroup>
                    <label htmlFor="cardName">Nome no cartão</label>
                    <input
                      id="cardName"
                      type="text"
                      name="cardName"
                      value={form.values.cardName}
                      onChange={form.handleChange}
                      onBlur={form.handleBlur}
                      className={checkInputHasError('cardName') ? 'error' : ''}
                    />
                  </S.InputGroup>
                  <S.InputGroup maxWidth="228px">
                    <label htmlFor="cardNumber">Número do cartão</label>
                    <InputMask
                      id="cardNumber"
                      type="text"
                      name="cardNumber"
                      value={form.values.cardNumber}
                      onChange={form.handleChange}
                      onBlur={form.handleBlur}
                      className={
                        checkInputHasError('cardNumber') ? 'error' : ''
                      }
                      mask="9999 9999 9999 9999"
                    />
                  </S.InputGroup>
                  <S.InputGroup maxWidth="87px">
                    <label htmlFor="cardCode">CVV</label>
                    <InputMask
                      id="cardCode"
                      type="text"
                      name="cardCode"
                      value={form.values.cardCode}
                      onChange={form.handleChange}
                      onBlur={form.handleBlur}
                      className={checkInputHasError('cardCode') ? 'error' : ''}
                      mask="999"
                    />
                  </S.InputGroup>
                  <S.InputGroup maxWidth="155px">
                    <label htmlFor="expiresMonth">Mês de vencimento</label>
                    <InputMask
                      id="expiresMonth"
                      type="text"
                      name="expiresMonth"
                      value={form.values.expiresMonth}
                      onChange={form.handleChange}
                      onBlur={form.handleBlur}
                      className={
                        checkInputHasError('expiresMonth') ? 'error' : ''
                      }
                      mask="99"
                    />
                  </S.InputGroup>
                  <S.InputGroup maxWidth="155px">
                    <label htmlFor="expiresYear">Ano de vencimento</label>
                    <InputMask
                      id="expiresYear"
                      type="text"
                      name="expiresYear"
                      value={form.values.expiresYear}
                      onChange={form.handleChange}
                      onBlur={form.handleBlur}
                      className={
                        checkInputHasError('expiresYear') ? 'error' : ''
                      }
                      mask="9999"
                    />
                  </S.InputGroup>
                </S.Row>
                <Button
                  type="submit"
                  title="Clique aqui para finalizar a compra"
                  disabled={isLoading}
                >
                  {isLoading ? 'Finalizando compra...' : 'Finalizar compra'}
                </Button>
                <Button
                  type="button"
                  title="Voltar para entrega"
                  onClick={() => setStep('delivery')}
                >
                  Voltar para a edição de endereço
                </Button>
              </>
            )}
          </S.Card>
        </form>
      )}
    </div>
  )
}

export default Checkout
