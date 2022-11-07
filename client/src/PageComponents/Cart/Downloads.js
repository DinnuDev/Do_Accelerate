import React, { useState, useEffect, useContext, useRef } from "react";
import {
  Tab,
  Grid,
  Card,
  Icon,
  Segment,
  Dropdown,
  Modal,
  Button,
  Header,
  Image,
  Accordion,
  Table,
  Divider
} from "semantic-ui-react";
import Details from "../../Store/Downloads.json";
import styled from "styled-components";
import {
  getCrfCartdata,
  getAssessmentDetails,
  getCartDetails,
  getDownloadFile,
  taskDownLoadFile,
  ssdDownloadFile,
  ecsdownloadFile,
  eccgDownloadFile,
  alsspeclogDownloadFile,
  dqpmDownloadFile,
  fileInfo,
  generateAlsfile,
  generateTskLst,
  generatessddat,
  generateECS,
  generateECCG,
  generateAlsSpcLog,
  generateDQPM
} from "../../Services/CartServices";
import { getSASToken } from "../../Services/UploadProtocolServices";
import envVariable from "../../appSettings.json";
import Environment from "../../config";
import { AppContext } from "../../Store/AppContext";
// import {
//   validateAls,
// } from "../../Services/StudyDashBoardServices";
import DownloadModal from "../../Components/DownloadModal/DownloadModal";
import messages from "../../Utils/messages.json";
import SSDDownloadModal from "../../Components/SSDDownloadModal/SSDDownloadModal";
const StyledSegment = styled(Segment)`
  &&& {
    border-radius: 0px;
    box-shadow: none;
    &:hover {
      background: #bce0fd;
      border-left: 3px solid #0460a9;
    }
  }
`;
const StyledIcon = styled(Icon)`
  color: #0460a9;
  cursor: pointer;
  //   &:hover {
  //     background: #0460a9;
  //     color: white;
  //   }
`;
const StyledDropdown = styled(Dropdown)`
  &&&& {
    border: 1px solid #0460a9;
    color: #0460a9;
    border-radius: 5px;
    width: 10%;
  }
  &.ui.fluid.selection.dropdown {
    border: 1px solid #0460a9;
    min-height: 0;
    height: 28px;
    width: fit-content;
    line-height: 1px;
  }
  &.ui.fluid.dropdown > .dropdown.icon {
    top: 4px;
  }
  &.ui.selection.active.dropdown .menu {
    border: 1px solid #0460a9;
  }
`;

