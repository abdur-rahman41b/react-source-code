import React, { useState } from 'react'

function Exercise() {
  // Create a radio button group for payment methods (UPI, Card, COD). Display the selected payment method and its details below the radio buttons.

  const [paymentMethod, setPaymentMethod] = useState('UPI')

  const payment = [
    { id: 'UPI', info: 'Instant transfer via UPI apps' },
    { id: 'CARD', info: 'Pay using credit or debit card' },
    {id: 'COD', info: 'Pay when the order arrives'},
  ]

  return (
    <>
      {payment.map((method) => {
        return (
          <label htmlFor={method.id} key={method.id}>
            <input
              id={method.id} // link with label
              type="radio"
              name="payment"
              value={method.id}
              checked= {paymentMethod === method.id} // set default selected radio button
              onChange={(e) => setPaymentMethod(method.id)}
            />
            {method.id}
          </label>
        )
      })}

      <p className='text-3xl'>Payment Method: {paymentMethod}</p>
      
      <p>Details: {payment.find((obj) => obj.id === paymentMethod).info}</p> {/* find() returns the item that matches the condition, not the array */}
    </>
  )
}

export default Exercise
