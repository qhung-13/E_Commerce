import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { useLoginMutation } from "../../redux/api/usersApiSlice";
import { setCredentials } from "../../redux/features/auth/authSlice";
import { toast } from "react-toastify";
import Loader from "../../components/Loader";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [login, { isLoading }] = useLoginMutation();

  const { userInfo } = useSelector((state) => state.auth);

  const { search } = useLocation();
  const sp = new URLSearchParams(search);
  const redirect = sp.get("redirect");

  useEffect(() => {
    if (userInfo) {
      navigate(redirect);
    }
  }, [navigate, redirect, userInfo]);

  const submitHandler = async (e) => {
    e.preventDefault();
    try {
      const res = await login({
        userEmail: email,
        userPassword: password,
      }).unwrap();
      console.log(res);
      dispatch(setCredentials({ ...res }));
      navigate(redirect || "/");
    } catch (err) {
      toast.error(err?.data?.message || err.error);
    }
  };

  return (
    <div className="flex h-screen bg-gray-800 font-sans">
      <section className="flex flex-col justify-center w-full lg:w-1/2 px-8 sm:px-16 md:px-24 xl:px-[10rem]">
        <div>
          <h1 className="text-3xl font-semibold mb-8 text-white">Sign In</h1>

          <form onSubmit={submitHandler} className="w-full max-w-md">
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

            <button
              disabled={isLoading}
              type="submit"
              className="w-full bg-pink-500 hover:bg-pink-600 transition-colors text-white font-semibold px-4 py-3 rounded-lg cursor-pointer mt-2"
            >
              {isLoading ? "Signing In..." : "Sign In"}
            </button>

            {isLoading && (
              <div className="flex justify-center mt-4">
                <Loader />
              </div>
            )}
          </form>

          <div className="mt-6">
            <p className="text-gray-300">
              New Customer?{" "}
              <Link
                to={redirect ? `/register?redirect=${redirect}` : "/register"}
                className="text-pink-500 hover:text-pink-400 hover:underline font-medium"
              >
                Register
              </Link>
            </p>
          </div>
        </div>
      </section>

      <div className="hidden lg:block w-1/2 h-full">
        <img
          src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1964&q=80"
          alt="Login Background"
          className="h-full w-full object-cover rounded-l-[3rem]"
        />
      </div>
    </div>
  );
};

export default Login;
