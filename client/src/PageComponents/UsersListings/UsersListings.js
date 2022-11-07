import React, { useState, useContext, useEffect } from 'react'
import {
  Icon,
  Grid,
  Image,
  Table,
  Input,
  Dropdown,
  Search,
  Form
} from 'semantic-ui-react'
// import Users from "../../Store/UserData.json";
import styled from 'styled-components'
import { TopBorderedGrid } from '../../Components/Grids/Grids'
import {
  Headers,
  RegularContent
} from '../../Components/Typography/TypographyCore';
import {ComponentSpan} from '../../Components/Typography/Typography';
import { StudyDashbaordContext } from '../../Store/StudyDashboardContext'
import AppSideBar from '../../Components/SideBar/AppSideBar'
import { PrimaryButton } from '../../Components/Button/ButtonCore'
import TeamSearch from '../Search/TeamSearch'
import {
  getUsersData,
  addUsersData,
  deleteUsersData
} from '../../Services/StudyDashBoardServices'
import { AppContext } from '../../Store/AppContext'
import Confirm from '../../Components/Confirm/Confirm'
import Message from '../../Components/Message/Message'
import Roles from '../../Utils/Roles.json';
import plus_outline from '../../Assets/img/plus_outline.svg';
import _ from 'lodash';
import messages from '../../Utils/messages.json';
const Iconpro = styled(Icon)`
  &&&& {
    box-shadow: 0 0 0 0.1em #0460a9 inset;
    float: right;
    color: #0460a9;
  }
`

const TrashIcon = styled(Icon)`
  color: #0460a9;
  cursor: pointer;
`

