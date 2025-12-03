import { useEffect } from "react";
import { FaRegUser } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { TbLockPassword } from "react-icons/tb";
import { Link } from "react-router-dom";

const SignUp = () => {
  useEffect(() => {});
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
  };
  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <div className="signup-container rounded-2xl p-8 m-24 flex flex-col gap-4 border border-gray-300 w-[500px]">
        <h1 className="text-2xl font-bold text-center text-indigo-500">
          Create An Account
        </h1>
        <form className="form grid grid-cols-1 gap-4" onSubmit={handleSubmit}>
          <div className="flex items-center justify-center gap-2">
            <div className="rounded-full p-2 border-indigo-600 border bg-indigo-300 transform hover:scale-110">
              <FaRegUser className="text-white" />
            </div>

            <input
              className="rounded w-full p-1"
              type="text"
              placeholder="name"
              name="name"
            />
          </div>
          <div className="flex items-center justify-center gap-2  ">
            <div className="rounded-full p-2 border-indigo-600 border bg-indigo-300 transform hover:scale-110">
              <MdEmail className="text-white" />
            </div>
            <input
              className="shadow-2xs rounded w-full p-1"
              type="email"
              placeholder="email"
              name="email"
            />
          </div>
          <div className="flex items-center justify-center gap-2">
            <div className="rounded-full p-2 border-indigo-600 border bg-indigo-300 transform hover:scale-110">
              <TbLockPassword className="text-white" />
            </div>
            <input
              className="shadow-2xs rounded w-full p-1"
              type="password"
              placeholder="password"
              name="password"
            />
          </div>
          <div className="flex items-center justify-center gap-2">
            <div className="rounded-full p-2 border-indigo-600 border bg-indigo-300 transform hover:scale-110">
              <TbLockPassword className="text-white" />
            </div>
            <input
              className="shadow-2xs rounded w-full p-1"
              type="password"
              placeholder="confirm password"
              name="confirmPassword"
            />
          </div>
          <div>
            <div className="w-full border-indigo-200 border"></div>
            <h1 className="text-center font-semibold py-4">or</h1>
            <div className="w-full border-indigo-200 border"></div>
          </div>
          <div className="flex justify-center items-center">
            <div className="rounded-full border border-gray-300 p-2 mx-1 cursor-pointer hover:shadow-lg hover:shadow-gray-400/50 transform hover:scale-105">
              <img
                src="/public/assets/icons8-google-50.png"
                alt="google icon"
                className="w-4"
              />
            </div>
            <div className="rounded-full border border-gray-300 p-2 mx-1 cursor-pointer hover:shadow-lg hover:shadow-gray-400/50 transform hover:scale-105">
              <img
                src="/public/assets/icons8-facebook-50.png"
                alt="facebook icon"
                className="w-4"
              />
            </div>
          </div>
          <button
            className="bg-indigo-500 shadow-lg shadow-indigo-300/50  rounded w-fit place-self-center px-2 py-1 text-white font-semibold transform hover:scale-105 cursor-pointer"
            type="submit"
          >
            Sign Up
          </button>
          <p className="text-center">
            Already have an account?{" "}
            <Link to="/signin" className="text-indigo-500">
              Sign In
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
};
export default SignUp;
