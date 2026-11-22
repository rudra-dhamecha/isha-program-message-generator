const REDIRECT_STATUSES = new Set([301, 302, 303, 307, 308]);

const FETCH_HEADERS = {
  'User-Agent':
    'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/148.0.0.0 Safari/537.36',
  Accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
};

const API_HEADERS = {
  'sec-ch-ua-platform': '"Linux"',
  Referer: 'https://isha.sadhguru.org/',
  'User-Agent': FETCH_HEADERS['User-Agent'],
  Accept: 'application/json, text/plain, */*',
  'sec-ch-ua':
    '"Chromium";v="148", "Brave";v="148", "Not/A)Brand";v="99"',
  'sec-ch-ua-mobile': '?0',
};

const SCHEDULE_API =
  'https://api.ishafoundation.org/scheduleApi/api.php';

/** @typedef {'ie4' | 'ie4_one_week' | 'ie7' | 'ie7_first' | 'guru_pooja' | 'ie4_2nd_post'} ProgramKind */

export const PROGRAM_TYPES = [
  {
    id: 'ie4',
    label: 'Inner Engineering 4 Days',
    preview: `✨ *Inner Engineering Program ({language}) in {centerCity} from {dateIe4}*

🪷 Designed by Sadhguru, Inner Engineering is a transformative program featuring simple yogic practices, guided sessions, meditative processes and the powerful 21-minute Shambhavi Mahamudra kriya

The program can establish a foundation of health, exuberance and a chemistry of blissfulness within, leading to a joyful, fulfilling life. 😃

🍃What is Inner Engineering?
Know more: https://youtu.be/L9-WwLCy8XY

For more information and registration, click here:
{shortLink}

📞For queries, contact: {phone1} / {phone2}

In Love, Light and Laughter 🌸
Isha Volunteers`,
  },
  {
    id: 'ie4_one_week',
    label: 'One week to go 4-day Inner Engineering',
    preview: `🧘‍♀️ *One week to go* for the *4-day Inner Engineering program ({language})* in {centerCity} - A few seats available

Sadhguru offers *Inner Engineering* program - tools for wellbeing and initiation into the very powerful *Shambhavi Mahamudra Kriya*. 🧘🏻‍♂️

👭👬Please share this opportunity with your friends and family and help them take a step towards their inner growth.

🗓️ *{dateIe4OneWeek}*

*Click here for details and registration*
{shortLink}
📞 For queries
{phone1} / {phone2}

Pranam 🙏🏻
Isha Volunteers`,
  },
  {
    id: 'ie7',
    label: 'Inner Engineering 7 Days',
    preview: `🪔🪷🪔🪷🪔🪷🪔🪷

*📯 7-day Inner Engineering program ({language}) in {centerCity}*

🌸 Inner Engineering is a 7-day course that provides tools and solutions to help manage stress, overcome anxiety and live joyful life.

🌸 Watch Sadhguru's video, where he talks about Inner Engineering: https://youtu.be/S2uINxm_wbc?feature=shared

*Upcoming Program: {dateIe7}*

🌸 Click here to register:
{shortLink}

Pranam
Isha Volunteers`,
  },
  {
    id: 'ie7_first',
    label: 'Inner Engineering 7 Days First Message',
    preview: `🌻🌼🌻🌼🌻🌼🌻🌼🌻🌼🌻
*7-day Inner Engineering program in {centerCity} ({language})*

✨ We are excited to inform you that the 7-day in-person Inner Engineering program in {language} is happening in *{centerCity}*.

*🗓  {dateIe7First}*

*⏰ Session timings*

 🌿 Wednesday to Saturday; Monday and Tuesday.
*🕘  6:00 to 9:00 am*
          Or
        *6:30 to 9:30 pm*

 🌿 {sundayDate}
*🕘 7:00 am to 5:00 pm*

*🏡 Venue* {venue}

*Click here to register*
{shortLink}

*📞 For queries, please contact*
{phone1} / {phone2}

Pranam 🙏
Isha Volunteers`,
  },
  {
    id: 'guru_pooja',
    label: 'Guru Pooja',
    preview: `🪔 🌸 🪔 🌸 🪔 🌸

*Guru Pooja is a device to invite a dimension that dispels your darkness. - Sadhguru*

In this video, Sadhguru explains how Guru Pooja is a kind of device to make yourself into a possibility where you invite a dimension to dispel darkness.
https://youtu.be/obQjvnG00SA

🔹 *Details of the Gurupooja program in {center}*

🗓️ *{dateGp}*
🕰️ *{timing}*
🏫 {venue}
📞 {phone1} / {phone2}
*Click here to register*
🔗 {shortLink}

🔹Completion of Inner Engineering program (including Shambhavi Mahamudra Kriya) is a prerequisite.
🔹 Attendance is mandatory for all days.
🔹If you wish to *Volunteer* for this program, please fill the following form: [link to volunteer form]

Pranam 🙏`,
  },
  {
    id: 'guru_pooja_one_week',
    label: 'One week to go Guru Pooja',
    preview: `🪔🌸🪔🌸🪔🌸🪔🌸🪔🌸🪔

*One week to go for the Guru Pooja Training Program in {center}: - Few seats available*

*_Guru Pooja – An Invitation to the Divine_*

In this article, Sadhguru explains how Guru Pooja is a process of making yourself choiceless so that the divine also has no choice but to be with you. https://bit.ly/GuruPuja_AnInvitationToTheDivine

🪷 *Details of program* 

🗓️ *{dateGpOneWeek}* 
🕰️ *{timingGp}* 
🏫 {venue}

📞 {phone1} / {phone2}
*Click here to register*
🔗{shortLink}

📌 Completion of Inner Engineering program (including Shambhavi Mahamudra Kriya) is a prerequisite.
📌 Attendance is mandatory for all days. 


Pranam 🙏🌼`,
  },
  {
    id: 'ie4_2nd_post',
    label: '4 Day Inner Engineering 2nd Post program',
    preview: `*4 day Inner Engineering Program in {centerCity} {dateIe4Post}*

Step into a transformative journey that allows you to explore deeper dimensions to create balance and harmony in life.💥🌞🌼🔥

Looking for more inspiration to take the first step? 👣

Read thousands of stories of transformation here:
isha.co/share-ie

🗓️ *{dateIe4Post}*
🏠 *{centerCity}*
 
*Register Here:* {shortLink}`,
  },
];

