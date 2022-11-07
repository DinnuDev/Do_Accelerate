import React, { useState, useEffect, useLayoutEffect } from 'react';
import styled from 'styled-components';
import { Card, Icon, Grid, Accordion, Pagination, Dropdown, Search } from 'semantic-ui-react';
//import SRData from '../../Store/studyRecommendationData';
import { SRHeadingOne, SRHeadingDesc, SRHeadingTwo, SRHeadingThree } from '../../Components/Headings/headings';
import { getStudyRecommendation, getStudyRecommendationUpdated } from '../../Services/StudyRecommendationServices';

// const SRSegment = styled(Segment)`
//     &&&&{
//         border-radius: 0px;
//     }
//     &:hover{
//         background: #BCE0FD;
//         border-left: 5px solid #0460A9;
//         border-top: 1px solid #5291DD;
//         border-bottom: 1px solid #5291DD;
//         border-right: 1px solid #5291DD;
//     }
// `;


const StyledPagination = styled(Pagination)`
    &&&&{
        margin-top: 3%;
        border: 0px ;
        float: right;
        border-radius: 0;
    }
    &.ui.pagination.menu .item {
        border: 1px solid #D2EAFD;
        margin: 5px;
        border-radius: 0;
    }
  
    &.ui.menu .item::selection{
        background-color: #0460a9;
    }
    &.ui.pagination.menu .active.item{
        background: #0460a9;
        color: white;
    }
    &.ui.menu a.item{
        color: #0460a9;
        
    }
    
`;

const StyledAddIcon = styled(Icon)`
    border: 1px solid #0460a9;
    color: #0460a9;

    &:hover{
        background: #0460a9;
        color: white;
    }
`;

const StyledDropdown = styled(Dropdown)`
     &&&&{
            border: 1px solid #0460a9;
            color: #0460a9;
            border-radius: 0;
         }
     &.ui.fluid.selection.dropdown{
            border: 1px solid #0460a9;
             min-height: 0;
             height: 28px;
             line-height: 1px;
         }
     &.ui.fluid.dropdown>.dropdown.icon{
             top: 4px;
    }
    &.ui.selection.active.dropdown .menu{
        border: 1px solid #0460a9;
    }
    
`;

const StyledSearch = styled.div`
    &{
        margin-right: 0px;
    }
    .ui.search .prompt {
        border: 1px solid #0460a9;
        height: 25px;
    }
    i.icon{
        color: #0460a9;
        opacity: 0;
    }
    .ui.search .prompt {
        width: 160px;
    }
`;

const StyledBackground = styled.span`
    background: #E7F7F0;
    border: 1px solid #E7F7F0;
    border-right-width: 10px;
    border-left-width: 10px;
    text-align: center;
`;
/*
Function name: StudyRecomm()
Author: SURBHI N
Last Updated: 04.06.2020
Description: FUNCTIONAL COMPONENT FOR STUDY RECOMMENDATION PAGE
Parameters: -
*/

