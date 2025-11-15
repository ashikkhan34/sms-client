import React from 'react'
import Hero from './components/Hero/Hero'
import AllService from './components/AllService/AllService'
import ServiceCard from './components/serviceCard/ServiceCard'
import ServiceIdea from './components/ServiceIdea/ServiceIdea'
import AllProvider from './components/AllProvider/AllProvider'

export default function page() {
  return (
    <div>
      <Hero></Hero>
      <AllService></AllService>
      <AllProvider></AllProvider>
      <ServiceIdea></ServiceIdea>
      <ServiceCard></ServiceCard>
    </div>
  )
}
