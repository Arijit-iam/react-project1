import { useState } from "react";
import { useTodo } from "../../Contexts";


export default function TodoForm() {

    const [todoTask, setTodoTask] = useState("");
    const {addTodo} = useTodo();
    // console.log(todos);

    const addTask = (e) => {
        e.preventDefault();
        // console.log(todoTask);
        addTodo({todoId: Date.now(), todoTask, completed: false})
        setTodoTask("");
    // console.log(todos);
        // const taskInput = e.target.elements[0];
        // const task = taskInput.value.trim();
    }



    return (
        <>
            <div className="">
                <form className="flex space-x-4" onSubmit={addTask}>
                    <input
                        type="text"
                        value={todoTask}
                        onChange={(e) => setTodoTask(e.target.value)}
                        placeholder="Enter a task"
                        className="p-2 border border-gray-300 rounded flex-grow-1" />

                    <button type="submit" className="bg-blue-500 text-white w-auto p-2 rounded hover:bg-blue-600">
                        Add Task
                    </button>
                </form>
            </div>
        </>
    )
}