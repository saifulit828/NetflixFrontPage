import ButtonComponents2 from "./ButtonComponents2";
import { UserInfo } from "./UserInfo";

const UserForm = ({formInput, handleChange, handleAdd, editId}) => {
    return (
        <form onSubmit={handleAdd} className="max-w-[400px] mb-3 mx-auto bg-gray-200 p-3 shadow-md rounded-[5px]">
            <h4 className="text-orange-600 font-bold capitalize underline">{editId ? "Update User" : "Add User"}</h4>
            {UserInfo.map((field, index)=>(
               <div className="form_group" key={index}>
                 <input type={field.type} name={field.name} id={field.name} onChange={handleChange} value={formInput[field.name]} placeholder={field.placeholder} className="form_input"/>
                 <label htmlFor={field.name} className="floting_label">{field.placeholder}</label>
             </div>
            ))}
             <ButtonComponents2 type="submit" text={editId ? "Update User" : "Add User"} className={` ${editId ? "bg-orange-700" : "bg-blue-700"} cursor-pointer w-full`}/>
        </form>
    )
}
export default UserForm;