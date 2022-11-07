// export const baseUrl='http://abc.com'
import axios from 'axios';
import envVariable from '../appSettings.json';
import Environment from "../config";
const env=envVariable[Environment.Env]
axios.defaults.baseURL=env.apiEndPoint


// axios.interceptors.request.use(config=>{
//   config.headers.authorization=`Bearer ewkdkabdkjabsdjkakjdaskjbdkjasbdkjabdkjbdka`;
//   return config
// },
// error=>{
//   return Promise.reject(error);
// })