export function extractShortLink(text) {
  if (!text || typeof text !== 'string') return null;
  const match = text.match(/https?:\/\/(?:[a-zA-Z0-9-]+\.)?isha\.co\/[^\s)\]>]+/i);
  if (match) return match[0];
  const noProto = text.match(/\b(?:[a-zA-Z0-9-]+\.)?isha\.co\/[^\s)\]>]+/i);
  return noProto ? `https://${noProto[0]}` : null;
}

export function normalizeShortLinkUrl(raw) {
  let trimmed = (raw || '').trim();
  const extracted = extractShortLink(trimmed);
  if (extracted) {
    trimmed = extracted;
  }
  if (!/^https?:\/\//i.test(trimmed)) {
    trimmed = `https://${trimmed}`;
  }
  try {
    const u = new URL(trimmed);
    u.hostname = u.hostname.toLowerCase();
    u.protocol = u.protocol.toLowerCase();
    return u.toString().replace(/\/+$/, '');
  } catch {
    return trimmed.replace(/\/+$/, '');
  }
}

export function assertShortLinkOnly(raw) {
  const normalized = normalizeShortLinkUrl(raw);
  let u;
  try {
    u = new URL(normalized);
  } catch {
    throw new Error(
      'Invalid URL. Pass a full short link, e.g. https://isha.co/IE-Hadapsar'
    );
  }

  const host = u.hostname.toLowerCase();
  const isIshaShort =
    host === 'isha.co' || host.endsWith('.isha.co');

  if (!isIshaShort) {
    throw new Error(
      'Only Isha short links are accepted (hostname must be isha.co).'
    );
  }

  if (u.pathname.includes('program-details')) {
    throw new Error(
      'Pass the short link only, not a program-details page URL.'
    );
  }
}

