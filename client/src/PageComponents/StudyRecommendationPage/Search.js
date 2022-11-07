import React ,{Component}from 'react';

function Search(props){

    return(
    <diV>
        <input onChange={props.handleInput} type="text"></input>
    </diV>
    )
}

export default Search;