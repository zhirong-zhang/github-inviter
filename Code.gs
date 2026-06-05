const GITHUB_TOKEN = 'Github fine-grained token';
const OWNER = 'repo owner';
const REPO = 'repo name';

// For a private personal repository, GitHub only allows write access for collaborators.
// If your repo is private, keep 'push'. If it's public and you truly want read-only, use 'pull'.
const COLLAB_PERMISSION = 'push';

function githubFetch(url, options = {}) {
  return UrlFetchApp.fetch(url, {
    ...options,
    headers: {
      Authorization: `Bearer ${GITHUB_TOKEN}`,
      Accept: 'application/vnd.github+json',
      ...(options.headers || {})
    },
    muteHttpExceptions: true
  });
}

function onFormSubmit(e) {
  const sheet = e.range.getSheet();
  const row = e.range.getRow();

  const username = sheet.getRange(row, 4).getDisplayValue().trim();

  if (!username) {
    sheet.getRange(row, 5).setValue('Missing GitHub Username');
    return;
  }

  const userResponse = githubFetch(
    `https://api.github.com/users/${encodeURIComponent(username)}`
  );

  if (userResponse.getResponseCode() === 404) {
    sheet.getRange(row, 5).setValue('Invalid GitHub Username');
    return;
  }

  if (userResponse.getResponseCode() !== 200) {
    sheet.getRange(row, 5).setValue(`GitHub Error (${userResponse.getResponseCode()})`);
    Logger.log(userResponse.getContentText());
    return;
  }

  const inviteResponse = githubFetch(
    `https://api.github.com/repos/${OWNER}/${REPO}/collaborators/${encodeURIComponent(username)}`,
    {
      method: 'put',
      contentType: 'application/json',
      payload: JSON.stringify({
        permission: COLLAB_PERMISSION
      })
    }
  );

  const statusCode = inviteResponse.getResponseCode();

  if (statusCode === 201) {
    sheet.getRange(row, 5).setValue('Invitation Sent');
  } else if (statusCode === 204) {
    sheet.getRange(row, 5).setValue('Already Collaborator');
  } else {
    sheet.getRange(row, 5).setValue(`GitHub Error (${statusCode})`);
    Logger.log(inviteResponse.getContentText());
  }
}

function checkInvitationStatus() {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Form Responses 1');
  const lastRow = sheet.getLastRow();

  const invitationsResponse = githubFetch(
    `https://api.github.com/repos/${OWNER}/${REPO}/invitations`
  );


  for (let row = 2; row <= lastRow; row++) {
    const username = sheet.getRange(row, 4).getDisplayValue().trim();
    const currentStatus = sheet.getRange(row, 5).getDisplayValue().trim();

    if (!username) continue;
    if (currentStatus === 'Accepted' || currentStatus === 'Already Collaborator' || currentStatus === 'Invalid GitHub Username') {
      continue;
    }

    const collabResponse = githubFetch(
      `https://api.github.com/repos/${OWNER}/${REPO}/collaborators/${encodeURIComponent(username)}`
    );

    Logger.log(collabResponse);

    if (collabResponse.getResponseCode() === 204) {
      sheet.getRange(row, 5).setValue('Accepted');
      continue;
    }


  }
}