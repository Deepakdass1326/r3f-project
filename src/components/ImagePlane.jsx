import * as THREE from 'three'
import { useMemo } from 'react'
import React from 'react'
import { useTexture } from '@react-three/drei'

const ImagePlane = ({image,position,rotation,planeWidth,planeHeight}) => {


const texture = useTexture(image)    

const geometry = useMemo(()=> {
    const geo = new THREE.PlaneGeometry(planeWidth, planeHeight)
    geo.translate(4, planeHeight / 2, 0)
    return geo
},[planeWidth, planeHeight])

  return (
    <>
    <mesh
     position={position}
     rotation={rotation}
     geometry={geometry}>
      <meshStandardMaterial
       map={texture} side={THREE.DoubleSide}/>
    </mesh>
    </>
  )
}

export default ImagePlane
