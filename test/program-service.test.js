import test from 'node:test';
import assert from 'node:assert/strict';
import {
  formatAddress,
  extractShortLink,
  normalizeShortLinkUrl,
  detectProgramType,
  renderMessage,
  normalizeProgram,
  isAroundOneWeekLater,
  resolveCenterCity,
} from '../lib/program-service.js';

test('formatAddress - adds end punctuation after first place name and strips pin code', () => {
  const raw = 'Shivalik Greens\n10, Shivalik Greens, Ambli, Bopal Ambli Road,\nAhmedabad- 380058';
  const formatted = formatAddress(raw);
  assert.equal(
    formatted,
    'Shivalik Greens, 10, Shivalik Greens, Ambli, Bopal Ambli Road, Ahmedabad'
  );
});

test('formatAddress - handles missing intermediate punctuation and Indian pin code', () => {
  const raw = 'Motivational Hall\nGate no 1, Opposite Gulshan Ground Near Panama Chowk\nJammu- 180012';
  const formatted = formatAddress(raw);
  assert.equal(
    formatted,
    'Motivational Hall, Gate no 1, Opposite Gulshan Ground Near Panama Chowk, Jammu'
  );
});

test('formatAddress - preserves lines that already have commas and strips pin', () => {
  const raw = 'Papa Pagli Kala Kendra Stree Sanstha,\n101 1st Floor, Matunga C.R.,\nMumbai- 400019';
  const formatted = formatAddress(raw);
  assert.equal(
    formatted,
    'Papa Pagli Kala Kendra Stree Sanstha, 101 1st Floor, Matunga C.R., Mumbai'
  );
});

test('formatAddress - handles US zip code', () => {
  const raw = 'Isha Los Angeles, 7045 Farralone Avenue\nCanoga Park, CA 91303';
  const formatted = formatAddress(raw);
  assert.equal(
    formatted,
    'Isha Los Angeles, 7045 Farralone Avenue, Canoga Park, CA'
  );
});

test('formatAddress - handles PIN code prefix with colon or hyphen', () => {
  const raw = 'Sadhguru Sannidhi\nPalayapalayam\nErode, Tamil Nadu. PIN: 638009';
  const formatted = formatAddress(raw);
  assert.equal(
    formatted,
    'Sadhguru Sannidhi, Palayapalayam, Erode, Tamil Nadu'
  );
});

test('extractShortLink - extracts isha.co short links from raw URLs and WhatsApp text', () => {
  const rawMsg = '[14/10, 3:13 pm] Archana Content Team Isha: https://Isha.co/GuruPooja-Satellite';
  assert.equal(
    extractShortLink(rawMsg),
    'https://Isha.co/GuruPooja-Satellite'
  );

  const directUrl = 'https://isha.co/IE-Hadapsar';
  assert.equal(extractShortLink(directUrl), 'https://isha.co/IE-Hadapsar');

  const withoutProtocol = 'isha.co/GuruPooja-Mulund';
  assert.equal(
    extractShortLink(withoutProtocol),
    'https://isha.co/GuruPooja-Mulund'
  );
});

test('normalizeShortLinkUrl - cleans and normalizes links', () => {
  const rawMsg = '[14/10, 3:13 pm] Archana: https://Isha.co/GuruPooja-Satellite/';
  assert.equal(
    normalizeShortLinkUrl(rawMsg),
    'https://isha.co/GuruPooja-Satellite'
  );
});

test('detectProgramType - detects types correctly', () => {
  assert.equal(
    detectProgramType({ title: 'Guru Pooja' }, 'https://Isha.co/GuruPooja-Satellite'),
    'guru_pooja'
  );
  assert.equal(
    detectProgramType({ title: '7-Day Inner Engineering' }, 'https://isha.co/IE7-Mumbai'),
    'ie7'
  );
  assert.equal(
    detectProgramType({ title: 'Inner Engineering' }, 'https://isha.co/IE7First-Pune'),
    'ie7_first'
  );
  assert.equal(
    detectProgramType({ title: 'Inner Engineering' }, 'https://isha.co/IE-One-Week-Pune'),
    'ie4_one_week'
  );
  assert.equal(
    detectProgramType({ title: 'Inner Engineering' }, 'https://isha.co/IE-Hadapsar'),
    'ie4'
  );
});

