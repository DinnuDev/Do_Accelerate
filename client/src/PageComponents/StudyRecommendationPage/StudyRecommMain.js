import React, { useState, useEffect } from 'react';
import styled from 'styled-components';

// import SRData from '../../Store/studyRecommendationData';
import StudyRecommPost from './StudyRecommPost'
import StudyRecommPaginate from './StudyRecommPaginate'
//import Search from './Search'
import { Card, Icon, Grid, Accordion, Pagination, Dropdown, Search } from 'semantic-ui-react';
import SelectedStudies from './SelectedStudies'
import { getStudyRecommendation, getStudyRecommendationUpdated } from '../../Services/StudyRecommendationServices';
import { ComponentTitle } from '../../Components/Typography/Typography'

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

const H1 = styled.h1`
  /* width: 61.5px;
  height: 17.5px; */
  font-family: Segoe UI Regular;
  font-size: 1.45rem;
  font-weight: 600;
  font-stretch: normal;
  font-style: normal;
  // line-height: 0.46;
  letter-spacing: normal;
  text-align: left;
  color: #000000;
  margin: 0px -2% 1% 0px;
  padding: 0% 0% 0% 2%;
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
            border: 1px solid #acacac;
            color: #0460a9;
            border-radius:1px solid #acacac;
         }
     &.ui.fluid.selection.dropdown{
            word-break: break-word;
            border: 1px solid #acacac;
             min-height: 0;
             min-width: max-content;
             margin-right:5px;
             height: 28px;
             line-height: 1px;
             width:11.2em;
             color:black;
         }
     &.ui.fluid.dropdown>.dropdown.icon{
             top: 4px;
             color: #acacac
    }
    &.ui.selection.active.dropdown .menu{
        border: 1px solid #acacac;
        //min-width: max-content;
    }
    
`;

const StyledSearch = styled.div`
    &{
        margin-right: 0px;
    }
    .ui.search .prompt {
        border: 1px solid #acacac;
        height: 28px;
    }
    i.icon{
        color: #acacac;
        opacity: 0;
    }
    .ui.search .prompt {
        width: 160px;
    }
`;


