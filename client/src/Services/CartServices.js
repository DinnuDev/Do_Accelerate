import axios from 'axios';

export async function getCrfCartdata(studyCode){
    try{
        const results = await axios.post('/retrieve_data?clientId=default',{
            "study_code":studyCode,
    "doc_types":["cart_items"]
        })
        return results;
    }
    catch(err){
        throw err;
    }
}

export async function getAssessmentDetails(studyCode){
    try{
        const results = await axios.post('/retrieve_data?clientId=default',{
            "study_code":studyCode,
            "doc_types":["study_details", "assessment_details","mapped_protocol","visit_details","assessment_schedule","users_listings"]
        })
        return results;
    }
    catch(err){
        throw err;
    }
}
export async function getCartDetails(studyCode){
    try{
        const results = await axios.post('/retrieve_data?clientId=default',{
            "study_code":studyCode,
            "doc_types":["study_details","assessment_details","mapped_protocol","visit_details","assessment_schedule"]
        })
        return results;
    }
    catch(err){
        throw err;
    }
}


export async function getDownloadFile(studyCode){
    try{
        const results = await axios.post('/als_generation?clientId=default',{
            "study_code" : studyCode,
    "version_number": "1.0"
        })
        return results;
    }
    catch(err){
        throw err;
    }
}

/* tasks downlaod*/
export async function taskDownLoadFile(studyCode){
    try{
        const results = await axios.post('/task_list?clientId=default',{
            "study_code" : studyCode,
        })
        return results;
    }
    catch(err){
        throw err;
    }
}

/*SSD download*/
export async function ssdDownloadFile(studyCode){
    try{
        const results = await axios.post('/ssd_extraction?clientId=default',{
            "study_code" : studyCode,
        })
        return results;
    }
    catch(err){
        throw err;
    }
}

/*ECS download*/
export async function ecsdownloadFile(studyCode){
    try{
        const results = await axios.post('/ecs_export?clientId=default',{
            "study_code" : studyCode,
        })
        return results;
    }
    catch(err){
        throw err;
    }
}

/*ECCG download*/
export async function eccgDownloadFile(studyCode){
    try{
        const results = await axios.post('/eccg?clientId=default',{
            "study_code" : studyCode,
        })
        return results;
    }
    catch(err){
        throw err;
    }
}

/*ALS SpecLog download*/
export async function alsspeclogDownloadFile(studyCode){
    try{
        const results = await axios.post('/alsSpecLog?clientId=default',{
            "study_code" : studyCode,
        })
        return results;
    }
    catch(err){
        throw err;
    }
}

/*DQPM dowmload*/
export async function dqpmDownloadFile(studyCode){
    try{
        const results = await axios.post('/dqpm?clientId=default',{
            "study_code" : studyCode,
        })
        return results;
    }
    catch(err){
        throw err;
    }
}

//Latest file Info in Cart Download Page
export async function fileInfo(selectedFile) {
  try { 
    const res = await axios.post(
      "/retrieve_polling_status?clientId=default",
      selectedFile
    );
    if (
      res.data.polling_object !== undefined &&
      res.data.polling_object !== ""
    ) {
      const { time_stamp } = res.data.polling_object;
      let year = time_stamp.slice(0, 4);
      let month = time_stamp.slice(5, 7);
      let day = time_stamp.slice(8, 10);
      let hour = time_stamp.slice(11, 13);
      let minute = time_stamp.slice(14, 16);
      switch(month){
        case "01": month = "JAN" 
        break;
        case "02": month = "FEB"
        break;
        case "03": month= "MAR"
        break;
        case "04": month = "APR" 
        break;
        case "05": month = "MAY"
        break;
        case "06": month= "JUN"
        break;
        case "07": month = "JUL" 
        break;
        case "08": month = "AUG"
        break;
        case "09": month= "SEP"
        break;
        case "10": month = "OCT" 
        break;
        case "11": month = "NOV"
        break;
        case "12": month= "DEC"
        break;
      }
      let tmestmp = `${day}-${month}-${year} ${hour}:${minute} UTC`;
      res.data.polling_object.time_stamp = tmestmp;
    }

    return res;
  } catch (err) {
    throw err;
  }
}
//Generate ALS File
export async function generateAlsfile(selectedAls) {
    try {
      const res = await axios.post(
        "/als_validation?clientId=default",
        selectedAls
      );
      return res;
    } catch (err) {
      throw err;
    }
  }
//Generate Task List File
export async function generateTskLst(selectedTaskList) {
    try {
      const res = await axios.post(
        '/task_list?clientId=default',
        selectedTaskList
      );
      return res;
    } catch (err) {
      throw err;
    }
  }

// Generate SSD File
export async function generatessddat(selectedSSD){
    try{
        const results = await axios.post('/ssd_extraction?clientId=default',selectedSSD)
        return results;
    }
    catch(err){
        throw err;
    }
}

//Generate ECS File
export async function generateECS(selectedECS){
    try{
        const results = await axios.post('/ecs_export?clientId=default',selectedECS)
        return results;
    }
    catch(err){
        throw err;
    }
}
//Generate ECCG File
export async function generateECCG(selectedECCG){
    try{
        const results = await axios.post('/eccg?clientId=default',selectedECCG)
        return results;
    }
    catch(err){
        throw err;
    }
}
//Generate ALS Spec Log File
export async function generateAlsSpcLog(selectedALSPCLOG){
    try{
        const results = await axios.post('/alsSpecLog?clientId=default',selectedALSPCLOG)
        return results;
    }
    catch(err){
        throw err;
    }
}
//Generate DQPM File
export async function generateDQPM(selectedDQPM){
    try{
        const results = await axios.post('/dqpm?clientId=default',selectedDQPM)
        return results;
    }
    catch(err){
        throw err;
    }
}