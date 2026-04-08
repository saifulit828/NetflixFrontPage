const FormFilter = ({filterInput, handleFilter}) => {
    return (
        <div className="max-w-[400px] mx-auto bg-gray-200 shadow-md rounded-[5px] p-2 mb-3">
             <h4 className="underline font-bold" style={{color: "orange"}}>Filter Input</h4>
            <div>
                <input type="text" placeholder="Enter Your Value: Pass Or Faild Or Topper" value={filterInput} onChange={handleFilter} className="w-full border-b-1 border-sky-700 py-[10px] pl-[10px] text-black outline-0" />
            </div>
        </div>
    )
}
export default FormFilter;