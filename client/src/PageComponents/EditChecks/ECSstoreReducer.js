import React ,{useReducer}from 'react';
import { ECSContext} from '../../Store/ECScontext';

const initialState = {
    crf:[],
    mapProtocolData:[],
    studyCode:'',
    studyIndication:'',
    assessmentSchedule:[],
    visits:[],
    loading:false,
    cart_crf:[]
}
const reducer =(state=initialState,action) => {
    switch(action.type) {
        case "STUDY_DATA": 
            /* state.crf = [...action.payload.assessment_details];
            state.mapProtocolData =[...action.payload.assessment_description.mapProtocolData];
            state.studyCode = action.payload.study_details.study_code;
            state.studyIndication = action.payload.study_details.study_indication;
            state.assessmentSchedule = action.payload.assessment_schedule;
            state.visits = action.payload.visit_details;
            return {
                ...state,
            } */
        
        default :
            return state;
        
    }
}
function ECSContextWrapper(props) {
    const [state,dispatch] = useReducer(reducer,initialState)
    return (
        <ECSContext.Provider value={{ecsState:state, ecsDispatch:dispatch}}>
            {props.children}
        </ECSContext.Provider>
    )
}

export default ECSContextWrapper
