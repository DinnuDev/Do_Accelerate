import React from "react";
import styled from "styled-components";
import Post from "../../Store/task.json";

const UserTextStyle = styled.h1`
  color: #477fc1;
  border: 1px solid #cde3ff;
  border-radius: 100%;
  width: 19px;
  height: 16px;
  background-color: #cde3ff;
  font-size: 8px;
  text-align: center;
`;

const output = (id) => {
  const userTextoutput = Post.filter((resp) => resp.Id === id);
  let initials = "";
  userTextoutput.map((obj) => {
    if (obj.Name !== undefined) {
      const newArray = obj.Name.split(" ");
      initials =
        newArray[0].charAt(0).toUpperCase() +
        newArray[1].charAt(0).toUpperCase();
        //   console.log("! ", initials);
      return initials;
    }
  });
  return initials;
};

export default function UserText(props) {
  return (
    <h5>
      <UserTextStyle>{output(props.id)}</UserTextStyle>
    </h5>
  );
}
