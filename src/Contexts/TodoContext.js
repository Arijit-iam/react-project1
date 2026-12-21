import { createContext, useContext, useState } from "react";

export const TodoContext = createContext({
    todos: [
        {
            todoId: 1,
            todoTask: "Task 1",
            completed: false
        }
    ],
    addTodo: (todo) => {},
    updateTodo: (id, todo) => {},
    deleteTodo: (id) => {},
    completeTodo: (id) => {},
});

export const useTodo = () =>{
    return useContext(TodoContext);
}
export const TodoProvider = TodoContext.Provider;



// export const TodoProvider = ({ children }) => {
//     const [todos, setTodos] = useState([]);

//     const addTodo = (todo) => {
//         setTodos([...todos, todo]);
//     };

//     const removeTodo = (todo) => {
//         setTodos(todos.filter((t) => t !== todo));
//     };

//     return (
//         <TodoContext.Provider value={{ todos, addTodo, removeTodo }}>
//             {children}
//         </TodoContext.Provider>
//     );
// };
