/**
 * IFDS Research Expo — registration form generator.
 *
 * HOW TO USE
 *   1. Go to https://script.google.com and create a new project.
 *   2. Paste the contents of this file into Code.gs and save.
 *   3. Run the function `createExpoRegistrationForm` once.
 *      Approve the OAuth permissions when prompted.
 *   4. Open View > Logs (Cmd/Ctrl-Enter). Three URLs are printed:
 *         - editURL       : edit the form in Google Forms
 *         - publishedURL  : the link to give to participants
 *                           (paste it into index.html in place of
 *                           REGISTRATION_URL, both occurrences)
 *         - responsesURL  : the linked Google Sheet of responses
 *
 * Running this function again creates a *new* form. Do not re-run unless
 * you want a fresh form.
 */

function createExpoRegistrationForm() {
  var form = FormApp.create('IFDS Research Expo 2026 — Registration');

  form.setDescription(
    'IFDS Research Expo\n' +
    'August 10–12, 2026 · Morgridge Hall, University of Wisconsin–Madison\n\n' +
    'Registration is free but required for planning purposes. ' +
    'Please complete one form per attendee. ' +
    'Questions: swright@cs.wisc.edu'
  );

  form.setCollectEmail(true)
      .setAllowResponseEdits(true)
      .setLimitOneResponsePerUser(false)
      .setShowLinkToRespondAgain(false)
      .setConfirmationMessage(
        'Thank you for registering for the IFDS Research Expo. ' +
        'A confirmation has been sent to the email address you provided. ' +
        'See you in Madison in August 2026!'
      );

  // --- Attendee info ---
  form.addTextItem()
      .setTitle('Full name')
      .setRequired(true);

  form.addTextItem()
      .setTitle('Affiliation (institution / company)')
      .setRequired(true);

  form.addTextItem()
      .setTitle('Position / title')
      .setHelpText('e.g., PhD student, Postdoc, Assistant Professor, Research Scientist');

  form.addMultipleChoiceItem()
      .setTitle('Career stage')
      .setChoiceValues([
        'Undergraduate student',
        'Graduate student',
        'Postdoc',
        'Faculty',
        'Industry / research lab',
        'Other'
      ])
      .setRequired(true);

  // --- Attendance ---
  form.addCheckboxItem()
      .setTitle('Which days do you plan to attend?')
      .setChoiceValues([
        'Monday August 10 (full day, incl. evening poster session)',
        'Tuesday August 11 (full day, incl. Memorial Union Terrace gathering)',
        'Wednesday August 12 (morning only)'
      ])
      .setRequired(true);

  form.addMultipleChoiceItem()
      .setTitle('Will you attend the Monday evening reception & poster session?')
      .setChoiceValues(['Yes', 'No', 'Undecided'])
      .setRequired(true);

  form.addMultipleChoiceItem()
      .setTitle('Will you join the Tuesday evening gathering at Memorial Union Terrace?')
      .setChoiceValues(['Yes', 'No', 'Undecided'])
      .setRequired(true);

  // --- Presentation interest ---
  form.addCheckboxItem()
      .setTitle('Are you interested in presenting? (check all that apply)')
      .setChoiceValues([
        'I would like to give a short contributed talk',
        'I would like to present a poster',
        'Not at this time'
      ]);

  form.addTextItem()
      .setTitle('If presenting a talk or poster, tentative title')
      .setHelpText('Leave blank if not presenting.');

  form.addParagraphTextItem()
      .setTitle('If presenting, short abstract (up to ~150 words)')
      .setHelpText('Leave blank if not presenting. Final abstracts can be edited later.');

  // --- Logistics ---
  form.addParagraphTextItem()
      .setTitle('Dietary restrictions or accessibility needs')
      .setHelpText('Optional. Used only for catering and accommodations.');

  form.addParagraphTextItem()
      .setTitle('Anything else the organizers should know?')
      .setHelpText('Optional.');

  // --- Link responses to a sheet ---
  var ss = SpreadsheetApp.create('IFDS Research Expo 2026 — Registrations');
  form.setDestination(FormApp.DestinationType.SPREADSHEET, ss.getId());

  Logger.log('editURL       : ' + form.getEditUrl());
  Logger.log('publishedURL  : ' + form.getPublishedUrl());
  Logger.log('responsesURL  : ' + ss.getUrl());
}