export async function getProgramIdFromShortLinkRedirect(shortLink) {
  let currentUrl = normalizeShortLinkUrl(shortLink);

  // Follow redirect hops (handles http->https, trailing slashes, intermediate shortlink hops)
  const MAX_HOPS = 10;
  for (let hop = 0; hop < MAX_HOPS; hop++) {
    const res = await fetch(currentUrl, {
      redirect: 'manual',
      headers: FETCH_HEADERS,
    });

    if (REDIRECT_STATUSES.has(res.status)) {
      const location = res.headers.get('Location');
      if (!location) {
        throw new Error('Redirect response has no Location header.');
      }
      const target = new URL(location, currentUrl);
      const id =
        target.searchParams.get('id') ||
        target.searchParams.get('program_id');
      if (id) {
        res.body?.cancel?.();
        return id;
      }

      const match = target.pathname.match(/\/program-details\/(\d+)/i);
      if (match) {
        res.body?.cancel?.();
        return match[1];
      }

      currentUrl = target.href;
      res.body?.cancel?.();
      continue;
    }

    // If it reached a non-redirect status (e.g. 200 OK), check if URL has the id
    try {
      const parsed = new URL(currentUrl);
      const id =
        parsed.searchParams.get('id') ||
        parsed.searchParams.get('program_id');
      if (id) {
        res.body?.cancel?.();
        return id;
      }
    } catch {
      // ignore
    }

    res.body?.cancel?.();
    break;
  }

  // Fallback: If not found through manual hops, use standard redirect follow
  try {
    const followRes = await fetch(currentUrl, {
      redirect: 'follow',
      headers: FETCH_HEADERS,
    });
    followRes.body?.cancel?.();
    const finalTarget = new URL(followRes.url);
    const finalId =
      finalTarget.searchParams.get('id') ||
      finalTarget.searchParams.get('program_id');
    if (finalId) return finalId;
  } catch {
    // ignore
  }

  throw new Error(`No program id in redirect Location: ${currentUrl}`);
}

export async function fetchProgramDetails(programId) {
  const qs = new URLSearchParams({
    option: 'com_program',
    v: '2',
    format: 'json',
    task: 'details',
    program_id: programId,
  });

  const res = await fetch(`${SCHEDULE_API}?${qs}`, { headers: API_HEADERS });

  if (!res.ok) {
    throw new Error(`Program API HTTP ${res.status}`);
  }

  const data = await res.json();
  if (!Array.isArray(data) || !data[0]) {
    throw new Error('Program API returned no program for this id.');
  }

  return data[0];
}

export async function fetchProgramFromShortLink(shortLink) {
  assertShortLinkOnly(shortLink);
  const normalized = normalizeShortLinkUrl(shortLink);
  const programId = await getProgramIdFromShortLinkRedirect(normalized);
  const program = await fetchProgramDetails(programId);
  return normalizeProgram(program, normalized);
}

export function formatAddress(address) {
  if (!address || typeof address !== 'string') return null;

  const lines = address
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);

  if (lines.length === 0) return null;

  // Add punctuation after lines if missing (especially first place name and intermediate lines)
  const formattedLines = lines.map((line, index) => {
    if (index < lines.length - 1) {
      if (!/[,;.:]$/.test(line)) {
        return `${line},`;
      }
    }
    return line;
  });

  let fullAddress = formattedLines.join(' ');

  // Remove pin code / postal code from the end:
  // e.g. "- 380058", ", 380058", " 380058", " - 380 058", "PIN: 380058", "CA 91303"
  fullAddress = fullAddress.replace(
    /(?:[,\s.–\-]+|\s*(?:pin(?:\s*code)?|pincode)\s*[:.-]?\s*)\b(?:\d{6}|\d{3}\s*\d{3}|\d{5}(?:-\d{4})?)\b\s*[.]?$/i,
    ''
  );

  // Clean up any remaining trailing punctuation (commas, dashes, periods, spaces)
  fullAddress = fullAddress.replace(/[,\s.–\-.]+$/, '').replace(/\s+/g, ' ').trim();

  return fullAddress;
}

export function parseContactPhones(raw) {
  if (!raw || typeof raw !== 'string') return null;
  const parts = raw
    .split(/\s*\/\s*/)
    .map((s) => s.trim())
    .filter(Boolean);
  return parts.length ? parts : null;
}

