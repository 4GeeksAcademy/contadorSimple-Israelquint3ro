import React from 'react'
import ReactDOM from 'react-dom/client'


//Bootstrap
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap"

// index.css'
import '../styles/index.css'

// components
import Home from './components/Home';

let tiempo = 0

const root =  ReactDOM.createRoot(document.getElementById('root'))

setInterval(()=>{
  let primerDigito = tiempo % 10
    let segundoDigito = Math.floor((tiempo %100)/ 10)
    let tercerDigito = Math.floor((tiempo % 1000)/100)
    let cuartoDigito = Math.floor((tiempo%10000)/1000 )
    let quintoDigito = Math.floor((tiempo%100000)/10000)
    let sextoDigito = Math.floor(tiempo /100000)


  root.render(


  <React.StrictMode>
    <Home primerDigito = {primerDigito}
segundoDigito = {segundoDigito}
tercerDigito = {tercerDigito}
cuartoDigito = {cuartoDigito}
quintoDigito = {quintoDigito}
sextoDigito = {sextoDigito}/>
    
  </React.StrictMode>
)

tiempo++
},1000)
