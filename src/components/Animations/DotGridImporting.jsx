import React from 'react'
import DotGrid from "../Animations/DotGrid";

const DotGridImporting = () => {
  return (
    <div>
      <div style={{ width: '100%', height: '600px', position: 'relative' }}>
          <DotGrid
            dotSize={10}
            gap={15}
            baseColor="#aaaaaa2f"
            activeColor="#aaaaaa"
            proximity={120}
            shockRadius={250}
            shockStrength={5}
            resistance={750}
            returnDuration={1.5}
          />
        </div>
    </div>
  )
}

export default DotGridImporting
