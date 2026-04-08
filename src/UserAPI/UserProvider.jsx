import { createContext, useEffect, useState } from "react";
import { UserApi } from "./UserApi";

export const userContext = createContext();
const UserProvider = ({ children }) => {
    const [loading, setLoading] = useState(true);
    const [err, setErr] = useState(null);
    const [user, setUser] = useState([]);
    const [input, setInput] = useState({
        title: "",
        name: "",
        marks: "",
        grade: "",
        dec: ""
    })
    const [editId, setEditId] = useState(null);
    const [findInput, setFindInput] = useState("");
    const [findTodo, setFindTodo] = useState(null);
    // filter todo
    const [filterInput, setFilterInput] = useState("");
    const [newUser, setNewUser] = useState([]);
    const [passFailInput, setPassFailInput] = useState("");
    const [passFailFilter, setPassFailFilter] = useState([]);
    const [alertShown, setAlertShown] = useState(false);
    const getData = () => {
        setLoading(true)
        setErr(false)
        try {
            setUser(UserApi);
            setNewUser(UserApi);
            setPassFailFilter(UserApi)
            console.log(UserApi)
            setLoading(false);
        } catch (error) {
            console.log("Data are faild", error);
            setErr("Data are falid", err);
        } finally {
            setLoading(false);
        }
    }
    useEffect(() => {
        getData();
    }, [])
    const handleNewTodo = (e) => {
        const { name, value } = e.target;
        setInput((prev) => ({
            ...prev,
            [name]: value
        }))
    }
    const addData = () => {
        const { title, name, marks, grade, dec } = input;
        if (!title?.trim() || !name?.trim() || !marks?.trim() || !grade?.trim() || !dec?.trim()) {
            return alert("please fill the all input")
        }
        try {
            const newData = {
                ...input,
                id: user.length + 1
            }
            setUser([...user, newData]);
            setNewUser([...newUser, newData]);
            reset();
        } catch (error) {
            console.log("Data are Faild", error)
        }
    }
    const updateData = () => {
        const { title, name, marks, grade, dec } = input;
        if (!title?.trim() || !name?.trim() || !marks?.trim() || !grade?.trim() || !dec?.trim()) {
            return alert("please fill all input");
        }
        try {
            const updateTodo = user.map((item) => item.id === editId ? { ...item, ...input } : item);
            setUser(updateTodo);
            setNewUser(() => newUser.map((item) => item.id === editId ? { ...item, ...input } : item))
            reset();
        } catch (error) {
            console.log("Data are faild", error)
        }
    }
    const handleSubmit = (e) => {
        e.preventDefault();
        if (editId) {
            updateData();
        } else {
            addData();
        }
    }
    const handleEdit = (item) => {
        setEditId(item.id);
        setInput({
            ...item,
            marks: Number(item.marks) || item.marks
        })
    }
    const handleDelete = (id) => {
        const removeData = user.filter((item) => item.id !== id);
        setUser(removeData);
        setNewUser(() => newUser.filter((item) => item.id !== id))
    }
    const reset = () => {
        setEditId(null);
        setInput({
            title: "",
            name: "",
            marks: "",
            grade: "",
            dec: ""
        })
    }
    const handleFind = (e) => {
        e.preventDefault();
        if (!findInput.trim()) return alert("please fill the input")
        // const id = parseInt(findInput);
        const userFind = user.find((u) => u.id === parseInt(findInput))
        setFindTodo(userFind || null);
        setFindInput("")
    };
    const handleFilter = (e) => {
        const searchValue = e.target.value.toLowerCase();
        setFilterInput(searchValue);
        const filterResult = newUser.filter((item) => item.name.toLowerCase().includes(searchValue));
        setUser(filterResult);
    }
    const passMarks = user.filter((item) => Number(item.marks) >= 50);
    const failMarks = user.filter((item) => Number(item.marks) < 50);
    const topper = user.length > 0 ? user.reduce((max, item) => Number(item.marks) > Number(max.marks) ? item : max) : null;
// pass fail and topper filter 
    const handlePassFail = (e) => {
         const searchValue = e.target.value.toLowerCase();
         setPassFailInput(searchValue);
         if(!searchValue.trim()){
             setUser(passFailFilter);
             setAlertShown(false);
             return;
         }

         if(searchValue === "pass"){
            const passMarks = passFailFilter.filter((item)=> Number(item.marks) >= 50);
            setUser(passMarks); 
            setAlertShown(false);
         }else if(searchValue === "fail"){
            const failMarks = passFailFilter.filter((item)=> Number(item.marks) < 50);
            setUser(failMarks);
            setAlertShown(false)
         }else if (searchValue === "topper"){
             const topStudent = passFailFilter.length > 0 ? passFailFilter.reduce((max, item)=> Number(item.marks) > Number(max.marks) ? item : max) : null;
             setUser(topStudent ? [topStudent] : []);
             setAlertShown(false);
         }else{
            if(!alertShown){
                 alert("Type Only: Pass Or Fail OR Topper");
                 setAlertShown(true)
            }
         }
    }
    return (
        <userContext.Provider value={{
            loading,
            err,
            user,
            input,
            handleNewTodo,
            handleSubmit,
            editId,
            handleEdit,
            handleDelete,
            findInput,
            setFindInput,
            handleFind,
            findTodo,
            filterInput,
            handleFilter,
            passMarks,
            topper,
            failMarks,
            passFailInput,
            handlePassFail
        }}>
            {children}
        </userContext.Provider>
    )
}
export default UserProvider;