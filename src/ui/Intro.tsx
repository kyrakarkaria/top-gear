import { Suspense, useEffect, useState } from 'react'
import { useProgress } from '@react-three/drei'

import type { ReactNode } from 'react'

import { useStore } from '../store'

import { Keys } from './Keys'
import { Footer } from '@pmndrs/branding'


export function Intro({ children }: { children: ReactNode }): JSX.Element {
  const [clicked, setClicked] = useState(false)
  const [loading, setLoading] = useState(true)
  const { progress } = useProgress()
  const  set = useStore((state) => state.set)

  useEffect(() => {
    if (clicked && !loading) set({ ready: true })
  }, [clicked, loading])

  useEffect(() => {
    if (progress === 100) setLoading(false)
  }, [progress])

  

  return (
    <>
      <Suspense fallback={null}>{children}</Suspense>
      <div className={`fullscreen bg ${loading ? 'loading' : 'loaded'} ${clicked && 'clicked'}`}>
        <div className="stack">
        <h1 className="game-title">Top<br></br> Gear</h1>
        <div className="intro-content">
          <div className="intro-keys">
            <Keys style={{ paddingBottom: 30 }} />
          </div>
          <div className="intro-start">
            <a className="start-link" href="#" onClick={() => setClicked(true)}>
              {loading ? `loading ${progress.toFixed()} %` : 'Click to start'}
            </a>
          </div>
          </div>
          
        </div>
        <footer className='footer-class'>
          <span>Created by: </span>
          <span> Lavish Pratik Mohit Kyra</span>
        </footer>
        
      </div>
    </>
  )
}
