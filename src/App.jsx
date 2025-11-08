import React from 'react'
import Header from './components/Header'
import Banner from './components/Banner'
import Flowers from './components/Flowers'
import NewFlower from './components/NewFlower'
import FeadBack from './components/FeadBack'
import Footer from './components/Footer'
import './App.css'

export default function App() {
  return (
    <div className="app-container">
      <Header />
      <Banner />
      <Flowers />
      <NewFlower />
      <FeadBack />
      <Footer />
    </div>
  )
}