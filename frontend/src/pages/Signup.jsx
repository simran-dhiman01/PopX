import React, { useContext, useState } from 'react'
import Input from '../components/Input'
import { UserContext } from '../context/userContext';

const Signup = () => {
  const { register } = useContext(UserContext);
  const [form, setForm] = useState({
    fullname: "",
    email: "",
    password: "",
    phone: "",
    company: "",
    agency: "",
  });
  function handleSubmit(e) {
    e.preventDefault();
    const { fullname, email, password } = form;
    register({ fullname, email, password })
  }
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  return (
    <div className="w-full border-2 border-gray-200 h-full bg-[#F7F8F9] flex p-5 sm:px-5 sm:py-8">
      <div className="h-full flex flex-col gap-3">
        <h1 className={`text-[28px] leading-[36px] sm:pr-[130px] rubik-medium`}>Create your PopX account</h1>
        <form className="flex-1 flex mt-2 flex-col justify-between " onSubmit={handleSubmit}>
          <div className='flex flex-col gap-3'>
            <Input placeholder="Enter full name" label="Full Name" text="Full Name" type="text" name="fullname" value={form.fullname} onChange={handleChange} required />
            <Input placeholder="Enter phone number" label="Phone number" text="Phone Number" type="tel" name="phone" value={form.phone} onChange={handleChange} required />
            <Input placeholder="Enter email address" label="Email address" text="Email Address" type="email" name="email" value={form.email} onChange={handleChange} required />
            <Input placeholder="Enter password" label="Password" text="Password" type="password" name="password" value={form.password} onChange={handleChange} required />
            <Input placeholder="Enter company name" label="Company name" text="Company Name" type="text" name="company" value={form.company} onChange={handleChange} />

            {/* Radio buttons */}
            <div className="mb-6">
              <label className="text-[13px] rubik-regular text-black block mb-2">
                Are you an Agency?<span className="text-red-500">*</span>
              </label>
              <div className="flex items-center gap-6">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="agency"
                    value="yes"
                    defaultChecked
                    onChange={handleChange}
                    className="w-4 h-4 text-purple-600 border-gray-300 focus:ring-purple-500" />
                  Yes
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="agency"
                    value="no"
                    checked={form.agency === "no"}
                    onChange={handleChange}
                    className="w-4 h-4 text-purple-600 border-gray-300 focus:ring-purple-500" />
                  No
                </label>
              </div>
            </div>
          </div>
          <button
            type="submit"
            className={`rounded-md w-full text-base text-center h-[46px] rubik-medium text-white bg-[#6C25FF] cursor-pointer `}  >
            Create Account
          </button>
        </form>
      </div>
    </div>
  )
}

export default Signup
