import React from "react";

const UserText = styled.div`
font-size: 13px;`

const UserBackground = styled.div`
background-color:blue;`

const text = (props) => {
    return(
        <div>
            <UserText>{props.children}</UserText>
            <UserBackground>{props.children}</UserBackground>
        </div>
    )
}

export {text};