import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import Loader from "../../components/Loader";
import { useRegisterMutation } from "../../redux/api/usersApiSlice";
import { setCredentials } from "../../redux/features/auth/authSlice";
import { toast } from "react-toastify";

const Register = () => {
  const [username, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [register, { isLoading }] = useRegisterMutation();

  const { userInfo } = useSelector((state) => state.auth);

  const { search } = useLocation();
  const sp = new URLSearchParams(search);
  const redirect = sp.get("redirect") || "/";

  useEffect(() => {
    if (userInfo) {
      navigate(redirect);
    }
  }, [navigate, redirect, userInfo]);

  const submitHandler = async (e) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      toast.error("Passwords do not match");
    } else {
      try {
        const res = await register({
          userName: username,
          userEmail: email,
          userPassword: password,
        }).unwrap();
        dispatch(setCredentials({ ...res }));
        navigate(redirect);
        toast.success("User successfully registered");
      } catch (err) {
        console.log(err);
        toast.error(err.data.message);
      }
    }
  };

  return (
    <div className="flex h-screen bg-gray-800 font-sans">
      <section className="flex flex-col justify-center w-full lg:w-1/2 px-8 sm:px-16 md:px-24 xl:px-[10rem] overflow-y-auto py-8">
        <div className="w-full max-w-md mx-auto lg:mx-0">
          <h1 className="text-3xl font-semibold mb-8 text-white">Register</h1>

          <form onSubmit={submitHandler} className="w-full">
            <div className="mb-6">
              <label
                htmlFor="name"
                className="block text-sm font-medium text-gray-200 mb-2"
              >
                Name
              </label>
              <input
                type="text"
                id="name"
                className="p-3 border border-gray-600 rounded-lg w-full bg-gray-700 text-white focus:outline-none focus:border-pink-500 focus:ring-1 focus:ring-pink-500"
                placeholder="Enter name"
                value={username}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            <div className="mb-6">
              <label
                htmlFor="email"
                className="block text-sm font-medium text-gray-200 mb-2"
              >
                Email Address
              </label>
              <input
                type="email"
                id="email"
                className="p-3 border border-gray-600 rounded-lg w-full bg-gray-700 text-white focus:outline-none focus:border-pink-500 focus:ring-1 focus:ring-pink-500"
                placeholder="Enter email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="mb-6">
              <label
                htmlFor="password"
                className="block text-sm font-medium text-gray-200 mb-2"
              >
                Password
              </label>
              <input
                type="password"
                id="password"
                className="p-3 border border-gray-600 rounded-lg w-full bg-gray-700 text-white focus:outline-none focus:border-pink-500 focus:ring-1 focus:ring-pink-500"
                placeholder="Enter password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <div className="mb-6">
              <label
                htmlFor="confirmPassword"
                className="block text-sm font-medium text-gray-200 mb-2"
              >
                Confirm Password
              </label>
              <input
                type="password"
                id="confirmPassword"
                className="p-3 border border-gray-600 rounded-lg w-full bg-gray-700 text-white focus:outline-none focus:border-pink-500 focus:ring-1 focus:ring-pink-500"
                placeholder="Confirm password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
              />
            </div>

            <button
              disabled={isLoading}
              type="submit"
              className="w-full bg-pink-500 hover:bg-pink-600 transition-colors text-white font-semibold px-4 py-3 rounded-lg cursor-pointer mt-2"
            >
              {isLoading ? "Registering..." : "Register"}
            </button>

            {isLoading && (
              <div className="flex justify-center mt-4">
                <Loader />
              </div>
            )}
          </form>

          <div className="mt-6">
            <p className="text-gray-300">
              Already have an account?{" "}
              <Link
                to={redirect ? `/login?redirect=${redirect}` : "/login"}
                className="text-pink-500 hover:text-pink-400 hover:underline font-medium"
              >
                Login
              </Link>
            </p>
          </div>
        </div>
      </section>

      <div className="hidden lg:block w-1/2 h-full bg-gray-900">
        <img
          src="https://images.unsplash.com/photo-1576502200916-3808e07386a5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2065&q=80"
          alt="Register Background"
          className="h-full w-full object-cover rounded-l-[3rem]"
        />
      </div>
    </div>
  );
};

export default Register;
