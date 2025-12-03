import { MdEmail } from "react-icons/md";
import { TbLockPassword } from "react-icons/tb";
import { Link } from "react-router-dom";

const SignIn = () => {
  return (
    <div className="signIn flex flex-col justify-center items-center min-h-screen bg-gray-100">
      <div className="signIn-container rounded-2xl p-8 m-24 border-gray-300 border w-[500px]">
        <h1 className="text-2xl font-bold text-center mb-4 text-indigo-500">
          Sign In
        </h1>
        <form className="form flex flex-col gap-4">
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
          <button
            className="bg-indigo-500 shadow-lg shadow-indigo-300/50  rounded w-fit place-self-center px-2 py-1 text-white font-semibold transform hover:scale-105 cursor-pointer"
            type="submit"
          >
            Sign In
          </button>
          <p className="text-center">
            Don't have an account?{" "}
            <Link to="/signup" className="text-indigo-500">
              Sign Up
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
};
export default SignIn;