function StudyRecomm() {
    var data = [];
    const [metaStudyArray, setMetaStudyArray] = useState([]);
    var studyCodeData = { "study_code": "CLAG525B2101" };
    var preferred_study_data = {
        "doc_types": "preferred_studies",
        "study_code": "CLAG525B2101",
        "preferred_study_code": [],
        "id": "",
        "_rid": "",
        "_self": "",
        "_etag": "",
        "_attachments": "attachments/",
        "_ts": 1591264688

    };
    const [recommended_data, setRecommendedData] = useState([]);
    const [SRCurrentArray, setSRCurrentArray] = useState([]);
    useEffect((e, pageInfo) => {
        paginate(e, pageInfo);
        getStudyRecommendation(studyCodeData)
            .then(res => {
                console.log("res: ", res);
                let metaValue = res.data.preferred_studies_meta;
                setMetaStudyArray(metaValue);
                console.log("metaStudyArray ", metaStudyArray)
                if(res.data.result.preferred_study.length !== 0){
                    setSelectStudiesArray(res.data.result.preferred_study);
                }
                console.log("received json: ", res.data.result.recommended_study);
                
                data = res.data.result.recommended_study;
                console.log("data ", data);
                setSRCurrentArray(data);
                setRecommendedData(data);
               
            })
            .catch(err => {
                console.log("err: ", err);
            });
    
    }, []);

    const [filteredArray, setFilteredArray] = useState([]);
    const combiFilterArray = recommended_data.map((item) => {
        let type = '';
        console.log("% item.interventional_study ", item.interventional_study)
        if(item.interventional_study === true){
            type = 'Interventional Study'
        }
        else type = 'Non Interventional Study'
        if(item.pediatric_study === true)
            type = 'Pediatric Study'
        if(item.healthy_volunteer === true)
            type = 'Healthy Volunteer Study'

        item["combination"] = item.study_code + " " + item.study_indication
        item["study_code"] = item.study_code
        item["study_type"] = type

        console.log("% item ", type)
        return item;
    })
    console.log("combiFilterArray ", combiFilterArray);
    var filter = { "study_phase": "", "combination": "", "study_type": "" };
    
    //for pagination
    const dataPerPage = 10;
    var currentPage = 1;
    //for Selected Studies
    const [selectStudiesArray, setSelectStudiesArray] = useState([]);
    let phaseDataArray = [... new Set(recommended_data.map(a => a.study_phase))];
    console.log("phaseDataArray: ", phaseDataArray)
    let phaseData = phaseDataArray.sort().map(phase1 => {
        const phases = {};
        phases['text'] = phase1;
        phases['value'] = phase1;
        return phases;
    })
    let studyTypeDataArray = ["Interventional Study", "Non-Interventional Study",  "Pediatric Study", "Healthy Volunteer Study"]
    let studyTypeData = studyTypeDataArray.sort().map(study => {
        const studies = {};
        studies['text'] = study;
        studies['value'] = study;
        return studies;
    })
    console.log("studyTypeData ", studyTypeData)
    // let studyTypeData = [{'Interventional Study': 'Interventional Study',  'Non Interventional Study':  'Non Interventional Study', 'Pediatric Study': 'Pediatric Study',  'Healthy Volunteer Study': 'Healthy Volunteer Study'}];
    //for study recomm
    const handleAdd = (value, index) => {
        if (value !== "") {
            let tempArray = SRCurrentArray.filter(item => item.study_code !== value.study_code);
            console.log("temp Array",tempArray)
            setSRCurrentArray(tempArray);
            setRecommendedData(tempArray);
            let tempArrayCodes = tempArray.map(item => item.study_code);
            studyCodeData.study_code = tempArrayCodes;
            getStudyRecommendation(studyCodeData);
            let newArray = [...selectStudiesArray];
            setSelectStudiesArray([...newArray, value]);
            let newArrayCodes = newArray.map(item => item.study_code);
            console.log("newArrayCodes ", newArrayCodes);
            preferred_study_data.preferred_study_code = [...newArrayCodes, value.study_code];
            preferred_study_data.id = metaStudyArray.id;
            preferred_study_data._rid = metaStudyArray._rid;
            preferred_study_data._self = metaStudyArray._self;
            preferred_study_data._etag = metaStudyArray._etag;
            console.log("preferred_study_data ",  preferred_study_data);
           // getStudyRecommendationUpdated(preferred_study_data);
        }
    }
    //for selected studies
    const handleRemove = (value, index) => {
        let arrayOne = selectStudiesArray.filter(item => item.study_code !== value.study_code);
        setSelectStudiesArray(arrayOne);
        let arrayOneCodes = arrayOne.map(item => item.study_code);
        preferred_study_data.preferred_study_code = arrayOneCodes;
        preferred_study_data.id = metaStudyArray.id;
        preferred_study_data._rid = metaStudyArray._rid;
        preferred_study_data._self = metaStudyArray._self;
        preferred_study_data._etag = metaStudyArray._etag;
        console.log("preferred_study_data ",  preferred_study_data);
        getStudyRecommendationUpdated(preferred_study_data).then(res => {
            preferred_study_data['_etag'] = res.data.etag[0]['_etag'];
            metaStudyArray._etag = res.data.etag[0]['_etag'];
            console.log("in studyrecomm.js etag",preferred_study_data['_etag'],res.data.etag[0]['_etag']);
        });

        if (filteredArray.length === 0) {
            let arrayTwo = [...SRCurrentArray];
            arrayTwo.splice(0, 0, value);
            setSRCurrentArray([...arrayTwo]);
        }
        else {
            let arrayThree = [...filteredArray];
            arrayThree.splice(0, 0, value);
            setSRCurrentArray([...arrayThree]);
        }
    }
    useLayoutEffect((e, pageInfo) => {
        //paginate(e, pageInfo);
    }, []);
    var currentPost = [];
    var filterhandleArray = [];
    const paginate = (e, pageInfo) => {
        if (pageInfo) {
            const activePg = pageInfo.activePage;
            if (activePg !== currentPage) {
                currentPage = activePg;
            }
        }
        var slicedData = [];
        console.log("!filteredArray.length ", filteredArray.length)
        if (filteredArray.length === 0) {
            slicedData = [...data];
        }
        else {
            slicedData = [...filteredArray];
        }
        // slicedData = [...data];
        const indexOfLastPost = (currentPage) * dataPerPage;
        const indexOfFirstPost = indexOfLastPost - dataPerPage;
        currentPost = slicedData.slice(indexOfFirstPost, indexOfLastPost);
        setSRCurrentArray(currentPost);
    }
    //filter and search
    const handleFilter = (e, result) => {
        if (selectStudiesArray.length !== 0) {
            let tempstudy_code = selectStudiesArray.map(it => it.study_code);
            filterhandleArray = combiFilterArray.filter(item => item.study_code != tempstudy_code)
            setSRCurrentArray(filterhandleArray);
            console.log("$filterhandleArray ", filterhandleArray)
        }
        else {
            if (filteredArray.length === 0) {
                filterhandleArray = combiFilterArray;
                console.log("$filterhandleArray ", filterhandleArray)
                setSRCurrentArray(filterhandleArray)
            }
            else {
                filterhandleArray = SRCurrentArray;
                console.log("$filterhandleArray ", filterhandleArray)
            }
        }
        if (result['data-filter'] === "phase") {
            filter.study_phase = result.value;
            console.log("filter.study_phase ", filter.study_phase)
        }
        if (result['data-filter'] === "study") {
            filter.study_type = result.value;
            console.log(" filter.study_type ",  filter.study_type)

        }
        if (result['data-filter'] === "search") {
            filter.combination = result.value;

        }
        console.log("@ filter ", filter);
        if (filter.study_phase === "" && filter.study_type === "" && filter.combination === "") {

            if (selectStudiesArray.length === 0){
                filterhandleArray = recommended_data;
                console.log("#filterhandleArray ", filterhandleArray);
            }
            else {
                let tempstudy_code = selectStudiesArray.map(it => it.study_code);
                let newFilterArray = combiFilterArray.filter(item => item.study_code != tempstudy_code);
                console.log("#selectStudiesArray ", selectStudiesArray);
                console.log("#combiFilterArray ", combiFilterArray);
                console.log("#newFilterArray ", newFilterArray);
                setSRCurrentArray(newFilterArray);
            }
        }

        let thisList = filterhandleArray.filter(function (item) {
            console.log("! filterhandleArray ", filterhandleArray, item, filter)
            for (var key in filter) {
                console.log("! key ", key)
                if (filter[key] !== "") {
                    if (item[key] === undefined || item[key] !== filter[key]) {
                        if ((key === "combination") && item[key].toLowerCase().indexOf(filter[key].toLowerCase()) > -1) {
                            return true;
                        } else {
                            return false;
                        }
                    }
                }
            }
            return true;
        });
        console.log("thisList: ", thisList);
        setSRCurrentArray(thisList);
        setFilteredArray(thisList);

    }

    //for Study Recommendation
    let SRpanels = SRCurrentArray.map((data, index) => ({
        key: `panel-${index}`,
        title: {
            content:
                (<div style={{ marginTop: "-35px", marginLeft: "21px", paddingTop: "5px" }}>
                    <Grid padded>
                        <Grid.Row>
                            <Grid.Column width={3}>
                                <SRHeadingOne>{data.study_code}</SRHeadingOne>
                            </Grid.Column>
                            <Grid.Column width={5}>
                                <SRHeadingThree><div><StyledBackground>{data.rank}</StyledBackground> &nbsp; {data.similarity}% &nbsp;  | &nbsp; Source :  &nbsp; {data.study_state} &nbsp; </div></SRHeadingThree>
                            </Grid.Column>
                        </Grid.Row>
                        <Grid.Row style={{ marginTop: '-3%' }}>
                            <Grid.Column width={4}>
                                <Grid.Row><SRHeadingTwo>Indication</SRHeadingTwo></Grid.Row>
                                <Grid.Row><SRHeadingDesc>{data.study_indication}</SRHeadingDesc></Grid.Row>
                            </Grid.Column>
                            <Grid.Column width={5}>
                                <Grid.Row><SRHeadingTwo>Study Type</SRHeadingTwo></Grid.Row>
                                <Grid.Row><SRHeadingDesc>{data.interventional_study === true ?
                                    'Interventional Study ' : 'Non-Interventional Study '}
                                    {data.pediatric_study === true ? 'Pediatric Study ' : ""}
                                    {data.healthy_volunteer === true ? 'Healthy Volunteer Study ' : ""}

                                </SRHeadingDesc></Grid.Row>
                            </Grid.Column>
                            <Grid.Column width={3}>
                                <Grid.Row><SRHeadingTwo>Study Status</SRHeadingTwo></Grid.Row>
                                <Grid.Row><SRHeadingDesc>{data.study_status}</SRHeadingDesc></Grid.Row>
                            </Grid.Column>
                            <Grid.Column width={3}>
                                <Grid.Row><SRHeadingTwo>Study Phase</SRHeadingTwo></Grid.Row>
                                <Grid.Row><SRHeadingDesc>Phase {data.study_phase}</SRHeadingDesc></Grid.Row>
                            </Grid.Column>
                            <Grid.Column width={1} floated='right' style={{ marginRight: "-20px" }}>
                                <StyledAddIcon name='add' size='small' circular onClick={() => handleAdd(data, index)} />
                            </Grid.Column>
                        </Grid.Row>
                    </Grid>
                </div>),
        },
        content: {
            content: (
                <Grid  >
                    <Grid.Row columns={3} style={{ marginLeft: '35px' }}>
                        <Grid.Column width={7}>
                            <Grid.Row><SRHeadingTwo>Title</SRHeadingTwo></Grid.Row>
                            <Grid.Row><SRHeadingDesc>{data.title}</SRHeadingDesc></Grid.Row>
                        </Grid.Column>
                        <Grid.Column width={4} floated='right' style={{ display: "flex", justifyContent: "space-evenly", marginLeft: "35px" }}>
                            <Grid.Row>
                                <Grid.Row><SRHeadingTwo>FPFV</SRHeadingTwo></Grid.Row>
                                <Grid.Row><SRHeadingDesc>{data.planned_fpfv}</SRHeadingDesc></Grid.Row>
                            </Grid.Row>
                        </Grid.Column>
                        <Grid.Column width={4}>
                            <Grid.Row>
                                <Grid.Row><SRHeadingTwo>Lock</SRHeadingTwo></Grid.Row>
                                <Grid.Row><SRHeadingDesc>{data.lock_date}</SRHeadingDesc></Grid.Row>
                            </Grid.Row>
                        </Grid.Column>
                    </Grid.Row>
                </Grid>
            ),
        },
    }));
    //for Selected Studies
    let SSpanels = selectStudiesArray.map((data, index) => ({
        key: `panel-${index}`,
        title: {
            content:
                (<div style={{ marginTop: "-35px", marginLeft: "21px", paddingTop: "5px" }}>
                    <Grid padded>
                        <Grid.Row>
                            <Grid.Column width={3}>
                                <SRHeadingOne>{data.study_code}</SRHeadingOne>
                            </Grid.Column>
                            <Grid.Column width={5}>
                            <SRHeadingThree><div><StyledBackground>{data.rank}</StyledBackground> &nbsp; {data.similarity}% &nbsp;  | &nbsp; Source :  &nbsp; {data.study_state} &nbsp; </div></SRHeadingThree>
                            </Grid.Column>
                        </Grid.Row>
                        <Grid.Row style={{ marginTop: '-3%' }}>
                            <Grid.Column width={4}>
                                <Grid.Row><SRHeadingTwo>Indication</SRHeadingTwo></Grid.Row>
                                <Grid.Row><SRHeadingDesc>{data.study_indication}</SRHeadingDesc></Grid.Row>
                            </Grid.Column>
                            <Grid.Column width={5}>
                                <Grid.Row><SRHeadingTwo>Study Type</SRHeadingTwo></Grid.Row>
                                <Grid.Row><SRHeadingDesc>{data.interventional_study === true ?
                                    'Interventional Study ' : 'Non-Interventional Study '}
                                    {data.pediatric_study === true ? 'Pediatric Study ' : ""}
                                    {data.healthy_volunteer === true ? 'Healthy Volunteer Study ' : ""}

                                </SRHeadingDesc></Grid.Row>
                            </Grid.Column>
                            <Grid.Column width={3}>
                                <Grid.Row><SRHeadingTwo>Study Status</SRHeadingTwo></Grid.Row>
                                <Grid.Row><SRHeadingDesc>{data.study_status}</SRHeadingDesc></Grid.Row>
                            </Grid.Column>
                            <Grid.Column width={3}>
                                <Grid.Row><SRHeadingTwo>Study Phase</SRHeadingTwo></Grid.Row>
                                <Grid.Row><SRHeadingDesc>Phase {data.study_phase}</SRHeadingDesc></Grid.Row>
                            </Grid.Column>
                            <Grid.Column width={1} floated='right' style={{ marginRight: "-20px" }}>
                                <StyledAddIcon name='minus' size='small' circular onClick={() => handleRemove(data, index)} />
                            </Grid.Column>
                        </Grid.Row>
                    </Grid>
                </div>),
        },
        content: {
            content: (
                <Grid  >
                    <Grid.Row columns={3} style={{ marginLeft: '35px' }}>
                        <Grid.Column width={7}>
                            <Grid.Row><SRHeadingTwo>Title</SRHeadingTwo></Grid.Row>
                            <Grid.Row><SRHeadingDesc>{data.title}</SRHeadingDesc></Grid.Row>
                        </Grid.Column>
                        <Grid.Column width={4} floated='right' style={{ display: "flex", justifyContent: "space-evenly", marginLeft: "35px" }}>
                            <Grid.Row>
                                <Grid.Row><SRHeadingTwo>FPFV</SRHeadingTwo></Grid.Row>
                                <Grid.Row><SRHeadingDesc>{data.planned_fpfv}</SRHeadingDesc></Grid.Row>
                            </Grid.Row>
                        </Grid.Column>
                        <Grid.Column width={4}>
                            <Grid.Row>
                                <Grid.Row><SRHeadingTwo>Lock</SRHeadingTwo></Grid.Row>
                                <Grid.Row><SRHeadingDesc>{data.lock_date}</SRHeadingDesc></Grid.Row>
                            </Grid.Row>
                        </Grid.Column>
                    </Grid.Row>
                </Grid>
            ),
        },
    }));

    return (
        <div style={{ width: '106%' }}>
            <Card fluid style={{ borderRadius: "0px", padding: "30px" }}>
                <Card.Content style={{padding: "0px"}}>
                    <Grid.Row ><b>Selected Studies</b></Grid.Row><br />
                    {selectStudiesArray == 0 ?
                        <Grid.Row >
                            There are no selected studies. Please select studies from the below list.</Grid.Row>
                        : null}
                    <br />
                    {selectStudiesArray.length > 0 &&
                        <Accordion styled fluid exclusive={false} panels={SSpanels} style={{ borderRadius: "0px" }} />
                    }
                </Card.Content>
            </Card>

            <Card fluid style={{ borderRadius: "0px", padding: "30px" }}>
                <Card.Content style={{padding: "0px"}}>
                    <Grid>
                        <Grid.Row >
                            <Grid.Column width={5}>
                                <b>DA12861 - Study Recommendations</b>
                            </Grid.Column>
                            <Grid.Column width={3} style={{ display: "flex", justifyContent: "space-evenly" }}>
                                {filteredArray.length === 0 ?
                                    <span>Showing {SRCurrentArray.length} of {recommended_data.length} results</span>
                                    :
                                    <span>Showing {filteredArray.length} of {filteredArray.length} results</span>
                                }
                            </Grid.Column>
                            <Grid.Column width={8} style={{ display: 'flex', justifyContent: 'flex-end' }}>
                                <Grid.Column width={2} style={{ paddingRight: '2%' }}>
                                    <StyledSearch><StyledDropdown data-filter="study" clearable placeholder='Study type' fluid selection options={studyTypeData} onChange={handleFilter} /></StyledSearch>
                                </Grid.Column>
                                <Grid.Column width={2} style={{ paddingRight: '2%' }}>
                                    <StyledSearch><StyledDropdown data-filter="phase" style={{ width: '80px' }} clearable placeholder='Phase' fluid selection options={phaseData} onChange={handleFilter} /></StyledSearch>
                                </Grid.Column>
                                <Grid.Column width={4}>
                                    <StyledSearch><Search data-filter="search" showNoResults={false} placeholder='Search C-ID' onSearchChange={handleFilter} /></StyledSearch>
                                </Grid.Column>
                            </Grid.Column>
                        </Grid.Row>
                    </Grid>
                    <br />
                    {SRCurrentArray.length > 0 &&
                        <Accordion styled fluid exclusive={false} panels={SRpanels} style={{ borderRadius: "0px" }} />
                    }
                    <Grid.Row style={{ float: "right", display: "flex", marginTop: "2%" }}>
                        <Grid.Column style={{ marginTop: "5%", paddingRight: "20px" }}>{filteredArray.length === 0 ?
                            <span>Showing {SRCurrentArray.length} of {data.length} results</span>
                            :
                            <span>Showing {filteredArray.length} of {filteredArray.length} results</span>
                        }</Grid.Column>
                        <Grid.Column>
                            {console.log("filteredArray.length ", filteredArray.length, selectStudiesArray.length)}
                            {SRCurrentArray && filteredArray.length === 0 && selectStudiesArray.length === 0 ?
                                <StyledPagination onPageChange={paginate} totalPages={Math.ceil(data.length / dataPerPage)}

                                    firstItem={null}
                                    lastItem={null}
                                    prevItem={{ content: <Icon name='angle left' />, icon: true }}
                                    nextItem={{ content: <Icon name='angle right' />, icon: true }}

                                    boundaryRange={2}
                                    defaultactivePage={1} siblingRange={2}
                                />
                                :
                                ""
                            }
                            {(filteredArray.length !== 0) && selectStudiesArray.length === 0 ?
                                <StyledPagination onPageChange={paginate} totalPages={Math.ceil(filteredArray.length / dataPerPage)}

                                    firstItem={null}
                                    lastItem={null}
                                    prevItem={{ content: <Icon name='angle left' />, icon: true }}
                                    nextItem={{ content: <Icon name='angle right' />, icon: true }}

                                    boundaryRange={2}
                                    defaultactivePage={1} siblingRange={2}
                                />
                                :
                                ""
                            }

                            {(filteredArray.length !== 0) && selectStudiesArray.length !== 0 ?
                                <StyledPagination onPageChange={paginate} totalPages={Math.ceil(filteredArray.length / dataPerPage)}

                                    firstItem={null}
                                    lastItem={null}
                                    prevItem={{ content: <Icon name='angle left' />, icon: true }}
                                    nextItem={{ content: <Icon name='angle right' />, icon: true }}

                                    boundaryRange={2}
                                    defaultactivePage={1} siblingRange={2}
                                />
                                :
                                ""
                            }
                        </Grid.Column>
                    </Grid.Row>
                </Card.Content>
            </Card>
        </div>
    )
}

export { StudyRecomm };