function StudyRecommMain({role,studyCodeData,SRData,metaStudy,SSPreferedData}){
    //console.log("study main",studyCodeData.study_code)
       // var studyCodeData = { "study_code": "CRTH258A2303" };
    var preferred_study_data = {
        "doc_types": "preferred_studies",
        "study_code":studyCodeData.study_code,
        "preferred_study_code": [],
        "id": "",
        "_rid": "",
        "_self": "",
        "_etag": "",
        "_attachments": "attachments/",
        "_ts": 1591264688
    };
   // console.log("preferred_study_data",preferred_study_data)
    const [metaStudyArray, setMetaStudyArray] = useState([metaStudy]);
    const [SRCurrentArray, setSRCurrentArray] = useState(SRData);
    const [recommended_data, setRecommendedData] = useState(SRData);
    const [filteredArray, setFilteredArray] = useState([]);
    const [currentPage, setCurrentPage] = useState(1);
    const [postsPerPage] = useState(10);
    const [Searchitem,setSearchitem]=useState('')
    const [filterPhase, setFilterPhase] = useState('');
    const [filterkeys,setfilterkeys]=useState({"phase":"","studyType":"","combination":""})
    const [filtered,setfiltered]=useState([])
   // console.log(filtered)
    const combiFilterArray = SRData.map((item) => {
        item["combination"] = item.cid+" "+item.indication
        item["cid"] = item.cid
        return item;
        })
        var filter = {"phase":"","studyType":"","combination":""};
       //console.log(filterkeys["phase"])
  // console.log(filteredArray)
    const [selectStudiesArray, setSelectStudiesArray] = useState(SSPreferedData);
    let phaseDataArray = [... new Set(SRData.map(a => a.study_phase))];
   // console.log(phaseDataArray)
    let phaseData = phaseDataArray.sort().map(phase1 => {
        const phases = {};
        phases['text'] = phase1;
        phases['value'] = phase1;
        return phases;
    })
    phaseData=[{text:'',
value: ""},...phaseData]
    console.log("phaseData",phaseData)
  let studyTypeDataArray = ['',"Interventional Study","Non Interventional Study", "Healthy Volunteer Study","Pediatric Study"]

    let studyTypeData = studyTypeDataArray.sort().map(study => {
        const studies = {};
        studies['text'] = study;
        studies['value'] = study;
        return studies;
    })
 
    useEffect(() => {
      
        //console.log("USEEFFECT FILTEREDKEY",filterkeys)

            const combiFilterArray = recommended_data.map((item) => {
        let type = '';
       
        if(item.interventional_study === true){
            type = 'Interventional Study'
        }
        else type = 'Non Interventional Study'
        if(item.pediatric_study === true)
            type = 'Pediatric Study'
        if(item.healthy_volunteer === true)
            type = 'Healthy Volunteer Study'
        item["study_type"] = type

        //console.log("% item ", type)
        return item;
    })

    console.log("combiFilterArray ", combiFilterArray);
    
     //All filters are applied
        if(filterkeys["combination"]&&filterkeys["phase"]&&filterkeys["studyType"]){
          // console.log(".............")
           let filtered=recommended_data.filter((item)=>{
          
            if(item["study_phase"]==filterkeys["phase"]&&item["study_type"]==filterkeys["studyType"])
            {     
                //console.log(item)
                   let combination=item["study_code"]+" "+item["study_indication"]      
            return combination.toLowerCase().indexOf(filterkeys["combination"].toLowerCase()) > -1
            }
         })
                    // console.log("Filtered data",filtered)
            setSRCurrentArray(filtered) 
       
     }
        //No filter
      if(filterkeys["combination"]==""&&filterkeys["phase"]==""&&filterkeys["studyType"]==""){
        let filtered=recommended_data
        console.log(filtered)
        setSRCurrentArray(filtered)
        }
//         // combination of studyType and phase filter
        if(filterkeys["studyType"]&&filterkeys["phase"]&&!filterkeys["combination"]){
          let filtered=recommended_data.filter((item)=>{
                if(item["study_type"]==filterkeys["studyType"] &&item["study_phase"]==filterkeys["phase"]){                  
                    return item                            
                }
            })
           // console.log("Filtered data",filtered)
            setSRCurrentArray(filtered) 
        }
//         //combination of phase and combination
        if(!filterkeys["studyType"]&&filterkeys["phase"]&&filterkeys["combination"]){
      
         let filtered=recommended_data.filter((item)=>{
            if(item["study_phase"]==filterkeys["phase"])
            {
                let combination=item["study_code"]+" "+item["study_indication"]
      
            return combination.toLowerCase().indexOf(filterkeys["combination"].toLowerCase()) > -1
            }
         })
      //   console.log("Filtered data",filtered)
         setSRCurrentArray(filtered)
        }
//         //combination of studytype and combination filter
        if(filterkeys["studyType"]&&!filterkeys["phase"]&&filterkeys["combination"]){
           // console.log("3")
            let filtered=recommended_data.filter((item)=>{
                if(item["study_type"]==filterkeys["studyType"])
                {
                  let combination=item["study_code"]+" "+item["study_indication"]
      
            return combination.toLowerCase().indexOf(filterkeys["combination"].toLowerCase()) > -1
                }
             })
            // console.log("Filtered data",filtered)
             setSRCurrentArray(filtered)
        }
//         //filter for serach
        if(filterkeys["combination"]&&!filterkeys["studyType"]&&!filterkeys["phase"]){
            console.log("combination",filterkeys["combination"])
            let filtered=recommended_data.filter((item)=>{
           let combination=item["study_code"]+" "+item["study_indication"]
          
   
      
            return combination.toLowerCase().indexOf(filterkeys["combination"].toLowerCase()) > -1
            })
           // console.log("Filtered data",filtered)
            setSRCurrentArray(filtered)
        }
//         console.log(filterkeys["phase"])
//         //filter for phase
        if(filterkeys["phase"]&&!filterkeys["studyType"]&&!filterkeys["combination"]){
         let filtered=recommended_data.filter((item)=>{
        if(item["study_phase"]==filterkeys["phase"])
        {
            return item
        }
      })
     // console.log("filtered phase",filtered)
      setSRCurrentArray(filtered)
        }
//filter for studytype
        if(filterkeys["studyType"]&&!filterkeys["phase"]&&!filterkeys["combination"]){
        let filtered=recommended_data.filter((item)=>{               
               if(item["study_type"]==filterkeys["studyType"]){
                   return item
               }
        })
      // console.log("filtereddd",filtered)
        setSRCurrentArray(filtered)
        }
    
    }, [filterkeys,filteredArray,recommended_data]);


    const indexOfLastPost = currentPage * postsPerPage;
    const indexOfFirstPost = indexOfLastPost - postsPerPage;
    const currentPosts = SRCurrentArray.slice(indexOfFirstPost, indexOfLastPost);

    const paginate = pageNumber => 
    {
        setCurrentPage(pageNumber);
        var elmnt = document.getElementById("recList");
        elmnt.scrollIntoView(true);

        // myRef.scrollIntoView();

    }
    // console.log("handle add",SRCurrentArray)
      //console.log("handle add",recommended_data)
    const  handleAdd=(value, index)=>{
      
         
        //    let tempArrayCodes = tempArray.map(item => item.study_code);
        //     studyCodeData = tempArrayCodes;
        //     console.log(studyCodeData,"..................")
        //     getStudyRecommendation(studyCodeData);
    let newArray = [...selectStudiesArray];
    let newArrayCodes = newArray.map(item => item.study_code);
            preferred_study_data.preferred_study_code = [...newArrayCodes, value.study_code];
            preferred_study_data.id = metaStudyArray[0].id;
            preferred_study_data._rid = metaStudyArray[0]._rid;
            preferred_study_data._self = metaStudyArray[0]._self;
            preferred_study_data._etag = metaStudyArray[0]._etag;  
    getStudyRecommendationUpdated(preferred_study_data).then((res)=>{
     preferred_study_data._etag =  res.data.etag[0]['_etag'];
     metaStudyArray[0]._etag = res.data.etag[0]['_etag'];
    console.log("in study recomm main.js etag 1",preferred_study_data._etag, res.data.etag[0]['_etag']);
            
           setSelectStudiesArray([...newArray, value]);
             //let tempArray = SRCurrentArray.filter(item => item.study_code !== value.study_code);
             let tempArray = SRCurrentArray.map((item) => {
                 if(item.id=== value.id){
                  item["is_selected"]=true
                 }
                 return item
                });
            setSRCurrentArray(tempArray);
           //let tempArray1=recommended_data.filter(item => item.study_code !== value.study_code);
            let tempArray1=recommended_data.map((item) => {
                 if(item.id=== value.id){
                  item["is_selected"]=true
                 }
                 return item
                });
           setRecommendedData(tempArray1)
           //console.log(selectStudiesArray)
    });
    }

    const handleRemove=(value, index)=>{
     // console.log(".....",value)
    //   let x=recommended_data
    //   x.push(value)

    //   setRecommendedData([x])
     // setRecommendedData.push(value)
     // setRecommendedData([...value])
         let arrayOne = selectStudiesArray.filter(item => item.study_code !== value.study_code);
        

        let arrayOneCodes = arrayOne.map(item => item.study_code);
        preferred_study_data.preferred_study_code = arrayOneCodes;
        preferred_study_data.id = metaStudyArray[0].id;
        preferred_study_data._rid = metaStudyArray[0]._rid;
        preferred_study_data._self = metaStudyArray[0]._self;
        preferred_study_data._etag = metaStudyArray[0]._etag;
       // console.log("preferred_study_data ",  preferred_study_data);
        getStudyRecommendationUpdated(preferred_study_data).then((res)=>{
        preferred_study_data._etag =  res.data.etag[0]['_etag'];
        metaStudyArray[0]._etag = res.data.etag[0]['_etag'];
       console.log("in study recomm main.js etag 2",preferred_study_data._etag, res.data.etag[0]['_etag']);
            setSelectStudiesArray(arrayOne);
        });
        
        //   let arrayTwo = [...SRCurrentArray];
        //     arrayTwo.splice(0, 0, value);
         let arrayTwo=SRCurrentArray.map((item)=>{
             if(item.id===value.id){
                 item["is_selected"]=false
            }
            return item
        })
            setSRCurrentArray([...arrayTwo]);

            let arrayThree=recommended_data.map((item)=>{
             if(item.id===value.id){
                 item["is_selected"]=false
            }
            return item
        })
           // console.log("rank",value.rank)
            // arrayThree.splice(0,0,value)
            // arrayThree.sort((a,b)=>{
            //     return a.rank-b.rank
            // })
          setRecommendedData([...arrayThree])

    }
    var filterhandleArray = [];
    const handleFilter = (e, result) => {
if(result.value==null){
   // console.log("hiii")
}
setCurrentPage(1)
  console.log(filterkeys["phase"])
        if(result['data-filter'] === "phase"){
            filter.phase = result.value;
            setfilterkeys({...filterkeys,"phase":result.value})          
        }
        if(result['data-filter'] === "study"){
            filter.studyType = result.value;
            setfilterkeys({...filterkeys,"studyType":result.value})
            // console.log("filter.studyType ", filter.studyType)
        }
        if(result['data-filter'] === "search"){
            if(result.value.length>=2){
            filter.combination = result.value;
            setfilterkeys({...filterkeys,"combination":result.value})
            }else{
            filter.combination = '';
            setfilterkeys({...filterkeys,"combination":''})
            }
            

            
           // console.log("filter.combination ", filter.combination)
        }
    }
    const handlefilter=((e)=>{
     //console.log(e.target.value)
    setSearchitem(e.target.value)
     console.log(Searchitem)
     let filterdata=currentPosts.filter((dataa)=>{
        // console.log(dataa.cid)
        // console.log(dataa.cid.toLowerCase())
        // console.log(currentPosts)
 //return dataa.cid.toLowerCase().includes(currentPosts)
 
 //console.log(filterBy(e.target.value))
    })
   // console.log(filterdata)
 
    })

    const filterBy=(val)=>{
     var result=Object.keys(SRCurrentArray).reduce((r,e)=>{
        if (e.toLowerCase().indexOf(val) != -1) {
            r[e] = SRCurrentArray[e];
          }else{
            Object.keys(SRCurrentArray[e]).forEach(function(k) {
                if (k.toLowerCase().indexOf(val) != -1) {
                  var object = {}
                  object[k] = SRCurrentArray[e][k];
                  r[e] = object;
                }
              })
          }
          return r
     },{})
     return result
    }
 
  
  return(
   
<div>
   
    {/* <input onChange={handlefilter} type="text"></input> */}
    <Grid>
            <Grid.Row style={{marginBottom:"2em", display:"flex",marginLeft:"-2px"}}>
                <Grid.Column style={{width:'max-content'}}>
                  <H1>Study Recommendations</H1>
                </Grid.Column>
            </Grid.Row>
     </Grid>
    <SelectedStudies role={role} selectedpost={selectStudiesArray}  handleRemove={handleRemove}></SelectedStudies>
    <Card fluid style={{ borderRadius: "0px", padding: "30px",marginTop:'50px' }} >
                <Card.Content style={{padding: "0"}}>
                    <Grid>
                        <Grid.Row >
                            <Grid.Column width={5} >
                                <ComponentTitle>{studyCodeData.study_code} - Study Recommendations</ComponentTitle>
                            </Grid.Column>
                            <Grid.Column width={3} style={{ display: "flex", justifyContent: "space-evenly",fontFamily : "Segoe UI Regular" }}>
                                {  SRCurrentArray.length>0 &&filteredArray.length === 0 &&
                                    <span>Showing {currentPosts.length} of {SRCurrentArray.length}  results</span>
                                   
                                }
                            </Grid.Column>
                            <Grid.Column width={8} style={{ display: 'flex', justifyContent: 'flex-end' }}>
                                <Grid.Column width={2} style={{ paddingRight: '7px' }}>
                                    <StyledSearch><StyledDropdown data-filter="study" clearable placeholder='Study type' fluid selection options={studyTypeData} onChange={handleFilter} /></StyledSearch>
                                </Grid.Column>
                                <Grid.Column width={2} style={{ paddingRight: '7px' }}>
                                    <StyledSearch><StyledDropdown data-filter="phase"  clearable placeholder='Phase' fluid selection options={phaseData} onChange={handleFilter} /></StyledSearch>
                                </Grid.Column>
                                <Grid.Column width={4}>
                                    <StyledSearch><Search data-filter="search" showNoResults={false}  placeholder='Search' onSearchChange={handleFilter} /></StyledSearch>
                                </Grid.Column>
                            </Grid.Column>
                        </Grid.Row>
                        { SRCurrentArray.length>0 ?
                            <StudyRecommPost  role={role} posts={currentPosts} handleAdd={handleAdd} />: 
                               <Grid.Row >
                                 <Grid.Column width={16} textAlign="center">
                        <b>Study not found</b>
                      </Grid.Column>

                                
                        
                            </Grid.Row>
                            
                        }
                 
                  
                    
                    <Grid.Row >
                            
                            <Grid.Column width={16} style={{ display: 'flex', justifyContent: 'flex-end',fontFamily : "Segoe UI Regular" }}>
                          { filteredArray.length === 0 ?
                                    <span style={{lineHeight: '65px', padding: '0 20px' }}>Showing {currentPosts.length} of {SRCurrentArray.length} results</span>
                                    :
                                    <span style={{lineHeight: '65px', padding: '0 20px' }}>Showing {filteredArray.length} of {filteredArray.length} results</span>
                                }
                                <Grid.Column width={4}>
                                <StudyRecommPaginate  postsPerPage={postsPerPage} totalPosts={SRCurrentArray.length}  paginate={paginate}  activePage = {currentPage}  />   
                                </Grid.Column>
                            </Grid.Column>
                        </Grid.Row>
               
      
         </Grid>
                    </Card.Content>
                    </Card>

   
    {/* <StudyRecommPaginate
        postsPerPage={postsPerPage}
        totalPosts={SRCurrentArray.length}
        paginate={paginate}
      /> */}
</div>
  )
}

export {StudyRecommMain}
