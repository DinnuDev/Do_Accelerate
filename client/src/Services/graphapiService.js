import axios from 'axios';
import envVariable from '../appSettings.json'
import Environment from "../config";

//export async function graphapi(token) {
//      var headers = new Headers();
//     var bearer = "Bearer " + token;
//     headers.append("Authorization", bearer);
//     var options = {
//          method: "GET",
//          headers: headers
//     };
//     var graphEndpoint = "https://graph.microsoft.com/v1.0/me";
//     try {
//         const res = await axios.post(graphEndpoint,{
//     headers: { Authorization: "Bearer " + token }
// });
//         return res;
//     }
//     catch (err) {
//         throw err;
//     }
//}

export async function graphapi(token) {
    try {
        const config = {
  headers: {
    'Authorization' : "Bearer ".concat(token),
  }
}
        const res = await axios.get('https://graph.microsoft.com/v1.0/me',config);
        return res;

    } catch (err) {
        throw err;
    }
}

export async function graphapiGroups(token) {
    try {
        const config = {
  headers: {
    'Authorization' : "Bearer ".concat(token),
  }
}
        const res = await axios.get('https://graph.microsoft.com/v1.0/me/memberOf',config);
        return res;

    } catch (err) {
        throw err;
    }
}

export async function getMembers(groupID) {
  try { 
    var allResults = [];  
    let url = `https://graph.microsoft.com/v1.0/groups/${groupID}/members`;
    do {
      const res = await axios.get(url);
      const data = await res.data.value;
      url = res.data["@odata.nextLink"];
      allResults.push(...data);
    } while (url);
    return allResults;
  } catch (err) {
    throw err;
  }
}

export async function getmanageindentity(functionkey){
    try {
    let urlendpoint=envVariable[Environment.Env].urlendpoint+'/manage_identity_get_secret_value'
        const res=await axios.post(`${urlendpoint}`,{
            data:functionkey,
            url : envVariable[Environment.Env].KEY_VAULT_URL
        })
        return res;
    }
     catch(err){
      throw err
  }
}