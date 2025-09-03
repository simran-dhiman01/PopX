import React, { useContext, useState } from 'react'
import Input from '../components/Input';
import { UserContext } from '../context/userContext';

const Login = () => {
  const [form, setForm] = useState({
    "email": "",
    "password": ""
  })
  const { login } = useContext(UserContext)

  const handleSubmit = (e) => {
    e.preventDefault();
    const { email, password } = form;
    login({ email, password })
  }
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  }
  const isFormValid = form.email.trim() !== "" && form.password.trim() !== "";
  return (
    <div className="w-full border-2 border-gray-200 h-full bg-[#F7F8F9] flex p-5 sm:px-5 sm:py-8">
      <div className="h-full flex flex-col gap-4">
        <h1 className={`text-[28px] leading-[36px] sm:pr-[130px] rubik-medium`}>Signin to  your PopX account</h1>
        <p className='text-gray-400 rubik-medium'>Lorem, ipsum dolor sit amet consectetur adipisicing elit.</p>
        <form className="flex-1 mt-1 flex flex-col" onSubmit={handleSubmit}>
          <div className='flex flex-col gap-3'>
            <Input placeholder="Enter email address" label="Email address" text="Email Address" type="email" name="email" value={form.email} onChange={handleChange} required />
            <Input placeholder="Enter password" label="Password" text="Password" type="password" name="password" value={form.password} onChange={handleChange} required />
          </div>
          <button
            type="submit"
            disabled={!isFormValid}
            className={`rounded-md w-full mt-3 text-base text-center h-[46px] rubik-medium text-white ${isFormValid
                ? "bg-[#6C25FF] cursor-pointer"
                : "bg-[#CBCBCB] cursor-not-allowed"
              }`}  >
            Login
          </button>
        </form>
      </div>
    </div>
  )
}

export default Login
