import React, { Component } from 'react'
import { Button, Confirm } from 'semantic-ui-react'

class ConfirmModal extends Component {
  

  render() {
    return (
      <div>
        <Confirm
          open={this.props.open}
          onCancel={this.props.closeConfirm}
          onConfirm={this.props.deleteConfirm}
        />
      </div>
    )
  }
}

export default ConfirmModal;