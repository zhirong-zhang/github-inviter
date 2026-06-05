This is an app connecting with google form & sheet so that github repository collaborator invitation is sent automatically.

1. create a google form collecting user's name, email, and github username
2. link your google form with a google sheet, add a new column for invitation status
3. in google sheet menu, find extensions - apps script
4. In Editor, paste the code into code.gs and replace GITHUB_TOKEN, OWNER, REPO field with your actual information.
5. In Triggers, select "Add Trigger" on the bottom right. For onFormSubmit, select event type 'On Form Submit'. 
![App Screenshot](images/onFormSubmit.png) 

For checkInvitationStatus, select event source Time-driven and set the checking time interval however you see fit. 
![App Screenshot](images/checkStatus.png)

now you're good to go. Once users fill in their information, github will automatically send them a repository invite and the status will update in the sheets

P.S. There might be occasional error from apps script that says 'The JavaScript runtime exited unexpectedly.' it's normal

DO NOT SHARE THE GOOGLE FORM TO PEOPLE YOU DON'T TRUST. They can access your repository as long as they fill in the form.