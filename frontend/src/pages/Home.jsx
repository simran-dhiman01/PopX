import { Link } from "react-router";

function Home() {
  return (
    <div className="w-full border-2 border-gray-200 h-full bg-[#F7F8F9] flex p-5">
      <div className="mt-auto">
        <h1 className={`text-[28px] rubik-medium`}>Welcome to PopX</h1>
        <p className="text-gray-500 rubik-regular pr-[85px] mb-7 text-lg leading-[26px]">Lorem ipsum dolor sit amet, consectetur adipisicing elit.</p>
        <Link to="/signup">
          <button className="rounded-md w-full text-center h-[46px] mb-[10px] bg-[#6C25FF] text-white cursor-pointer rubik-medium ">Create Account</button>
        </Link>
        <Link to="/login">
         <button className="rounded-md w-full text-center h-[46px] bg-[#6C25FF4B] mb-[20px] cursor-pointer rubik-medium text-base">Already Registered? Login</button>
        </Link>
      </div>
    </div>
  )
}
export default Home;