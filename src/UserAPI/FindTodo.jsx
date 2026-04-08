import { useContext } from "react";
import { userContext } from "./UserProvider";

const FindTodo = () => {
    const  {
        findInput, 
        setFindInput, 
        handleFind, 
        findTodo
    } = useContext(userContext)
    return (
        <form onSubmit={handleFind} className="max-w-[500px] mx-auto bg-gray-300 shadow-2xl p-3 mb-4" style={{borderRadius: "5px"}}>
            <div  className="form_group">
                <input type="text" id="find" placeholder="Enter Your Find Todo" value={findInput} className="form_input" onChange={(e)=> setFindInput(e.target.value)}/>
                <label htmlFor="find" className="floating_Lable">Enter Your Find Todo</label>
                <button type="submit" className="bg-sky-600 font-bold text-white py-[6px] px-[20px] shadow-2xl" style={{borderRadius: "5px"}}>Find Todo</button>
            </div>
             {findTodo ? (
                   <div>
                       <p className="text-green-700">✅ <strong>{findTodo.id}</strong> - {findTodo.name} - {findTodo.marks} - ({findTodo.grade})</p>
                   </div>
             ): null}
        </form>
    )
}
export default FindTodo;