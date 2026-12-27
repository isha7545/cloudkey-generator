# CloudKey Generator — Railway deployment

This is a static, browser-only website. Google OAuth and Google Cloud API calls run in the visitor's browser. Private JSON key material is placed directly into a ZIP in browser memory; it is not sent to Railway.

## Deploy
1. Create a GitHub repository (for example `cloudkey-generator`).
2. Upload `index.html` from this folder to the repository root.
3. In Railway, choose **New Project → Website → GitHub Repo**, connect GitHub, and select the repository.
4. Railway will build and publish the static site. In the service's Settings/Networking area, generate a public Railway domain.
5. Copy the exact HTTPS domain.

## Google Cloud setup
1. In Google Cloud Console, create/select a project to configure the OAuth consent screen.
2. Configure Google Auth Platform / OAuth consent. For initial private testing, choose External and add your own Google account as a test user if required.
3. Create an OAuth Client ID of type **Web application**.
4. Add the exact Railway HTTPS domain (origin only, no path) to **Authorized JavaScript origins**.
5. Copy the OAuth Client ID (not a client secret). Paste it into the website's field.
6. In the Google Cloud project(s) users want to manage, enable:
   - Identity and Access Management (IAM) API
   - Cloud Resource Manager API
7. The signed-in user needs permissions to list projects, create service accounts, and create service-account keys. Common predefined roles include Browser (`roles/browser`), Service Account Creator (`roles/iam.serviceAccountCreator`), and Service Account Key Admin (`roles/iam.serviceAccountKeyAdmin`), granted only on projects they are authorized to manage.

## Important limitations and security
- This creates one distinct service account and one JSON key per requested file.
- It does not grant roles to the created service accounts. A key authenticates as that service account, but access to project resources requires separately assigned IAM roles.
- Organization policies may block service-account key creation. Google may also enforce project quotas and key limits.
- Start with a small test quantity (1–2) in a test project.
- JSON files are private credentials. Store them securely and never commit them to GitHub or send them to anyone.
- The OAuth access token stays in the browser. The Railway website does not receive the token or private keys.
- This simple static app is suitable for personal/internal testing. A public multi-user app using the broad `cloud-platform` OAuth scope may require Google OAuth verification and a privacy policy. Do not advertise it publicly until you have completed the applicable Google verification and security review.
- The page loads Google Identity Services and JSZip from their official/known CDN endpoints, so the browser needs internet access.
