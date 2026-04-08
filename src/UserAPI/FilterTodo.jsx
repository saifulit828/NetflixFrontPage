const FilterTodo = ({filterInput, handleFilter}) => {
    return (
        <div className="max-w-[500px] mx-auto">
           <h4 className="text-sky-700 font-bold capitalize">Filter Todo</h4>
           <div className="bg-gray-200 p-3 shadow-2xl my-[20px]" style={{borderRadius: "7px"}}>
                <div className="form_group">
                    <input type="text" id="filter" value={filterInput} onChange={handleFilter} placeholder="Enter Your Name" className="form_input w-full" style={{width: "100%"}}/>
                    <label htmlFor="filter" className="floating_Lable">Enter Your Name</label> 
                </div>
           </div>
        </div>
    )
}
export default FilterTodo;