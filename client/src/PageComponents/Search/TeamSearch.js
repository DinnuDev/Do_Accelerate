import _ from 'lodash';
import React, { Component } from 'react'
import { Search, Grid, Header, Segment } from 'semantic-ui-react'
import styled from "styled-components";
const initialState = { isLoading: false, results: [], value: '' }


const StyledSearch = styled(Search)`
    &&{
        &&.ui.search .prompt {
    border-radius: 0rem;
    width : 442px;
    }
    }

`
export default class TeamSearch extends Component {
  state = initialState
    constructor(props) {
        super(props);
        this.state = { isLoading: false, results: [], value: '' };
    }
  handleResultSelect = (e, { result }) => {
    this.setState({ value: result.title,designation:result.user_designation}, () => {
      this.props.handleValue(result);
    });
    
  }
  componentWillReceiveProps(props) {
    if(props.valueStatus !==this.props.valueStatus){
      this.setState({value:''});
    }
  }
  handleSearchChange = (e, { value }) => {
    this.setState({ isLoading: true, value })
    if(value === '') {
      this.props.handleValue({user_521: ""});
    }
    setTimeout(() => {
      if (this.state.value.length < 1) return this.setState(initialState)

      const re = new RegExp(_.escapeRegExp(this.state.value), 'i')
      const isMatch = (result) =>{
        return re.test(result.title) || re.test(result.user_521);
      }
      this.setState({
        isLoading: false,
        results: _.filter(this.props.userData, isMatch),
      })
    }, 300)
  }

  render() {
    const { isLoading, value, results } = this.state

    return (
      <Grid>
        <Grid.Column width={6}>
          <StyledSearch
            loading={isLoading}
            onResultSelect={this.handleResultSelect}
            onSearchChange={_.debounce(this.handleSearchChange, 500, {
              leading: true,
            })}
            results={results}
            value={value}
          />
        </Grid.Column>
        {/* <Grid.Column width={10}>
          <Segment>
            <Header>State</Header>
            <pre style={{ overflowX: 'auto' }}>
              {JSON.stringify(this.state, null, 2)}
            </pre>
            <Header>Options</Header>
            <pre style={{ overflowX: 'auto' }}>
              {JSON.stringify(this.props.userData, null, 2)}
            </pre>
          </Segment>
        </Grid.Column> */}
      </Grid>
    )
  }
}
