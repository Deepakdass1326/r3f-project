
import { useControls } from 'leva'
import React from 'react'
import Crausel from './Crausel'
import { OrbitControls } from '@react-three/drei'

const Experiance = () => {



  return (
   <>
   <ambientLight intensity={2} color={"#ffffff"}/>
   <OrbitControls/>
   <Crausel />
   
   </>
  )
}

export default Experiance
