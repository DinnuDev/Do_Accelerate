import React,{Component} from "react";
import styled from "styled-components";
import { Container,Grid,Input } from 'semantic-ui-react';
import AccordianAdd from "./AccordianAdd";
import {PrimaryButton} from "../../Components/Button/ButtonCore";
import {Headers,RegularContent,} from "../../Components/Typography/TypographyCore";

const TypoTittle = styled.div`

padding-bottom : 10px;
justify-content:space-around;
`
const AddssContainer = styled(Container)`
&&&{
    height: 1100px;
    background-color: #F4F5F8;
    padding-left : 20px;
    padding-top : 10px;
   
}
`
const ButtonContainer = styled.div`
padding-left : 320px;

`
const GridContainer = styled(Grid)`
&&& {
    padding-left : 20px;
    padding-top : 10px;
    padding-bottom : 40px;
}
`
const ErrorMsg = styled.div`
    font-size : 0.875rem;
    font-family: "Segoe UI Semibold";
    font-weight: normal;
    color : red;
`

class AddSidebar extends Component {
    
    state = {
        asset: "",
        domain: "",
        asstvalue: false,
        domainvalue : false
      };
      handleChange = e => {
        const { value, name } = e.target;
        let errasset = "";
        
        let errdomain = "";
        if (name === "asset") {
        if (!value){
            this.setState({asstvalue : true})
            errasset = <ErrorMsg>Input field should not be empty</ErrorMsg>
           } else {
               this.setState({asstvalue : false})
           }
        }
        if (name === "domain") {
            if(!value){
                this.setState({domainvalue : true})
                errdomain = <ErrorMsg>Input field should not be empty</ErrorMsg>  
            } else {
                this.setState({domainvalue : false})
            }
        }
        this.setState({ [name]: value });
        this.setState({errmsgasset: errasset});
        this.setState({errmsgdomain:errdomain})
      };
   
    
    render(){
        const {asstvalue} = this.state
        const {domainvalue} = this.state
        return (
            <div>
                <GridContainer>
                <Grid column={3} padded>
                    <Grid.Column width={10}>
                    <TypoTittle>
                    <Headers>Add 
                        {/* {this.props.head} */} Asseements
                        </Headers>
                    </TypoTittle>
                    </Grid.Column>
                    <Grid.Column width={10}>
                    <TypoTittle>
                    <Headers>Type name to Add</Headers>
                    </TypoTittle>
                    </Grid.Column>
                    </Grid> </GridContainer>
                    <AddssContainer>
                        {/* <GridContainertwo> */}
                        <Grid columns="equal" padded>
                            <Grid.Row stretched>
                                <Grid.Column >
                                <TypoTittle><RegularContent>Asseements name *</RegularContent>
                                </TypoTittle>
                                <Input  
                                name="asset"
                                value={this.state.asset}
                                onChange={this.handleChange}
                                error= {asstvalue}></Input> {this.state.errmsgasset }
                               
                                </Grid.Column>
                            </Grid.Row>
                            <Grid.Row stretched>
                                <Grid.Column >
                                <TypoTittle><RegularContent>Domain name *</RegularContent></TypoTittle>
                                <Input name="domain" error= {domainvalue}
                                    value={this.state.domain} 
                                    onChange={this.handleChange}  ></Input>{this.state.errmsgdomain}
                                </Grid.Column>
                            </Grid.Row>
                            <Grid.Row stretched>
                                <Grid.Column>
                                <TypoTittle>
                                <Headers>Map Protocal Section</Headers>
                                </TypoTittle> 
                                </Grid.Column>
                            </Grid.Row>
                            <Grid.Row stretched>
                                <Grid.Column>
                                <AccordianAdd data={this.props.map}/>
                                </Grid.Column>
                            </Grid.Row>
                            <Grid.Row stretched>
                                <ButtonContainer>
                                    <PrimaryButton 
                                    disabled={!this.state.asset || !this.state.domain}
                                    small>Add</PrimaryButton>
                                </ButtonContainer>
                            </Grid.Row>
                        </Grid>
                        {/* </GridContainertwo> */}
                    </AddssContainer>
                   
                    
                
                
                
            </div>
        )
    }
}

export default AddSidebar;