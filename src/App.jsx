import { useState } from 'react'
import GamePanel from './GamePanel'
import LoginPanel from './LoginPanel'
import RegisterPanel from './RegisterPanel'
import './App.css'

function App() {


  return (
    <>
      <div id="gameTitle">
        <h1>AWAKE</h1>
      </div>
      <GamePanel />
      <LoginPanel />
      <RegisterPanel />
    </>
  )
}

export default App
