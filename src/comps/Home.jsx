import React, { useEffect } from "react";
import { useState } from "react";
import { MdDone, MdDelete } from "react-icons/md";
import { HiOutlineXMark } from "react-icons/hi2";

const Home = () => {
  const [agregado, setAgregado] = useState("");
  const [array, setArray] = useState([]);
  const [terminadas, setTerminadas] = useState([]);

  let counter = 0;
  useEffect(() => {
    console.log(array);
    console.log("termiandas: ", terminadas);
  }, [array, terminadas]);
  const handler = () => {
    if (array.find((x) => x == agregado)) return alert("Repetido");
    setArray([...array, agregado]);
  };
  const handlerDelete = (inde) => {
    setArray(array.filter((task) => task !== inde));
    setTerminadas(terminadas.filter((task) => task !== inde));
  };
  const handlerFinished = (terminada) => {
    if (terminadas.find((x) => x == terminada)) {
      setTerminadas(terminadas.filter((task) => task !== terminada));
    } else {
      setTerminadas([...terminadas, terminada]);
    }
  };
  return (
    <div className="text-white border-2 border-green-800 rounded-sm shadow-xl shadow-green-950 bg-gray-950 bg-opacity-40 justify-center items-center w-fit p-4">
      <h1 className="mb-2 ">TO-DO LIST</h1>
      <input
        className="ml-2 mr-2 px-2 border-1 border-black text-black"
        value={agregado}
        onChange={(e) => setAgregado(e.target.value)}
        placeholder="Add your task"
      />
      <button className="px-2 mr-1 bg-blue-500 rounded" onClick={handler}>
        ADD
      </button>
      <div className="mt-4">
        {array.map((task, index) => (
          <div
            className={`flex flex-row items-center justify-center gap-2 transition-colors duration-500 ease-in-out
              ${terminadas.some((x) => x == task) ? `bg-green-700` : ``}`}
          >
            {" "}
            <h1 key={index}>{task}</h1>
            <button
              className={`rounded p-1 my-1 hover:scale-110 
              transition-colors duration-500 ease-in-out
              ${
                terminadas.some((x) => x === task)
                  ? "bg-red-500"
                  : "bg-green-400"
              }`}
              onClick={() => handlerFinished(task)}
            >
              {terminadas.some((x) => x == task) ? (
                <HiOutlineXMark />
              ) : (
                <MdDone />
              )}
            </button>
            <button
              className="bg-red-500 rounded p-1 my-1 hover:scale-110 duration-500 ease-in-out"
              onClick={() => handlerDelete(task)}
            >
              <MdDelete />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;
