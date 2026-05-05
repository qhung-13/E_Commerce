import { useEffect, useState } from "react";
import { FaTrash, FaEdit, FaCheck, FaTimes } from "react-icons/fa";
import Message from "../../components/Message";
import Loader from "../../components/Loader";
import {
  useDeleteUserMutation,
  useGetUsersQuery,
  useUpdateUserMutation,
} from "../../redux/api/usersApiSlice";
import { toast } from "react-toastify";

const UserList = () => {
  const { data: users, refetch, isLoading, error } = useGetUsersQuery();

  const [deleteUser] = useDeleteUserMutation();

  const [editableUserId, setEditableUserId] = useState(null);
  const [editableUserName, setEditableUserName] = useState("");
  const [editableUserEmail, setEditableUserEmail] = useState("");

  const [updateUser] = useUpdateUserMutation();

  useEffect(() => {
    refetch();
  }, [refetch]);

  console.log(users)

  const deleteHandler = async (id) => {
    if (window.confirm("Are you sure you want to delete this user?")) {
      try {
        await deleteUser(id);
        refetch();
        toast.success("User deleted successfully");
      } catch (err) {
        toast.error(err?.data?.message || err.error);
      }
    }
  };

  const toggleEdit = (id, userName, userEmail) => {
    setEditableUserId(id);
    setEditableUserName(userName);
    setEditableUserEmail(userEmail);
  };

  const updateHandler = async (id) => {
    try {
      await updateUser({
        userId: id,
        userName: editableUserName, 
        userEmail: editableUserEmail, 
      });
      setEditableUserId(null);
      refetch();
      toast.success("User updated successfully");
    } catch (err) {
      toast.error(err?.data?.message || err.error);
    }
  };

  return (
    <div className="p-4 bg-gray-800 min-h-screen font-sans text-gray-200 py-10">
      <h1 className="text-3xl font-semibold mb-8 text-white text-center">
        Users List
      </h1>

      {isLoading ? (
        <div className="flex justify-center">
          <Loader />
        </div>
      ) : error ? (
        <Message variant="danger">
          {error?.data?.message || error.error}
        </Message>
      ) : (
        <div className="flex flex-col md:flex-row overflow-x-auto">
          <div className="w-full md:w-4/5 mx-auto bg-gray-900 shadow-xl rounded-lg overflow-hidden border border-gray-700">
            <table className="w-full text-left border-collapse">
              <thead className="bg-gray-700 text-gray-300">
                <tr>
                  <th className="px-6 py-4 font-medium">ID</th>
                  <th className="px-6 py-4 font-medium">NAME</th>
                  <th className="px-6 py-4 font-medium">EMAIL</th>
                  <th className="px-6 py-4 font-medium">ADMIN</th>
                  <th className="px-6 py-4 font-medium">ACTIONS</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-800">
                {users?.users?.map((user) => (
                  <tr
                    key={user._id}
                    className="hover:bg-gray-800 transition-colors"
                  >
                    <td className="px-6 py-4 text-sm font-mono text-gray-400">
                      {user._id}
                    </td>

                    <td className="px-6 py-4">
                      {editableUserId === user._id ? (
                        <div className="flex items-center gap-2">
                          <input
                            type="text"
                            value={editableUserName}
                            onChange={(e) =>
                              setEditableUserName(e.target.value)
                            }
                            className="w-full p-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-pink-500 focus:ring-1 focus:ring-pink-500"
                          />
                          <button
                            onClick={() => updateHandler(user._id)}
                            className="bg-pink-500 hover:bg-pink-600 transition-colors text-white p-2.5 rounded-lg"
                          >
                            <FaCheck />
                          </button>
                        </div>
                      ) : (
                        <div className="flex items-center justify-between group">
                          <span>{user.userName}</span>{" "}
                          <button
                            onClick={
                              () =>
                                toggleEdit(
                                  user._id,
                                  user.userName,
                                  user.userEmail,
                                ) 
                            }
                            className="text-gray-400 hover:text-pink-500 opacity-0 group-hover:opacity-100 transition-all"
                          >
                            <FaEdit />
                          </button>
                        </div>
                      )}
                    </td>

                    <td className="px-6 py-4">
                      {editableUserId === user._id ? (
                        <div className="flex items-center gap-2">
                          <input
                            type="email"
                            value={editableUserEmail}
                            onChange={(e) =>
                              setEditableUserEmail(e.target.value)
                            }
                            className="w-full p-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-pink-500 focus:ring-1 focus:ring-pink-500"
                          />
                          <button
                            onClick={() => updateHandler(user._id)}
                            className="bg-pink-500 hover:bg-pink-600 transition-colors text-white p-2.5 rounded-lg"
                          >
                            <FaCheck />
                          </button>
                        </div>
                      ) : (
                        <div className="flex items-center justify-between group">
                          <a
                            href={`mailto:${user.userEmail}`}
                            className="hover:text-pink-400 transition-colors"
                          >
                            {user.userEmail}
                          </a>
                          <button
                            onClick={
                              () =>
                                toggleEdit(
                                  user._id,
                                  user.userName,
                                  user.userEmail,
                                ) 
                            }
                            className="text-gray-400 hover:text-pink-500 opacity-0 group-hover:opacity-100 transition-all"
                          >
                            <FaEdit />
                          </button>
                        </div>
                      )}
                    </td>

                    <td className="px-6 py-4">
                      {user.isAdmin ? (
                        <FaCheck className="text-green-500 text-xl" />
                      ) : (
                        <FaTimes className="text-red-500 text-xl" />
                      )}
                    </td>

                    <td className="px-6 py-4">
                      {!user.isAdmin && (
                        <button
                          onClick={() => deleteHandler(user._id)}
                          className="bg-red-500 hover:bg-red-600 transition-colors text-white p-2 rounded-lg"
                          title="Delete User"
                        >
                          <FaTrash />
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserList;
