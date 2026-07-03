import React from 'react'
import { useControls } from 'leva'
import { useMemo, useRef } from 'react'
import { images } from '../data/images.js'
import ImagePlane from './ImagePlane'
import { useFrame } from '@react-three/fiber'



const Crausel = () => {

    const { numplanes, spreadAngle, planeWidth, planeHeight, positionY, rotationyspeed } = useControls("Crausel Controls", {
        numplanes: {
            value: 6,
            min: 2,
            max: 40,
            step: 1,
            label: "no. of Planes"
        },
        spreadAngle: {
            value: 120,
            min: 20,
            max: 360,
            step: 1,
            label: "Spread Angle"
        },
        planeWidth: {
            value: 2.5,
            min: 0.4,
            max: 6,
            step: 0.05,
            label: "Plane Width"
        },
        planeHeight: {
            value: 2.5,
            min: 0.4,
            max: 8,
            step: 0.05,
            label: "Plane Height"
        },
        positionY: {
            value: -1.5,
            min: -6,
            max: 6,
            step: 0.05,
            label: "Position Y"
        },
        rotationyspeed:{
            value: 0.5,
            min: -0.8,
            max: 0.8,
            step: 0.05,
            label: "Rotation Speed"
        }
    })

    const planes = useMemo(() => {
        const count = numplanes
        const totalArcRad = (spreadAngle * Math.PI) / 180
        const stepAngle = totalArcRad / (count - 1)
        const startingAngle = -totalArcRad / 2

        return Array.from({ length: count }, (_, i) => {
            const angle = startingAngle + i * stepAngle
            return {
                key: i,
                url: images[i % images.length],
                position: [0, 0, 0],
                rotation: [0, angle, 0],
            }
        }, [numplanes, spreadAngle])
    })

    const groupRef = useRef()

    useFrame((state, delta)=>{
       groupRef.current.rotation.y += delta * rotationyspeed
    })

    return (
        <group 
        ref={groupRef}
        position={[0,positionY, 0]}>


            {planes.map((planes) => (
                <ImagePlane
                    key={planes.key}
                    image={planes.url}
                    position={planes.position}
                    rotation={planes.rotation}
                    planeWidth={planeWidth}
                    planeHeight={planeHeight}
                />
            ))}
        </group>
    )
}

export default Crausel
