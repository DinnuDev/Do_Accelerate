import React from 'react'
import { Message } from 'semantic-ui-react';
import _ from 'lodash';

const ErrorMessage = (props) => {
    let totalMessage = '';
    if(!_.isEmpty(props.message)) {
        const message = Object.values(props.message);
         totalMessage = message.map((err,k) => {
        return <p>{err}</p>
        })
    }
   
    return (
    <div   style = {{borderStyle: 'none',color: '#9f3a38',display: 'block', margin: "0 0 8px 56px"}}>{totalMessage}</div>
    );
}

export default ErrorMessage;