import React from 'react'
import TiKTakTeoContext from './TiKTakTeoContext'
import TikTakTeo from './TikTakTeo'

const TikTakTeoApp = () => {
  return (
    <TiKTakTeoContext>
          <TikTakTeo/>  
    </TiKTakTeoContext>
  )
}

export default TikTakTeoApp