test('renderMessage - renders Guru Pooja message with clean address and center', () => {
  const rawProgram = {
    title: 'Guru Pooja',
    date: '23 - 25 Oct 2026',
    address: 'Shivalik Greens\n10, Shivalik Greens, Ambli, Bopal Ambli Road,\nAhmedabad- 380058',
    city: 'Ahmedabad',
    language: 'english',
    details: '<b>Session Timings:</b> 8:00 AM to 7:00 pm',
    contacts: [{ contact_phone: '7567125147/8799633605' }],
  };

  const shortLink = 'https://Isha.co/GuruPooja-Satellite';
  const normalized = normalizeProgram(rawProgram, shortLink);
  const message = renderMessage('guru_pooja', normalized, shortLink);

  assert.match(message, /Details of the Gurupooja program in Satellite/);
  assert.match(message, /23 - 25 October/);
  assert.match(message, /8:00 am to 7:00 pm/);
  assert.match(
    message,
    /🏫 Shivalik Greens, 10, Shivalik Greens, Ambli, Bopal Ambli Road, Ahmedabad/
  );
  assert.match(message, /📞 7567125147 \/ 8799633605/);
  assert.match(message, /🔗 https:\/\/isha\.co\/GuruPooja-Satellite/);
});

test('renderMessage - renders Guru Pooja 1 week to go message with short month and clean address', () => {
  const rawProgram = {
    title: 'Guru Pooja',
    date: '23 - 25 Oct 2026',
    address: 'Alamu Hall\n8th Road, Near Diamond Garden, Opp. Ahobila Mutt Mandir, Chembur,\nMumbai- 400071',
    city: 'Mumbai',
    language: 'english',
    details: '<b>Session Timings:</b> 8:00 AM to 7:00 pm',
    contacts: [{ contact_phone: '9152281112/8451865445' }],
  };

  const shortLink = 'https://Isha.co/GuruPooja-Chembur';
  const normalized = normalizeProgram(rawProgram, shortLink);
  const message = renderMessage('guru_pooja_one_week', normalized, shortLink);

  assert.match(message, /One week to go for the Guru Pooja Training Program in Chembur: - Few seats available/);
  assert.match(message, /23 - 25 Oct/);
  assert.match(message, /8 am to 7 pm/);
  assert.match(
    message,
    /🏫 Alamu Hall, 8th Road, Near Diamond Garden, Opp. Ahobila Mutt Mandir, Chembur, Mumbai/
  );
  assert.match(message, /📞 9152281112 \/ 8451865445/);
  assert.match(message, /🔗https:\/\/isha\.co\/GuruPooja-Chembur/);
});

test('isAroundOneWeekLater - checks if date is 4 to 11 days away', () => {
  const ref = new Date(2026, 10, 22); // Nov 22, 2026

  // 11 days away (3 Dec 2026) -> true
  assert.equal(isAroundOneWeekLater('3 - 6 Dec 2026', ref), true);

  // 7 days away (29 Nov 2026) -> true
  assert.equal(isAroundOneWeekLater('29 Nov - 2 Dec 2026', ref), true);

  // 4 days away (26 Nov 2026) -> true
  assert.equal(isAroundOneWeekLater('26 - 29 Nov 2026', ref), true);

  // 3 days away (25 Nov 2026) -> false (too soon)
  assert.equal(isAroundOneWeekLater('25 - 28 Nov 2026', ref), false);

  // 12 days away (4 Dec 2026) -> false (too far)
  assert.equal(isAroundOneWeekLater('4 - 7 Dec 2026', ref), false);

  // Past date -> false
  assert.equal(isAroundOneWeekLater('10 - 13 Nov 2026', ref), false);
});

test('detectProgramType - auto-detects one-week type when date is around one week later', () => {
  const ref = new Date(2026, 10, 22); // Nov 22, 2026

  // 11 days away -> ie4_one_week
  assert.equal(
    detectProgramType(
      { title: 'Inner Engineering', dateRaw: '3 - 6 Dec 2026' },
      'https://isha.co/IE-Margao',
      '',
      ref
    ),
    'ie4_one_week'
  );

  // 18 days away -> ie4
  assert.equal(
    detectProgramType(
      { title: 'Inner Engineering', dateRaw: '10 - 13 Dec 2026' },
      'https://isha.co/IE-Surat',
      '',
      ref
    ),
    'ie4'
  );

  // 18 days away but context has "one week" -> ie4_one_week
  assert.equal(
    detectProgramType(
      { title: 'Inner Engineering', dateRaw: '10 - 13 Dec 2026' },
      'https://isha.co/IE-Surat',
      'kindly prepare One Week To Go post',
      ref
    ),
    'ie4_one_week'
  );

  // Guru Pooja 7 days away -> guru_pooja_one_week
  assert.equal(
    detectProgramType(
      { title: 'Guru Pooja', dateRaw: '29 Nov - 1 Dec 2026' },
      'https://isha.co/GuruPooja-Satellite',
      '',
      ref
    ),
    'guru_pooja_one_week'
  );
});

