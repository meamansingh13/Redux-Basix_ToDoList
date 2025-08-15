import {useSelector} from "react-redux";
import Addform from "./Addform";
import { useDispatch } from "react-redux";
import { deleteTodo } from "../features/todo/todoSlice";
export default function Todo(){
        const todos =useSelector((state)=>state.todos);
        const dispatch=useDispatch();
        const clickHandler=(id)=>{
            dispatch(deleteTodo(id));
        }
    return(
        <>
        <h2>Todos</h2>
        <Addform/>
        <ul>
            {todos.map((todo) => {
    return (
        <li key={todo.id}>
            {todo.task}
            <button onClick={() => clickHandler(todo.id)}>Delete</button>
        </li>
    );
})}

        </ul>
        </>
    )
}