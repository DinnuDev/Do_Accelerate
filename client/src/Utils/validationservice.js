import _ from 'lodash'

const getIsstudydetailsVisitsValid =(visit_details ,study_details) => {
    let emptyFolderName = visit_details.find(el=>el.folderName === '');
    let emptyFolderOID = visit_details.find(el=>el.folderOID === '');
    let foldernamesarray= visit_details.map(vd=>vd.folderName)
    let folderoidarray=visit_details.filter(vd=>{
    if(vd.folderOID.toString().length){
         return vd.folderOID.toString()
    }
    }).map(vd=>vd.folderOID)
    let isfoldernameduplicate=_.uniq(foldernamesarray).length !== foldernamesarray.length
    let isfolderoidduplicate=_.uniq(folderoidarray).length !== folderoidarray.length
    if((study_details.project_code === undefined || study_details.project_code === '') ||(study_details.study_indication === undefined || study_details.study_indication === '' )
    ||(study_details.study_code === undefined || study_details.study_code === '') || (study_details.study_phase === undefined || study_details.study_phase === '') || (study_details.protocol_version === undefined || study_details.protocol_version === ''  )
    || (study_details.pediatric_study === undefined || study_details.pediatric_study === '') ||
    (study_details.interventional_study === undefined || study_details.interventional_study === '') || (study_details.healthy_volunteer === undefined || study_details.healthy_volunteer === '') || (study_details.planned_fpfv === undefined || study_details.planned_fpfv === '') || emptyFolderName || isfoldernameduplicate || isfolderoidduplicate){
        return false
    }else{
        return true
    }
}

export { getIsstudydetailsVisitsValid }