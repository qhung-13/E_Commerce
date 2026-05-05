import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import Loader from "../../components/Loader";
import { setCredentials } from "../../redux/features/auth/authSlice";
import { Link } from "react-router-dom";
import { useProfileMutation } from "../../redux/api/usersApiSlice";

const Profile = () => {
  const [username, setUserName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const { userInfo } = useSelector((state) => state.auth);

  const [updateProfile, { isLoading: loadingUpdateProfile }] =
    useProfileMutation();

  useEffect(() => {
    setUserName(userInfo.userName);
    setEmail(userInfo.userEmail);
  }, [userInfo.userName, userInfo.userEmail]);

  const dispatch = useDispatch();

  const submitHandler = async (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      toast.error("Passwords do not match");
    } else {
      try {
        const res = await updateProfile({
          _id: userInfo._id,
          userName: username,
          userEmail: email,
          userPassword: password,
        }).unwrap();
        dispatch(setCredentials({ ...res }));
        toast.success("Profile updated successfully");
      } catch (err) {
        toast.error(err?.data?.message || err.error);
      }
    }
  };

  return (
    <div className="flex justify-center items-center h-full w-full py-10 px-4 font-sans text-gray-200">
      <div className="w-full max-w-md bg-gray-900 bg-opacity-50 p-8 rounded-2xl shadow-lg border border-gray-700">
        <h2 className="text-3xl font-semibold mb-8 text-white text-center">
          Update Profile
        </h2>

        <form onSubmit={submitHandler}>
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-200 mb-2">
              Name
            </label>
            <input
              type="text"
              placeholder="Enter name"
              className="p-3 border border-gray-600 rounded-lg w-full bg-gray-700 text-white focus:outline-none focus:border-pink-500 focus:ring-1 focus:ring-pink-500 transition-all"
              value={username}
              onChange={(e) => setUserName(e.target.value)}
            />
          </div>

          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-200 mb-2">
              Email Address
            </label>
            <input
              type="email"
              placeholder="Enter email"
              className="p-3 border border-gray-600 rounded-lg w-full bg-gray-700 text-white focus:outline-none focus:border-pink-500 focus:ring-1 focus:ring-pink-500 transition-all"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-200 mb-2">
              New Password
            </label>
            <input
              type="password"
              placeholder="Enter new password (optional)"
              className="p-3 border border-gray-600 rounded-lg w-full bg-gray-700 text-white focus:outline-none focus:border-pink-500 focus:ring-1 focus:ring-pink-500 transition-all"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <div className="mb-8">
            <label className="block text-sm font-medium text-gray-200 mb-2">
              Confirm Password
            </label>
            <input
              type="password"
              placeholder="Confirm new password"
              className="p-3 border border-gray-600 rounded-lg w-full bg-gray-700 text-white focus:outline-none focus:border-pink-500 focus:ring-1 focus:ring-pink-500 transition-all"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
            />
          </div>

          <div className="flex flex-col sm:flex-row justify-between gap-4">
            <button
              type="submit"
              disabled={loadingUpdateProfile}
              className="w-full sm:w-1/2 bg-pink-500 hover:bg-pink-600 transition-colors text-white font-semibold px-4 py-3 rounded-lg flex justify-center items-center"
            >
              {loadingUpdateProfile ? "Updating..." : "Update"}
            </button>

            <Link
              to="/user-orders"
              className="w-full sm:w-1/2 bg-gray-700 hover:bg-gray-600 border border-gray-600 transition-colors text-white font-semibold px-4 py-3 rounded-lg text-center"
            >
              My Orders
            </Link>
          </div>

          {loadingUpdateProfile && (
            <div className="flex justify-center mt-6">
              <Loader />
            </div>
          )}
        </form>
      </div>
    </div>
  );
};

export default Profile;
