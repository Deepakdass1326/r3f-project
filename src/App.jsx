import { Canvas } from '@react-three/fiber'
import React from 'react'
import Experiance from './components/Experiance'

const App = () => {
  return (
    <div className='w-screen h-screen bg-black'>
      <Canvas>
        <Experiance />
      </Canvas>
    </div>
  )
}

export default App
