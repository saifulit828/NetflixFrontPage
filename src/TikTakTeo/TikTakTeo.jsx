import React, { useContext } from 'react'
import { tttContext } from './TiKTakTeoContext';

const TikTakTeo = () => {
  const {loading, err} = useContext(tttContext);
  return (
   <div className='max-w-[400px] mx-auto text-center mt-3'>
        <h3 className='bg-linear-to-bl via-sky-400 underline to-blue-700 from-sky-500' style={{WebkitTextFillColor:"transparent", WebkitBackgroundClip: "text", fontWeight: 800}}>TikTakTeo Operation</h3>
        {loading && <p className='text-center fony-bold'>loading....</p>}
        {err && <p className='text-center text-red-700 font-bold'>{err}</p>}
    </div>
  )
}

export default TikTakTeo;
