import axios from 'axios';

export async function getDtsDetails(studycode,domains){
     let payload = {
        "study_code" : studycode.toString(),
        "labels": domains,
    } 
     try {
        const res = await axios.post('/dts_recommendation?clientId=default',{
                ...payload
        });
        return res;
    }
    catch (err) {
        throw err;
    }
}

export async function getquicklink(studyCode){
    try{

        const results = await axios.post('/retrieve_data?clientId=default',{
            "study_code":studyCode,
            "page" : "DTS_SHOPPING",
            "doc_types":["quick_links"],
        })
        return results;
    }
    catch(err){
        throw err;
    }
}

export async function getglobalquicklink(){
    try{

        const results = await axios.post('/retrieve_data?clientId=default',{
            "study_code":"GLOBAL",
            "page" : "DTS_SHOPPING",
            "doc_types":["quick_links"],
        })
        return results;
    }
    catch(err){
        throw err;
    }
}

export async function addquicklink(linkdata){
     let data = {};
    data = {...linkdata}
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

export async function deletequicklink(deletedata){
   let  data = deletedata
    try{
     const res=await axios.post('/delete_data?clientId=default',{
         data
     })
     return res;
    }
    catch(err){
        throw err
    }
}