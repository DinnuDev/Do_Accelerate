import React from 'react';
import ReactDOM from 'react-dom';
import './index.css';
import App from './App';
import 'semantic-ui-css/semantic.min.css';
 import Loader from "./Utils/Loader"
import { runWithAdal } from 'react-adal';
import { authContext } from './adalConfig';
import AppContextWrapper from './Pages/AppContextWrapper';



const DO_NOT_LOGIN = false;
 
runWithAdal(authContext, () => {
 
  // eslint-disable-next-line
  require('./indexApp.js');
 
},DO_NOT_LOGIN);


