const UserFilter = ({userInput, handleUserFilter}) => {
    return (
        <div className="max-w-[400px] mx-auto bg-gray-200 rounded-[5px] shadow-md p-3" >
            <h4 className="text-pink-800 font-bold capitalize  underline my-[10px]">User Filter</h4>
            <div className="form_group2">
                <input type="text" placeholder="Enter Your Name" value={userInput} onChange={handleUserFilter} id="name" className="form_input2"/>  
                <label htmlFor="name" className="flaoting_lable2">Enter Your Name</label>
            </div>
        </div>
    )
}
export default UserFilter;