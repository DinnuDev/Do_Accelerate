import { formatDate} from '../Utils/DateFormat';

export const StudyDetailsJSON = {
    projectCode: 'XXXXXXXXXX',
    studyIndication: 'COPD',
    studyCode: 'CIDD001D2402',
    studyPhase: '02',
    protocolDescription: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.Ut enim ad minim veniam, quis nostrud exercitation ullamco l laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptaten culpa qui officia Lorem ipsum dolor sitorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et  Ut enim ad minim veniam, quis nostipsum dolor sitorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et  Ut enim ad minim veniam, quis nost ipsum dolor sitorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et  Ut enim ad minim veniam, quis ',
    protocolVersion: '01',
    plannedFPVP: formatDate(),
    pedriaticVersion: 'Yes',
    interventionalStudy: 'Yes',
    healthVolunteerStudy: 'Yes',
    protocolTitle :'Title'
}

export const VisitsData =[{
    id:1,
    epoch:'XXXXXX',
    visitName:'Screening',
    visitNumber:'01',
    week:'02',
    day:'06',
    folderOID:'10',
    folderName:'Screening',
    folderLevelDynamic:'XXXXX'
},{
    id:2,
    epoch:'XXXX',
    visitName:'Inform Consent',
    visitNumber:'101',
    week:'02',
    day:'06',
    folderOID:'1010',
    folderName:'Inform Consent',
    folderLevelDynamic:'None'
},{
    id:3,
    epoch:'XXXX',
    visitName:'Inform Consent',
    visitNumber:'101',
    week:'02',
    day:'06',
    folderOID:'1010',
    folderName:'Inform Consent',
    folderLevelDynamic:'None'
}
,{
    id:4,
    epoch:'',
    visitName:'',
    visitNumber:'',
    week:'',
    day:'',
    folderOID:'AE',
    folderName:'Adverse Events',
    folderLevelDynamic:'XXXXX'
},{
    id:5,
    epoch:'XXXX',
    visitName:'No Action',
    visitNumber:'None',
    week:'None',
    day:'None',
    folderOID:'None',
    folderName:'None',
    folderLevelDynamic:'None'
},
{
    id:6,
    epoch:'XXXX',
    visitName:'No Action',
    visitNumber:'None',
    week:'None',
    day:'None',
    folderOID:'None',
    folderName:'None',
    folderLevelDynamic:'None'
}]


export const NewVisitsData =[{
    id:1,
    epoch:'XXXXXX',
    folderOID:'10',
    folderName:'Screening',
    folderLevelDynamic:'XXXXX'
},{
    id:2,
    epoch:'XXXX',
    folderOID:'1010',
    folderName:'Inform Consent',
    folderLevelDynamic:'None'
},{
    id:3,
    epoch:'XXXX',
    folderOID:'1010',
    folderName:'Inform Consent',
    folderLevelDynamic:'None'
}
,{
    id:4,
    epoch:'',
    folderOID:'AE',
    folderName:'Adverse Events',
    folderLevelDynamic:'XXXXX'
},{
    id:5,
    epoch:'XXXX',
    folderOID:'None',
    folderName:'None',
    folderLevelDynamic:'None'
}]