function capitalizeWord(s) {
  if (!s || typeof s !== 'string') return null;
  return s.charAt(0).toUpperCase() + s.slice(1).toLowerCase();
}

function capitalizePhrase(s) {
  if (!s || typeof s !== 'string') return '';
  return s.split(/[\s_-]+/).map(w => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()).join(' ');
}

export function extractCenter(program, shortLink) {
  // 1. Try to extract from shortLink (e.g. IE-Chinchwad -> Chinchwad, GuruPooja-Mulund -> Mulund)
  let candidateFromShortLink = null;
  if (shortLink) {
    try {
      const u = new URL(shortLink);
      const pathname = u.pathname;
      const lastPart = pathname.substring(pathname.lastIndexOf('/') + 1);
      // Strip common prefixes: IE, IE4, IE7, GP, GuruPooja, IE7First, plus campaign tokens: One-Week, 1-Week, 2nd-Post
      let name = lastPart.replace(/^(?:(?:IE[47]?|GP|GuruPooja|IE7First)[-_]*)?(?:(?:One[-_]?Week|1[-_]?Week|2nd[-_]?Post|Post[-_]?Program)[-_]*)?/i, '');
      // Strip common suffixes: language, timing, batch, months
      name = name.replace(/-(?:Eve|Morning|Hindi|Eng|English|Tamil|Kan|Kannada|Tel|Telugu|Mar|Marathi|Guj|Gujarati|Pub|Aft|Night|Weekend|Batch\d*|Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Sept|Oct|Nov|Dec).*$/i, '');
      if (name) {
        candidateFromShortLink = capitalizePhrase(name);
      }
    } catch (e) {
      // ignore
    }
  }

  // 2. Try to extract from amount[0].name
  let candidateFromAmount = null;
  const amountName = program.amount?.[0]?.name;
  if (amountName) {
    const parts = amountName.split(',');
    if (parts.length >= 2) {
      let candidate = parts[1].trim();
      candidate = candidate.replace(/\s*\d{1,2}\s*[-–]\s*\d{1,2}.*$/i, '').trim();
      if (candidate && !/^\d+$/.test(candidate) && !/^(english|hindi|tamil|telugu|kannada|marathi|gujarati)$/i.test(candidate)) {
        candidateFromAmount = capitalizePhrase(candidate);
      }
    }
  }

  // If short link only provided the general city (e.g. IE-Pune) and amount contains a specific sub-center (e.g. Kothrud), prefer amount!
  const cityCap = program.city ? capitalizePhrase(program.city) : null;
  if (
    candidateFromShortLink &&
    cityCap &&
    candidateFromShortLink.toLowerCase() === cityCap.toLowerCase() &&
    candidateFromAmount
  ) {
    return candidateFromAmount;
  }

  if (candidateFromShortLink) {
    return candidateFromShortLink;
  }

  if (candidateFromAmount) {
    return candidateFromAmount;
  }

  return cityCap;
}

export function resolveCenterCity(center, city, address = '') {
  const normCenter = (center || '').trim();
  const normCity = (city || '').trim();
  const normAddr = (address || '').toLowerCase();

  const GOA_TOWNS = new Set([
    'vasco',
    'margao',
    'madgaon',
    'panaji',
    'panjim',
    'mapusa',
    'ponda',
    'porvorim',
  ]);
  const isGoaPincode = /\b403\d{3}\b/.test(address);
  const isGoaMentioned =
    normAddr.includes('goa') ||
    normCity.toLowerCase() === 'goa' ||
    normCenter.toLowerCase() === 'goa';
  const isGoaTown =
    GOA_TOWNS.has(normCenter.toLowerCase()) ||
    GOA_TOWNS.has(normCity.toLowerCase());
  const isGoa = isGoaPincode || isGoaMentioned || isGoaTown;

  if (isGoa) {
    let town = '';
    if (GOA_TOWNS.has(normCenter.toLowerCase())) {
      town = normCenter;
    } else if (GOA_TOWNS.has(normCity.toLowerCase())) {
      town = normCity;
    } else if (normCenter && normCenter.toLowerCase() !== 'goa') {
      town = normCenter;
    } else if (normCity && normCity.toLowerCase() !== 'goa') {
      town = normCity;
    }

    if (town) {
      return `${town}, Goa`;
    }
    return 'Goa';
  }

  if (!normCenter && !normCity) return '____';
  if (!normCenter) return normCity;
  if (!normCity) return normCenter;

  if (normCenter.toLowerCase() === normCity.toLowerCase()) {
    return normCity;
  }

  if (normCenter.toLowerCase().includes(normCity.toLowerCase())) {
    return normCenter;
  }

  return `${normCenter}, ${normCity}`;
}

