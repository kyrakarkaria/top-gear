import { useEffect, useState } from 'react'
import { useStore } from '../store'
import { readableTime } from '../utils'



export const Finished = (): JSX.Element => {
  const [reset, time] = useStore(({ actions: { reset }, finished }) => [reset, finished])
  const [position, setPosition] = useState<number>(0)

 

  return (
    <div className="finished">
      <div className="finished-header">
        <h1>Well Done!</h1>
        <h2>You Finished in {readableTime(time)}s</h2>
      </div>
      
      
      <div className="finished-restart">
        <button className="restart-btn" onClick={reset}>
          Restart
        </button>
      </div>
    </div>
  )
}
