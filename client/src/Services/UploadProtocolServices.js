import axios from 'axios';
// import ENV from "../config";
// import EnvVariable from "../appSettings.json"
import envVariable from '../appSettings.json'
import Environment from "../config";

export async function getProtocolDetails(file,user521_id,displayname,designation,userrole) {
    try {
        const res = await axios.post('/ProtocolExtractor?clientId=default',{
            "blob_name" : file,
            "user_521" : user521_id,
             "user_designation" : designation,
             "user_role": userrole,
             "user_displayname":displayname

        });
        return res;
    }
    catch (err) {
        throw err;
    }
}

export async function updateProtocolVersioning(file,user521_id,studyCode){
    try {
       const res = await axios.post('/protocol_versioning?clientId=default',{
         "blob_name":file,
         "study_code":studyCode,
         "user_521" : user521_id
       })
       return res;
    }
    catch (err){
        throw err;
    }
}

export async function getSASToken() {
   
    try {
       
        const res = await axios.post('/sas_token?clientId=default',{
            "account_name": envVariable[Environment.Env].BLOB_ACCOUNT_NAME
        });
        return res;
    }
    catch (err) {
        throw err;
    }
}

export async function DtsDocUpload(url,requestUploadBody) {
    try {
        const res = await axios.post(url,requestUploadBody);
        return res;
    }
    catch (err) {
        throw err;
    }
}

export async function getLabelList(studyCode){
    try {
        const res = await axios.post('/retrieve_data?clientId=default',{
            "study_code":studyCode.toString(),
            "doc_types":["assessment_details"]
        });
        return res;
    }
    catch (err) {
        throw err;
    }
}

export async function getalsstatus(data){
   try {
        const res = await axios.post('/retrieve_als_version?clientId=default',data);
        return res;
    }
    catch (err) {
        throw err;
    }
}