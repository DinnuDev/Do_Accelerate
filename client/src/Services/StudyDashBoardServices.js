import { baseUrl } from '../Utils/UrlConfig';
import axios from 'axios';



export async function getStudyDetails(studyCode) {
    try {
        const res = await axios.post('/retrieve_data?clientId=default',{
            "study_code":studyCode.toString(),
            "doc_types":["study_details", "assessment_details","mapped_protocol","visit_details","assessment_schedule","users_listings","user_roles"]
        });
        return res;
    }
    catch (err) {
        throw err;
    }
}

export async function updateStudyDetails(study) {
    let data  ={};
    data ={...study};
    data["doc_types"]="study_details";
    JSON.stringify(data);
    try{
        const res = await axios.post('/update_data?clientId=default',{
            data
        });
        return res;
    } catch(err) {
        throw err;
    }
}

export async function updateVisit(visits) {
    let data ;
    if(visits.length > 0) {
        let visitsData  =[...visits];
        data = visitsData;
        JSON.stringify(data);
    } else {
        let visitData  ={...visits};
        data = visitData
        JSON.stringify(data);
    }
    try{
        const res = await axios.post('/update_data?clientId=default',{
            data
        });
        return res;
    } catch(err) {
        throw err;
    }
}

export async function addVisit(visit,study_code) {
    let data  ={};
    data ={...visit}
    data["doc_types"]="visit_details";
    data['study_code']=study_code.toString();
    JSON.stringify(data);
    try{
        const res = await axios.post('/add_data?clientId=default',{
            data
        });
        return res;
    } catch(err) {
        throw err;
    }
}



export async function addCrf(crfdata) {
    let data = {};
    data = {...crfdata}
    data["doc_types"] = "assessment_details";
    JSON.stringify(data);
    try {
        const res = await axios.post('/add_data?clientId=default',{
            data
    });
        return res;
    } catch(err) {
        throw err;
    }
}

export async function editCrf(crfdata) {
    let data = {};
    data = {...crfdata}
    //data["doc_types"] = "assessment_details";
    JSON.stringify(data);
    try {
        const res = await axios.post('/update_data?clientId=default',{
            data
    });
        return res;
    } catch(err) {
        throw err;
    }
}

export async function editCrfSort(crfdata) {
    let data = [];
    data = [...crfdata]
    //data["doc_types"] = "assessment_details";
    JSON.stringify(data);
    try {
        const res = await axios.post('/update_data?clientId=default',{
            data
    });
        return res;
    } catch(err) {
        throw err;
    }
}
export async function editAssessmentSchedule(assessments) {
    let data  =[];
    data = [...assessments];
    JSON.stringify(data);
    try{
        const res = await axios.post('/update_data?clientId=default',{
            data
        });
        return res;
    } catch(err) {
        throw err;
    }
}

export async function deleteVisit(visit) {
    let data = {};
    data = visit;
    JSON.stringify(data);
    try{
        const res = await axios.post('/delete_data?clientId=default',{
            data
        });
        return res;
    } catch(err) {
        throw err;
    }
}

export async function deleteCRF(crf) {
    let data = {};
    data = crf;
    JSON.stringify(data);
    try{
        const res = await axios.post('/delete_data?clientId=default',{
            data
        });
        return res;
    } catch(err) {
        throw err;
    }
}

export async function fetchCartLabel(studycode){
    try{
      const res=await axios.post('/cart_count?clientId=default',{
    "study_code":studycode
})
      return res;
    }catch(err){
        throw err
    }
}

export async function addlabel(labeldata){
     let data = {};
    data = {...labeldata}
    try{
     const res=await axios.post('/add_data?clientId=default',{
         data
     })
     return res;
    }
    catch(err){
        throw err
    }
}

export async function updatelabel(labledata){
      let data = {};
    data = {...labledata}
    try{
        const res=await axios.post('/update_data?clientId=default',{
         data
        })
        return res;
    }
    catch(err){
        throw err
    }
}

export async function getcartLabelsdata(studycode){
    try{
        const res=await axios.post('/retrieve_data?clientId=default',{
              "study_code":studycode,
              "doc_types":["cart_label"]
        })
        return res;
    }
     catch(err){
        throw err
    }
}

export async function validateAls(studycode){
    try{
        const res=await axios.post('/als_validation?clientId=default',{
            'study_code':studycode
        })
      return res;
    }
    catch(err){
        throw err
    }
    
}

export async function getUsersData(studycode){
    try{
        const res=await axios.post('/retrieve_data?clientId=default',{
              "study_code":studycode,
              "doc_types":["user_roles"]
        })
        return res;
    }
     catch(err){
        throw err
    }
}

export async function addUsersData(req){
    let data = {};
    data = {data: {...req}};
    try{
        const res=await axios.post('/add_data?clientId=default',data)
        return res;
    }
     catch(err){
        throw err
    }
}

export async function deleteUsersData(req){
    // let data = {};
    // data = {data: {...req}};
    try{
        const res=await axios.post('/delete_data?clientId=default',req)
        return res;
    }
     catch(err){
        throw err
    }
}

export async function getUserrole(studycode,user521id){
    try{
        const res=await axios.post('/retrieve_data?clientId=default',{
              "study_code":studycode,
              "doc_types":["user_roles"],
              "filters":{"user_521":user521id}

        })
        return res
    }
    catch(err){
        throw err
    }
}

export async function validateCart(studycode){
    try{
        const res=await axios.post('/cart_validation?clientId=default',{
            'study_code':studycode
        })
      return res;
    }
    catch(err){
        throw err
    }
    
}

export async function assessment_schedule_validation(studycode){
    try{
        const res=await axios.post('/assessmentschedulevalidation?clientId=default',{
            'study_code':studycode
        })
      return res;
    }
    catch(err){
        throw err
    }
    
}
export async function updateUserRole(userroledetails) {
    let data  ={};
    data ={...userroledetails};
    //data["doc_types"]="user_roles";
    JSON.stringify(data);
    try{
        const res = await axios.post('/update_data?clientId=default',{
            data
        });
        return res;
    } catch(err) {
        throw err;
    }
}

export async function getVersionUpdates(studycode){
    try{
        const res=await axios.post('/version_update?clientId=default',{
            'study_code':studycode.toString() // 'CLAG525B210S' // studycode.toString()
        })
      return res;
    }
    catch(err){
        throw err
    }
    
}

export async function updateAlsStudyDetails(study) {
    let data  ={};
    data ={...study};
    data["doc_types"]="als_upload";
    JSON.stringify(data);
    try{
        const res = await axios.post('/update_data?clientId=default',{
            data
        });
        return res;
    } catch(err) {
        throw err;
    }
}