/** IE 4 body text: "28 to 31 May" (year stripped, first dash → "to") */
export function formatDateIe4(rawDate) {
  if (!rawDate) return '____';
  return rawDate
    .replace('-', 'to')
    .replace(/\d{4}/, '')
    .trim();
}

/** IE 4 one-week reminder: "19-22 Sept" */
export function formatDateIe4OneWeek(rawDate) {
  const range = parseProgramDateRange(rawDate);
  if (!range) return '____';

  const { start, end } = range;
  const startDay = start.getDate();
  const endDay = end.getDate();
  const startMonth = start.getMonth();
  const endMonth = end.getMonth();

  if (startMonth === endMonth) {
    return `${startDay}-${endDay} ${MONTH_SHORT[startMonth]}`;
  }

  return `${startDay} ${MONTH_SHORT[startMonth]} - ${endDay} ${MONTH_SHORT[endMonth]}`;
}

/** IE 7 banner line: "22-28 April" */
export function formatDateIe7(rawDate) {
  if (!rawDate) return '____';
  return rawDate.replace(/\s*\d{4}\s*$/, '').replace(/\s+/g, ' ').trim();
}

/** Guru Pooja date line: "13 - 15 November" */
export function formatDateGp(rawDate) {
  const range = parseProgramDateRange(rawDate);
  if (!range) {
    if (!rawDate) return '____';
    return rawDate.replace(/\s*\d{4}\s*$/, '').replace(/\s+/g, ' ').trim();
  }

  const { start, end } = range;
  const startDay = start.getDate();
  const endDay = end.getDate();
  const startMonth = start.getMonth();
  const endMonth = end.getMonth();

  if (startMonth === endMonth) {
    return `${startDay} - ${endDay} ${MONTH_FULL[startMonth]}`;
  }

  return `${startDay} ${MONTH_FULL[startMonth]} - ${endDay} ${MONTH_FULL[endMonth]}`;
}

/** Guru Pooja 1-week date line: "22 - 24 Nov" */
export function formatDateGpOneWeek(rawDate) {
  const range = parseProgramDateRange(rawDate);
  if (!range) {
    if (!rawDate) return '____';
    return rawDate.replace(/\s*\d{4}\s*$/, '').replace(/\s+/g, ' ').trim();
  }

  const { start, end } = range;
  const startDay = start.getDate();
  const endDay = end.getDate();
  const startMonth = start.getMonth();
  const endMonth = end.getMonth();

  if (startMonth === endMonth) {
    return `${startDay} - ${endDay} ${MONTH_SHORT[startMonth]}`;
  }

  return `${startDay} ${MONTH_SHORT[startMonth]} - ${endDay} ${MONTH_SHORT[endMonth]}`;
}

const MONTH_INDEX = {
  january: 0,
  jan: 0,
  february: 1,
  feb: 1,
  march: 2,
  mar: 2,
  april: 3,
  apr: 3,
  may: 4,
  june: 5,
  jun: 5,
  july: 6,
  jul: 6,
  august: 7,
  aug: 7,
  september: 8,
  sep: 8,
  sept: 8,
  october: 9,
  oct: 9,
  november: 10,
  nov: 10,
  december: 11,
  dec: 11,
};

const MONTH_SHORT = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sept',
  'Oct',
  'Nov',
  'Dec',
];

const MONTH_FULL = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

function monthIndex(name) {
  if (!name) return null;
  return MONTH_INDEX[name.toLowerCase()] ?? null;
}

