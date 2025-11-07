# How to Fix CORS Issues with Cloudflare R2

This guide will help you resolve Cross-Origin Resource Sharing (CORS) errors when accessing files from Cloudflare R2 buckets.

When your web application tr

has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the 

Thi
## Solution: Configure CORS on Your R2 Bucket
### Method 1: Using the Cloudflare Dashboard
1. **Navigate to Yo
   

   - Click on the **Settings** tab

3. **Add CORS Configuration**

   [

       "AllowedHeaders": ["*"],
       "MaxAgeSeconds": 3600
   ]


     {
         "https://your-app.com",
       ],
       "AllowedHeaders": ["*"],

   ]

   ```json
     {
    
     {
       "AllowedOrigins": ["*"],
       "AllowedMethods": ["GET", "HEAD"],
       "AllowedHeaders": ["*"],
       "ExposeHeaders": ["ETag"],
       "MaxAgeSeconds": 3600
     }
   ]
   ```

   For production (restrict to your domain):
   ```json
   -

       "AllowedOrigins": [
         "https://your-app.com",
         "https://www.your-app.com"
       ],
       "AllowedMethods": ["GET", "HEAD"],
       "AllowedHeaders": ["*"],
       "ExposeHeaders": ["ETag", "Content-Length"],
       "MaxAgeSeconds": 3600
     }
   ]
   ```

   For upload functionality (includes PUT/POST):
   ```json
   [
     {
     {
       "AllowedMethods": ["GET", "HEAD", "PUT", "POST", "DELETE"],
       "AllowedHeaders": [
         "Content-Type",
         "Content-Length",
         "Content-MD5",
         "x-amz-*"
       ],
       "ExposeHeaders": ["ETag"],
       "MaxAgeSeconds": 3600
     }
   ]
   ```

4. **Save the Configuration**
   - Click **Save** or **Update**
   - Wait a few seconds for the changes to propagate

### Method 2: Using Wrangler CLI

1. **Install Wrangler** (if not already installed)
   ```bash
   npm install -g wrangler
   ```

2. **Authenticate**
   ```bash
   wrangler login
   ```

3. **Create a CORS Configuration File**
   
   Create a file named `cors-config.json`:
   ```json
   [
     {
       "AllowedOrigins": ["https://your-app.com"],
    {
      AllowedMethods: ["GET", "
      ExposeHeaders: ["ETag"],
    },
};
awai
    Bu

```
## Underst
- **AllowedOrigins**: Which domains can access your files
  - `[

  - `GET` - Download files
  - `PUT` 
  - `DELETE` - Remove files
- **Al

- **ExposeHeaders**: Which response head

- **MaxAgeSeconds**: How long the browser shoul

## Common COR
### Scenario 1: Public Read-Only Access (Images, Videos, Documents)

  {
    "AllowedMetho
    "MaxAgeSeconds": 86400
]


[
   

    "MaxAgeSeconds": 3600
]


[
    "AllowedOrigins": ["http
    "AllowedHeaders": [
      "Content-Length",
      
    
  



[
    "AllowedOrigins": [
    
  
   

    "MaxAgeSeconds": 3600




```bash

```
Look for these headers in 
Access-Control-Allow-Origin: http
```
### 2. Check Browser Console
Open Developer Tools (F12) 





1. Open DevTools (F12)
3. Select "Empty Cache and Hard Reload"
### 5. Test with Different Methods

### 6. Check Public Access Settings
Make sure your R2 bucket allo
2. Under "Public Access", ensure



   - In R2 bucket settings, click "Connect Domain"

2. **Up
 
   
       "AllowedHeaders": ["*
     }
   ```
3. **Update Your Applicati
   
 
   



2. **Li
 
3. 

   - Never allow `http://` origins in 
5. **Monitor Access Logs**



f
   

    throw new Error('Failed to fetch');

  })
 
```
### Preflight Request Test
For methods other than GET/HEAD, browsers send a pref
```javascript
  method: 'PUT',
    'Content-Type': 'im
  body: imageBlob
  .then(response =>
  })
    co
```
## Additional Resources
- [
-


|-------|----------|

| Prefl
|
---
**Need Help?** If you'r
2. Verify your CORS config mat
4. Contact Cloudflare support 












































































































































































