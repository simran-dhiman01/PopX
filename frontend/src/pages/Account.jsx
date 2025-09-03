import React, { useContext } from 'react'
import { UserContext } from '../context/userContext'

const Account = () => {
  const {user} = useContext(UserContext);
  return (
    <div className="w-full border-2 border-gray-200 relative h-full bg-[#F7F8F9]">
      <div className="bg-white flex items-center shadow shadow-gray-200 h-[68px] p-5">
        <h1 className="text-lg leading-[21px] rubik-regular ">Account Settings</h1>
      </div>

      <div className="mt-[30px] px-4.5">
        <div className="flex gap-[20px]">
          <div className="relative">
            <img src="/user-image.png" alt={`&{picture} profile picture`} className='w-[76px] h-[76px]' />
            <img src="/camera.png" alt="upload image icon" className="absolute bottom-0 right-0 w-[21px] h-[23px]"  />
          </div>
          <div className='text-left'>
            <p className="text-[15px] rubik-medium ">{user?.fullname}</p>
            <p className="text-[14px] rubik-regular">{user?.email}</p>
          </div>
        </div>
        <p className="mt-[30px] align-middle rubik-regular text-sm leading-[22px]">Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam Erat, Sed Diam</p>
      </div>
      <div className="border-dashed mt-3 mb-7 border-gray-300 border-b-2"></div>

      <div className="border-dashed absolute w-full bottom-0 border-gray-300 h-10 border-t-2"></div>

    </div>
  )
}

export default Account
