import React from 'react'
import Navbar from '../../components/Navbar'
import Hero from '../../components/Hero'
import Homepage from '../../components/Homepage'

const page = () => {
    return (
        <div>
            <Navbar/>
            <div className="">
            <Hero/>
            <Homepage/>
        </div>
        </div>
    )
}

export default page