const UsersTable = styled(Table)`
  &.ui.table > tbody > tr td {
    display: flex;
    justify-content: space-between;
    padding-top: 5px;
    padding-bottom: 5px;
  }
`;
const ODButton = styled(Button)`
  &&&& {
    background: #0460a9;
    color: white;
    border-radius: 3px;
    padding: 9px 18px 11px 11px;
    position: relative;
    right: -3px;
  }
`;
function Downloads(props) {
  //Control the properties of file components
  const [alsVisibility, setALSVisibility] = useState(false);
  const [alsBtn, setalsBtn] = useState(false);
  const [tsklstBtn, settsklstBtn] = useState(false);
  const [tsklstVisibility, settsklstVisibility] = useState(false);
  const [ssdBtn, setssdBtn] = useState(false);
  const [ssdVisibility, setssdVisibility] = useState(false);
  const [ecsBtn, setecsBtn] = useState(false);
  const [ecsVisibility, setecsVisibility] = useState(false);
  const [eccgBtn, seteccgBtn] = useState(false);
  const [eccgVisibility, seteccgVisibility] = useState(false);
  const [alspclogBtn, setalspclogBtn] = useState(false);
  const [alspclogVisibility, setalspclogVisibility] = useState(false);
  const [dqpmBtn, setdqpmBtn] = useState(false);
  const [dqpmVisibility, setdqpmVisibility] = useState(false);

  //Set File name and File URL
  const [fileURL, setfileURL] = useState({
    url: "",
    filename: "",
    warnurl: ""
  });

  //Set File Name
  const [fileName, setfileName] = useState("");

  //Refs for Refresh Buttons
  const alsTextInput = useRef(null);
  const tsklstTextInput = useRef(null);
  const ssdTextInput = useRef(null);
  const ecsTextInput = useRef(null);
  const eccgTextInput = useRef(null);
  const alspclogTextInput = useRef(null);
  const dqpmTextInput = useRef(null);

  const [showText, setShowText] = useState("");
  const [download, setdownload] = useState("");
  const [openAlsModal, setopenAlsModal] = useState({
    status: false,
    state: "Validating",
    data: [],
    flag: 0,
    validationMessage: ""
  });
  const [modalType, setModalType] = useState("");
  const { appState, appDispatch } = useContext(AppContext);
  const [open, setOpen] = React.useState(false);
  const env = envVariable[Environment.Env];
  const [openssdmodal, setopenssdmodal] = useState({
    status: false,
    state: "Validating",
    errordata: [],
    warningdata: [],
    flag: 0,
    Data: "",
    validationMessage: ""
  });
  useEffect(() => {
    props.setcartHeader();
  }, []);
  const onShow = id => {
    setShowText(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };
  const closessdModal = () => {
    setopenssdmodal({
      status: false,
      state: "",
      errordata: [],
      warningdata: [],
      Data: "",
      flag: 0,
      validationMessage: ""
    });
  };
  const closeAlsModal = () => {
    setopenAlsModal({
      status: false,
      state: "",
      data: [],
      flag: 0,
      validationMessage: ""
    });
  };

  //ALS Dropdown Handler
  const handleALSDrop = () => {
    if (alsTextInput.current !== null) {
      setALSVisibility(alsVisibility);
    } else {
      setALSVisibility(!alsVisibility);
    }
    settsklstVisibility(false);
    setssdVisibility(false);
    setecsVisibility(false);
    seteccgVisibility(false);
    setalspclogVisibility(false);
    setdqpmVisibility(false);
    var selectedFile = {
      study_code: appState.studyCode,
      download_type: "ALS",
      user_521: appState.unique_name
    };
    setfileName(selectedFile.download_type);
    fileInfo(selectedFile)
      .then(res => {
        if (
          res.data.message == "Polling object found." &&
          res.data.polling_object !== "" &&
          res.data.polling_object !== undefined
        ) {
          const {
            download_status,
            document_link,
            warning_link,
            time_stamp
          } = res.data.polling_object;
          if (download_status == "In Progress") {
            setalsBtn(true);
          } else {
            setalsBtn(false);
          }
          getSASToken().then(sasresp => {
            //File download link Generation
            let filepath = document_link;
            let filedownloadurl =
              env.BLOB_URI +
              env.BLOB_CONTAINER_ALS_DOWNLOAD +
              filepath +
              "?" +
              sasresp.data.QA;
            var filenme = filepath.substr(filepath.lastIndexOf("/") + 1);
            //Warning File Link Generation
            let warnpath = warning_link;
            let warnfiledownloadurl =
              env.BLOB_URI +
              env.BLOB_CONTAINER_ALS_DOWNLOAD +
              warnpath +
              "?" +
              sasresp.data.QA;
            const fileurlInfo = {
              url: filedownloadurl,
              filename: filenme,
              warniurl: warnfiledownloadurl
            };
            setfileURL(fileurlInfo);
          });
          appDispatch({ type: "ALS_INFO", payload: res.data });
        }
        else if (res.data.message === "No polling object found.") {
          appDispatch({ type: "ALS_INFO", payload: res.data });
        }
      })
      .catch(err => {
        console.log(err);
      });
  };
  // ALS File Generation API
  const generateALS = () => {
    var selectedAls = {
      study_code: appState.studyCode,
      download_type: "ALS",
      user_521: appState.unique_name
    };
    setalsBtn(true);
    generateAlsfile(selectedAls).then(res => {
      console.log("Waiting...");
    });
  };

  //Task List Dropdown Handler
  const handleTaskListDrop = () => {
    if (tsklstTextInput.current !== null) {
      settsklstVisibility(tsklstVisibility);
    } else {
      settsklstVisibility(!tsklstVisibility);
    }
    setALSVisibility(false);
    setssdVisibility(false);
    setecsVisibility(false);
    seteccgVisibility(false);
    setalspclogVisibility(false);
    setdqpmVisibility(false);
    var selectedFile = {
      study_code: appState.studyCode,
      download_type: "TASKLIST",
      user_521: appState.unique_name
    };
    setfileName(selectedFile.download_type);
    fileInfo(selectedFile)
      .then(res => {
        if (
          res.data.message == "Polling object found." &&
          res.data.polling_object !== "" &&
          res.data.polling_object !== undefined
        ) {
          const {
            download_status,
            document_link,
            warning_link,
            time_stamp
          } = res.data.polling_object;
          if (download_status == "In Progress") {
            settsklstBtn(true);
          } else {
            settsklstBtn(false);
          }
          getSASToken().then(sasresp => {
            //File download link Generation
            let filepath = document_link;
            let filedownloadurl =
              env.BLOB_URI +
              // env.BLOB_CONTAINER_ALS_DOWNLOAD +
              filepath +
              "?" +
              sasresp.data.QA;
            var filenme = filepath.substr(filepath.lastIndexOf("/") + 1);
            //Warning File Link Generation
            let warnpath = warning_link;
            let warnfiledownloadurl =
              env.BLOB_URI +
              // env.BLOB_CONTAINER_ALS_DOWNLOAD +
              warnpath +
              "?" +
              sasresp.data.QA;
            const fileurlInfo = {
              url: filedownloadurl,
              filename: filenme,
              warniurl: warnfiledownloadurl
            };
            setfileURL(fileurlInfo);
          });
          appDispatch({ type: "TSKLST_INFO", payload: res.data });
        } else if (res.data.message === "No polling object found.") {
          appDispatch({ type: "TSKLST_INFO", payload: res.data });
        }
      })
      .catch(err => {
        console.log(err);
      });
  };
  // Task List Generation API
  const generateTaskList = () => {
    var selectedTaskList = {
      study_code: appState.studyCode,
      download_type: "TASKLIST",
      user_521: appState.unique_name
    };
    settsklstBtn(true);
    generateTskLst(selectedTaskList).then(res => {
      console.log("Waiting...");
    });
  };

  //SSD List Dropdown Handler
  const handleSSDDrop = () => {
    if (ssdTextInput.current !== null) {
      setssdVisibility(ssdVisibility);
    } else {
      setssdVisibility(!ssdVisibility);
    }
    settsklstVisibility(false);
    setALSVisibility(false);
    setecsVisibility(false);
    seteccgVisibility(false);
    setalspclogVisibility(false);
    setdqpmVisibility(false);
    var selectedFile = {
      study_code: appState.studyCode,
      download_type: "SSD",
      user_521: appState.unique_name
    };
    setfileName(selectedFile.download_type);
    fileInfo(selectedFile)
      .then(res => {
        if (
          res.data.message == "Polling object found." &&
          res.data.polling_object !== "" &&
          res.data.polling_object !== undefined
        ) {
          const {
            download_status,
            document_link,
            warning_link,
            time_stamp
          } = res.data.polling_object;
          if (download_status == "In Progress") {
            setssdBtn(true);
          } else {
            setssdBtn(false);
          }
          getSASToken().then(sasresp => {
            //File download link Generation
            let filepath = document_link;
            let filedownloadurl =
              env.BLOB_URI +
              env.BLOB_CONTAINER_ALS_DOWNLOAD +
              filepath +
              "?" +
              sasresp.data.QA;
            var filenme = filepath.substr(filepath.lastIndexOf("/") + 1);
            //Warning File Link Generation
            let warnpath = warning_link;
            let warnfiledownloadurl =
              env.BLOB_URI +
              env.BLOB_CONTAINER_ALS_DOWNLOAD +
              warnpath +
              "?" +
              sasresp.data.QA;
            const fileurlInfo = {
              url: filedownloadurl,
              filename: filenme,
              warnurl: warnfiledownloadurl
            };
            setfileURL(fileurlInfo);
          });
          appDispatch({ type: "SSD_INFO", payload: res.data });
        }
        else if (res.data.message === "No polling object found.") {
          appDispatch({ type: "SSD_INFO", payload: res.data });
        }
      })
      .catch(err => {
        console.log(err);
      });
  };
  // SSD Generation API
  const generateSSD = () => {
    var selectedSSD = {
      study_code: appState.studyCode,
      download_type: "SSD",
      user_521: appState.unique_name
    };
    setssdBtn(true);
    generatessddat(selectedSSD).then(res => {
      console.log("Waiting...");
    });
  };

  //ECS List Dropdown Handler
  const handleECSDrop = () => {
    if (ecsTextInput.current !== null) {
      setecsVisibility(ecsVisibility);
    } else {
      setecsVisibility(!ecsVisibility);
    }
    setssdVisibility(false);
    settsklstVisibility(false);
    setALSVisibility(false);
    seteccgVisibility(false);
    setalspclogVisibility(false);
    setdqpmVisibility(false);
    var selectedFile = {
      study_code: appState.studyCode,
      download_type: "ECS",
      user_521: appState.unique_name
    };
    setfileName(selectedFile.download_type);
    fileInfo(selectedFile)
      .then(res => {
        if (
          res.data.message == "Polling object found." &&
          res.data.polling_object !== "" &&
          res.data.polling_object !== undefined
        ) {
          const {
            download_status,
            document_link,
            warning_link,
            time_stamp
          } = res.data.polling_object;
          if (download_status == "In Progress") {
            setecsBtn(true);
          } else {
            setecsBtn(false);
          }
          getSASToken().then(sasresp => {
            //File download link Generation
            let filepath = document_link;
            let filedownloadurl =
              env.BLOB_URI +
              env.BLOB_CONTAINER_ALS_DOWNLOAD +
              filepath +
              "?" +
              sasresp.data.QA;
            var filenme = filepath.substr(filepath.lastIndexOf("/") + 1);
            //Warning File Link Generation
            let warnpath = warning_link;
            let warnfiledownloadurl =
            env.BLOB_URI +
            env.BLOB_CONTAINER_ALS_DOWNLOAD +
            warnpath +
            "?" +
            sasresp.data.QA;
            const fileurlInfo = {
              url: filedownloadurl,
              filename: filenme,
              warnurl: warnfiledownloadurl
            };
            setfileURL(fileurlInfo);
          });
          appDispatch({ type: "ECS_INFO", payload: res.data });
        }
        else if (res.data.message === "No polling object found.") {
          appDispatch({ type: "ECS_INFO", payload: res.data });
        }
      })
      .catch(err => {
        console.log(err);
      });
  };
  // ECS Generation API
  const handlegenerateECS = () => {
    var selectedECS = {
      study_code: appState.studyCode,
      download_type: "ECS",
      user_521: appState.unique_name
    };
    setecsBtn(true);
    generateECS(selectedECS).then(res => {
      console.log("Waiting...");
    });
  };
  //ECCG List Dropdown Handler
  const handleECCGDrop = () => {
    if (eccgTextInput.current !== null) {
      seteccgVisibility(eccgVisibility);
    } else {
      seteccgVisibility(!eccgVisibility);
    }
    setecsVisibility(false);
    setssdVisibility(false);
    settsklstVisibility(false);
    setALSVisibility(false);
    setalspclogVisibility(false);
    setdqpmVisibility(false);
    var selectedFile = {
      study_code: appState.studyCode,
      download_type: "ECCG",
      user_521: appState.unique_name
    };
    setfileName(selectedFile.download_type);
    fileInfo(selectedFile)
      .then(res => {
        if (
          res.data.message == "Polling object found." &&
          res.data.polling_object !== "" &&
          res.data.polling_object !== undefined
        ) {
          const {
            download_status,
            document_link,
            warning_link,
            time_stamp
          } = res.data.polling_object;
          if (download_status == "In Progress") {
            seteccgBtn(true);
          } else {
            seteccgBtn(false);
          }
          getSASToken().then(sasresp => {
            //File download link Generation
            let filepath = document_link;
            let filedownloadurl =
              env.BLOB_URI +
              // env.BLOB_CONTAINER_ALS_DOWNLOAD +
              filepath +
              "?" +
              sasresp.data.QA;
            var filenme = filepath.substr(filepath.lastIndexOf("/") + 1);
            //Warning File Link Generation
            let warnpath = warning_link;
            let warnfiledownloadurl =
              env.BLOB_URI +
              // env.BLOB_CONTAINER_ALS_DOWNLOAD +
              warnpath +
              "?" +
              sasresp.data.QA;
            const fileurlInfo = {
              url: filedownloadurl,
              filename: filenme,
              warnurl: warnfiledownloadurl
            };
            setfileURL(fileurlInfo);
          });
          appDispatch({ type: "ECCG_INFO", payload: res.data });
        }
        else if (res.data.message === "No polling object found.") {
          appDispatch({ type: "ECCG_INFO", payload: res.data });
        }
      })
      .catch(err => {
        console.log(err);
      });
  };
  // ECCG Generation API
  const handlegenerateECCG = () => {
    var selectedECCG = {
      study_code: appState.studyCode,
      download_type: "ECCG",
      user_521: appState.unique_name
    };
    seteccgBtn(true);
    generateECCG(selectedECCG).then(res => {
      console.log("Waiting...");
    });
  };

  //ALS SpecLogList Dropdown Handler
  const handleAlsSpcLogDrop = () => {
    if (alspclogTextInput.current !== null) {
      setalspclogVisibility(alspclogVisibility);
    } else {
      setalspclogVisibility(!alspclogVisibility);
    }
    seteccgVisibility(false);
    setecsVisibility(false);
    setssdVisibility(false);
    settsklstVisibility(false);
    setALSVisibility(false);
    setdqpmVisibility(false);
    var selectedFile = {
      study_code: appState.studyCode,
      download_type: "ALSSPEC",
      user_521: appState.unique_name
    };
    setfileName(selectedFile.download_type);
    fileInfo(selectedFile)
      .then(res => {
        if (
          res.data.message == "Polling object found." &&
          res.data.polling_object !== "" &&
          res.data.polling_object !== undefined
        ) {
          const {
            download_status,
            document_link,
            warning_link,
            time_stamp
          } = res.data.polling_object;
          if (download_status == "In Progress") {
            setalspclogBtn(true);
          } else {
            setalspclogBtn(false);
          }
          getSASToken().then(sasresp => {
            //File download link Generation
            let filepath = document_link;
            let filedownloadurl =
              env.BLOB_URI +
              // env.BLOB_CONTAINER_ALS_DOWNLOAD +
              filepath +
              "?" +
              sasresp.data.QA;
            var filenme = filepath.substr(filepath.lastIndexOf("/") + 1);
            //Warning File Link Generation
            let warnpath = warning_link;
            let warnfiledownloadurl =
              env.BLOB_URI +
              // env.BLOB_CONTAINER_ALS_DOWNLOAD +
              warnpath +
              "?" +
              sasresp.data.QA;
            const fileurlInfo = {
              url: filedownloadurl,
              filename: filenme,
              warnurl: warnfiledownloadurl
            };
            setfileURL(fileurlInfo);
          });
          appDispatch({ type: "ALSSPCLOG_INFO", payload: res.data });
        }
        else if (res.data.message === "No polling object found.") {
          appDispatch({ type: "ALSSPCLOG_INFO", payload: res.data });
        }
      })
      .catch(err => {
        console.log(err);
      });
  };
  //ALS SPECLOG Generation API
  const handlegenerateAlsSpcLog = () => {
    var selectedALSPCLOG = {
      study_code: appState.studyCode,
      download_type: "ALSSPEC",
      user_521: appState.unique_name
    };
    setalspclogBtn(true);
    generateAlsSpcLog(selectedALSPCLOG).then(res => {
      console.log("Waiting...");
    });
  };

  //DQPMDropdown Handler
  const handleDQPMDrop = () => {
    if (dqpmTextInput.current !== null) {
      setdqpmVisibility(dqpmVisibility);
    } else {
      setdqpmVisibility(!dqpmVisibility);
    }
    setalspclogVisibility(false);
    seteccgVisibility(false);
    setecsVisibility(false);
    setssdVisibility(false);
    settsklstVisibility(false);
    setALSVisibility(false);
    var selectedFile = {
      study_code: appState.studyCode,
      download_type: "DQPM",
      user_521: appState.unique_name
    };
    setfileName(selectedFile.download_type);
    fileInfo(selectedFile)
      .then(res => {
        if (
          res.data.message == "Polling object found." &&
          res.data.polling_object !== "" &&
          res.data.polling_object !== undefined
        ) {
          const {
            download_status,
            document_link,
            warning_link,
            time_stamp
          } = res.data.polling_object;
          if (download_status == "In Progress") {
            setdqpmBtn(true);
          } else {
            setdqpmBtn(false);
          }
          getSASToken().then(sasresp => {
            //File download link Generation
            let filepath = document_link;
            let filedownloadurl =
              env.BLOB_URI +
              // env.BLOB_CONTAINER_ALS_DOWNLOAD +
              filepath +
              "?" +
              sasresp.data.QA;
            var filenme = filepath.substr(filepath.lastIndexOf("/") + 1);
            //Warning File Link Generation
            let warnpath = warning_link;
            let warnfiledownloadurl =
              env.BLOB_URI +
              // env.BLOB_CONTAINER_ALS_DOWNLOAD +
              warnpath +
              "?" +
              sasresp.data.QA;
            const fileurlInfo = {
              url: filedownloadurl,
              filename: filenme,
              warnurl: warnfiledownloadurl
            };
            setfileURL(fileurlInfo);
          });
          appDispatch({ type: "DQPM_INFO", payload: res.data });
        }
        else if (res.data.message === "No polling object found.") {
          appDispatch({ type: "DQPM_INFO", payload: res.data });
        }
      })
      .catch(err => {
        console.log(err);
      });
  };
  //DQPM Generation API
  const handlegenerateDQPM = () => {
    var selectedDQPM = {
      study_code: appState.studyCode,
      download_type: "DQPM",
      user_521: appState.unique_name
    };
    setdqpmBtn(true);
    generateDQPM(selectedDQPM).then(res => {
      console.log("Waiting...");
    });
  };


  return (
    <div>
      <DownloadModal
        downloadData={openAlsModal}
        downloadmModalClose={closeAlsModal}
        modalType={modalType}
      />
      <SSDDownloadModal
        downloadData={openssdmodal}
        downloadmModalClose={closessdModal}
        modalType={modalType}
      />
      {/*1. ALS Section Starts */}
      <StyledSegment>
        <div>
          <Grid padded>
            <Grid.Row>
              <Grid.Column width={15}>
                <Accordion.Title>ALS</Accordion.Title>
              </Grid.Column>
              {!alsVisibility && (
                <>
                  <Grid.Column
                    width={1}
                    style={{ textAlign: "right" }}
                    onClick={handleALSDrop}
                  >
                    <StyledIcon name="angle double down" />
                  </Grid.Column>
                </>
              )}
              {alsVisibility && (
                <>
                  <Grid.Column
                    width={1}
                    style={{ textAlign: "right" }}
                    onClick={() => setALSVisibility(false)}
                  >
                    <StyledIcon name="angle double up" />
                  </Grid.Column>
                  <Grid.Column width={16}>
                    <UsersTable unstackable basic="very">
                      <Table.Header style={{ fontFamily: "Segoe UI Regular" }}>
                        <Table.Row>
                          <Table.HeaderCell>File</Table.HeaderCell>
                          {appState.als_info &&
                          appState.als_info.polling_object !== undefined &&
                          appState.als_info.polling_object.warning_link &&
                          appState.als_info.polling_object.warning_link !==
                            undefined &&
                          appState.als_info.polling_object.warning_link !==
                            "" ? (
                            <Table.HeaderCell>Warning</Table.HeaderCell>
                          ) : (
                            // <Table.HeaderCell></Table.HeaderCell>
                            ""
                          )}
                          <Table.HeaderCell>Status</Table.HeaderCell>
                          <Table.HeaderCell>Date</Table.HeaderCell>
                        </Table.Row>
                      </Table.Header>
                      <Table.Body style={{ fontFamily: "Segoe UI Semilight" }}>
                        {/* Polling Object Logic */}
                        {appState.als_info &&
                        appState.als_info.polling_object !== undefined &&
                        appState.als_info.polling_object !== "" &&
                        appState.als_info.message !==
                        "No polling object found." &&
                        appState.als_info.polling_object !== "" ? (
                          <Table.Cell width={6}>
                            <a href={fileURL.url}>{fileURL.filename}</a>
                          </Table.Cell>
                        ) : appState.als_info.message ==
                        "No polling object found." ? (
                          <Table.Cell width={6}>
                            No Previously Generated Files
                          </Table.Cell>
                        ) : (
                          <Table.Cell width={6}>
                            Internal Error, Please contact support team
                          </Table.Cell>
                        )}
                        {/* Warning file Logic */}
                        {appState.als_info.polling_object ===
                          "Polling object found." &&
                        appState.als_info.polling_object.warning_link !== "" ? (
                          <Table.Cell width={6}>
                            <a href={fileURL.warnurl}>Warnings</a>
                          </Table.Cell>
                        ) : (
                          ""
                        )}

                        {/* Status column Logic */}
                        {appState.als_info &&
                        appState.als_info.polling_object !== undefined &&
                        appState.als_info.message !==
                          "No polling object found." &&
                        appState.als_info.polling_object !== "" ? (
                          appState.als_info.polling_object.download_status ==
                          "Completed" ? (
                            <Table.Cell>File Generated</Table.Cell>
                          ) : appState.als_info.polling_object
                              .download_status == "In Progress" ? (
                            <Table.Cell width={4}>
                              File Generation is in Progress
                            </Table.Cell>
                          ) : appState.als_info.polling_object
                              .download_status == "Completed with warning" ? (
                            <Table.Cell width={4}>
                              File Generated with Warnings
                            </Table.Cell>
                          ) : appState.als_info.polling_object
                              .download_status == "Validation Message" ? (
                            <Table.Cell width={4}>
                              File Generation Failed. Please address the errors.
                            </Table.Cell>
                          ) : appState.als_info.polling_object
                              .download_status == "Technical Error" ? (
                            <Table.Cell width={4}>
                              File Generation Failed. Please address the errors.
                            </Table.Cell>
                          ) : appState.als_info.polling_object
                              .download_status == "Cart Empty" ? (
                            <Table.Cell width={4}>
                              File Generation failed - No Cart Items
                            </Table.Cell>
                          ) : (
                            // <Table.Cell></Table.Cell>
                            ""
                          )
                        ) : (
                          // <Table.Cell></Table.Cell>
                          ""
                        )}
                        {/* Time Stamp Logic */}
                        {appState.als_info &&
                        appState.als_info.polling_object !== undefined &&
                        appState.als_info.message !==
                          "No polling object found." &&
                        appState.als_info.polling_object !== "" &&
                        appState.als_info.polling_object.time_stamp !== "" &&
                        appState.als_info.polling_object.download_status !==
                          "In Progress" ? (
                          <Table.Cell>
                            {appState.als_info.polling_object.time_stamp}
                          </Table.Cell>
                        ) : (
                          <Table.Cell></Table.Cell>
                        )}
                      </Table.Body>
                    </UsersTable>
                  </Grid.Column>
                  <Grid.Column width={16} style={{ margin: "5px" }}>
                    <ODButton
                      disabled={alsBtn}
                      ref={alsTextInput}
                      onClick={generateALS}
                    >
                      Generate File
                    </ODButton>
                    {alsBtn == true ? (
                      <label
                        style={{
                          fontFamily: "Segoe UI Semibold",
                          marginLeft: "5px"
                        }}
                      >
                        * ALS is being Generated. Please Visit after some time
                        <i
                          id="ALSRefresh"
                          class="redo icon"
                          onClick={handleALSDrop}
                          style={{ marginLeft: "25px", color: "#0460a9" }}
                        ></i>
                      </label>
                    ) : (
                      ""
                    )}
                  </Grid.Column>
                </>
              )}
            </Grid.Row>
          </Grid>
        </div>
      </StyledSegment>
      {/*1. ALS Section Ends */}

      {/*2. Task List Section Starts */}
      <StyledSegment>
        <div>
          <Grid padded>
            <Grid.Row>
              <Grid.Column width={15}>
                <Accordion.Title>Task List</Accordion.Title>
              </Grid.Column>
              {!tsklstVisibility && (
                <>
                  <Grid.Column
                    width={1}
                    style={{ textAlign: "right" }}
                    onClick={handleTaskListDrop}
                  >
                    <StyledIcon name="angle double down" />
                  </Grid.Column>
                </>
              )}
              {tsklstVisibility && (
                <>
                  <Grid.Column
                    width={1}
                    style={{ textAlign: "right" }}
                    onClick={() => settsklstVisibility(false)}
                  >
                    <StyledIcon name="angle double up" />
                  </Grid.Column>
                  <Grid.Column width={16}>
                    <UsersTable unstackable basic="very">
                      <Table.Header style={{ fontFamily: "Segoe UI Regular" }}>
                        <Table.Row>
                          <Table.HeaderCell width={3}>File</Table.HeaderCell>
                          {appState.tsklst_info &&
                          appState.tsklst_info.polling_object !== undefined &&
                          appState.tsklst_info.polling_object.warning_link &&
                          appState.tsklst_info.polling_object.warning_link !==
                            undefined &&
                          appState.tsklst_info.polling_object.warning_link !==
                            "" ? (
                            <Table.HeaderCell width={3}>
                              Warning
                            </Table.HeaderCell>
                          ) : (
                            // <Table.HeaderCell></Table.HeaderCell>
                            ""
                          )}
                          <Table.HeaderCell width={3}>Status</Table.HeaderCell>
                          <Table.HeaderCell width={3}>Date</Table.HeaderCell>
                        </Table.Row>
                      </Table.Header>
                      <Table.Body style={{ fontFamily: "Segoe UI Semilight" }}>
                        {/* Polling Object Logic */}
                        {appState.tsklst_info &&
                        appState.tsklst_info.polling_object !== undefined &&
                        appState.tsklst_info.message !==
                          "No polling object found." &&
                        appState.tsklst_info.polling_object !== "" ? (
                          <Table.Cell width={3}>
                            <a href={fileURL.url}>{fileURL.filename}</a>
                          </Table.Cell>
                        ) : appState.tsklst_info.message ==
                          "No polling object found." ? (
                          <Table.Cell width={3}>
                            No Previously Generated Files
                          </Table.Cell>
                        ) : (
                          <Table.Cell width={3}>
                            Internal Error, Please contact support team
                          </Table.Cell>
                        )}
                        {/* Warning file Logic */}
                        {appState.tsklst_info.message !==
                          "No polling object found." &&
                        appState.tsklst_info.polling_object !== undefined &&
                        appState.tsklst_info.polling_object !== "" &&
                        appState.tsklst_info.polling_object.warning_link !==
                          "" ? (
                          <Table.Cell width={3}>
                            <a href={fileURL.warnurl}>Warnings</a>
                          </Table.Cell>
                        ) : (
                          ""
                        )}
                        {/* Status column Logic */}
                        {appState.tsklst_info &&
                        appState.tsklst_info.polling_object !== undefined &&
                        appState.tsklst_info.message !==
                          "No polling object found." &&
                        appState.tsklst_info.polling_object !== "" ? (
                          appState.tsklst_info.polling_object.download_status ==
                          "Completed" ? (
                            <Table.Cell width={3}>File Generated</Table.Cell>
                          ) : appState.tsklst_info.polling_object
                              .download_status == "In Progress" ? (
                            <Table.Cell width={3}>
                              File Generation is in Progress
                            </Table.Cell>
                          ) : appState.tsklst_info.polling_object
                              .download_status == "Completed with warning" ? (
                            <Table.Cell width={3}>
                              File Generated with Warnings
                            </Table.Cell>
                          ) : appState.tsklst_info.polling_object
                              .download_status == "Validation Message" ? (
                            <Table.Cell width={3}>
                              File Generation Failed. Please address the errors.
                            </Table.Cell>
                          ) : appState.tsklst_info.polling_object
                              .download_status == "Technical Error" ? (
                            <Table.Cell width={3}>
                              File Generation Failed. Please address the errors.
                            </Table.Cell>
                          ) : appState.tsklst_info.polling_object
                              .download_status == "Cart Empty" ? (
                            <Table.Cell width={3}>
                              File Generation failed - No Cart Items
                            </Table.Cell>
                          ) : appState.tsklst_info.polling_object
                              .download_status == "No data" ? (
                            <Table.Cell>
                              File Generation Failed. No Data
                            </Table.Cell>
                          ) : (
                            ""
                          )
                        ) : (
                          // <Table.Cell></Table.Cell>
                          ""
                        )}
                        {/* Time Stamp Logic */}
                        {appState.tsklst_info &&
                        appState.tsklst_info.polling_object !== undefined &&
                        appState.tsklst_info.message !==
                          "No polling object found." &&
                        appState.tsklst_info.polling_object !== "" &&
                        appState.tsklst_info.polling_object.time_stamp !== "" &&
                        appState.tsklst_info.polling_object.download_status !==
                          "In Progress" ? (
                          <Table.Cell width={3}>
                            {appState.tsklst_info.polling_object.time_stamp}
                          </Table.Cell>
                        ) : (
                          // <Table.Cell></Table.Cell>
                          ""
                        )}
                      </Table.Body>
                    </UsersTable>
                  </Grid.Column>
                  <Grid.Column width={16} style={{ margin: "5px" }}>
                    <ODButton
                      disabled={tsklstBtn}
                      ref={tsklstTextInput}
                      onClick={generateTaskList}
                    >
                      Generate File
                    </ODButton>
                    {tsklstBtn == true ? (
                      <label
                        style={{
                          fontFamily: "Segoe UI Semibold",
                          marginLeft: "5px"
                        }}
                      >
                        * Task List is being Generated. Please Visit after some
                        time
                        <i
                          id="ALSRefresh"
                          class="redo icon"
                          onClick={handleTaskListDrop}
                          style={{ marginLeft: "25px", color: "#0460a9" }}
                        ></i>
                      </label>
                    ) : (
                      ""
                    )}
                  </Grid.Column>
                </>
              )}
            </Grid.Row>
          </Grid>
        </div>
      </StyledSegment>
      {/*2. Task List Section Ends */}

      {/*3. SSD Section Starts */}
      <StyledSegment>
        <div>
          <Grid padded>
            <Grid.Row>
              <Grid.Column width={15}>
                <Accordion.Title>SSD</Accordion.Title>
              </Grid.Column>
              {!ssdVisibility && (
                <>
                  <Grid.Column
                    width={1}
                    style={{ textAlign: "right" }}
                    onClick={handleSSDDrop}
                  >
                    <StyledIcon name="angle double down" />
                  </Grid.Column>
                </>
              )}
              {ssdVisibility && (
                <>
                  <Grid.Column
                    width={1}
                    style={{ textAlign: "right" }}
                    onClick={() => setssdVisibility(false)}
                  >
                    <StyledIcon name="angle double up" />
                  </Grid.Column>
                  <Grid.Column width={16}>
                    <UsersTable unstackable basic="very">
                      <Table.Header style={{ fontFamily: "Segoe UI Regular" }}>
                        <Table.Row>
                          <Table.HeaderCell width={3}>File</Table.HeaderCell>
                          {appState.ssd_info &&
                          appState.ssd_info.polling_object !== undefined &&
                          appState.ssd_info.polling_object.warning_link &&
                          appState.ssd_info.polling_object.warning_link !==
                            undefined &&
                          appState.ssd_info.polling_object.warning_link !==
                            "" ? (
                            <Table.HeaderCell>Warning</Table.HeaderCell>
                          ) : (
                            ""
                          )}
                          <Table.HeaderCell width={3}>Status</Table.HeaderCell>
                          <Table.HeaderCell width={3}>Date</Table.HeaderCell>
                        </Table.Row>
                      </Table.Header>
                      <Table.Body style={{ fontFamily: "Segoe UI Semilight" }}>
                        {/* Polling Object Logic */}
                        {appState.ssd_info &&
                        appState.ssd_info.polling_object !== undefined &&
                        appState.ssd_info.message !==
                          "No polling object found." &&
                        appState.ssd_info.polling_object !== "" ? (
                          <Table.Cell width={3}>
                            <a href={fileURL.url}>{fileURL.filename}</a>
                          </Table.Cell>
                        ) : appState.ssd_info.message ==
                          "No polling object found." ? (
                          <Table.Cell width={3}>
                            No Previously Generated Files
                          </Table.Cell>
                        ) : (
                          <Table.Cell width={3}>
                            Internal Error, Please contact support team
                          </Table.Cell>
                        )}
                        {/* Warning file Logic */}
                        {appState.ssd_info.message !==
                          "No polling object found." &&
                        // appState.ssd_info.polling_object.download_status !== "In Progress" &&
                        appState.ssd_info.polling_object !== undefined &&
                        appState.ssd_info.polling_object !== "" &&
                        appState.ssd_info.polling_object.warning_link !== "" ? (
                          <Table.Cell width={3}>
                            <a href={fileURL.warnurl}>Warnings</a>
                          </Table.Cell>
                        ) : (
                          ""
                        )}
                        {/* Status column Logic */}
                        {appState.ssd_info &&
                        appState.ssd_info.polling_object !== undefined &&
                        appState.ssd_info.message !==
                          "No polling object found." &&
                        appState.ssd_info.polling_object !== "" ? (
                          appState.ssd_info.polling_object.download_status ==
                          "Completed" ? (
                            <Table.Cell width={3}>File Generated</Table.Cell>
                          ) : appState.ssd_info.polling_object
                              .download_status == "In Progress" ? (
                            <Table.Cell width={3}>
                              File Generation is in Progress
                            </Table.Cell>
                          ) : appState.ssd_info.polling_object
                              .download_status == "Completed with warning" ? (
                            <Table.Cell width={3}>
                              File Generated with Warnings
                            </Table.Cell>
                          ) : appState.ssd_info.polling_object
                              .download_status == "Validation Message" ? (
                            <Table.Cell width={3}>
                              File Generation Failed. Please address the errors.
                            </Table.Cell>
                          ) : appState.ssd_info.polling_object
                              .download_status == "Technical Error" ||
                            appState.ssd_info.polling_object.download_status ==
                              "No Data" ? (
                            <Table.Cell width={3}>
                              File Generation Failed. Please address the errors.
                            </Table.Cell>
                          ) : appState.ssd_info.polling_object
                              .download_status == "Cart Empty" ? (
                            <Table.Cell width={3}>
                              File Generation failed - No Cart Items
                            </Table.Cell>
                          ) : (
                            // <Table.Cell>Failure</Table.Cell>
                            ""
                          )
                        ) : (
                          // <Table.Cell></Table.Cell>
                          ""
                        )}
                        {/* Time Stamp Logic */}
                        {appState.ssd_info &&
                        appState.ssd_info.polling_object !== undefined &&
                        appState.ssd_info.message !==
                          "No polling object found." &&
                        appState.ssd_info.polling_object !== "" &&
                        appState.ssd_info.polling_object.time_stamp !== "" &&
                        appState.ssd_info.polling_object.download_status !==
                          "In Progress" ? (
                          <Table.Cell width={3}>
                            {appState.ssd_info.polling_object.time_stamp}
                          </Table.Cell>
                        ) : (
                          // <Table.Cell></Table.Cell>
                          ""
                        )}
                      </Table.Body>
                    </UsersTable>
                  </Grid.Column>
                  <Grid.Column width={16} style={{ margin: "5px" }}>
                    <ODButton
                      disabled={ssdBtn}
                      ref={ssdTextInput}
                      onClick={generateSSD}
                    >
                      Generate File
                    </ODButton>
                    {ssdBtn == true ? (
                      <label
                        style={{
                          fontFamily: "Segoe UI Semibold",
                          marginLeft: "5px"
                        }}
                      >
                        * SSD is being Generated. Please Visit after some time
                        <i
                          id="SSDRefresh"
                          class="redo icon"
                          onClick={handleSSDDrop}
                          style={{ marginLeft: "25px", color: "#0460a9" }}
                        ></i>
                      </label>
                    ) : (
                      ""
                    )}
                  </Grid.Column>
                </>
              )}
            </Grid.Row>
          </Grid>
        </div>
      </StyledSegment>
      {/*3. SSD Section Ends */}

      {/*4.ECS Section Starts */}
      <StyledSegment>
        <div>
          <Grid padded>
            <Grid.Row>
              <Grid.Column width={15}>
                <Accordion.Title>ECS</Accordion.Title>
              </Grid.Column>
              {!ecsVisibility && (
                <>
                  <Grid.Column
                    width={1}
                    style={{ textAlign: "right" }}
                    onClick={handleECSDrop}
                  >
                    <StyledIcon name="angle double down" />
                  </Grid.Column>
                </>
              )}
              {ecsVisibility && (
                <>
                  <Grid.Column
                    width={1}
                    style={{ textAlign: "right" }}
                    onClick={() => setecsVisibility(false)}
                  >
                    <StyledIcon name="angle double up" />
                  </Grid.Column>
                  <Grid.Column width={16}>
                    <UsersTable unstackable basic="very">
                      <Table.Header style={{ fontFamily: "Segoe UI Regular" }}>
                        <Table.Row>
                          <Table.HeaderCell width={3}>File</Table.HeaderCell>
                          {appState.ecs_info &&
                          appState.ecs_info.polling_object !== undefined &&
                          appState.ecs_info.polling_object.warning_link &&
                          appState.ecs_info.polling_object.warning_link !==
                            undefined &&
                          appState.ecs_info.polling_object.warning_link !==
                            "" ? (
                            <Table.HeaderCell>Warning</Table.HeaderCell>
                          ) : (
                            ""
                          )}
                          <Table.HeaderCell width={3}>Status</Table.HeaderCell>
                          <Table.HeaderCell width={3}>Date</Table.HeaderCell>
                        </Table.Row>
                      </Table.Header>
                      <Table.Body style={{ fontFamily: "Segoe UI Semilight" }}>
                        {/* Polling Object Logic */}
                        {appState.ecs_info &&
                        appState.ecs_info.polling_object !== undefined &&
                        appState.ecs_info.message !==
                          "No polling object found." &&
                        appState.ecs_info.polling_object !== "" ? (
                          <Table.Cell width={3}>
                            <a href={fileURL.url}>{fileURL.filename}</a>
                          </Table.Cell>
                        ) : appState.ecs_info.message ==
                          "No polling object found." ? (
                          <Table.Cell width={3}>
                            No Previously Generated Files
                          </Table.Cell>
                        ) : (
                          <Table.Cell width={3}>
                            Internal Error, Please contact support team
                          </Table.Cell>
                        )}
                        {/* Warning file Logic */}
                        {appState.ecs_info.message !==
                          "No polling object found." &&
                        // appState.ecs_info.polling_object.download_status !== "In Progress" &&
                        appState.ecs_info.polling_object !== undefined &&
                        appState.ecs_info.polling_object !== "" &&
                        appState.ecs_info.polling_object.warning_link !== "" ? (
                          <Table.Cell width={3}>
                            <a href={fileURL.warnurl}>Warnings</a>
                          </Table.Cell>
                        ) : (
                          ""
                        )}
                        {/* Status column Logic */}
                        {appState.ecs_info &&
                        appState.ecs_info.polling_object !== undefined &&
                        appState.ecs_info.message !==
                          "No polling object found." &&
                        appState.ecs_info.polling_object !== "" ? (
                          appState.ecs_info.polling_object.download_status ==
                          "Completed" ? (
                            <Table.Cell width={3}>File Generated</Table.Cell>
                          ) : appState.ecs_info.polling_object
                              .download_status == "In Progress" ? (
                            <Table.Cell width={3}>
                              File Generation is in Progress
                            </Table.Cell>
                          ) : appState.ecs_info.polling_object
                              .download_status == "Completed with warning" ? (
                            <Table.Cell width={3}>
                              File Generated with Warnings
                            </Table.Cell>
                          ) : appState.ecs_info.polling_object
                              .download_status == "Validation Message" ? (
                            <Table.Cell width={3}>
                              File Generation Failed. Please address the errors.
                            </Table.Cell>
                          ) : appState.ecs_info.polling_object
                              .download_status == "Technical Error" ||
                            appState.ecs_info.polling_object.download_status ==
                              "No Data" ? (
                            <Table.Cell width={3}>
                              File Generation Failed. Please address the errors.
                            </Table.Cell>
                          ) : appState.ecs_info.polling_object
                              .download_status == "Cart Empty" ? (
                            <Table.Cell width={3}>
                              File Generation failed - No Cart Items
                            </Table.Cell>
                          ) : (
                            // <Table.Cell>Failure</Table.Cell>
                            ""
                          )
                        ) : (
                          // <Table.Cell></Table.Cell>
                          ""
                        )}
                        {/* Time Stamp Logic */}
                        {appState.ecs_info &&
                        appState.ecs_info.polling_object !== undefined &&
                        appState.ecs_info.message !==
                          "No polling object found." &&
                        appState.ecs_info.polling_object !== "" &&
                        appState.ecs_info.polling_object.time_stamp !== "" &&
                        appState.ecs_info.polling_object.download_status !==
                          "In Progress" ? (
                          <Table.Cell width={3}>
                            {appState.ecs_info.polling_object.time_stamp}
                          </Table.Cell>
                        ) : (
                          // <Table.Cell></Table.Cell>
                          ""
                        )}
                      </Table.Body>
                    </UsersTable>
                  </Grid.Column>
                  <Grid.Column width={16} style={{ margin: "5px" }}>
                    <ODButton
                      disabled={ecsBtn}
                      ref={ecsTextInput}
                      onClick={handlegenerateECS}
                    >
                      Generate File
                    </ODButton>
                    {ecsBtn == true ? (
                      <label
                        style={{
                          fontFamily: "Segoe UI Semibold",
                          marginLeft: "5px"
                        }}
                      >
                        * ECS is being Generated. Please Visit after some time
                        <i
                          id="SSDRefresh"
                          class="redo icon"
                          onClick={handleECSDrop}
                          style={{ marginLeft: "25px", color: "#0460a9" }}
                        ></i>
                      </label>
                    ) : (
                      ""
                    )}
                  </Grid.Column>
                </>
              )}
            </Grid.Row>
          </Grid>
        </div>
      </StyledSegment>
      {/*4. ECS Section Ends */}
      {/*5.ECCG Section Starts */}
      <StyledSegment>
        <div>
          <Grid padded>
            <Grid.Row>
              <Grid.Column width={15}>
                <Accordion.Title>ECCG</Accordion.Title>
              </Grid.Column>
              {!eccgVisibility && (
                <>
                  <Grid.Column
                    width={1}
                    style={{ textAlign: "right" }}
                    onClick={handleECCGDrop}
                  >
                    <StyledIcon name="angle double down" />
                  </Grid.Column>
                </>
              )}
              {eccgVisibility && (
                <>
                  <Grid.Column
                    width={1}
                    style={{ textAlign: "right" }}
                    onClick={() => seteccgVisibility(false)}
                  >
                    <StyledIcon name="angle double up" />
                  </Grid.Column>
                  <Grid.Column width={16}>
                    <UsersTable unstackable basic="very">
                      <Table.Header style={{ fontFamily: "Segoe UI Regular" }}>
                        <Table.Row>
                          <Table.HeaderCell width={3}>File</Table.HeaderCell>
                          {appState.eccg_info &&
                          appState.eccg_info.polling_object !== undefined &&
                          appState.eccg_info.polling_object.warning_link &&
                          appState.eccg_info.polling_object.warning_link !==
                            undefined &&
                          appState.eccg_info.polling_object.warning_link !==
                            "" ? (
                            <Table.HeaderCell>Warning</Table.HeaderCell>
                          ) : (
                            ""
                          )}
                          <Table.HeaderCell width={3}>Status</Table.HeaderCell>
                          <Table.HeaderCell width={3}>Date</Table.HeaderCell>
                        </Table.Row>
                      </Table.Header>
                      <Table.Body style={{ fontFamily: "Segoe UI Semilight" }}>
                        {/* Polling Object Logic */}
                        {appState.eccg_info &&
                        appState.eccg_info.polling_object !== undefined &&
                        appState.eccg_info.message !==
                          "No polling object found." &&
                        appState.eccg_info.polling_object !== "" ? (
                          <Table.Cell width={3}>
                            <a href={fileURL.url}>{fileURL.filename}</a>
                          </Table.Cell>
                        ) : appState.eccg_info.message ==
                          "No polling object found." ? (
                          <Table.Cell width={3}>
                            No Previously Generated Files
                          </Table.Cell>
                        ) : (
                          <Table.Cell width={3}>
                            Internal Error, Please contact support team
                          </Table.Cell>
                        )}
                        {/* Warning file Logic */}
                        {appState.eccg_info.message !==
                          "No polling object found." &&
                        // appState.eccg_info.polling_object.download_status !== "In Progress" &&
                        appState.eccg_info.polling_object !== undefined &&
                        appState.eccg_info.polling_object !== "" &&
                        appState.eccg_info.polling_object.warning_link !==
                          "" ? (
                          <Table.Cell width={3}>
                            <a href={fileURL.warnurl}>Warnings</a>
                          </Table.Cell>
                        ) : (
                          ""
                        )}
                        {/* Status column Logic */}
                        {appState.eccg_info &&
                        appState.eccg_info.polling_object !== undefined &&
                        appState.eccg_info.message !==
                          "No polling object found." &&
                        appState.eccg_info.polling_object !== "" ? (
                          appState.eccg_info.polling_object.download_status ==
                          "Completed" ? (
                            <Table.Cell width={3}>File Generated</Table.Cell>
                          ) : appState.eccg_info.polling_object
                              .download_status == "In Progress" ? (
                            <Table.Cell width={3}>
                              File Generation is in Progress
                            </Table.Cell>
                          ) : appState.eccg_info.polling_object
                              .download_status == "Completed with warning" ? (
                            <Table.Cell width={3}>
                              File Generated with Warnings
                            </Table.Cell>
                          ) : appState.eccg_info.polling_object
                              .download_status == "Validation Message" ? (
                            <Table.Cell width={3}>
                              File Generation Failed. Please address the errors.
                            </Table.Cell>
                          ) : appState.eccg_info.polling_object
                              .download_status == "Technical Error" ||
                            appState.eccg_info.polling_object.download_status ==
                              "No Data" ? (
                            <Table.Cell width={3}>
                              File Generation Failed. Please address the errors.
                            </Table.Cell>
                          ) : appState.eccg_info.polling_object
                              .download_status == "Cart Empty" ? (
                            <Table.Cell width={3}>
                              File Generation failed - No Cart Items
                            </Table.Cell>
                          ) : (
                            // <Table.Cell>Failure</Table.Cell>
                            ""
                          )
                        ) : (
                          // <Table.Cell></Table.Cell>
                          ""
                        )}
                        {/* Time Stamp Logic */}
                        {appState.eccg_info &&
                        appState.eccg_info.polling_object !== undefined &&
                        appState.eccg_info.message !==
                          "No polling object found." &&
                        appState.eccg_info.polling_object !== "" &&
                        appState.eccg_info.polling_object.time_stamp !== "" &&
                        appState.eccg_info.polling_object.download_status !==
                          "In Progress" ? (
                          <Table.Cell width={3}>
                            {appState.eccg_info.polling_object.time_stamp}
                          </Table.Cell>
                        ) : (
                          // <Table.Cell></Table.Cell>
                          ""
                        )}
                      </Table.Body>
                    </UsersTable>
                  </Grid.Column>
                  <Grid.Column width={16} style={{ margin: "5px" }}>
                    <ODButton
                      disabled={eccgBtn}
                      ref={eccgTextInput}
                      onClick={handlegenerateECCG}
                    >
                      Generate File
                    </ODButton>
                    {eccgBtn == true ? (
                      <label
                        style={{
                          fontFamily: "Segoe UI Semibold",
                          marginLeft: "5px"
                        }}
                      >
                        * ECCG is being Generated. Please Visit after some time
                        <i
                          id="ECCGRefresh"
                          class="redo icon"
                          onClick={handleECCGDrop}
                          style={{ marginLeft: "25px", color: "#0460a9" }}
                        ></i>
                      </label>
                    ) : (
                      ""
                    )}
                  </Grid.Column>
                </>
              )}
            </Grid.Row>
          </Grid>
        </div>
      </StyledSegment>
      {/*5. ECCG Section Ends */}
      {/*6.ALS SpecLog Section Starts */}
      <StyledSegment>
        <div>
          <Grid padded>
            <Grid.Row>
              <Grid.Column width={15}>
                <Accordion.Title>ALS SpecLog</Accordion.Title>
              </Grid.Column>
              {!alspclogVisibility && (
                <>
                  <Grid.Column
                    width={1}
                    style={{ textAlign: "right" }}
                    onClick={handleAlsSpcLogDrop}
                  >
                    <StyledIcon name="angle double down" />
                  </Grid.Column>
                </>
              )}
              {alspclogVisibility && (
                <>
                  <Grid.Column
                    width={1}
                    style={{ textAlign: "right" }}
                    onClick={() => setalspclogVisibility(false)}
                  >
                    <StyledIcon name="angle double up" />
                  </Grid.Column>
                  <Grid.Column width={16}>
                    <UsersTable unstackable basic="very">
                      <Table.Header style={{ fontFamily: "Segoe UI Regular" }}>
                        <Table.Row>
                          <Table.HeaderCell width={3}>File</Table.HeaderCell>
                          {appState.alsspclog_info &&
                          appState.alsspclog_info.polling_object !==
                            undefined &&
                          appState.alsspclog_info.polling_object.warning_link &&
                          appState.alsspclog_info.polling_object
                            .warning_link !== undefined &&
                          appState.alsspclog_info.polling_object
                            .warning_link !== "" ? (
                            <Table.HeaderCell>Warning</Table.HeaderCell>
                          ) : (
                            ""
                          )}
                          <Table.HeaderCell width={3}>Status</Table.HeaderCell>
                          <Table.HeaderCell width={3}>Date</Table.HeaderCell>
                        </Table.Row>
                      </Table.Header>
                      <Table.Body style={{ fontFamily: "Segoe UI Semilight" }}>
                        {/* Polling Object Logic */}
                        {appState.alsspclog_info &&
                        appState.alsspclog_info.polling_object !== undefined &&
                        appState.alsspclog_info.message !==
                          "No polling object found." &&
                        appState.alsspclog_info.polling_object !== "" ? (
                          <Table.Cell width={3}>
                            <a href={fileURL.url}>{fileURL.filename}</a>
                          </Table.Cell>
                        ) : appState.alsspclog_info.message ==
                          "No polling object found." ? (
                          <Table.Cell width={3}>
                            No Previously Generated Files
                          </Table.Cell>
                        ) : (
                          <Table.Cell width={3}>
                            Internal Error, Please contact support team
                          </Table.Cell>
                        )}
                        {/* Warning file Logic */}
                        {appState.alsspclog_info.message !==
                          "No polling object found." &&
                        // appState.alsspclog_info.polling_object.download_status !== "In Progress" &&
                        appState.alsspclog_info.polling_object !== undefined &&
                        appState.alsspclog_info.polling_object !== "" &&
                        appState.alsspclog_info.polling_object.warning_link !==
                          "" ? (
                          <Table.Cell width={3}>
                            <a href={fileURL.warnurl}>Warnings</a>
                          </Table.Cell>
                        ) : (
                          ""
                        )}
                        {/* Status column Logic */}
                        {appState.alsspclog_info &&
                        appState.alsspclog_info.polling_object !== undefined &&
                        appState.alsspclog_info.message !==
                          "No polling object found." &&
                        appState.alsspclog_info.polling_object !== "" ? (
                          appState.alsspclog_info.polling_object
                            .download_status == "Completed" ? (
                            <Table.Cell width={3}>File Generated</Table.Cell>
                          ) : appState.alsspclog_info.polling_object
                              .download_status == "In Progress" ? (
                            <Table.Cell width={3}>
                              File Generation is in Progress
                            </Table.Cell>
                          ) : appState.alsspclog_info.polling_object
                              .download_status == "Completed with warning" ? (
                            <Table.Cell width={3}>
                              File Generated with Warnings
                            </Table.Cell>
                          ) : appState.alsspclog_info.polling_object
                              .download_status == "Validation Message" ? (
                            <Table.Cell width={3}>
                              File Generation Failed. Please address the errors.
                            </Table.Cell>
                          ) : appState.alsspclog_info.polling_object
                              .download_status == "Technical Error" ||
                            appState.alsspclog_info.polling_object
                              .download_status == "No Data" ? (
                            <Table.Cell width={3}>
                              File Generation Failed. Please address the errors.
                            </Table.Cell>
                          ) : appState.alsspclog_info.polling_object
                              .download_status == "Cart Empty" ? (
                            <Table.Cell width={3}>
                              File Generation failed - No Cart Items
                            </Table.Cell>
                          ) : (
                            // <Table.Cell>Failure</Table.Cell>
                            ""
                          )
                        ) : (
                          // <Table.Cell></Table.Cell>
                          ""
                        )}
                        {/* Time Stamp Logic */}
                        {appState.alsspclog_info &&
                        appState.alsspclog_info.polling_object !== undefined &&
                        appState.alsspclog_info.message !==
                          "No polling object found." &&
                        appState.alsspclog_info.polling_object !== "" &&
                        appState.alsspclog_info.polling_object.time_stamp !==
                          "" &&
                        appState.alsspclog_info.polling_object
                          .download_status !== "In Progress" ? (
                          <Table.Cell width={3}>
                            {appState.alsspclog_info.polling_object.time_stamp}
                          </Table.Cell>
                        ) : (
                          // <Table.Cell></Table.Cell>
                          ""
                        )}
                      </Table.Body>
                    </UsersTable>
                  </Grid.Column>
                  <Grid.Column width={16} style={{ margin: "5px" }}>
                    <ODButton
                      disabled={alspclogBtn}
                      ref={alspclogTextInput}
                      onClick={handlegenerateAlsSpcLog}
                    >
                      Generate File
                    </ODButton>
                    {alspclogBtn == true ? (
                      <label
                        style={{
                          fontFamily: "Segoe UI Semibold",
                          marginLeft: "5px"
                        }}
                      >
                        * ALS SpecLog is being Generated. Please Visit after
                        some time
                        <i
                          id="alspclogRefresh"
                          class="redo icon"
                          onClick={handleAlsSpcLogDrop}
                          style={{ marginLeft: "25px", color: "#0460a9" }}
                        ></i>
                      </label>
                    ) : (
                      ""
                    )}
                  </Grid.Column>
                </>
              )}
            </Grid.Row>
          </Grid>
        </div>
      </StyledSegment>
      {/*6. ALS SPECLOG Section Ends */}
      {/*6.DQPM Section Starts */}
      <StyledSegment>
        <div>
          <Grid padded>
            <Grid.Row>
              <Grid.Column width={15}>
                <Accordion.Title>DQPM</Accordion.Title>
              </Grid.Column>
              {!dqpmVisibility && (
                <>
                  <Grid.Column
                    width={1}
                    style={{ textAlign: "right" }}
                    onClick={handleDQPMDrop}
                  >
                    <StyledIcon name="angle double down" />
                  </Grid.Column>
                </>
              )}
              {dqpmVisibility && (
                <>
                  <Grid.Column
                    width={1}
                    style={{ textAlign: "right" }}
                    onClick={() => setdqpmVisibility(false)}
                  >
                    <StyledIcon name="angle double up" />
                  </Grid.Column>
                  <Grid.Column width={16}>
                    <UsersTable unstackable basic="very">
                      <Table.Header style={{ fontFamily: "Segoe UI Regular" }}>
                        <Table.Row>
                          <Table.HeaderCell width={3}>File</Table.HeaderCell>
                          {appState.dqpm_info &&
                          appState.dqpm_info.polling_object !== undefined &&
                          appState.dqpm_info.polling_object.warning_link &&
                          appState.dqpm_info.polling_object.warning_link !==
                            undefined &&
                          appState.dqpm_info.polling_object.warning_link !==
                            "" ? (
                            <Table.HeaderCell>Warning</Table.HeaderCell>
                          ) : (
                            ""
                          )}
                          <Table.HeaderCell width={3}>Status</Table.HeaderCell>
                          <Table.HeaderCell width={3}>Date</Table.HeaderCell>
                        </Table.Row>
                      </Table.Header>
                      <Table.Body style={{ fontFamily: "Segoe UI Semilight" }}>
                        {/* Polling Object Logic */}
                        {appState.dqpm_info &&
                        appState.dqpm_info.polling_object !== undefined &&
                        appState.dqpm_info.message !==
                          "No polling object found." &&
                        appState.dqpm_info.polling_object !== "" ? (
                          <Table.Cell width={3}>
                            <a href={fileURL.url}>{fileURL.filename}</a>
                          </Table.Cell>
                        ) : appState.dqpm_info.message ==
                          "No polling object found." ? (
                          <Table.Cell width={3}>
                            No Previously Generated Files
                          </Table.Cell>
                        ) : (
                          <Table.Cell width={3}>
                            Internal Error, Please contact support team
                          </Table.Cell>
                        )}
                        {/* Warning file Logic */}
                        {appState.dqpm_info.message !==
                          "No polling object found." &&
                        // appState.dqpm_info.polling_object.download_status !== "In Progress" &&
                        appState.dqpm_info.polling_object !== undefined &&
                        appState.dqpm_info.polling_object !== "" &&
                        appState.dqpm_info.polling_object.warning_link !==
                          "" ? (
                          <Table.Cell width={3}>
                            <a href={fileURL.warnurl}>Warnings</a>
                          </Table.Cell>
                        ) : (
                          ""
                        )}
                        {/* Status column Logic */}
                        {appState.dqpm_info &&
                        appState.dqpm_info.polling_object !== undefined &&
                        appState.dqpm_info.message !==
                          "No polling object found." &&
                        appState.dqpm_info.polling_object !== "" ? (
                          appState.dqpm_info.polling_object.download_status ==
                          "Completed" ? (
                            <Table.Cell width={3}>File Generated</Table.Cell>
                          ) : appState.dqpm_info.polling_object
                              .download_status == "In Progress" ? (
                            <Table.Cell width={3}>
                              File Generation is in Progress
                            </Table.Cell>
                          ) : appState.dqpm_info.polling_object
                              .download_status == "Completed with warning" ? (
                            <Table.Cell width={3}>
                              File Generated with Warnings
                            </Table.Cell>
                          ) : appState.dqpm_info.polling_object
                              .download_status == "Validation Message" ? (
                            <Table.Cell width={3}>
                              File Generation Failed. Please address the errors.
                            </Table.Cell>
                          ) : appState.dqpm_info.polling_object
                              .download_status == "Technical Error" ||
                            appState.dqpm_info.polling_object.download_status ==
                              "No Data" ? (
                            <Table.Cell width={3}>
                              File Generation Failed. Please address the errors.
                            </Table.Cell>
                          ) : appState.dqpm_info.polling_object
                              .download_status == "Cart Empty" ? (
                            <Table.Cell width={3}>
                              File Generation failed - No Cart Items
                            </Table.Cell>
                          ) : (
                            // <Table.Cell>Failure</Table.Cell>
                            ""
                          )
                        ) : (
                          // <Table.Cell></Table.Cell>
                          ""
                        )}
                        {/* Time Stamp Logic */}
                        {appState.dqpm_info &&
                        appState.dqpm_info.polling_object !== undefined &&
                        appState.dqpm_info.message !==
                          "No polling object found." &&
                        appState.dqpm_info.polling_object !== "" &&
                        appState.dqpm_info.polling_object.time_stamp !== "" &&
                        appState.dqpm_info.polling_object.download_status !==
                          "In Progress" ? (
                          <Table.Cell width={3}>
                            {appState.dqpm_info.polling_object.time_stamp}
                          </Table.Cell>
                        ) : (
                          // <Table.Cell></Table.Cell>
                          ""
                        )}
                      </Table.Body>
                    </UsersTable>
                  </Grid.Column>
                  <Grid.Column width={16} style={{ margin: "5px" }}>
                    <ODButton
                      disabled={dqpmBtn}
                      ref={dqpmTextInput}
                      onClick={handlegenerateDQPM}
                    >
                      Generate File
                    </ODButton>
                    {dqpmBtn == true ? (
                      <label
                        style={{
                          fontFamily: "Segoe UI Semibold",
                          marginLeft: "5px"
                        }}
                      >
                        * DQPM is being Generated. Please Visit after some time
                        <i
                          id="dqpmRefresh"
                          class="redo icon"
                          onClick={handleDQPMDrop}
                          style={{ marginLeft: "25px", color: "#0460a9" }}
                        ></i>
                      </label>
                    ) : (
                      ""
                    )}
                  </Grid.Column>
                </>
              )}
            </Grid.Row>
          </Grid>
        </div>
      </StyledSegment>
      {/*7. DQPM Section Ends */}
    </div>
  );
}

export { Downloads };
