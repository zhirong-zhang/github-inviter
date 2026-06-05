# GitHub Repository Auto-Invite via Google Forms

This app connects Google Forms and Google Sheets to automatically send GitHub repository collaborator invitations when users submit the form.

## Setup

### 1. Create a Google Form
Collect the following fields from users:
- Name
- Email
- GitHub username

### 2. Link to Google Sheets
Connect your Google Form to a Google Sheet, then add a new column for **Invitation Status**.

### 3. Open Apps Script
In Google Sheets, go to **Extensions → Apps Script**.

### 4. Add the Script
In the Editor, paste the code into `code.gs` and replace the following placeholders with your actual information:
- `GITHUB_TOKEN`
- `OWNER`
- `REPO`

### 5. Configure Triggers
In the **Triggers** tab, click **Add Trigger** (bottom right) and set up two triggers:

**`onFormSubmit`**
- Event type: *On Form Submit*

![onFormSubmit trigger setup](images/onFormSubmit.png)

**`checkInvitationStatus`**
- Event source: *Time-driven*
- Set the check interval to whatever suits your needs

![checkInvitationStatus trigger setup](images/checkStatus.png)

---

## How It Works

Once users submit the form, GitHub will automatically send them a repository invitation. The invitation status will update in the linked spreadsheet.

---

## Notes

> ⚠️ **Do not share the Google Form with anyone you don't trust.** Anyone who fills it out will be granted access to your repository.

> 💡 You may occasionally see an Apps Script error: *"The JavaScript runtime exited unexpectedly."* This is normal and can be safely ignored.