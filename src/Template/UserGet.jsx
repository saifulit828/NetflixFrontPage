import { lazy, Suspense, useContext } from "react";
import { userContext } from "./UserProvider";
import { CContainer } from "@coreui/react";
import ButtonComponents2 from "./ButtonComponents2";
import UserFilter from "./UserFilter";
// import UserForm from "./UserForm";
// import FormFilter from "./formFilter";
const UserGet = () => {
    const { user, loading, err, handleDelete, formInput, handleChange, handleAdd, editId, handleEdit, filterInput, handleFilter, getResultIcon, userInput, handleUserFilter } = useContext(userContext);
    const UseForm = lazy(()=> import("./UserForm"));
    const FormFilter = lazy(()=> import("./FormFilter"));
    return (
        <div>
            <CContainer>
                <h3 className="text-center font-semibold capitalize text-orange-700 underline">CURD Operation</h3>
                <div className="max-w-[400px] mx-auto">
                    {loading && <p className="text-center font-bold">Loading...</p>}
                    {err && <p className="text-red-800 font-bold">{err}</p>}
                    <Suspense fallback={<p className="font-bold">Loading...</p>}>
                           <UseForm formInput={formInput} handleChange={handleChange} handleAdd={handleAdd} editId={editId} />
                    </Suspense>
                    <Suspense fallback={<p className="font-bold text-red-700">Loading...</p>}>
                        <FormFilter filterInput={filterInput} handleFilter={handleFilter} />
                    </Suspense>
                    <UserFilter userInput={userInput} handleUserFilter={handleUserFilter}/>
                    <ul className="mt-[25px]">
                        {user.map((u, idx) => (
                            <li key={idx} className="bg-gray-200 flex justify-between p-2 rounded-[5px] shadow-md mb-3" >
                                <p>
                                    <strong className="text-orange-800">{u.id}</strong>
                                    {" "} - {u.name} - {u.marks} - ({u.grade})
                                    <span className="ml-2 text-xl">
                                        {getResultIcon(u, user)}
                                    </span>
                                </p>
                                <div className="flex gap-2">
                                    <ButtonComponents2 onclick={() => handleEdit(u)} text="Edit" className="cursor-pointer bg-blue-700" />
                                    <ButtonComponents2 onclick={() => handleDelete(u.id)} text="Delete" className="bg-red-700 cursor-pointer" />
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
            </CContainer>
        </div>
    )
}
export default UserGet;