const UsersTable = styled(Table)`
  &.ui.table > tbody > tr td {
    padding-top: 5px;
    padding-bottom: 5px;
  }
`
const AppSideBarPosition = styled.div`
  position: fixed;
  left: 0;
  padding: 1em;
  background: #fff;
  height: 100%;
  cursor: pointer;
  top: 92px;
  display: flex;
  flex-direction: column;
  z-index: 2;
`
const TypoTittle = styled.div`
  padding-bottom: 10px;
  justify-content: space-around;
`
const ButtonContainer = styled.div`
  &&& {
    padding-top: 2%;
    padding-right: 3rem;
    margin-inline-start: auto;
  }
`
const StyledSearch = styled(Search)`
  && {
    &&.ui.search .prompt {
      border-radius: 0rem;
      width: 442px;
    }
  }
`
const Styleddropdown = styled(Dropdown)`
  &&.ui.selection.dropdown {
    border-radius: 0;
  }
`
export default function UserListings () {
  const { dashBoardState, dashBoardDispatch } = useContext(
    StudyDashbaordContext
  )
  const [visitsVisible, togleVisits] = useState(false)
  const [Users, handleUsers] = useState(
    dashBoardState && dashBoardState.formatedData
  )
  const [togleSide, settogleSide] = useState(false)
  const [visibleInformation, toggleSideBarvisibleInformation] = useState(false)
  const [member, setMember] = useState({})
  const [deleteStatus, setDelete] = useState(false)
  const [deleteValue, setDeleteValue] = useState({})
  const { appState, appDispatch } = useContext(AppContext)
  const [messageOpen, setMessage] = useState(true)
  const [valueStatus, setValue] = useState(false)
  const [DropdownValue, setDropdownValue] = useState('')
  const [errors, setError] = useState({ status: true, error: {} })
  const [addDisable, setAddDisable] = useState(true);
  const [selectedDownValue, setSelectedDownValue] = useState('')
  const handleValue = result => {
    let studyCodeValue = dashBoardState.formatedData && dashBoardState.formatedData.studyDetails? dashBoardState.formatedData.studyDetails.study_code: '';
    setMember({...result,user_role: selectedDownValue,study_code: studyCodeValue});
  }
  const getSelectedValue = (event, { value }) => {
    let studyCodeValue = dashBoardState.formatedData && dashBoardState.formatedData.studyDetails? dashBoardState.formatedData.studyDetails.study_code: '';
    setDropdownValue(value);
    setSelectedDownValue(event.target.textContent);
    // setMember({ ...member, user_role: value })
    setMember({ ...member, user_role: event.target.textContent,study_code: studyCodeValue})
  }
  useEffect(() => {
    if(member.user_name && member.user_role) {
      setAddDisable(false)
    } else {
      setAddDisable(true)
    }
 }, [member]);
  /* checking duplicates */
  const duplicteMember = mem => {
    let delStatus = false
    if (dashBoardState.users_roles.length > 0) {
      const kir = dashBoardState.users_roles.some((usr, k) => {
        if (mem.user_521 === usr.user_521) {
          setError({
            error: { user: 'User has already been added to the Study' },
            status: false
          })
          // errorTimeout()
          return true
        } else {
          return false
        }
      })
      return kir
    }
  }
  const errorTimeout = () => {
    setTimeout(() => {
      setError({ error: {}, status: true })
    }, 3000)
  }
  /* Adding user */
  const memberAdd = () => {
    let duplicateState = duplicteMember(member)
    if (!duplicateState) {
      if (_.isEmpty(member)) {
        setError({
          error: {
            user_role: 'Please enter role',
            user: 'Please enter username'
          },
          status: false
        })
        // errorTimeout()
        return false
      }
      if (member.user_role === '') {
        setError({ error: { user_role: 'Please enter role' }, status: false })
        // errorTimeout()
        return false
      }
      if (!member.user_521) {
        setError({
          error: { user_role: 'Please enter username' },
          status: false
        })
        // errorTimeout()
        return false
      }
      addUsersData(member).then(res => {
        if (res.data.status === 'SUCCESS') {
          setMember({  kiran: res.data.id });
          let memberInfo = [...dashBoardState.users_roles, {...member, id: res.data.id}]
          dashBoardDispatch({ type: 'USER_ADD', payload: memberInfo })
          toggleSideBarvisibleInformation(false)
          setValue(false);
          setError({
            error: {},
            status: true
          })
          appDispatch({type: "TOASTMESSAGE", payload: {status: true, message: messages.userAdd.replace('UserName',member.user_name), type : "success", class: 'successType', time: new Date()}})
        } else {
          appDispatch({type: "TOASTMESSAGE", payload: {status: true, message: messages.userAddFailed.replace('UserName',member.user_name), type : "error", class: 'errorType', time: new Date()}})
        }
      })
    }
  }
  const closeConfirm = () => {
    setDelete(false)
  }
  /* Delete confirmation */
  const deleteConfirm = () => {
    let deleteData = {
      data: { study_code: dashBoardState.formatedData.studyDetails.study_code, id: deleteValue.uid },
      user_521: deleteValue.user_521,
      user_name: deleteValue.user_name
    }
    deleteUsersData(deleteData)
      .then(res => {
        let deleteUsers = []
        if (res.data.status === 'SUCCESS') {
          if (dashBoardState.users_roles.length > 0) {
            deleteUsers = dashBoardState.users_roles.map((role, i) => {
              if (role.id !== deleteValue.uid) {
                return role
              }
            })
          }
          let deleteFinalData = deleteUsers.filter(function (element) {
            return element !== undefined
          })
          dashBoardDispatch({ type: 'USER_DELETE', payload: deleteFinalData });
          appDispatch({type: "TOASTMESSAGE", payload: {status: true, message: messages.userDelete.replace('UserName',deleteData.user_name), type : "success", class: 'successType',time: new Date()}})
        } else {
          appDispatch({type: "TOASTMESSAGE", payload: {status: true, message: messages.userDeleteFailed.replace('UserName',deleteData.user_name), type : "error", class: 'errorType', time: new Date()}})

        }
      })
      .catch(err => {
        console.log(err)
      })
    setDelete(false)
  }
  const onDeleteClick = (id, user,name) => {
    setDelete(true)
    setDeleteValue({ uid: id, user_521: user, user_name: name })
  }
  useEffect(() => {
    if (dashBoardState.users) {
      handleUsers(dashBoardState.users)
    }
    // getUsersData(appState.studyCode).then((res) => {
    //     dashBoardDispatch({type:'USERS_ROLE_DATA',payload:res.data.result.user_roles})
    // }).catch(err=>{console.log(err) });
    return () => {}
  }, [])

 
  return (
    <div>
      <Confirm
        open={deleteStatus}
        closeConfirm={closeConfirm}
        deleteConfirm={deleteConfirm}
      />
      <AppSideBar
        title={<Headers>Add a Team Member</Headers>}
        direction='right'
        animation='overlay'
        width='very wide'
        // onHide={() => {toggleSideBarvisibleInformation(false)}}
        visible={visibleInformation}
        onClick={() => {
          toggleSideBarvisibleInformation(false)
          setValue(false)
        }}
      >
        <div style={{ backgroundColor: '#F4F5F8' }}>
          <Grid columns='equal' padded>
            <Grid.Row stretched>
              <Grid.Column>
                <Message open={errors.status} message={errors.error} />
                <TypoTittle>
                  <RegularContent>User *</RegularContent>
                </TypoTittle>
                <TeamSearch
                  userData={appState.users}
                  handleValue={handleValue}
                  valueStatus={valueStatus}
                />
              </Grid.Column>
            </Grid.Row>
           
            {/* <Grid.Row stretched>
              <Grid.Column>
                <TypoTittle>
                  <RegularContent>Designation *</RegularContent>
                </TypoTittle>
                <Input placeholder='Designation' value = {member.user_designation} disabled />
              </Grid.Column>
            </Grid.Row> */}
            <Grid.Row stretched>
              <Grid.Column>
                <TypoTittle>
                  <RegularContent>Role *</RegularContent>
                </TypoTittle>
                <Styleddropdown
                  placeholder='Select role'
                  fluid
                  search
                  selection
                  options={Roles.RoleOptions}
                  onChange={getSelectedValue}
                  value={DropdownValue}
                ></Styleddropdown>
              </Grid.Column>
            </Grid.Row>
            <Grid.Row stretched>
              <ButtonContainer>
                <PrimaryButton
                  small
                  floated='right'
                  style={{ width: '120px' }}
                  onClick={memberAdd}
                  disabled  = {addDisable}
                >
                  Add
                </PrimaryButton>
              </ButtonContainer>
            </Grid.Row>
          </Grid>
        </div>
      </AppSideBar>
      <TopBorderedGrid columns={16}>
        <Grid.Row>
          <Grid.Column width={15}>
            <span onClick={() => togleVisits(!visitsVisible)}>
              <Icon
                //onClick={() => togleVisits(!visitsVisible)}
                name={visitsVisible ? 'angle up' : 'angle down'}
                size='large'
                style={{ color: '#0460a9', cursor: 'pointer' }}
                data-cy='users-angle-down'
              />
              <ComponentSpan>Team Members</ComponentSpan>
            </span>
          </Grid.Column>
          {
            dashBoardState.role==Roles.RoleOptions[0].value &&  
            <Grid.Column width={1}>
            <img src = {plus_outline}
              style={{cursor: 'pointer', width:'25px',marginLeft:'35%' }}
              onClick={() => {
                toggleSideBarvisibleInformation(true)
                setMember({})
                setValue(true)
                setDropdownValue('')
                setSelectedDownValue('')
                setError({
                  error: {},
                  status: true
                })
              }}
            />
          </Grid.Column>
          }
        
        </Grid.Row>
        {visitsVisible && (
          <UsersTable unstackable basic='very' >
            <Table.Header style={{fontFamily : "Segoe UI Regular"}}>
              <Table.Row>
                {/* <Table.HeaderCell textAlign='center'><Icon style={{color:'#ffde80'}} name="folder" size="small"  data-cy="userfoldericon"/></Table.HeaderCell> */}
                <Table.HeaderCell>Name of member</Table.HeaderCell>
                <Table.HeaderCell>Designation</Table.HeaderCell>
                <Table.HeaderCell>Roles in the Project</Table.HeaderCell>
                <Table.HeaderCell width='one'></Table.HeaderCell>
              </Table.Row>
            </Table.Header>

            <Table.Body style={{fontFamily : "Segoe UI Semibold"}}>
              {dashBoardState.users_roles.length > 0 ? (
                dashBoardState.users_roles.map((details, index) => (
                  <Table.Row>
                    {/* <Table.Cell textAlign='center'>
                                    <Image
                                        src={details.Img}
                                        size="mini"
                                        circular
                                        centered
                                    ></Image>
                                </Table.Cell> */}
                    <Table.Cell data-cy='username'>
                      {details.user_name === ''?details.user_521: details.user_name }
                    </Table.Cell>
                    <Table.Cell data-cy='userdesignation'>
                      {details.user_designation}
                    </Table.Cell>
                    <Table.Cell data-cy='userrole'>
                      {details.user_role}
                    </Table.Cell>
                    {
                       dashBoardState.role==Roles.RoleOptions[0].value && 
                     <Table.Cell textAlign='right' data-cy='usertrashicon'>
                      {details.user_521 === appState.unique_name? '': <TrashIcon
                      style={{marginRight:'20%'}}
                        onClick={() =>
                          onDeleteClick(details.id, details.user_521,details.user_name)
                        }
                        name='trash alternate'
                      ></TrashIcon>}
                    </Table.Cell>
                    }
                 
                  </Table.Row>
                ))
              ) : (
                <Table.Cell data-cy='username'>No results found</Table.Cell>
              )}
            </Table.Body>
          </UsersTable>
        )}
      </TopBorderedGrid>
    </div>
  )
}
