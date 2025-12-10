import React, { useState } from 'react'
import "./NumberSelector.css"
const NumberSelector = ({setError,error,selectNumber,setSelectNumber}) => {

  const array=[1,2,3,4,5,6]
  
function numberSelectHandler(value){
  setSelectNumber(value)
  setError("")
}

  return (
    <>
    <div className='top_number_selector'>
    <p>{error}</p>
    <div className='number_select'>
  {array.map((value)=>(
 <div 
 
 className= {value===selectNumber?'Number_Selector_div1':"Number_Selector_div"}
 
 onClick={()=> numberSelectHandler(value)}
  > 
  {value}
 
 </div>
   
 

))}

    </div>

<p className='number_selector_para'>Select Number</p>
      
    </div>
    
   </>
   
  )
  
}


export default NumberSelector
