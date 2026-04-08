import { useContext } from "react";
import { userContext } from "./UserProvider";
import UserForm from "./UserForm";
import FindTodo from "./FindTodo";
import FilterTodo from "./FilterTodo";
import PassFail from "./PassFail";

const UserGet = () => {
    const {
        loading,
        err,
        user,
        input,
        handleNewTodo,
        handleSubmit,
        editId,
        handleEdit,
        handleDelete,
        filterInput,
        handleFilter,
        passMarks,
        topper,
        failMarks,
        passFailInput,
        handlePassFail
    } = useContext(userContext)
    return (
        <div className="max-w-[550px] mx-auto mt-4">
            <h4 className="text-center font-bold capitalize underline text-sky-700">Todo List</h4>
            {loading && <p className="text-center font-bold">Loading...</p>}
            {err && <p className="text-center text-red-700 font-bold">{err}</p>}
            <FindTodo />
            <UserForm input={input} handleNewTodo={handleNewTodo} handleSubmit={handleSubmit} editId={editId} />
            {/* filter todo from  */}
            <FilterTodo filterInput={filterInput} handleFilter={handleFilter} />
            {/* pass fail filter */}
            <PassFail passFailInput={passFailInput} handlePassFail={handlePassFail}/>
            <ul className="m-0 p-0">
                {user.map((item, index) => {
                    const { title, id, name, marks, grade } = item;
                    return <li key={index} className="flex justify-between gap-4 mt-4 bg-gray-200 text-black p-3 mb-2">
                        <div className="flex gap-2">
                            <h4 className="text-orange-700"><b className="text-orange-700">{id}</b></h4>
                            <h5>{title}</h5>
                            <h5>{name}</h5>
                            <h6><strong>{marks}</strong></h6>
                            <h6><strong>({grade})</strong></h6>
                             {/* PASS FAIL ICON */}
                            <p>{Number(marks) >= 50 ? "✅" : "❌"}</p>
                            <p>{topper && topper.id === id && (
                                <span>⭐</span>
                            )}</p>
                        </div>
                        <div className="flex gap-3">
                            <button className="text-blue-800 font-bold shadow-none cursor-pointer text-2xl" onClick={() => handleEdit(item)}>Edit</button>
                            <button className="text-red-700 font-bold cursor-pointer" onClick={() => handleDelete(id)}>Delete</button>
                        </div>
                    </li>
                })}
            </ul>
            <div className="grid grid-cols-3 gap-4">
                <div>
                    <h6>Pass Student:</h6>
                    {/* pass marks */}
                    <ul className="m-0 p-0">
                        {passMarks.map((item) => (
                            <li key={item.id}>
                                <p>✅ {item.name} - {item.marks} - ({item.grade})</p>
                            </li>
                        ))}
                    </ul>
                </div>
                <div>
                    {/* topper */}
                    <h6>Topper:</h6>
                    {topper && (
                        <p>⭐ {topper.name} - {topper.marks}- ({topper.grade})</p>
                    )}
                </div>
                <div>
                    {/* fail marks */}
                    <h6>Fail Student:</h6>
                    <ul className="m-0 p-0">
                        {failMarks.map((item) => (
                            <li key={item.id}>
                                <p>❌ {item.name} - {item.marks} - ({item.grade})</p>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
    )
}
export default UserGet;