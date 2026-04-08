import '../App.css';
const PassFail = ({passFailInput,handlePassFail}) => {
     return (
        <div className="max-w-[500px] mx-autos">
            <h5 className=" font-bold capitalize underline text-orange-700" style={{color: "orange"}}>Pass Fail Filter</h5>
            <div className="from_group">
                <input type="text" id="pass" className="from_input" onChange={handlePassFail} placeholder="Type: pass or fail OR Topper" value={passFailInput}/>
                <label htmlFor="pass" className='from_label'>Type: pass or fail or Topper</label>
            </div>
        </div>
     )
}
export default PassFail;