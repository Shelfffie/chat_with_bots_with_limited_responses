import axios from "axios";
import { useState, useEffect } from "react";
import { useChat } from "../hooks/use-chat";
import Chat from "./messages";

type Picture = {
  medium: string;
  thumbnail: string;
};

type User = {
  name: string;
  gender: string;
  country: string;
  city: string;
  picture: Picture;
};

function DisplayUsers() {
  const [users, setUsers] = useState<User[]>([]);
  const [selectedUser, setSelectedUser] = useState<string | null>(null);
  const chat = useChat({ botName: selectedUser });

  useEffect(() => {
    const getUsers = async () => {
      try {
        const response = await axios.get<User[]>(
          "http://localhost:5000/api/users"
        );
        setUsers(response.data);
        console.log(response.data);
        console.log(users);
      } catch (error) {
        if (axios.isAxiosError(error)) {
          console.log(
            "Server error:",
            error.response ? error.response.data : error.message
          );
        } else {
          console.log("Unknown error:", error);
        }
      }
    };

    getUsers();
  }, []);

  return (
    <div className="flex flex-row  justify-between items-center  h-screen text-xl text-gray-100 bg-zinc-800">
      <ul className="flex flex-col items-center gap-5 bg-neutral-700 h-full w-100 rounded-sm pt-10">
        <h1 className="w-full text-center pb-5   border-b-5">Список чатів</h1>
        {users.map((user) => (
          <li
            key={user.name}
            className={`flex flex-row justify-between w-full p-5 text-center transition-all duration-300 cursor-pointer hover:bg-neutral-800 ${
              selectedUser === user.name && "bg-neutral-800"
            }`}
            onClick={() => setSelectedUser(user.name)}
          >
            <h2>{user.name}</h2>
            {chat.unreaded[user.name] && (
              <p className="bg-neutral-600 w-7 h-7 rounded-full">
                {chat.unreaded[user.name]}
              </p>
            )}
          </li>
        ))}
      </ul>
      <Chat botName={selectedUser} chat={chat} />
    </div>
  );
}

export default DisplayUsers;
