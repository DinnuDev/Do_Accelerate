import React, { useState, useEffect, useLayoutEffect } from 'react';
import styled from 'styled-components';
import { Card, Icon, Grid, Accordion, Pagination, Dropdown, Search } from 'semantic-ui-react';
import SRData from '../../Store/studyRecommendationData';
import { SRHeadingOne, SRHeadingDesc, SRHeadingTwo, SRHeadingThree } from '../../Components/Headings/headings';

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
        margin: 2px;
        border-radius: 0;
        padding: 3px 15px;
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

const StyledAccordion = styled(Accordion)`
    &.ui.accordion .title:not(.ui){
        border: 1px solid #D4D4D5;
        //border-bottom: none;
        margin: 1px 0 20px 0;
        padding: 10px;
       
    }
    &.ui.accordion .title:not(.ui)::selection:active{
        border: 1px solid #D4D4D5;
        border-bottom: none;
        margin: 1px 0 20px 0;
        padding: 10px;
    }
    &.ui.accordion .active.content{
        border: 1px solid #D4D4D5;
        margin: 1px 0 40px 0;
        border-top: none;
        margin-top: -20px;
    }
    &.ui.accordion .title~.content{
        //border-bottom: none;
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
/*
Function name: StudyRecomm()
Author: SURBHI N
Last Updated: 26.05.2020
Description: FUNCTIONAL COMPONENT FOR STUDY RECOMMENDATION PAGE
Parameters: -
*/

function StudyRecomm() {
    // const [currentPagee, setCurrentPage] = useState(1);
    // const [postsPerPage] = useState(10);
    const [SRCurrentArray, setSRCurrentArray] = useState(SRData);
    const [filteredArray, setFilteredArray] = useState([]);
    const combiFilterArray = SRData.map((item) => {
        item["combination"] = item.cid+" "+item.indication
        item["cid"] = item.cid
        return item;
        })
    var filter = {"phase":"","studyType":"","combination":""};
    const [filterPhase, setFilterPhase] = useState('');
    const [filterStudy, setFilterStudy] = useState({});
    const [filterCombi, setFilterCombi] = useState([]);
    //for pagination
    const dataPerPage = 10;
    var currentPage = 1;
    //for Selected Studies
    const [selectStudiesArray, setSelectStudiesArray] = useState([]);
    let phaseDataArray = [... new Set(SRData.map(a => a.phase))];
    let phaseData = phaseDataArray.sort().map(phase1 => {
        const phases = {};
        phases['text'] = phase1;
        phases['value'] = phase1;
        return phases;
    })
    let studyTypeDataArray = [... new Set(SRData.map(a => a.studyType))];
    console.log("studyTypeDataArray ", studyTypeDataArray)
    let studyTypeData = studyTypeDataArray.sort().map(study => {
        const studies = {};
        studies['text'] = study;
        studies['value'] = study;
        return studies;
    })
    //for study recomm
    const handleAdd = (value, index) => {
        if (value !== "") {
            let tempArray = SRCurrentArray.filter(item => item.cid !== value.cid);
            setSRCurrentArray(tempArray);
            let newArray = [...selectStudiesArray];
            setSelectStudiesArray([...newArray, value]);
            console.log(selectStudiesArray)
        }
    }
    //for selected studies
    const handleRemove = (value, index) => {
        let arrayOne = selectStudiesArray.filter(item => item.cid !== value.cid);
        setSelectStudiesArray(arrayOne);
        if(filteredArray.length === 0){
            let arrayTwo = [...SRCurrentArray];
            arrayTwo.splice(0, 0, value);
            setSRCurrentArray([...arrayTwo]);
        }
        else{
            let arrayThree = [...filteredArray];
            arrayThree.splice(0, 0, value);
            setSRCurrentArray([...arrayThree]);
        }
    }
    //for pagination
    useEffect((e, pageInfo) => {
        //paginate(e, pageInfo);
        console.log("USEEFFECT sr currencr array",SRCurrentArray)
      
        //console.log(pagginationnumber)
    }, [SRCurrentArray]);
  
 
    console.log(setSRCurrentArray)
    useLayoutEffect((e, pageInfo) => {
        console.log("layout",pageInfo)
   paginate(e, pageInfo);
 
    }, [], [SRCurrentArray]);
    
    let pagginationnumber=null

    var currentPost = [];
    var filterhandleArray = [];
 
    const paginate = (e, pageInfo) => {
        console.log("Pageinfo",pageInfo)
        if (pageInfo) {
            console.log("if",pageInfo)
            const activePg = pageInfo.activePage;
            if (activePg !== currentPage) {
                currentPage = activePg;
            }
        }
        var slicedData = [];
        console.log("!filteredArray.length ", filteredArray, filteredArray.length)
        if(filteredArray.length === 0){
            slicedData = [...SRData];
        }
        else{
            slicedData = [...filteredArray];
        }
        console.log("! currentPage ", currentPage, dataPerPage)
        // slicedData = [...SRData];
      
        const indexOfLastPost = (currentPage) * dataPerPage;
        const indexOfFirstPost = indexOfLastPost - dataPerPage;
        currentPost = slicedData.slice(indexOfFirstPost, indexOfLastPost);
        
        console.log("paggination")
        setSRCurrentArray(currentPost);
        
    }
    //filter and search
    const handleFilter = (e, result) => {
       
        if(selectStudiesArray.length !== 0){
            let tempCID =  selectStudiesArray.map(it => it.cid);
            filterhandleArray = combiFilterArray.filter(item => item.cid != tempCID)
            setSRCurrentArray(filterhandleArray);
        }
        else {
            if(filteredArray.length === 0){
            filterhandleArray = combiFilterArray;
            setSRCurrentArray(filterhandleArray)
            }
            else{
                filterhandleArray = SRCurrentArray;
            }
        }
        // if(result['data-filter'] === "study" || result['data-filter'] === "phase"){
        //     filter.phase = result.value;
        //     console.log("** filter ", filter);
        // }
        if(result['data-filter'] === "phase"){
            filter.phase = result.value;
            setFilterPhase(result.value);
            console.log("filterPhase ", filterPhase)
            console.log("filter.phase ", filter.phase)
        }
        if(result['data-filter'] === "study"){
            filter.studyType = result.value;
            console.log("filter.studyType ", filter.studyType)
        }
        if(result['data-filter'] === "search"){
            filter.combination = result.value;
            console.log("filter.combination ", filter.combination)
        }
       
        console.log("@ filter ", filter);
        if(filter.phase === "" && filter.studyType === "" && filter.combination === ""){
        // if(filterCombi.length === 0 && filterPhase.length === 0 && filterStudy.length === 0){
            if(selectStudiesArray.length === 0)
                filterhandleArray = SRData;
            else{
                let tempCID =  selectStudiesArray.map(it => it.cid);
                let newFilterArray = combiFilterArray.filter(item => item.cid != tempCID)
                setSRCurrentArray(newFilterArray);
            }
        }
        
        let thisList = filterhandleArray.filter(function (item) {
            for (var key in filter) {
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
        console.log("length",thisList.length)
        
        setFilteredArray(thisList);
        if(thisList.length>9){
        setSRCurrentArray(thisList)
        }
        else{
            setSRCurrentArray(thisList)
        }
        
        // var slicedData = [];
        // slicedData = [...thisList];
    //     const indexOfLastPost = (1) * dataPerPage;
    //     const indexOfFirstPost = indexOfLastPost - dataPerPage;
    // currentPost = slicedData.slice(indexOfFirstPost, indexOfLastPost);
    // setSRCurrentArray(currentPost);
  //paginate(e, undefined);


    }

    //for Study Recommendation
    let SRpanels = SRCurrentArray.map((data, index) => (        
        {
       
        key: `panel-${index}`,
        title: {
            content:
                (<div style={{ marginTop: "-35px", marginLeft: "21px", paddingTop: "5px" }}>
                    <Grid padded>
              
                        {/* {console.log("srpannel",SRCurrentArray)} */}
                        <Grid.Row>
                            <Grid.Column width={3}>
                                <SRHeadingOne>{data.cid}</SRHeadingOne>
                            </Grid.Column>
                            <Grid.Column width={4}>
                                <SRHeadingThree>{data.phase} &nbsp; | &nbsp; {data.impactList} &nbsp; | &nbsp; Score</SRHeadingThree>
                            </Grid.Column>
                            <Grid.Column width={4}>
                                <Grid.Row><SRHeadingTwo>Indication</SRHeadingTwo></Grid.Row>
                                <Grid.Row><SRHeadingDesc>{data.indication}</SRHeadingDesc></Grid.Row>
                            </Grid.Column>
                            <Grid.Column width={3}>
                                <Grid.Row><SRHeadingTwo>Study type</SRHeadingTwo></Grid.Row>
                                <Grid.Row><SRHeadingDesc>{data.studyType}</SRHeadingDesc></Grid.Row>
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
                    <Grid.Row columns={3} style={{ marginLeft: '20px' }}>
                        <Grid.Column width={7}>
                            <Grid.Row><SRHeadingTwo>Title</SRHeadingTwo></Grid.Row>
                            <Grid.Row><SRHeadingDesc>{data.title}</SRHeadingDesc></Grid.Row>
                        </Grid.Column>
                        <Grid.Column width={4}>
                            <Grid.Row>
                                <Grid.Row><SRHeadingTwo>FPFV</SRHeadingTwo></Grid.Row>
                                <Grid.Row><SRHeadingDesc>{data.fpfv}</SRHeadingDesc></Grid.Row>
                            </Grid.Row>
                        </Grid.Column>
                        <Grid.Column width={4}>
                            <Grid.Row>
                                <Grid.Row><SRHeadingTwo>Lock</SRHeadingTwo></Grid.Row>
                                <Grid.Row><SRHeadingDesc>{data.lplv}</SRHeadingDesc></Grid.Row>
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
            content: (<div style={{ marginTop: "-35px", marginLeft: "21px", paddingTop: "5px" }}>
                <Grid padded>
                    
                    <Grid.Row>
                        <Grid.Column width={3}>
                            <SRHeadingOne>{data.cid}</SRHeadingOne>
                        </Grid.Column>
                        <Grid.Column width={4}>
                            <SRHeadingThree>{data.phase} &nbsp; | &nbsp; {data.impactList} &nbsp; | &nbsp; Score</SRHeadingThree>
                        </Grid.Column>
                        <Grid.Column width={4}>
                            <Grid.Row><SRHeadingTwo data-filter="indication">Indication</SRHeadingTwo></Grid.Row>
                            <Grid.Row><SRHeadingDesc>{data.indication}</SRHeadingDesc></Grid.Row>
                        </Grid.Column>
                        <Grid.Column width={3}>
                            <Grid.Row><SRHeadingTwo>Study type</SRHeadingTwo></Grid.Row>
                            <Grid.Row><SRHeadingDesc>{data.studyType}</SRHeadingDesc></Grid.Row>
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
                    <Grid.Row style={{ marginLeft: '20px' }}>
                        <Grid.Column width={7}>
                            <Grid.Row><SRHeadingTwo>Title</SRHeadingTwo></Grid.Row>
                            <Grid.Row><SRHeadingDesc>{data.title}</SRHeadingDesc></Grid.Row>
                        </Grid.Column>
                        <Grid.Column width={4}>
                            <Grid.Row>
                                <Grid.Row><SRHeadingTwo>FPFV</SRHeadingTwo></Grid.Row>
                                <Grid.Row><SRHeadingDesc>{data.fpfv}</SRHeadingDesc></Grid.Row>
                            </Grid.Row>
                        </Grid.Column>
                        <Grid.Column width={4}>
                            <Grid.Row>
                                <Grid.Row><SRHeadingTwo>Lock</SRHeadingTwo></Grid.Row>
                                <Grid.Row><SRHeadingDesc>{data.lplv}</SRHeadingDesc></Grid.Row>
                            </Grid.Row>
                        </Grid.Column>
                    </Grid.Row>
                </Grid>
            ),
        },
    }));

    return (
        <div style={{ width: '100%' }}>
            <Card fluid style={{ borderRadius: "0px", padding: "1%" }}>
                <Card.Content>
                    <Grid.Row ><b>Selected Studies</b></Grid.Row><br />
                    {selectStudiesArray == 0 ?
                        <Grid.Row >
                            There are no selected studies. Please select studies from the below list.</Grid.Row>
                        : null}
                    <br />
               
                    {selectStudiesArray.length > 0 &&
                        <StyledAccordion fluid exclusive={false} panels={SSpanels} />
                    }
                </Card.Content>
            </Card>

            <Card fluid style={{ borderRadius: "0px", padding: "1%" }}>
                <Card.Content>
                    <Grid>
                        <Grid.Row >
                            <Grid.Column width={5}>
                                <b>DA12861 - Study Recommendations</b>
                            </Grid.Column>
                            <Grid.Column width={3} style={{ display: "flex", justifyContent: "space-evenly"}}>
                                { filteredArray.length === 0 ?
                                    <span>Showing {SRCurrentArray.length} of {SRData.length} results</span>
                                    :
                                    <span>Showing {filteredArray.length} of {filteredArray.length} results</span>
                                }
                            </Grid.Column>
                            <Grid.Column width={8} style={{ display: 'flex', justifyContent: 'flex-end' }}>
                                <Grid.Column width={2} style={{ paddingRight: '2%' }}>
                                    <StyledSearch><StyledDropdown data-filter="study" clearable placeholder='Study type' fluid selection options={studyTypeData} onChange={handleFilter} /></StyledSearch>
                                </Grid.Column>
                                <Grid.Column width={2} style={{ paddingRight: '2%' }}>
                                    <StyledSearch><StyledDropdown data-filter="phase" style={{width: '80px'}} clearable placeholder='Phase' fluid selection options={phaseData} onChange={handleFilter} /></StyledSearch>
                                </Grid.Column>
                                <Grid.Column width={4}>
                                    <StyledSearch><Search data-filter="search" showNoResults={false}  placeholder='Search C-ID' onSearchChange={handleFilter} /></StyledSearch>
                                </Grid.Column>
                            </Grid.Column>
                        </Grid.Row>
                    </Grid>
                    <br />
                    {/* {console.log('sr',SRCurrentArray)}
                    {
                        SRCurrentArray.length>10?<h1>hi</h1>: <StyledAccordion  fluid exclusive={false} panels={SRpanels} />
                    } */}
            
                    {SRCurrentArray.length > 0 &&
                        <StyledAccordion  fluid exclusive={false} panels={SRpanels} />
                    }
            
    
           
                    <Grid.Row style={{float: "right", display: "flex", marginTop: "2%"}}>
                    <Grid.Column style={{marginTop: "5%", paddingRight: "20px"}}>{ filteredArray.length === 0 ?
                                    <span>Showing {SRCurrentArray.length} of {SRData.length} results</span>
                                    :
                                    <span>Showing {filteredArray.length} of {filteredArray.length} results</span>
                    }</Grid.Column>
                    <Grid.Column>
                        {console.log("filteredArray.length ", filteredArray.length, selectStudiesArray.length)}
                        {SRCurrentArray && filteredArray.length === 0 && selectStudiesArray.length === 0  ? 
                        <StyledPagination  onPageChange={paginate} totalPages={Math.ceil(SRData.length / dataPerPage )}  
                        ellipsisItem={null}
                        firstItem={ null }
                        lastItem={ null }
                        prevItem={{ content: <Icon name='angle left' />, icon: true }}
                        nextItem={{ content: <Icon name='angle right' />, icon: true }} 
                        
                       
                        defaultactivePage={1} 
                        />
                        :
                        ""
                        }
                        { (filteredArray.length !== 0) && selectStudiesArray.length === 0  ? 
                        <StyledPagination  onPageChange={paginate} totalPages={Math.ceil(filteredArray.length / dataPerPage )}  
                        
                        firstItem={ null }
                        lastItem={ null }
                        prevItem={{ content: <Icon name='angle left' />, icon: true }}
                        nextItem={{ content: <Icon name='angle right' />, icon: true }} 
                        
                        boundaryRange= {2}
                        defaultactivePage={1} siblingRange= {2}
                        />
                        :
                        ""
                        }
                        
                        {(filteredArray.length !== 0) && selectStudiesArray.length !== 0  ? 
                        <StyledPagination  onPageChange={paginate} totalPages={Math.ceil(filteredArray.length / dataPerPage )}  
                        
                        firstItem={ null }
                        lastItem={ null }
                        prevItem={{ content: <Icon name='angle left' />, icon: true }}
                        nextItem={{ content: <Icon name='angle right' />, icon: true }} 
                        
                        boundaryRange= {2}
                        defaultactivePage={1} siblingRange= {2}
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