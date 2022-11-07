import { AuthenticationContext, adalFetch, withAdalLogin } from 'react-adal';
import envVariable from './appSettings.json';
import Environment from "./config";
const ENV=Environment.Env;
const envVar=envVariable;
const env=envVariable[Environment.Env]

export const adalConfig = {
  tenant: env.TENANT_ID,
  clientId: env.CLIENT_ID,
  endpoints: {
    api: env.SsoEndPointApi,
  },
  cacheLocation: 'localStorage',
  postLogoutRedirectionUri:"http://localhost:3000/",
  expireOffsetSeconds:120
};

export const authContext = new AuthenticationContext(adalConfig);
 
export const adalApiFetch = (fetch, url, options) =>
  adalFetch(authContext, adalConfig.endpoints.api, fetch, url, options);
 
export const withAdalLoginApi = withAdalLogin(authContext, adalConfig.endpoints.api)