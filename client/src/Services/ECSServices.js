import axios from 'axios';

export async function getECSRecomendation(data) {
  try {
    const res = await axios.post("/ecs_recommendation?clientId=default", data);
    let ecsrespDate = res.data.ecs_load_date;
    sessionStorage.setItem("loadDate", ecsrespDate);
    return res;
  } catch (err) {
    throw err;
  }
}
export async function getFilteredResults(data) { 
    try {
        const res = await axios.post('/ecs_recommendation?clientId=default', data);
        return res;

    } catch (err) {
        throw err;
    }
}

export async function getPreviewResults(data) {
    try {
        const res = await axios.post('/ecs_preview?clientId=default', data);
        return res;

    } catch (err) {
        throw err;
    }
}
export async function getPreview(data) {
    try {
        const res = await axios.post('/ecs_preview?clientId=default', data);
        return res;

    } catch (err) {
        throw err;
    }
}

export async function addECSRecommendations(selectedStudy){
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
export async function retiveVisitDetails(data){
    
    try{
      const res=await axios.post('/retrieve_data?clientId=default',data);
      return res;
    }
    catch (err){
         throw err;
    }
}
export async function retiveCartDetails(data){
    
    try{
      const res=await axios.post('/retrieve_data?clientId=default',data);
      return res;
    }
    catch (err){
         throw err;
    }
}
export async function updateCartItems(data){
    
    try{
      const res=await axios.post('/update_data?clientId=default',data);
      return res;
    }
    catch (err){
         throw err;
    }
}
export async function getCartCommentDetails(data) {
    try{
        const res=await axios.post('/retrieve_data?clientId=default', data)
        return res;
    }
    catch (err){
        throw err;
    }
}

export async function deleteECSSelectedScreens(studyCode,id){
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

export async function getcommentAndCartCount(data){
    try{
        const res=await axios.post('/ecs_count?clientId=default',data)
        return res
    }
    catch (err){
    }
}
export async function getQueryFieldsData(data) {
     try{
        const res=await axios.post('/formoid_fieldoid?clientId=default',data)
        return res
    }
    catch (err){

    }
}
export async function copyallToCart(data){
    try{
        const res=await axios.post('/copy_all_ecs?clientId=default',data)
        return res
    }
    catch (err){

    }
}

export async function getECSCartdata(cartParameter){
    try{
        const results = await axios.post('/retrieve_data?clientId=default',cartParameter)
        return results;
    }
    catch(err){
        throw err;
    }
}
export async function addData(_data){
    let data =[..._data]
    
    try{
        const res= await axios.post('/add_data?clientId=default',{data})
        return res;
    }
    catch(err){
        throw err;
    }
}
export async function getCheckNamesforCFs(_data){
    let data = _data
    
    try{
        const res= await axios.post('/checks_customfunctions?clientId=default',{data})
        return res;
    }
    catch(err){
        throw err;
    }
}
