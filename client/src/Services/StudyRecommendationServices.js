import axios from 'axios';

export async function getStudyRecommendation(request_data){
    try{
        console.log(request_data,"request data")
        const res = await axios.post('/studyrecommendation?clientId=default',
           request_data
        );
        return res;
    }
    catch(err) {
        throw err;
    }
}

export async function getStudyRecommendationUpdated(preferred_study_data){
    try{
        const res = await axios.post('/update_data?clientId=default',
            {data : preferred_study_data} 
        );
        return res;
    }
    catch(err){
        throw err;
    }
}