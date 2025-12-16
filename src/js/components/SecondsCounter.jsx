import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'

function SecondsCounter({valor}) {
  return (
    <div className='d-inline-block '>
       <div>
        <h1 className='cuadricula'>{valor}</h1>
       </div>
        
    </div>
  )
}

export default SecondsCounter