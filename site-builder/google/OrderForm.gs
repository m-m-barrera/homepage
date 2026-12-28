/**
 * Order form for The Guestlist Co. Run once, from the business Google account.
 *
 * createOrderForm() makes a Google Form ("Wedding details") and saves its answers
 * to an "Orders" Sheet. Both links are printed in the log when it finishes.
 */
function createOrderForm() {
  const form = FormApp.create('The Guestlist Co. | Your event details');
  form.setDescription('Tell us about your event and we’ll build your invitation. It takes about 5 minutes. ' +
    'You see your own preview first, free, and pay only when you love it. ' +
    'We use these details only to make and support your order.\n\nPayment and refund terms: https://theguestlistcoph.com/terms/\nPrivacy notice: https://theguestlistcoph.com/privacy/')
    .setConfirmationMessage('Salamat! We’ve got your details. Watch your email in the next 30 minutes for your free preview. If you ordered a custom theme or a rush order, we’ll email how to pay for that part first. ' +
      'If you don’t see it by then, look in your spam folder or message us.');

  const text = (title, help, required) =>
    form.addTextItem().setTitle(title).setHelpText(help || '').setRequired(required !== false);
  const para = (title, help, required) =>
    form.addParagraphTextItem().setTitle(title).setHelpText(help || '').setRequired(required === true);

  form.addSectionHeaderItem().setTitle('You');
  text('Your name');
  text('Your Facebook or Instagram name', 'So we can match this form to our chat. Skip this if you haven\'t messaged us.', false);
  text('Mobile number', '09XX XXX XXXX');
  text('Your email address', 'We’ll send your preview, payment details and invitation link here. Gmail works best, because your guest list opens in Google Sheets.')
    .setValidation(FormApp.createTextValidation().setHelpText('Please check your email address.').requireTextIsEmail().build());

  form.addSectionHeaderItem().setTitle('Your order');
  form.addListItem().setTitle('Package').setRequired(true)
    .setChoiceValues(['Starter ₱699', 'Classic ₱1,299', 'Premium ₱2,499', 'Add-ons only']);
  form.addCheckboxItem().setTitle('Add-ons (optional)').setChoiceValues([
    'QR invite and welcome sign ₱399', 'Gift registry page ₱499', 'Save-the-date video ₱499', 'Seat finder ₱649',
    'Guest photo wall ₱749', 'Thank-you video ₱999', 'Ninong and ninang video ₱299', 'Custom theme ₱799 (paid upfront)',
    'Rush order ₱499 (paid upfront)'
  ]);
  text('Which design do you like?', 'The name shown under the demo, like Rustic Garden or Moody Romance.');
  form.addListItem().setTitle('Which RSVP style do you like?')
    .setHelpText('How guests reply, from the RSVP tab on our homepage. Skip this and guests reply in a chat with you.')
    .setChoiceValues([
      'Chat with the couple', 'Red envelope', 'Bingo card', 'Blush', 'Boarding pass', 'Mixtape',
      'Movie premiere', 'Departures board', 'Love Fest ’27', 'Fiesta', 'Fortune cookie', 'Heritage',
      'Hotel key card', 'Coffee order', 'Library card', 'Dinner menu', 'Newspaper', 'Now playing',
      'Reply postcard', 'Couple trivia', 'Raffle ticket', 'Recipe card', 'Report card', 'Sari-sari store',
      'Kraft scrapbook', 'Seed packet', 'Garden steps', 'Swiss minimal', 'Love telegram', 'Love Rail ticket',
      'Forecast', 'Wine list'
    ]);
  text('Meal choices', 'Only if guests should pick a meal, like Beef, Chicken, Vegetarian. Up to 6.', false);
  para('Trivia question', 'Only for the Couple trivia style. Write the question, then the answers, one per line, with the right answer first.');

  form.addSectionHeaderItem().setTitle('Your event');
  form.addListItem().setTitle('What are we celebrating?').setRequired(true)
    .setChoiceValues(['Wedding', 'Debut', 'Birthday', 'Binyag', 'Anniversary', 'Company event', 'Another celebration']);
  text('What is the event called?', 'Skip this for weddings. Examples: 7th birthday, 25th anniversary, Year-End Party 2027, Housewarming.', false);
  text('Names as they should appear', 'Examples: Miguel & Andrea, Sofia Reyes, or your company name.');
  form.addDateItem().setTitle('Event date').setRequired(true);
  text('Main venue and time', 'Example: San Agustin Church, 2:00 PM. For weddings, this is the ceremony. Not sure yet? Leave this blank. You can send it later.', false);
  text('Second venue and time', 'For weddings, this is the reception. Write “same” if it’s one place. Not sure yet? Leave this blank. You can send it later.', false);
  form.addDateItem().setTitle('RSVP deadline').setHelpText('Usually 4 to 6 weeks before the event. Not sure yet? Leave this blank. You can send it later.').setRequired(false);
  text('Motif or colours', '', false);
  text('Dress code', '', false);
  text('How many guests?', 'A rough count is fine.');
  para('Song choices for the RSVP chat', 'Guests tap the one they want to hear at the party. Up to 4, like OPM classics or 90s throwbacks. Leave blank and we’ll choose.');
  form.addListItem().setTitle('Music for your invitation')
    .setHelpText('Free. Listen first at theguestlistcoph.com/music, then choose the name here. It starts softly when a guest taps your invitation, and they can pause it. We can’t play Spotify songs because of copyright, but you can add your song when you post your video on social media.')
    .setChoiceValues([
      'Romantic piano', 'First dance', 'Soft acoustic', 'Golden hour', 'Soft strings',
      'Harp garden', 'Candlelight', 'Starlight', 'Garden quartet', 'Evergreen',
      'Paper letters', 'Paris café', 'Canon in D', 'Jesu, Joy of Man’s Desiring', 'Gymnopédie No. 1',
      'The Blue Danube', 'Minuet in G', 'Ode to Joy', 'Für Elise', 'Morning Mood',
      'Greensleeves', 'Harana guitar', 'Rondalla', 'Island breeze', 'Bossa sunset',
      'Town fiesta', 'Gong festival', 'Dreamy lo-fi', 'Open road', 'Upbeat',
      'Slow jam', 'Rainy day', 'Festive', 'Dance floor', 'Neon nights',
      'Grand entrance', 'Champagne swing', 'Big night', 'Happy Birthday', 'Latin night',
      'Rooftop', 'Level up', 'Music box', 'Cradle Song', 'Little party',
      'Chapel', 'Parol lights', 'Jingle Bells', 'Silent Night', 'Auld Lang Syne',
      'No music'
    ]);
  para('Anything else we should know?', 'Wording, your story, Pinterest link, special requests.');

  const orders = SpreadsheetApp.create('Orders | The Guestlist Co.');
  form.setDestination(FormApp.DestinationType.SPREADSHEET, orders.getId());

  Logger.log('Form to send clients: ' + form.getPublishedUrl());
  Logger.log('Edit the form: ' + form.getEditUrl());
  Logger.log('Orders Sheet: ' + orders.getUrl());
}
