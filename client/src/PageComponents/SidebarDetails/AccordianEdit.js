import React, { Component } from 'react'
import { Accordion, Icon, Checkbox,Grid } from 'semantic-ui-react'
import styled from "styled-components";
import {RegularTitle} from "../../Components/Typography/TypographyCore";
import AccData from "../../Store/acessdata.json";
const AccContainer = styled.div`
padding-bottom : 20px;
border-bottom: 2px solid #EAEAEA;

`


 class AccordianEdit extends Component {
  state = { activeIndexs: [] };

    handleClick = (e, titleProps) => {
      const { index } = titleProps
      const { activeIndexs } = this.state
      const newIndex = activeIndexs;
      const currentIndexPosition = activeIndexs.indexOf(index);
    if (currentIndexPosition > -1) {
      newIndex.splice(currentIndexPosition, 1);
    } else {
      newIndex.push(index);
    }
      this.setState({ activeIndexs: newIndex })
      // console.log(this.props.data)
      
    }

  render() {
    const { activeIndexs } = this.state
    
    // console.log("itemData", this.props.data)
    var itemData = this.props.data ? this.props.data : []
    return (
      
        <div >
          {itemData.map(x => Object.assign(x,AccData.find(y => y.id == x.id)))
          .map (info => (
            <AccContainer>
                  <Accordion>
                  
                      <Accordion.Title
                      active={activeIndexs.includes(info.id)}
                      index={info.id}
                      onClick={this.handleClick}
                      >
                  <Grid padded>
                      <Grid.Column width={2}>
                  <Checkbox defaultChecked={info.ischecked}/></Grid.Column>
          <Grid.Column width={12}><RegularTitle>{info.title}</RegularTitle></Grid.Column>
                  <Grid.Column width={2}><Icon name="angle down"></Icon></Grid.Column>
                  </Grid></Accordion.Title>
                  <Accordion.Content active={activeIndexs.includes(info.id)}>
                    <Grid padded="horizontally">
                        <Grid.Row >
                        <Grid.Column width={16}><RegularTitle>{info.description}</RegularTitle></Grid.Column></Grid.Row>
                    </Grid>
                  </Accordion.Content>
                  </Accordion></AccContainer>
          ))}
                
          </div>

        


    
       
      
    )
  }
}
export default AccordianEdit;