test('resolveCenterCity - resolves center and city combinations correctly', () => {
  // Goa centers
  assert.equal(resolveCenterCity('Vasco', 'Goa'), 'Vasco, Goa');
  assert.equal(resolveCenterCity('Margao', 'Goa'), 'Margao, Goa');
  assert.equal(resolveCenterCity('Margao', 'Margao', 'Near KTC Bus Stand, Margao - 403601'), 'Margao, Goa');
  assert.equal(resolveCenterCity('Panaji', 'Panaji'), 'Panaji, Goa');

  // Multi-center metro areas
  assert.equal(resolveCenterCity('Kothrud', 'Pune'), 'Kothrud, Pune');
  assert.equal(resolveCenterCity('Kondhwa', 'Pune'), 'Kondhwa, Pune');
  assert.equal(resolveCenterCity('Prabhadevi', 'Mumbai'), 'Prabhadevi, Mumbai');
  assert.equal(resolveCenterCity('Satellite', 'Ahmedabad'), 'Satellite, Ahmedabad');

  // Standalone cities
  assert.equal(resolveCenterCity('Bhopal', 'Bhopal'), 'Bhopal');
  assert.equal(resolveCenterCity('Indore', 'Indore'), 'Indore');
  assert.equal(resolveCenterCity('Surat', 'Surat'), 'Surat');
  assert.equal(resolveCenterCity('Rajkot', 'Rajkot'), 'Rajkot');

  // Overlapping center names that already contain city
  assert.equal(resolveCenterCity('South Mumbai', 'Mumbai'), 'South Mumbai');
  assert.equal(resolveCenterCity('Pune Camp', 'Pune'), 'Pune Camp');
});

test('renderMessage - renders ie4_one_week message with centerCity and clean link', () => {
  const vascoProg = {
    title: 'Inner Engineering Total',
    date: '6 - 9 Aug 2026',
    address: 'Vasco Community Center, Vasco, Goa - 403802',
    city: 'Goa',
    language: 'english',
    contacts: [{ contact_phone: '7875085711 / 8799966842' }],
  };
  const vascoLink = 'https://Isha.co/IE-Vasco';
  const normVasco = normalizeProgram(vascoProg, vascoLink);
  const msgVasco = renderMessage('ie4_one_week', normVasco, vascoLink);

  assert.match(msgVasco, /in Vasco, Goa - A few seats available/);
  assert.match(msgVasco, /🗓️ \*6-9 Aug\*/);
  assert.match(msgVasco, /https:\/\/isha\.co\/IE-Vasco/);
  assert.match(msgVasco, /7875085711 \/ 8799966842/);

  const bhopalProg = {
    title: 'Inner Engineering Total',
    date: '13 - 16 Aug 2026',
    address: 'Bhopal Center, MP - 462001',
    city: 'Bhopal',
    language: 'hindi',
    contacts: [{ contact_phone: '7037681848 / 8871702856' }],
  };
  const bhopalLink = 'https://Isha.co/IE-Bhopal';
  const normBhopal = normalizeProgram(bhopalProg, bhopalLink);
  const msgBhopal = renderMessage('ie4_one_week', normBhopal, bhopalLink);

  assert.match(msgBhopal, /in Bhopal - A few seats available/);
  assert.match(msgBhopal, /🗓️ \*13-16 Aug\*/);
  assert.match(msgBhopal, /https:\/\/isha\.co\/IE-Bhopal/);

  const kothrudProg = {
    title: 'Inner Engineering Total',
    date: '13 - 16 Aug 2026',
    address: 'Kothrud Hall, Kothrud, Pune - 411038',
    city: 'Pune',
    language: 'english',
    contacts: [{ contact_phone: '9822000000 / 9822000001' }],
  };
  const kothrudLink = 'https://Isha.co/IE-Kothrud';
  const normKothrud = normalizeProgram(kothrudProg, kothrudLink);
  const msgKothrud = renderMessage('ie4_one_week', normKothrud, kothrudLink);

  assert.match(msgKothrud, /in Kothrud, Pune - A few seats available/);
});


