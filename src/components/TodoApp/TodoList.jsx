import { useEffect, useState } from "react";
import { TodoProvider, useTodo, TodoContext } from "../../Contexts";
import TodoForm from "./TodoFrom";
import TodoItem from "./TodoItem";

export default function TodoList() {

    const [todos, setTodos] = useState([]);

    const addTodo = (todo) => {
        setTodos([...todos, todo]);
        // console.log(todos);
    }
    const updateTodo = (id, todo) => {
        setTodos((oldTodos) =>(
            oldTodos.map((oldTodo) => {
                if (oldTodo.todoId === id) {
                    return todo
                } else {
                    return oldTodo;
                }
            })
        ))
        // setTodos((oldTodos) => oldTodos.map((oldTodo) => (oldTodo.todoId === id ? todo : oldTodo)));
    }
    const deleteTodo = (id) => {
        // console.log(todos);
        setTodos((oldTodos) => oldTodos.filter((oldTodo) => oldTodo.todoId !== id));
    }
    // const completeTodo = (id) => {
    //     console.log(todos);
    //     // setTodos((oldTodos) => oldTodos.filter((oldTodo) => oldTodo.todoId !== id));
    // }


    useEffect(() => {
        let currentTodos = localStorage.getItem("todos") && JSON.parse(localStorage.getItem("todos"));
        if (currentTodos && currentTodos.length > 0) {
            setTodos(currentTodos);
        }
    }, [])
    useEffect(() => {
        if (todos.length > 0) {
            localStorage.setItem("todos", JSON.stringify(todos));
        }
    }, [addTodo, updateTodo, deleteTodo])


    return (
        <TodoProvider value={{ todos, addTodo, updateTodo, deleteTodo }}>
            <h1>Todo List</h1>

            <div className="max-w-md w-full p-2 bg-gray-100 rounded-lg shadow-md mt-5 mx-auto">
                <TodoForm />
            </div>
            <div className="max-w-md w-full mt-5 mx-auto">
                {todos.map((eachTodo, id) => (
                    <TodoItem key={id} eachTodo={eachTodo} />
                ))}
            </div>

        </TodoProvider>
    )
}