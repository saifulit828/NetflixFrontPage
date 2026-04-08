import { InputInfo } from "./InputInfo";

const UserForm = ({input, handleNewTodo, handleSubmit,editId}) => {
    return (
        <div className="max-w-[500px] mx-auto bg-gray-200 shadow-2xl rounded-2xl p-3">
             <form onSubmit={handleSubmit}>
                {InputInfo.map((field, index)=> (
                    <div>
                    <div className="formGroup" key={index}>
                     <input type={field.type} name={field.name} id={field.name} value={input[field.name] || ""} placeholder={field.placeholder} onChange={handleNewTodo} className="input_form" />
                     <label htmlFor="title" className="floatingLabel">{field.placeholder}</label>
                  </div>
                </div>
                ))}
                 <button className={`${editId ? "bg-orange-700" : "bg-blue-700"} text-white w-full py-[6px] shadow-2xl cursor-pointer`} style={{borderRadius: "5px"}}>{editId ? "Update Todo" : "Add Todo"}</button>
             </form>
              {/* <p>{Number(marks) > 50 ? "✅" : "❌"}</p>
                            <p>{topper && topper.id === id && (
                                <span>⭐</span>
                            )}</p> */}
        </div>
    )
}
export default UserForm;