import React, { useState } from "react";
import logo from "../assets/IMAGE (29).svg";

function App() {
  const [users, setUsers] = useState([
    { id: "1", name: "Teddy Bear", price: "30", img: logo },
    { id: "2", name: "Mega Plush Toy", price: "38", img: logo },
    { id: "3", name: "Cute Dog", price: "24", img: logo },
    { id: "4", name: "Little Friend", price: "27", img: logo },
  ]);

  let [inputAddName, setInputAddName] = useState("");
  let [inputAddAge, setInputAddAge] = useState("");
  let [editName, setEditName] = useState("");
  let [editAge, setEditAge] = useState("");
  let [inputSearch, setInputSearch] = useState("");
  let [idx, setIdx] = useState(null);

  function deleteUser(id) {
    let newUsers = users.filter((e) => e.id !== id);
    setUsers(newUsers);
  }

  function addNewUser() {
    let newUser = {
      name: inputAddName,
      price: inputAddAge,
      id: Date.now().toString(),
      img: logo,
    };
    setUsers([...users, newUser]);
    setInputAddName("");
    setInputAddAge("");
  }

  function addItem(user) {
    setEditName(user.name);
    setEditAge(user.price);
    setIdx(user.id);
  }

  function editUser() {
    setUsers(
      users.map((e) =>
        e.id === idx ? { ...e, name: inputAddName, price: inputAddAge } : e
      )
    );
    setIdx(null);
    setInputAddName("");
    setInputAddAge("");
  }

  function Card2() {
    return (
      <section className="flex gap-6 flex-wrap p-10">
        {users.slice(0, 4).map((e) => (
          <div
            key={e.id}
            className="rounded-xl w-[300px] shadow-md p-[30px] relative"
          >
            <img src={e.img} alt={e.name} />
            <p className="mt-4 text-lg font-medium">{e.name}</p>
            <button className="w-[100px] h-[25px] text-white rounded-2xl bg-[#A5C926] mt-2">
              $ {e.price}.00
            </button>

            <button
              onClick={() => deleteUser(e.id)}
              className="absolute top-3 right-12"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#f00000"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" />
                <path d="M3 6h18" />
                <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
              </svg>
            </button>

            <button
              onClick={() => addItem(e)}
              className="absolute top-3 right-3"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#543030"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                <path d="M18.375 2.625a1 1 0 0 1 3 3l-9.013 9.014a2 2 0 0 1-.853.505l-2.873.84a.5.5 0 0 1-.62-.62l.84-2.873a2 2 0 0 1 .506-.852z" />
              </svg>
            </button>
          </div>
        ))}
      </section>
    );
  }

  return <Card2 />;
}

export default App;
