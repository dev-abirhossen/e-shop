import React from 'react'
import Button from '../utils/Button'
import { NavLink } from 'react-router-dom'

const ErrorIndex = () => {
  return (
    <section className="flex flex-col gap-10 h-screen w-full items-center justify-center bg-[#F5F5F5]">
      <h1 className="text-8xl font-bold text-[#333]">404</h1>
      <span className="text-2xl">Page Not Found</span>
      <NavLink to="/" className={"px-8 py-3 bg-green-500 rounded-lg inline-block text-white font-bold"}>Go To Home</NavLink>
    </section>
  )
}

export default ErrorIndex