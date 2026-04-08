import { createContext, use, useEffect, useState } from "react";
import { UserData } from "./UserData";

export const userContext = createContext();
const UserProvider = ({ children }) => {
    const [loading, setLoading] = useState(false);
    const [err, setErr] = useState(false);
    const [user, setUser] = useState([]);
    const [formInput, setFormInput] = useState({
        name: "",
        marks: "",
        grade: ""
    });
    const [editId, setEditId] = useState(null);
    const [filterInput, setFilterInput] = useState("");
    const [filterUser, setFilterUser] = useState([]);
    const [alertShown, setAlertShown] = useState(false);
    const [userInput, setUserInput] = useState("");
    const [userAllFilter, setUserAllFilter] = useState([]);
    const getData = () => {
        setLoading(true);
        setErr(false)
        try {
            setUser(UserData);
            setFilterUser(UserData);
            setUserAllFilter(UserData)
            setLoading(false);
        } catch (error) {
            console.log(error);
            setErr("Data are faild", err)
        } finally {
            setLoading(false)
        }
    }
    useEffect(() => {
        getData();
    }, [])
    const handleDelete = (id) => {
        const removeData = user.filter((item) => item.id !== id);
        setUser(removeData);
    }
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormInput((prev) => ({
            ...prev,
            [name]: value
        }))
    }
    const handleAdd = (e) => {
        e.preventDefault();
        if (editId) {
            updateUser();
        } else {
            addUser();
        }
    }
    const addUser = () => {
        try {
            const newDaata = {
                ...formInput,
                id: user.length ? user[user.length - 1].id + 1 : 1
            }
            setUser([...user, newDaata]);
            setEditId(null);
            setFormInput({
                name: "",
                marks: "",
                grade: ""
            })
        } catch (error) {
            console.log(error)
        }
    }
    const updateUser = () => {
        try {
            const update = user.map((item) => item.id === editId ? { ...item, ...formInput } : item);
            setUser(update);
            setEditId(null);
            setFormInput({
                name: "",
                marks: "",
                grade: ""
            })
        } catch (error) {
            console.log(error)
        }
    }
    const handleEdit = (u) => {
        setEditId(u.id);
        setFormInput(() => ({
            ...u
        }))
    }
    const handleFilter = (e) => {
        const searchValue = e.target.value.toLowerCase();
        setFilterInput(searchValue);
        if (!searchValue.trim()) {
            setUser(filterUser);
            setAlertShown(false);
            return;
        }
        if (searchValue === "pass") {
            const pass = filterUser.filter((item) => Number(item.marks) >= 50);
            setUser(pass);
            setAlertShown(false)
        } else if (searchValue === "fail") {
            const fail = filterUser.filter((item) => Number(item.marks) < 50);
            setUser(fail);
            setAlertShown(false)
        } else if (searchValue === "topper") {
            const topStudent = filterUser.length > 0 ? filterUser.reduce((max, item) => Number(item.marks) > Number(max.marks) ? item : max) : null;
            setUser(topStudent ? [topStudent] : [])
            setAlertShown(false);
        } else {
            if (!alertShown) {
                alert("Type Only: Pass Or Fail Or Topper");
                setAlertShown(true);
            }
        }
    }
    //  const passMarks = user.filter((item)=> Number(item.marks) >= 50);
    //  const failMarks =  user.filter((item)=> Number(item.marks) < 50);
    //  const topper = user.length > 0 ? user.reduce((max, item)=> Number(item.marks) > Number(max.marks) ? item : max) : null;
    // const getResultIcon = (u, allUsers) => {
    //     const marks = Number(u.marks);

    //     // Topper check
    //     const maxMarks = Math.max(...allUsers.map(item => Number(item.marks)));
    //     if (marks === maxMarks) return "⭐";

    //     // Pass / Fail
    //     return marks >= 50 ? "✅" : "❌";
    // };
    const getResultIcon = (u, user) =>{
        const marks = Number(u.marks);
        
        //check out topper
        const maxMarks = Math.max(...user.map((item)=> Number(item.marks)));
        if( marks ===  maxMarks) return "⭐";
        // check out pass and fail
        return marks >= 50 ? "✅" : '❌';
    }
    const handleUserFilter = (e) => {
        e.preventDefault();
        const value = e.target.value.toLowerCase();
        setUserInput(value); 
         if(!value.trim()){
             setUser(userAllFilter);
             return;
         }
         const resultFilter = userAllFilter.filter((item)=> item.name.toLowerCase().includes(value));
         setUser(resultFilter);
    }
    return (
        <userContext.Provider value={{ loading, err, user, handleDelete, formInput, handleChange, handleAdd, editId, handleEdit, filterInput, handleFilter, getResultIcon, userInput, handleUserFilter }}>
            {children}
        </userContext.Provider>
    )
}
export default UserProvider;