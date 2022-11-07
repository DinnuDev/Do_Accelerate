import React, {useState} from 'react'
import styled from 'styled-components'
import {
  Card,
  Icon,
  Grid,
  Accordion,
  Pagination,
  Dropdown,
  Search
} from 'semantic-ui-react'

const StyledPagination = styled(Pagination)`
  &&&& {
    box-shadow: none;
    margin-top: 3%;
    border: 0px;
    float: right;
    border-radius: 0;
  }
  &.ui.pagination.menu .item {
    border: 1px solid #d2eafd;
    margin: 2px;
    border-radius: 0;
    padding: 3px 15px;
    min-width: 17px;
    min-height: 17px;
  }

  &.ui.menu .item::selection {
    background-color: #0460a9;
  }
  &.ui.menu .item::focus {
    border: none;
  }
  &.ui.pagination.menu .active.item {
    background: #0460a9;
    color: white;
  }
  &.ui.menu a.item {
    color: #0460a9;
  }
`

const StudyRecommPaginate = ({ postsPerPage, totalPosts, paginate, activePage }) => {
  const pageNumbers = []
  console.log(totalPosts)
  console.log(postsPerPage)
  for (let i = 1; i <= Math.ceil(totalPosts / postsPerPage); i++) {
    pageNumbers.push(i)
    console.log(totalPosts / postsPerPage)
  }
  const paginatee = (e, pageInfo) => {
    console.log(pageInfo, e)
    if (!isNaN(pageInfo.activePage)) {
      paginate(pageInfo.activePage)
    }
    /* disableing prev and next button */
    // if(pageInfo.activePage === 1){
    //     setDisable(true)
    // } else {
    //     setDisable(false)
    // }
    // if(pageInfo.totalPages === pageInfo.activePage) {
    //     setNextDisable(true);
    // } else {
    //     setNextDisable(false);
    // }
  }

  return (
    <div>
      <StyledPagination
        totalPages={Math.ceil(totalPosts / postsPerPage)}
        ellipsisItem={{
          content: <Icon name='ellipsis horizontal' />,
          icon: true
        }}
        onPageChange={paginatee}
        prevItem={{ content: <Icon name='angle left' />, icon: true }}
        nextItem={{ content: <Icon name='angle right' />, icon: true }}
        defaultActivePage={1}
        siblingRange = {1}
        boundaryRange = {2}
        activePage = {activePage}
      />
    </div>
  )
}

export default StudyRecommPaginate
