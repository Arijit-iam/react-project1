import { useState } from "react";
import { useTodo } from "../../Contexts";

export default function TodoItem({ eachTodo }) {
    const [todoMsg, setTodoMsg] = useState(eachTodo.todoTask);
    const [isDisable, setIsDisable] = useState(true);
    const [isCompleted, setIsCompleted] = useState(eachTodo.completed);

    const { updateTodo, deleteTodo } = useTodo();
    // setTodoMsg(taskName);
    const editTodo = () => {
        if (isDisable) {
            setIsDisable(false);
        } else {
            if (todoMsg == "") {
                alert("Taks cannot be empty");
                return;
            } else {
                updateTodo(eachTodo.todoId, { ...eachTodo, todoTask: todoMsg })
                setIsDisable(true);
            }

        }
    }
    const deleteItem = () => {
        deleteTodo(eachTodo.todoId);
    }
    const toggleStatus = (e) => {
        setIsCompleted((e) => !isCompleted)
        // console.log("isCompleted", !isCompleted);
        updateTodo(eachTodo.todoId, { ...eachTodo, completed: !isCompleted })
    }
    return (
        <>
            <div className="flex items-center justify-between p-2 border-b border-gray-300 bg-gray-700 rounded-lg shadow-md mt-2">
                <input
                    type="checkbox"
                    // value={todoMsg}
                    // onChange={(e) => setIsCompleted((e)=>!isCompleted) }
                    onChange={toggleStatus}
                    checked={isCompleted}
                    className="p-2 border border-gray-300 rounded bg-gray-200"
                />
                <input
                    type="text"
                    disabled={isDisable}
                    value={todoMsg}
                    onChange={(e) => setTodoMsg(e.target.value)}
                    className={`p-2 focus:border-0 outline-0 rounded flex-grow-1 ml-2 ${!isDisable ? 'bg-white' : ''} ${isCompleted ? 'bg-green-500 line-through' : ''} `} />

                <button
                    onClick={editTodo}
                    className={`bg-blue-500 text-white w-auto p-2 rounded hover:bg-blue-600 ml-2 ${isCompleted ? 'pointer-events-none opacity-70 hidden' : ''} `}>
                    {isDisable ? 'Edit' : 'Save'}
                </button>
                <button
                    onClick={deleteItem}
                    className="bg-red-500 text-white w-auto p-2 rounded hover:bg-red-600 ml-2">
                    Delete
                </button>
            </div>
        </>
    )
}