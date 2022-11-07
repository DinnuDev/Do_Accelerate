import axios from 'axios';
import { SearchResults } from 'semantic-ui-react';

export async function getPagedata(){
    try{
        const results = await axios.post('/landing_page?clientId=default')   
        return results;
    }
    catch(err){
        throw err;
    }
}

export async function getdata() {
  try {
    const results = await axios.post("/retrieve_data?clientId=default", {
      study_code: "DOAC01",
      doc_types: ["static_documents"]
    });
    let dtlen = results.data.result.static_documents.length;
              for(let i =0; i<dtlen; i++){
                if(results.data.result.static_documents[i].description == "Quick Reference Guide"){
                    results.data.result.static_documents[i].link = "https://share.novartis.net/sites/DO/DM/DMT/Lists/FAQs/Attachments/2/DOAcc_Quick%20Reference%20Guide_v2.0_PUBLISHED.pdf";
                }
                if(results.data.result.static_documents[i].description == "CRF Reviews"){
                  results.data.result.static_documents[i].link = "https://share.novartis.net/:p:/r/sites/DO/DM/DMT/Training%20Material/Final/Training%20-%20CRF%20Reviews_V%201.0.ppsx?d=w7bc5aa8a2d4e4489983c1ba8eed7095b&csf=1&web=1&e=UQkzDf";
                }
                if(results.data.result.static_documents[i].description == "ECS Reviews"){
                  results.data.result.static_documents[i].link = "https://share.novartis.net/:p:/r/sites/DO/DM/DMT/Training%20Material/Final/Training%20-%20Edit%20Checks%20Reviews_V%201.1.ppsx?d=w34ca36bdcfbb4e238ce059d3acf3707f&csf=1&web=1&e=Fnv0vu";                }
                if(results.data.result.static_documents[i].description == "Study Dashboard Overview"){
                  results.data.result.static_documents[i].link = "https://share.novartis.net/:p:/r/sites/DO/DM/DMT/Training%20Material/Final/Training%202%20-%20Study%20Dashboard%20Final_V%201.0_15Sep2020.ppsx?d=wc95f9904e4e143d58337393ab8cfc205&csf=1&web=1&e=JYjlJK";
                }
                if(results.data.result.static_documents[i].description == "CRF Shopping"){
                  results.data.result.static_documents[i].link = "https://share.novartis.net/:p:/r/sites/DO/DM/DMT/Training%20Material/Final/Training%20-%20CRF%20Shopping_V%201.1.ppsx?d=w28aa252cc6d5491c911a07edeb9d7204&csf=1&web=1&e=l9tqLv";       }
                if(results.data.result.static_documents[i].description == "Edit Checks Shopping"){
                  results.data.result.static_documents[i].link = "https://share.novartis.net/:p:/r/sites/DO/DM/DMT/Training%20Material/Final/Training%20-%20Edit%20Checks%20Shopping_V%201.1.ppsx?d=w8623d6cd9d3e44dea99999484215d9de&csf=1&web=1&e=5ztPJp";
                }
                if(results.data.result.static_documents[i].description == "DTS File Shopping"){
                  results.data.result.static_documents[i].link = "https://share.novartis.net/:p:/r/sites/DO/DM/DMT/Training%20Material/Final/Training%20-%20DTS%20File%20Shopping_V%201.0.ppsx?d=w45327432f2a44b66bc5c463596c16063&csf=1&web=1&e=PJL2bh";
                }
                if(results.data.result.static_documents[i].description == "ALS"){
                  results.data.result.static_documents[i].link = "https://share.novartis.net/:p:/r/sites/DO/DM/DMT/Training%20Material/Final/Training%20-%20ALS%20Download_V%201.0.ppsx?d=w99eea26c26484bebb546b8339b5e9e1c&csf=1&web=1&e=9tJcMw";
                }
                if(results.data.result.static_documents[i].description == "Data Layer"){
                  results.data.result.static_documents[i].link = "https://share.novartis.net/:p:/r/sites/DO/DM/DMT/Training%20Material/Final/Training%20-%20Data%20Layer_V%201.0.ppsx?d=w71bec146b3ff4ebe9769317df5c6d43e&csf=1&web=1&e=hNGuYL";
                }
                }
    return results;
  } catch (err) {
    throw err;
  }
} 