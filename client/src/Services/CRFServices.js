import axios from 'axios';


export async function getCRFDetails(studyCode,labels,filters=[],searchText="",pageNo) {
    let payload = {
        "study_code" : studyCode.toString(),
        "labels": labels,
    }
    if(filters && filters.length > 0) {
        payload["filters"] = filters
    } else {
        payload["filters"] = ""
    }
    payload["doc_types"] = "Forms"
    payload["searchText"] = searchText;
    payload["pageNo"] = pageNo;
    JSON.stringify(payload)
    try {
        const res = await axios.post('/crfrecommendation?clientId=default',{
                ...payload
        });
        return res;
    }
    catch (err) {
        throw err;
    }
}


export async function getCRFPreviewDetails(studyCode,formOID) {
    try {
        const res = await axios.post('/crfrecommendationpreview?clientId=default',{
                "study_code" : studyCode.toString(),
                "form_oid":formOID.toString()
        });
        return res;
    }
    catch (err) {
        throw err;
    }
}


export async function updateCRFRecommendations(selectedStudy) {
  try {
    const res = await axios.post("/update_data?clientId=default", {
      data: { ...selectedStudy }
    });
    return res;
  } catch (err) {
    throw err;
  }
}

export async function addCRFRecommendations(selectedStudy){
    let data={...selectedStudy}
    try{
      const res=await axios.post('/add_data?clientId=default',{
          data
      });
      return res;
    }
    catch (err){
         throw err;
    }
}

export async function getCRFSelectedScreens(studyCode,assessmentid){
 
    try{
        const res=await axios.post('/retrieve_data?clientId=default',{
           "study_code":studyCode,
          "doc_types":["cart_items"],
           "filters":{
        "cart_type": "CRF",
         "assessment_id": [assessmentid]
    }
        })

        console.log("response from getcrfselected data",res)
        return res
    }
    catch (err){
        throw err
    }
}

export async function deleteCRFSelectedScreens(studyCode,id){
    let data={
         "study_code":studyCode,
         "id":id
    }
    try{
        const res=await axios.post('/delete_data?clientId=default',{
          data
        })
        console.log("delete response ",res)

        return res
    }
    catch (err){

    }
}

export async function getCartCommentDetails(studyCode,cartID) {
    try{
        const res=await axios.post('/retrieve_data?clientId=default',{
           "study_code":studyCode,
           "doc_types": ["comments"],
           "filters":{
            "cart_item_id":[cartID],
            "comment_type": ["CRF","CRF_fields"]
            }
        })
        return res
    }
    catch (err){
        throw err
    }
}