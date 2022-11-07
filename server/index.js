const express = require('express');
const bodyParser = require('body-parser')
const app = express();
const cors = require('cors')
const path = require('path');
const KeyVaultSecret = require('@azure/keyvault-secrets');
// const ClientSecretCredential = require('@azure/identity')
// const identity = require('@azure/identity');
const { DefaultAzureCredential,ClientSecretCredential,identity } = require("@azure/identity");
const { BlobServiceClient,StorageSharedKeyCredential  } = require("@azure/storage-blob");
const KEY_VAULT_URL ='https://kv-doa-dev-01.vault.azure.net/';
const SECRET_NAME = 'landing-page';
let clientId = '7c215dab-3c15-460a-a947-788492012b99'// service principal

app.use(bodyParser.urlencoded({limit:'50mb', extended: false }));
//app.use(express.bodyParser({limit:'50mb'}))
app.use(bodyParser.json({limit:'50mb'}));
app.use(cors());
 
app.use(express.static(path.join(__dirname,'./build')));
 
app.get('/',function(req,res){
 res.sendFile(path.join(__dirname,'./build','/index.html'))
})

function getKeyVaultCredentials() {
   return new DefaultAzureCredential()
//  return new ClientSecretCredential('f35a6974-607f-47d4-82d7-ff31d7dc53a5', clientId, '8AlFPsu:N:A2RH7UVtecB@Zgb2scqE.V')
}

function getKeyVaultSecret(credentials) {
  let keyVaultClient = new KeyVaultSecret.SecretClient(KEY_VAULT_URL, credentials);
  return keyVaultClient.getSecret(SECRET_NAME);
}
 
app.get('/get_secret_value', function (req, res) {
    let credentials = getKeyVaultCredentials();
    console.log("credentials",credentials)
     getKeyVaultSecret(credentials)
       .then(function (secret) {
        console.log("secret",secret)
     // res.send(`Your secret value is: ${secret.value}.`);
      res.json({
      secret_value:secret.value}
          )
       }).catch(function (err) {
      res.send(err);
      });
// res.send('hello world')
 })
 app.post('/manage_identity_get_secret_value', function (req, res) {
    let credentials = getKeyVaultCredentials();
    if(req.body&&req.body.data&&req.body.data.length){
        let responsedata=[]
        let keyVaultClient = new KeyVaultSecret.SecretClient(req.body.url, credentials);
        req.body.data.map((dt,index)=>{
        keyVaultClient.getSecret(dt).then(function(secret){
          responsedata.push({[dt]:secret.value})
          if(req.body.data.length===responsedata.length){
               res.json({
                   data:responsedata,
                   status: "SUCCESS",
                })
          }
        }).catch(function(err){        
          responsedata.push({[dt]:''})
           if(req.body.data.length===responsedata.length){
                res.json({
                   data:responsedata,
                   status: "SUCCESS",
                })
          }
        })
        })
    }
 })

 app.post('/upload_file',function (req, res) {
      const account = "novweudevdoa01s";
      const accountKey = "Z1yoW47QfCd3YW5pqt9RFe0KM3ohvkzm6wGD4HgXZFW2j4sIrHtLtZCUWwKmoxtuNquLU7HPF4iGWEBfbW9gIQ=="
      const containername = "do-acc-blob-storage/uploadprotocol";
      // const ClientAzureCredential = new ClientSecretCredential('f35a6974-607f-47d4-82d7-ff31d7dc53a5', clientId, '8AlFPsu:N:A2RH7UVtecB@Zgb2scqE.V')
      // const blobServiceClient = new BlobServiceClient(
      //     `https://${account}.blob.core.windows.net`,
      //      ClientAzureCredential
      // );
      const sharedKeyCredential = new StorageSharedKeyCredential(account, accountKey);
      const blobServiceClient = new BlobServiceClient(
         `https://${account}.blob.core.windows.net`,
          sharedKeyCredential
      );
      const containerClient = blobServiceClient.getContainerClient(
           containername
      );
      req.body.files.forEach((file) => {
      let blobName = file.path;
      let blockBlobClient = containerClient.getBlockBlobClient(blobName);
      blockBlobClient.upload(req.body.content,req.body.content.length).then((response)=>{
       res.json({
                   data:response,
                   status: "SUCCESS",
                })

      }).catch(err=>{
        console.log("error",err)
           res.json({
                   data:err,
                   status: "FAILURE",
                })
      })
      // blockBlobClient.uploadBrowserData(file, {
      //   blockSize: 4 * 1024 * 1024,
      //   onProgress: (ev) => {
      //     //To get the uploading process
        
      //   },
      // }).then(()=>{
      //   console.log("uploaded sccussfully ")
      // })
      })
 })
app.listen(process.env.PORT || 3001)