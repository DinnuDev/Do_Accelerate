import React, { Component, useContext, useEffect, useState } from 'react'
import { AppContext } from '../../Store/AppContext'
import { Message, Icon } from 'semantic-ui-react'
 
const ToastPopup = (props) => {
    console.log(props, 'kitoast')
  const { appState, appDispatch } = useContext(AppContext)
  const [visibleStatus, setVisibleStatus] = useState(props.toastData.status)
  let classData = 'toastPopupMessage ' + props.toastData.type
  let iconName = '';
  // let visibleStatus = appState.toastMessage.status;
  useEffect(() => {
    setVisibleStatus(appState.toastMessage.status)
  }, [appState.toastMessage.status])
  if (props.toastData.type === 'success') {
    iconName = 'checkmark'
  } else if (props.toastData.type === 'warning') {
    iconName = 'warning sign'
  } else if (props.toastData.type === 'error') {
    iconName = 'warning circle'
  }
  if(props.toastData.status) {
  setTimeout(() => {
    setVisibleStatus(false);
    appDispatch({
      type: 'TOASTMESSAGE',
      payload: { status: false, message: '', class: '', type: '' }
    })
  }, 3000) 
}
  const closeToast = () => {
    setVisibleStatus(false)
    appDispatch({
      type: 'TOASTMESSAGE',
      payload: { status: false, message: '', class: '', type: '' }
    })
  }
  return (
    <React.Fragment>
      <div className={classData} style = {{display: visibleStatus? 'block':'none', animation: "slide 1s ease 3.5s forwards"}}>
        <Message visible = {visibleStatus} >
          <div className='validHeader'>
            <div>
            <Icon name={iconName} />
                {props.toastData.message} </div>
            <div className='validClose' >
              <Icon name='close' onClick={closeToast}/>
            </div>
          </div>
        </Message>
      </div>
    </React.Fragment>
  )
}

export default ToastPopup;