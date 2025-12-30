import React, { useEffect, useState } from 'react'

export default function MinandMax() {
  //1.hooks
  const [max, setMax] = useState('')
  let arr = [1, 4, 5, 3, 17, 82, 199]
  //2.fun def
  let x;
  useEffect(() => {
    for (let i = 0; i < arr.length; i++) {
      if (arr[i] > arr[i + 1]) {
        x = arr[i + 1];
        arr[i + 1] = arr[i]
        arr[i] = x
        console.log(arr)
        console.log('min num is' + arr[0])
        console.log('max num is' + arr[arr.length - 1])
        setMax(arr[arr.length - 1])
      }

    }
  }, [])

  //3.return
  return (
    <>
      <div>Program  to check min and max from  Array</div>
      <h1>Max value is {max}</h1>

    </>


  )
}
