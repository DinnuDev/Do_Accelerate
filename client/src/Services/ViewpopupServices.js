import axios from 'axios';

export async function getCartDetails(studyCode,cartID) {
    try{
        const res=await axios.post('/retrieve_data?clientId=default',{
           "study_code":studyCode,
           "doc_types": ["cart_items"],
           "filters":{
            "cart_type":"CRF",
            "id":[cartID],
            }
        })
        return res
    }
    catch (err){
        throw err
    }
}


export async function getCRFPreviewDetails(studyCode,oid,parentstudycode) {
    try{
        const res=await axios.post('/crfrecommendationpreview?clientId=default',{
       
           "form_oid":oid,
           "study_code":parentstudycode
        })
        return res
    }
    catch (err){
        throw err
    }
}