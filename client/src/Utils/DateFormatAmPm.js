import moment from 'moment';
import appconfig from "../appConfig"


const dateFormatAmPm=(convertdate)=>{
    if(convertdate && typeof convertdate!=='undefined' && convertdate.length>0){
      return moment.utc(convertdate, appconfig.Back_End_Date).local().format(appconfig.Front_End_Date+' '+'h:mm A')
    }else{
        return convertdate
    }
}
const dateFormat=(convertdate)=>{
    if(convertdate && typeof convertdate!=='undefined' && convertdate.length>0){
      return moment.utc(convertdate, appconfig.Back_End_Date).local().format(appconfig.Front_End_Date)
    }else{
        return convertdate
    }
}

export {dateFormatAmPm,dateFormat}