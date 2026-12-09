/* Portfolio demo stand-in (scripts/build-demo.mjs puts this in the page head, before the app).
   Everything here is made up: a fictional analyst at a fictional agency with fictional clients on .example domains.
   It answers the app's /api calls in the browser, keeps every save in page memory only (a reload starts fresh), and
   never contacts another host. */
(function(){
  'use strict';
  /* ---------- storage: page memory only ---------- */
  function memStore(){
    var m = {};
    return {
      getItem: function(k){ return Object.prototype.hasOwnProperty.call(m, k) ? m[k] : null; },
      setItem: function(k, v){ m[k] = String(v); },
      removeItem: function(k){ delete m[k]; },
      clear: function(){ m = {}; },
      key: function(i){ return Object.keys(m)[i] || null; },
      get length(){ return Object.keys(m).length; }
    };
  }
  var mem = memStore();
  try { Object.defineProperty(window, 'localStorage', { value: mem, configurable: true }); }
  catch (e) { try { window.localStorage.clear(); } catch (e2) {} }
  // Dark look only, and no popups on first load: the tour, "what's new" and Pip's first hello count as seen.
  mem.setItem('cc-theme', 'dark');

  /* ---------- dates ---------- */
  var DAY = 86400000;
  function pad(n){ return n < 10 ? '0' + n : '' + n; }
  function ymd(d){ return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function day(n){ var d = new Date(); d.setDate(d.getDate() + n); return ymd(d); }
  function ago(n){ return new Date(Date.now() - n * DAY).toISOString(); }
  function hrsAgo(h){ return new Date(Date.now() - h * 3600000).toISOString(); }
  function minAgo(m){ return new Date(Date.now() - m * 60000).toISOString(); }
  function at(n, hour, min){ var d = new Date(); d.setDate(d.getDate() + n); d.setHours(hour, min || 0, 0, 0); return d; }
  function hm(d){ return d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }); }
  function ev(title, n, hour, mine, extra){
    var s = at(n, hour), e = new Date(s.getTime() + 45 * 60000), o = { title: title, day: ymd(s), time: hm(s), start: s.toISOString(), end: e.toISOString(), mine: mine, type: 'default', meet: '', link: '' };
    for (var k in extra || {}) o[k] = extra[k];
    return o;
  }
  function soon(title, minutes, extra){
    var s = new Date(Date.now() + minutes * 60000), e = new Date(s.getTime() + 30 * 60000), o = { title: title, day: ymd(s), time: hm(s), start: s.toISOString(), end: e.toISOString(), mine: 'accepted', type: 'default', meet: '', link: '' };
    for (var k in extra || {}) o[k] = extra[k];
    return o;
  }

  /* ---------- the sample world ---------- */
  var CLIENTS = [
    { id: 'hp', name: 'Harbor & Pine Dental', domain: 'harborpine.example' },
    { id: 'nf', name: 'Northfield Cycles', domain: 'northfieldcycles.example' },
    { id: 'bb', name: 'Bluebird Bakehouse', domain: 'bluebirdbakehouse.example' },
    { id: 'cl', name: 'Quillstone Legal', domain: 'quillstone.example' },
    { id: 'mv', name: 'Marigold Vet Clinic', domain: 'marigoldvet.example' },
    { id: 'ty', name: 'Tidewater Yoga', domain: 'tidewateryoga.example' },
    { id: 'sr', name: 'Skyline Roofing Co', domain: 'skylineroofing.example' }
  ];
  function task(id, name, status, due, updated, bucket, main){ return { id: id, name: name, url: '#', status: status, main: main || '', bucket: bucket, due: due, updated: updated, notes: '' }; }

  function syncPayload(){
    var ok = { seo: { gscOk: true, clicks: 640, clicksPrev: 610, impr: 9000, idxChecked: 40, idxFailed: 0, decay: 1, nearPage1: 9, high: 0, med: 1 }, ai: { robotsRead: true, answerBlocked: [], trainingBlocked: [], spotOk: true, asked: 4, named: 3, aiOk: false, aiVisits: null, aiVisitsPrev: null }, schema: { keyPages: 12, keyWith: 12, home: true, errors: 0, dropped: 0, org: true, faq: 4 }, llms: { found: true, status: null, links: null }, pages: { sitemapFound: true, urls: 120, urlsPrev: 118, checked: 40, broken: 0, redirecting: 0, noindex: 0, homeOk: true } };
    function wk(n){ var d = new Date(); d.setUTCDate(d.getUTCDate() - ((d.getUTCDay() + 6) % 7) - 7 * n); return d.toISOString().slice(0, 10); }
    function mix(a, b){ var o = {}, k; for (k in a) o[k] = a[k]; for (k in b) o[k] = b[k]; return o; }
    function site(seo, ai, schema, llms, pages, prev){
      var out = {}, all = { seo: seo, ai: ai, schema: schema, llms: llms, pages: pages };
      Object.keys(all).forEach(function(k){ out[k] = { week: wk(0), at: ago(1), f: all[k], pw: prev ? wk(1) : '', pf: prev ? prev[k] || null : null }; });
      return out;
    }
    var now = Math.floor(Date.now() / 1000), h = 3600;
    return {
      schema: 1, generatedAt: new Date().toISOString(), today: day(0),
      status: { monday: 'ok', done: 'ok', videos: 'ok', certs: 'ok', calendar: 'ok', news: 'ok', drive: 'ok', gmail: 'ok', slack: 'ok', n8n: 'ok', analytics: 'ok', clarity: 'ok', claude: 'ok', meetings: 'ok', drafts: 'ok', slackReplies: 'ok', slackPeople: 'ok', guests: 'ok', elite: 'ok', siteUp: 'ok', siteQa: 'ok' },
      health: { analytics: { total: 7, healthy: 4, warning: 2, critical: 1, lastRunAt: hrsAgo(3), sample: false }, clarity: { sites: 3, ongoing: ['Northfield Cycles - northfieldcycles.example'] } },
      claude: { latest: hrsAgo(5), items: [
        { title: 'Faster project search in your AI coding assistant', url: '#', source: 'Release notes', kind: 'code', category: 'code', publishedAt: ago(1), firstSeen: hrsAgo(6), imageUrl: '', videoId: '', summary: 'Search across a whole project now returns in about half the time, and results open straight in the editor.', forYou: 'You keep several site projects open at once, so this cuts the wait every time you look something up.', tryIt: ['Search a client theme for a CSS class you plan to change.', 'Open a result in the editor and check the jump lands on the line.'], relevance: 'for_you' },
        { title: 'Sharing pages with your team, explained in five minutes', url: '#', source: 'Video', kind: 'video', category: 'video', publishedAt: ago(2), firstSeen: ago(1), imageUrl: '', videoId: '', summary: 'A short walkthrough of sharing a page with comments turned on.', forYou: '', tryIt: [], relevance: 'good_to_know' },
        { title: 'New usage limits for the developer API', url: '#', source: 'Platform notes', kind: 'platform', category: 'platform', publishedAt: ago(4), firstSeen: ago(3), imageUrl: '', videoId: '', summary: 'Higher limits for small accounts from next month.', forYou: '', tryIt: [], relevance: 'not_yet' },
        { title: 'The assistant team opens a new studio', url: '#', source: 'Company news', kind: 'news', category: 'company', publishedAt: ago(6), firstSeen: ago(5), imageUrl: '', videoId: '', summary: 'Company news, nothing to change in your work.', forYou: '', tryIt: [], relevance: 'company' }
      ] },
      meetings: [
        { id: 'm1', title: 'Studio stand-up', date: ago(0), url: '#', topics: ['Spring campaign pages', 'Site speed round'], steps: [
          { who: ['Maya Ortiz'], title: 'Share the speed report', detail: 'for Northfield Cycles before Thursday' },
          { who: ['Maya Ortiz'], title: 'Audit the FAQ pages', detail: 'on Harbor & Pine Dental' },
          { who: ['Unassigned'], title: 'Pick a date for the schema review', detail: '' },
          { who: ['Jonah Reyes'], title: 'Send the new hero images', detail: 'to Priya' } ] },
        { id: 'm2', title: 'Design review', date: ago(4), url: '#', topics: ['Landing page templates'], steps: [{ who: ['Priya Shah'], title: 'Share the template', detail: 'with the team' }] }
      ],
      slackPeople: { directory: [
          { id: 'UJR', name: 'Jonah Reyes', title: 'Content Lead', tz: 'America/New_York', tzLabel: 'Eastern Time', offset: -18000 },
          { id: 'UPS', name: 'Priya Shah', title: 'Web Designer', tz: 'America/Los_Angeles', tzLabel: 'Pacific Time', offset: -28800 },
          { id: 'UEL', name: 'Elena Lindqvist', title: 'Head of Growth', tz: 'Europe/Stockholm', tzLabel: 'Central European Time', offset: 3600 },
          { id: 'UTB', name: 'Tomas Berg', title: 'Account Manager', tz: 'America/Chicago', tzLabel: 'Central Time', offset: -21600 },
          { id: 'UKA', name: 'Kai Andersen', title: 'QA Tester', tz: 'Europe/London', tzLabel: 'UK Time', offset: 0 } ],
        activity: [
          { u: 'UJR', ts: now - 3 * 86400, k: 'dm' }, { u: 'UJR', ts: now - 2 * 86400, k: 'dm' }, { u: 'UJR', ts: now - 86400, k: 'mention' }, { u: 'UJR', ts: now - 2 * h, k: 'dm' },
          { u: 'UPS', ts: now - 2 * 86400, k: 'mention' }, { u: 'UPS', ts: now - h, k: 'dm' },
          { u: 'UTB', ts: now - 5 * h, k: 'dm' } ] },
      slackWaiting: [
        { id: 'D1:1', kind: 'dm', where: '', thread: false, who: 'Jonah Reyes', text: 'Could you check the speed report for Northfield Cycles before our call? The mobile score dropped again and I think it is the new hero image.', when: minAgo(25), url: '#' },
        { id: 'C1:2', kind: 'mention', where: '#web-builds', thread: true, who: 'Priya Shah', text: '@Maya are the location pages ready for review? The client wants to see the Harbor street page first.', when: hrsAgo(2), url: '#' },
        { id: 'D2:3', kind: 'dm', where: '', thread: false, who: 'Tomas Berg', text: 'Thanks for the update yesterday!', when: ago(1), url: '#' }
      ],
      drafts: [
        { id: 'r1', subject: 'Re: FAQ pages question', to: 'office@harborpine.example', toName: 'Harbor & Pine front desk', made: hrsAgo(5), placeholders: 2, url: '#' },
        { id: 'r2', subject: 'Re: Location pages for Skyline Roofing', to: 'hello@skylineroofing.example', toName: '', made: hrsAgo(9), placeholders: 0, url: '#' }
      ],
      speedHist: {
        'northfieldcycles.example': [{ week: day(-29), m: 71, d: 80 }, { week: day(-22), m: 66, d: 78 }, { week: day(-15), m: 62, d: 74 }, { week: day(-8), m: 58, d: 70 }, { week: day(-1), m: 51, d: 69 }],
        'tidewateryoga.example': [{ week: day(-8), m: 46, d: 60 }, { week: day(-1), m: 38, d: 76 }],
        'marigoldvet.example': [{ week: day(-15), m: 70, d: 85 }, { week: day(-8), m: 72, d: 90 }, { week: day(-1), m: 78, d: 88 }]
      },
      elite: [
        { id: 'nf', name: 'Northfield Cycles', domain: 'northfieldcycles.example', status: 'critical', checked: ago(1), issues: [{ sev: 'critical', title: 'GA4 missing' }, { sev: 'warning', title: 'No conversions set up in GA4' }], s24: 82, chg: 15.7, clarity: { on: true, at: ago(1) }, speed: { m: 51, d: 69, fail: true, crit: false, unstable: false, week: day(-1), dm: -11 } },
        { id: 'hp', name: 'Harbor & Pine Dental', domain: 'harborpine.example', status: 'warning', checked: ago(1), issues: [{ sev: 'warning', title: 'No conversions set up in GA4' }], s24: 97, chg: -4.9, clarity: null },
        { id: 'bb', name: 'Bluebird Bakehouse', domain: 'bluebirdbakehouse.example', status: 'healthy', checked: ago(1), issues: [], s24: 214, chg: 6.2, clarity: null },
        { id: 'cl', name: 'Quillstone Legal', domain: 'quillstone.example', status: 'warning', checked: ago(1), issues: [{ sev: 'warning', title: 'Duplicate Google tag in GTM' }], s24: 17, chg: 28.1, clarity: null },
        { id: 'mv', name: 'Marigold Vet Clinic', domain: 'marigoldvet.example', status: 'healthy', checked: ago(1), issues: [], s24: 493, chg: 4.8, clarity: null, speed: { m: 78, d: 88, fail: false, crit: false, unstable: false, week: day(-1), dm: 6 } },
        { id: 'ty', name: 'Tidewater Yoga', domain: 'tidewateryoga.example', status: 'healthy', checked: ago(1), issues: [], s24: 140, chg: -2.0, clarity: null, speed: { m: 38, d: 76, fail: true, crit: true, unstable: false, week: day(-1), dm: -8 } },
        { id: 'sr', name: 'Skyline Roofing Co', domain: 'skylineroofing.example', status: 'healthy', checked: ago(1), issues: [], s24: 66, chg: 1.4, clarity: null }
      ],
      siteQa: (function(){
        function f(extra){ return mix({ urls: 90, checked: 62, posts: 10, sitemapFound: true, robotsBlocked: false, homeNoindex: false, broken: [], noindex: ['/thank-you'], canonOff: [], badLinks: [], slow: [], noTitle: 0, noH1: 1, dupTitles: 1, redirects: 1, notChecked: 0, brokenCount: 0, noindexCount: 1, canonOffCount: 0, badLinksCount: 0, slowCount: 0 }, extra); }
        return {
          'northfieldcycles.example': { at: hrsAgo(3), keys: [], f: f({}) },
          'quillstone.example': { at: hrsAgo(3), keys: ['broken:/old-offer'], f: f({ broken: [{ p: '/old-offer', code: 404 }], brokenCount: 1 }) },
          'tidewateryoga.example': { at: hrsAgo(3), keys: [], f: f({ sitemapFound: false, urls: 0, checked: 1 }) }
        };
      })(),
      siteUp: {
        'northfieldcycles.example': { state: 'up', code: 200, ms: 1240, since: '', why: '', at: minAgo(4) },
        'harborpine.example': { state: 'up', code: 200, ms: 980, since: '', why: '', at: minAgo(4) },
        'bluebirdbakehouse.example': { state: 'up', code: 200, ms: 760, since: '', why: '', at: minAgo(4) },
        'quillstone.example': { state: 'checking', code: 503, ms: 380, since: minAgo(4), why: 'HTTP 503', at: minAgo(4) },
        'marigoldvet.example': { state: 'up', code: 200, ms: 2210, since: '', why: '', at: minAgo(4) },
        'tidewateryoga.example': { state: 'slow', code: 200, ms: 11800, since: '', why: 'took 12 seconds', at: minAgo(4) },
        'skylineroofing.example': { state: 'up', code: 200, ms: 1490, since: '', why: '', at: minAgo(4) }
      },
      siteStatus: {
        'northfieldcycles.example': site(mix(ok.seo, { clicks: 410, clicksPrev: 640 }), mix(ok.ai, { answerBlocked: ['OAI-SearchBot'] }), mix(ok.schema, { errors: 3 }), { found: false }, mix(ok.pages, { broken: 2, redirecting: 4 }), ok),
        'harborpine.example': site({ gscOk: false, high: 0, med: 2 }, mix(ok.ai, { spotOk: false, asked: 0, named: 0 }), mix(ok.schema, { keyWith: 7, org: false }), ok.llms, mix(ok.pages, { noindex: 3 }), null),
        'quillstone.example': site(ok.seo, ok.ai, ok.schema, { found: false }, mix(ok.pages, { urls: 80, urlsPrev: 120 }), ok),
        'bluebirdbakehouse.example': site(ok.seo, ok.ai, mix(ok.schema, { keyWith: 9 }), ok.llms, ok.pages, ok),
        'marigoldvet.example': site(ok.seo, ok.ai, ok.schema, ok.llms, ok.pages, ok)
      },
      n8n: [
        { id: 'w1', name: 'Daily news digest', active: true, updated: ago(20), fails7d: 2, lastFail: hrsAgo(2) },
        { id: 'w2', name: 'Rage click monitor', active: true, updated: ago(5), fails7d: 0, lastFail: '' },
        { id: 'w3', name: 'Lead form extraction', active: false, updated: ago(12), fails7d: 0, lastFail: '' },
        { id: 'w4', name: 'Shift reminders', active: true, updated: ago(3), fails7d: 0, lastFail: '' }
      ],
      problems: {
        runs: [
          { id: 'x1', wfId: 'w1', wf: 'Daily news digest', node: 'Fetch feed', msg: 'Request failed with status code 404', at: hrsAgo(2), url: '#' },
          { id: 'x2', wfId: 'w1', wf: 'Daily news digest', node: 'Fetch feed', msg: 'Request failed with status code 404', at: hrsAgo(30), url: '#' }
        ],
        sites: []
      },
      slack: { posts: [
        { channel: '#announcements', private: false, who: 'elena', text: 'Studio closed Friday for the team day', when: ago(0), url: '#' },
        { channel: '#growth', private: false, who: 'tomas', text: 'Q1 planning doc is ready for comments', when: ago(1), url: '#' }
      ], latest: {} },
      mail: [
        { subject: 'Question about the FAQ pages', sender: 'Harbor & Pine <office@harborpine.example>', date: ago(1), url: '#', snippet: '' },
        { subject: 'Invoice for October', sender: 'Studio billing <billing@lumenlane.example>', date: ago(2), url: '#', snippet: '' }
      ],
      docs: [
        { title: 'Q1 SEO plan', mimeType: 'application/vnd.google-apps.document', modifiedTime: ago(0), viewUrl: '#' },
        { title: 'Site speed tracker', mimeType: 'application/vnd.google-apps.spreadsheet', modifiedTime: ago(2), viewUrl: '#' }
      ],
      guides: [
        { id: 'g1', name: 'FAQ schema checklist', mime: 'application/vnd.google-apps.document', folder: 'SEO guides', modified: ago(3), url: '#' },
        { id: 'g2', name: 'Northfield Cycles location pages plan', mime: 'application/vnd.google-apps.spreadsheet', folder: 'Northfield Cycles', modified: ago(1), url: '#' },
        { id: 'g3', name: 'CLS fixes we use', mime: 'application/vnd.google-apps.document', folder: 'Speed', modified: ago(9), url: '#' }
      ],
      news: { when: new Date().toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' }), items: [
        { title: 'Search engines clarify how 503 pages are crawled during maintenance', url: '#', src: 'Search news', category: 'SEO', why: 'Good to know before the next planned site move.', urgent: false },
        { title: 'How AI assistants choose which brand pages to cite', url: '#', src: 'Search news', category: 'AI search', why: 'Relevant to AI search readiness for every client.', urgent: false },
        { title: 'A core ranking update is rolling out this week', url: '#', src: 'Search roundtable', category: 'SEO', why: 'Watch client traffic for the next two weeks.', urgent: true },
        { title: 'Browser dev tools add an INP debugging panel', url: '#', src: 'Web platform blog', category: 'Web performance', why: 'Faster Core Web Vitals fixes.', urgent: false }
      ] },
      tracker: [
        task('101', 'Northfield Cycles Fix CLS on homepage', 'Working on it', day(-1), ago(2), 'open', 'Working on it'),
        task('102', 'Harbor & Pine Dental Build location pages', 'Working on it', day(1), ago(1), 'open', 'Build'),
        task('103', 'Quillstone Legal Add FAQ schema to pricing page', 'Not started', day(5), ago(1), 'blocked', 'Waiting on Client'),
        task('104', 'Bluebird Bakehouse Fix contrast errors on forms', 'Ready for Review', '', ago(1), 'review', 'Customer Review'),
        task('105', 'Marigold Vet Clinic Add PDFs to the services pages', 'Waiting on Client', '', ago(20), 'blocked', ''),
        task('106', 'Tidewater Yoga Ongoing requests from the client', 'Ongoing Task', day(-5), ago(3), 'ongoing', ''),
        task('107', 'Skyline Roofing Co Weekly area page update', 'Working on it', day(-2), ago(1), 'open'),
        task('108', 'Northfield Cycles Compress product images', 'Not started', day(2), ago(1), 'open'),
        task('109', 'Harbor & Pine Dental Set up GA4 conversions', 'Not started', day(3), ago(2), 'open'),
        task('110', 'Quillstone Legal Redirect map for old blog', 'Not started', day(9), ago(4), 'open'),
        task('111', 'Bluebird Bakehouse Accessibility audit of menu page', 'Not started', day(12), ago(2), 'open'),
        task('112', 'Skyline Roofing Co Structured data for services', 'Not started', day(-45), ago(50), 'open')
      ],
      done: [
        { id: '90', name: 'Site speed audit for Marigold Vet Clinic', url: '#', doneOn: day(0), doneAt: hrsAgo(2), xp: 100 },
        { id: '91', name: 'Tidewater Yoga fix broken links', url: '#', doneOn: day(-1), doneAt: ago(1), xp: 20 },
        { id: '92', name: 'Bluebird Bakehouse location pages', url: '#', doneOn: day(-3), doneAt: ago(3), xp: 100 },
        { id: '93', name: 'Harbor & Pine Dental meta descriptions', url: '#', doneOn: day(-6), doneAt: ago(6), xp: 50 }
      ],
      videos: [],
      certs: [{ name: 'Analytics certification', url: '#', status: 'Working on it', doneOn: '' }],
      events: [
        ev('Studio stand-up', 0, 9, 'accepted', { with: ['UJR', 'UPS', 'UTB'], guests: 6 }),
        ev('Client call: Harbor & Pine Dental', 0, 14, 'accepted'),
        soon('Speed review with Jonah', 40, { with: ['UJR'], guests: 2 }),
        ev('Check-in that needs an RSVP', 1, 10, 'needsAction'),
        ev('Design review', 1, 15, 'accepted', { with: ['UPS', 'UKA'], guests: 4 }),
        { title: 'Team day', day: day(3), time: 'All day', start: '', end: '', mine: 'accepted', type: 'outOfOffice', meet: '', link: '' }
      ],
      summary: {}
    };
  }

  // What the dashboard has saved: a few learning minutes, one personal task, one note.
  function seedState(){
    return {
      // Pip stays quiet on first load (no popup); its badge still counts and it opens on a click.
      pip: { dismissed: {}, snoozed: {}, seen: {}, lastPop: Date.now(), quiet: true },
      tasks: [{ id: 'p1', title: 'Write up the Q1 SEO plan summary', due: day(2), skill: 'INS', size: 'M', kind: 'task', source: 'Added by you', created: day(-1) }],
      learning: [
        { topic: 'Core Web Vitals course, INP module', min: 40, day: day(-1), at: Date.now() - DAY, skill: 'SPD' },
        { topic: 'Structured data for local businesses', min: 25, day: day(-3), at: Date.now() - 3 * DAY, skill: 'LOR' }
      ],
      notes: [{ id: 'n1', title: 'Ideas for the spring campaign', body: '# Ideas\n- Location pages for each studio\n- FAQ blocks with schema\n- Faster hero images', tags: 'campaign', at: Date.now() - 2 * DAY }]
    };
  }

  function writePayload(body){
    if (body && body.kind === 'briefing') {
      var n = body.facts && body.facts.tasks ? body.facts.tasks.length : 0;
      return { briefing: 'You have ' + n + ' tasks in view. The overdue CLS fix for Northfield Cycles comes first, then the location pages due tomorrow.', yesterday: 'You finished the speed audit for Marigold Vet Clinic.',
        top3: [{ title: 'Fix CLS on the Northfield Cycles homepage', why: 'Overdue' }, { title: 'Harbor & Pine Dental location pages', why: 'Due tomorrow' }, { title: 'Reply to Jonah about the speed report', why: 'Waiting on you' }],
        needs: [], announcements: [], suggestions: [], newForYou: [] };
    }
    return { text: (body && body.kind === 'week' ? 'Weekly recap' : 'End-of-day report') + '\n\nSummary\nThis is a sample report written by the demo, not by AI. In the real dashboard it is drafted from the shift’s finished tasks, meetings and your notes.\n\nDone\n- Site speed audit for Marigold Vet Clinic\n\nNext\n- Fix CLS on the Northfield Cycles homepage', truncated: false };
  }

  /* ---------- the /api stand-in ---------- */
  var state = seedState();
  // The app draws once from this browser's cache before /api/state answers, so the cache starts with the same state
  // (otherwise Pip pops up from that first draw, before its quiet setting arrives).
  mem.setItem('cc-v2', JSON.stringify(state));
  var DISABLED = 'Disabled in the demo.';
  function reply(code, obj){ return Promise.resolve(new Response(JSON.stringify(obj), { status: code, headers: { 'content-type': 'application/json' } })); }
  function answer(method, path, body){
    if (path === '/api/state' && method === 'GET') return reply(200, { data: JSON.parse(JSON.stringify(state)), updated: {} });
    var m = path.match(/^\/api\/state\/([a-zA-Z]+)$/);
    if (m && method === 'PUT') { state[m[1]] = body; return reply(200, { key: m[1], updated_at: Date.now() }); }
    if (path === '/api/sync') return reply(200, syncPayload());
    if (path === '/api/write') return reply(200, writePayload(body));
    if (path === '/api/reply-draft') return reply(200, { reply: 'Hi ' + String((body && body.who) || 'there').split(' ')[0] + ', thanks for the nudge. I will check it and get back to you by [time]. (Sample draft: the demo never sends anything.)' });
    if (path === '/api/fixes') return reply(200, { fixes: [], logs: [] });
    if (path === '/api/me') return reply(200, { email: 'maya@lumenlane.example' });
    return reply(403, { error: 'demo_disabled' });
  }
  var realFetch = window.fetch ? window.fetch.bind(window) : null;
  window.fetch = function(input, opts){
    var url = typeof input === 'string' ? input : (input && input.url) || '';
    var p = '/' + url.replace(/^https?:\/\/[^/]+/, '').replace(/^\.?\//, '');
    var i = p.indexOf('/api/');
    if (i >= 0 && (/^https?:/.test(url) ? url.indexOf(location.origin) === 0 : true)) {
      var body; try { body = opts && opts.body ? JSON.parse(opts.body) : undefined; } catch (e) {}
      return answer(((opts && opts.method) || 'GET').toUpperCase(), p.slice(i).split('?')[0], body);
    }
    return realFetch ? realFetch(input, opts) : Promise.reject(new Error('offline'));
  };
  window.CC_DEMO = { disabled: DISABLED };
})();