/** @returns {{ start: Date, end: Date } | null} */
export function parseProgramDateRange(rawDate) {
  if (!rawDate || typeof rawDate !== 'string') return null;

  const normalized = rawDate.replace(/\s+/g, ' ').trim();

  let m = normalized.match(
    /^(\d{1,2})\s+(\w+)\s*[-–]\s*(\d{1,2})\s+(\w+)\s+(\d{4})$/i
  );
  if (m) {
    const startMonth = monthIndex(m[2]);
    const endMonth = monthIndex(m[4]);
    const year = Number(m[5]);
    if (startMonth == null || endMonth == null) return null;
    const start = new Date(year, startMonth, Number(m[1]));
    const end = new Date(year, endMonth, Number(m[3]));
    if (start > end) return null;
    return { start, end };
  }

  m = normalized.match(/^(\d{1,2})\s*[-–]\s*(\d{1,2})\s+(\w+)\s+(\d{4})$/i);
  if (m) {
    const month = monthIndex(m[3]);
    const year = Number(m[4]);
    if (month == null) return null;
    const start = new Date(year, month, Number(m[1]));
    const end = new Date(year, month, Number(m[2]));
    if (start > end) return null;
    return { start, end };
  }

  return null;
}

/** IE 7 first message banner: "16-22 Oct 2024" */
export function formatDateIe7First(rawDate) {
  const range = parseProgramDateRange(rawDate);
  if (!range) return '____';

  const { start, end } = range;
  const year = start.getFullYear();
  const startDay = start.getDate();
  const endDay = end.getDate();
  const startMonth = start.getMonth();
  const endMonth = end.getMonth();

  if (startMonth === endMonth) {
    return `${startDay}-${endDay} ${MONTH_SHORT[startMonth]} ${year}`;
  }

  return `${startDay} ${MONTH_SHORT[startMonth]} - ${endDay} ${MONTH_SHORT[endMonth]} ${year}`;
}

/** IE 7 first message Sunday line: "Sunday, 20 October" */
export function formatSundayDate(rawDate) {
  const range = parseProgramDateRange(rawDate);
  if (!range) return 'Sunday, ____';

  const cursor = new Date(range.start);
  while (cursor <= range.end) {
    if (cursor.getDay() === 0) {
      const day = cursor.getDate();
      const month = MONTH_FULL[cursor.getMonth()];
      return `Sunday, ${day} ${month}`;
    }
    cursor.setDate(cursor.getDate() + 1);
  }

  return 'Sunday, ____';
}

export function formatDateIe4Post(rawDate) {
  const range = parseProgramDateRange(rawDate);
  if (!range) return rawDate || '____';

  const { start, end } = range;
  const year = start.getFullYear();
  const startDay = start.getDate();
  const endDay = end.getDate();
  const startMonth = start.getMonth();
  const endMonth = end.getMonth();

  if (startMonth === endMonth) {
    return `${startDay}-${endDay} ${MONTH_FULL[startMonth]} ${year}`;
  }

  return `${startDay} ${MONTH_FULL[startMonth]} - ${endDay} ${MONTH_FULL[endMonth]} ${year}`;
}

function extractTiming(program) {
  const o = program.override_session_timings;
  if (typeof o === 'string' && o.trim()) return o.trim();

  const text = (program.details || '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  const m = text.match(
    /\d{1,2}(?::\d{2})?\s*(?:am|pm)\b[^.]{0,60}?(?:to|-|–)\s*\d{1,2}(?::\d{2})?\s*(?:am|pm)/i
  );
  if (m) {
    return m[0]
      .replace(/\s+/g, ' ')
      .replace(/\bAM\b/g, 'am')
      .replace(/\bPM\b/g, 'pm')
      .trim();
  }

  return '____';
}

export function normalizeProgram(program, shortLink) {
  const phones = parseContactPhones(program.contacts?.[0]?.contact_phone);
  const center = extractCenter(program, shortLink);
  const centerCity = resolveCenterCity(center, program.city, program.address);
  return {
    phones,
    dateRaw: program.date ?? null,
    location: formatAddress(program.address),
    city: program.city ?? null,
    language: capitalizeWord(program.language),
    title: program.title ?? null,
    timing: extractTiming(program),
    venue: formatAddress(program.address),
    center,
    centerCity,
  };
}

