import React from 'react'
import { FaFacebookF } from "react-icons/fa6";

const Hero = () => {
  let users = [
    { id: 1, name: "abdulsamad", age: 21 },
    { id: 2, name: "abdullah", age: 25 },
    { id: 3, name: "samad", age: 13 }
  ]


  return (
    <div>
      <div className="p-5">
        <nav className="flex justify-between items-center">
          {/* Left side - nav links */}
          <ul className="flex gap-6 font-medium">
            <li className="hover:text-blue-500 cursor-pointer">Home</li>
            <li className="hover:text-blue-500 cursor-pointer">About us</li>
            <li className="hover:text-blue-500 cursor-pointer">Services</li>
            <li className="hover:text-blue-500 cursor-pointer">Contact us</li>
          </ul>

          {/* Middle - brand name */}
          <p className="font-bold text-2xl tracking-wide">
            Dream Agency
          </p>

          {/* Right side - social icons */}
          <div className="flex gap-5">
            <div className="w-12 h-12 border rounded-full border-gray-600 flex justify-center items-center hover:bg-blue-500 hover:text-white cursor-pointer transition">
              <FaFacebookF className="h-6 w-6" />
            </div>
          </div>
        </nav>
      </div>
      {
        users.map(user => {
          return(
            <p key={user.id}>{user.name} is {user.age} years old.</p>
          )
        })
      }
    </div>
  )
}

export default Hero
