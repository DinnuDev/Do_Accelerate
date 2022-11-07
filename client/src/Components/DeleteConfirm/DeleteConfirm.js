import React, { Component } from 'react'
import {  Confirm,Icon } from 'semantic-ui-react';
import styled from "styled-components";
import minus_outline from '../../Assets/img/minus_outline.svg'

/*
function : handleDeleteCB 
This function must be passed as a callback to this component
from the calling component 
Usage
************************************************
handleDeleteCB={handler on the calling component}
************************************************
*/

class Icondelete extends Component {
  state = { open: false }

  show = () => this.setState({ open: true })
  handleConfirm = () => {
    if(this.props.handleDeleteCB) {
      this.props.handleDeleteCB();
    }
    this.setState({ open: false });
  }
 handleCancel = () => this.setState({ open: false })

  render() {
    let IconSVG = '';
    if(this.props.name === 'minus') {
      IconSVG = <img src = {minus_outline} style = {{cursor: "pointer"}} onClick={this.show} alt = "delete" width = {(!this.props.width || this.props.flag ===0)? "30px": "20px"} />
    } else {
      IconSVG = <Icon name={this.props.name}  onClick={this.show} style={{color: "#0460a9",cursor: "pointer"}}></Icon>
    }
    return (
      <div>
        {IconSVG}
        <Confirm
          open={this.state.open}
          content={this.props.content}
          onCancel={this.handleCancel}
          onConfirm={this.handleConfirm}
        />
      </div>
    )
  }
}

export default Icondelete