export function isAroundOneWeekLater(rawDate, referenceDate = new Date()) {
  const range = parseProgramDateRange(rawDate);
  if (!range) return false;

  const { start } = range;
  const startDay = new Date(start.getFullYear(), start.getMonth(), start.getDate());
  const refDay = new Date(
    referenceDate.getFullYear(),
    referenceDate.getMonth(),
    referenceDate.getDate()
  );

  const diffMs = startDay.getTime() - refDay.getTime();
  const diffDays = Math.round(diffMs / (1000 * 60 * 60 * 24));

  // Around one week later: 4 to 11 days away
  return diffDays >= 4 && diffDays <= 11;
}

export function detectProgramType(
  normalized,
  shortLink,
  contextText = '',
  referenceDate = new Date()
) {
  const url = (shortLink || '').toLowerCase();
  const title = (normalized?.title || '').toLowerCase();
  const ctx = (contextText || '').toLowerCase();

  const isGp =
    url.includes('gurupooja') ||
    url.includes('/gp-') ||
    url.includes('-gp-') ||
    title.includes('guru pooja');

  const dateIsOneWeek = normalized?.dateRaw
    ? isAroundOneWeekLater(normalized.dateRaw, referenceDate)
    : false;

  const isOneWeek =
    url.includes('one-week') ||
    url.includes('oneweek') ||
    url.includes('1-week') ||
    ctx.includes('1 week') ||
    ctx.includes('one week') ||
    dateIsOneWeek;

  if (isGp && isOneWeek) {
    return 'guru_pooja_one_week';
  }

  if (isGp) {
    return 'guru_pooja';
  }

  if (url.includes('ie7first')) {
    return 'ie7_first';
  }

  if (
    url.includes('ie7') ||
    title.includes('7-day') ||
    title.includes('7 day') ||
    title.includes('7 days')
  ) {
    return 'ie7';
  }

  if (isOneWeek) {
    return 'ie4_one_week';
  }

  if (url.includes('2nd-post') || url.includes('post-program')) {
    return 'ie4_2nd_post';
  }

  return 'ie4';
}

/** @param {ProgramKind} kind */
function buildPlaceholders(normalized, shortLink) {
  const p1 = normalized.phones?.[0] ?? '____';
  const p2 = normalized.phones?.[1] ?? '____';
  const city = normalized.city ?? '____';
  const lang = normalized.language ?? '____';

  const center = normalized.center || city;
  const centerCity =
    normalized.centerCity ||
    resolveCenterCity(center, city, normalized.venue || normalized.location);

  const rawTiming = normalized.timing ?? '____';
  const timingGp = rawTiming.replace(/:00\b/g, '');

  return {
    language: lang,
    city,
    center,
    centerCity,
    dateIe4: formatDateIe4(normalized.dateRaw),
    dateIe4OneWeek: formatDateIe4OneWeek(normalized.dateRaw),
    dateIe4Post: formatDateIe4Post(normalized.dateRaw),
    dateIe7: formatDateIe7(normalized.dateRaw),
    dateIe7First: formatDateIe7First(normalized.dateRaw),
    sundayDate: formatSundayDate(normalized.dateRaw),
    dateGp: formatDateGp(normalized.dateRaw),
    dateGpOneWeek: formatDateGpOneWeek(normalized.dateRaw),
    timing: rawTiming,
    timingGp,
    venue: normalized.venue ?? '____',
    phone1: p1,
    phone2: p2,
    shortLink: normalizeShortLinkUrl(shortLink),
  };
}

function fillTemplate(template, placeholders) {
  return template.replace(/\{(\w+)\}/g, (_, key) =>
    placeholders[key] != null ? String(placeholders[key]) : `{${key}}`
  );
}

/** @param {ProgramKind} kind */
export function renderMessage(kind, normalized, shortLink) {
  const meta = PROGRAM_TYPES.find((t) => t.id === kind);
  if (!meta) throw new Error(`Unknown program type: ${kind}`);

  const ph = buildPlaceholders(normalized, shortLink);
  return fillTemplate(meta.preview, ph);
}

export function getTemplatePreview(kind) {
  const meta = PROGRAM_TYPES.find((t) => t.id === kind);
  return meta?.preview ?? '';
}
