import React, { useEffect,useState }  from 'react'
import { SemanticToastContainer, toast } from 'react-semantic-toasts'

const ToastMessage = (props) => {
  let classData = 'toastMessage';
  console.log(props.toastData.class, 'kerror');
  useEffect(() => {
    setTimeout(() => {
      toast({
        type: props.toastData.type,
        description:props.toastData.message,
        animation: 'bounce',
        time: 5000,
        size:'small',
      })
    }, 500)
  }, [props.toastData.time])
 
  return (<SemanticToastContainer position='top-right' className = {classData}  />)
}

export default ToastMessage;
