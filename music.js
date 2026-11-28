// Add releases here. Use null for an unknown year and leave embedUrl empty until a Spotify embed is available.
const releases = [
  {
    "title": "Chapters I Never Wrote",
    "artist": "Baranga",
    "type": "Album",
    "year": 2026,
    "cover": "images/cover-chapters.jpg",
    "spotifyUrl": "https://open.spotify.com/album/1A3yUmi9B5GRwY0PjeQTMp",
    "appleUrl": "https://music.apple.com/us/album/chapters-i-never-wrote/6768973076",
    "embedUrl": "https://open.spotify.com/embed/album/1A3yUmi9B5GRwY0PjeQTMp?utm_source=7h&theme=0"
  },
  {
    "title": "Badman",
    "artist": "Baranga",
    "type": "Single",
    "year": null,
    "cover": "images/cover-badman.jpg",
    "spotifyUrl": "https://open.spotify.com/album/1naYEYjsM85p1bKdygXurU",
    "appleUrl": "https://music.apple.com/us/album/badman-feat-stando-andrinah-single/1812327603",
    "embedUrl": "https://open.spotify.com/embed/album/1naYEYjsM85p1bKdygXurU?utm_source=7h&theme=0"
  },
  {
    "title": "Kiwatto",
    "artist": "Mr Fallback",
    "type": "Single",
    "year": 2026,
    "cover": "images/cover-kiwatto.jpg",
    "spotifyUrl": "https://open.spotify.com/album/4ynVnzXIhbYeGQc8Z6cMt7",
    "appleUrl": "https://music.apple.com/us/album/kiwatto-single/1896243349",
    "embedUrl": "https://open.spotify.com/embed/album/4ynVnzXIhbYeGQc8Z6cMt7?utm_source=7h&theme=0"
  },
  {
    "title": "Ndi Solidi Mu",
    "artist": "Mr Fallback",
    "type": "Single",
    "year": null,
    "cover": "images/cover-ndi-solidi.jpg",
    "spotifyUrl": "https://open.spotify.com/search/NDI%20SOLIDI%20MU%20Sopreno%20C",
    "appleUrl": "https://music.apple.com/us/search?term=NDI%20SOLIDI%20MU%20Sopreno%20C",
    "embedUrl": ""
  },
  {
    "title": "Party Riddim",
    "artist": "Baranga",
    "type": "Single",
    "year": null,
    "cover": "images/cover-party-riddim.jpg",
    "spotifyUrl": "https://open.spotify.com/album/0REbwvJbDhY1mNlm8Db0oP",
    "appleUrl": "https://music.apple.com/us/album/party-riddim-single/6792434306",
    "embedUrl": "https://open.spotify.com/embed/album/0REbwvJbDhY1mNlm8Db0oP?utm_source=7h&theme=0"
  },
  {
    "title": "Abeyoo",
    "artist": "Mr Fallback",
    "type": "Single",
    "year": 2026,
    "cover": "images/cover-abeyoo.jpg",
    "spotifyUrl": "https://open.spotify.com/search/Abeyoo%20Mr%20fallback",
    "appleUrl": "https://music.apple.com/ug/album/abeyoo-feat-sopreno-c-single/1885183494",
    "embedUrl": ""
  },
  {
    "title": "Siteesa",
    "artist": "Tungi & Mike 1ne",
    "type": "Single",
    "year": 2026,
    "cover": "images/cover-siteesa.jpg",
    "spotifyUrl": "https://open.spotify.com/track/4GDB9tMylfRQavVoI6UOkq",
    "appleUrl": "https://music.apple.com/us/album/siteesa/1888289462?i=1888289464",
    "embedUrl": "https://open.spotify.com/embed/track/4GDB9tMylfRQavVoI6UOkq?utm_source=7h&theme=0"
  },
  {
    "title": "Love Look What You Made Me Do",
    "artist": "Mike 1ne",
    "type": "EP",
    "year": 2025,
    "cover": "images/cover-love-look.jpg",
    "spotifyUrl": "https://open.spotify.com/album/0TrL2jfJpf0FoBoVViirzd",
    "appleUrl": "https://music.apple.com/us/album/love-look-what-you-made-me-do-ep/1845577640",
    "embedUrl": "https://open.spotify.com/embed/album/0TrL2jfJpf0FoBoVViirzd?utm_source=7h&theme=0"
  },
  {
    "title": "Dance Di Night Away",
    "artist": "Mike 1ne",
    "type": "Single",
    "year": 2025,
    "cover": "images/cover-dance-di-night-away.jpg",
    "spotifyUrl": "https://open.spotify.com/album/70bRxZOS19STmxNCiQYtu0",
    "appleUrl": "https://music.apple.com/us/album/dance-di-night-away-single/1841616321",
    "embedUrl": "https://open.spotify.com/embed/album/70bRxZOS19STmxNCiQYtu0?utm_source=7h&theme=0"
  },
  {
    "title": "Island Kiss",
    "artist": "Smokie Cee ft. Baranga",
    "type": "Single",
    "year": 2026,
    "cover": "images/cover-island-kiss.jpg",
    "spotifyUrl": "https://open.spotify.com/search/Island%20Kiss%20Smokie%20Cee",
    "appleUrl": "https://music.apple.com/ug/album/island-kiss-feat-baranga-single/6804911850",
    "embedUrl": ""
  },
  {
    "title": "Confirm",
    "artist": "Baranga & Smokie Cee",
    "type": "Single",
    "year": 2025,
    "cover": "images/cover-confirm.jpg",
    "spotifyUrl": "https://open.spotify.com/search/Confirm%20Baranga%20Smokie%20Cee",
    "appleUrl": "https://music.apple.com/ug/song/confirm-feat-smokie-cee/1798636080",
    "embedUrl": ""
  },
  {"title": "LO-CHAFU", "artist": "Mr Fallback", "type": "EP", "year": 2026, "cover": "images/cover-lo-chafu.jpg", "spotifyUrl": "https://open.spotify.com/album/42gi895psjEeNN7Y3qq7qj", "appleUrl": "https://music.apple.com/us/album/lo-chafu-ep/6835451935", "embedUrl": "https://open.spotify.com/embed/album/42gi895psjEeNN7Y3qq7qj?utm_source=7h&theme=0"},
  {"title": "Jennifer", "artist": "Mr Fallback", "type": "Single", "year": 2026, "cover": "images/cover-jennifer.jpg", "spotifyUrl": "https://open.spotify.com/album/4Vb1RrTyRhPfnJfiwNX9Rh", "appleUrl": "https://music.apple.com/us/album/jennifer-single/6822713688", "embedUrl": "https://open.spotify.com/embed/album/4Vb1RrTyRhPfnJfiwNX9Rh?utm_source=7h&theme=0"},
  {"title": "Do The Maths (Emu, Biri, Satu)", "artist": "Quency ft. Pryce Teeba & Elkay The Jaguar", "type": "Single", "year": 2026, "cover": "images/cover-do-the-maths.jpg", "spotifyUrl": "https://open.spotify.com/track/2ye8oiU5NXUZSzWCjFIEpW", "appleUrl": "https://music.apple.com/us/album/do-the-maths-emu-biri-satu-feat-pryce-teeba-elkay/6819289152", "embedUrl": "https://open.spotify.com/embed/track/2ye8oiU5NXUZSzWCjFIEpW?utm_source=7h&theme=0"},
  {"title": "Pg", "artist": "Quency", "type": "Single", "year": 2026, "cover": "images/cover-pg.jpg", "spotifyUrl": "https://open.spotify.com/track/1NSxhp5mndY2ZNJha5fg38", "appleUrl": "https://music.apple.com/us/album/pg-single/6804934863", "embedUrl": "https://open.spotify.com/embed/track/1NSxhp5mndY2ZNJha5fg38?utm_source=7h&theme=0"},
  {"title": "THR33 4 THR33", "artist": "Quency", "type": "EP", "year": 2026, "cover": "images/cover-thr33-4-thr33.jpg", "spotifyUrl": "https://open.spotify.com/album/5oB8JRvRavNiiED78WYbPJ", "appleUrl": "https://music.apple.com/us/album/thr33-4-thr33-single/6776187939", "embedUrl": "https://open.spotify.com/embed/album/5oB8JRvRavNiiED78WYbPJ?utm_source=7h&theme=0"}
];

(() => {
  const grid = document.getElementById('release-grid');
  const empty = document.getElementById('release-empty');
  const search = document.getElementById('release-search');
  const sort = document.getElementById('release-sort');
  const player = document.getElementById('music-player');
  const playerTitle = document.getElementById('player-title');
  const playerLink = document.getElementById('player-spotify');
  const unavailable = document.getElementById('player-unavailable');
  const state = { artist: 'All', type: 'All' };
  const bar = document.getElementById('audio-bar');
  const audioToggle = document.getElementById('audio-toggle');
  const progress = document.getElementById('audio-progress');
  const timeLabel = document.getElementById('audio-time');
  const waveform = document.getElementById('wave-bars');
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const loopLength = 16;
  let selected = null, playing = false, context, master, ticker, position = 0, startedAt = 0, lastBeat = -1, requestId = 0;

  // These are synthesized placeholders, not recordings. Replace with licensed audio when available.
  for (let i = 0; i < 64; i++) {
    const line = document.createElement('span');
    line.style.height = `${20 + ((i * 37 + i * i * 7) % 80)}%`;
    waveform.append(line);
  }
  function refreshPosition() {
    if (playing) position = (context.currentTime - startedAt) % loopLength;
    progress.value = position;
    timeLabel.textContent = `0:${String(Math.floor(position)).padStart(2, '0')}`;
    Array.from(waveform.children).forEach((line, index) => line.classList.toggle('played', index / waveform.children.length < position / loopLength));
  }
  function updateControls() {
    audioToggle.textContent = playing ? '❚❚' : '▶';
    audioToggle.setAttribute('aria-label', playing ? 'Pause placeholder preview' : 'Play placeholder preview');
    grid.querySelectorAll('.music-release').forEach(card => {
      const active = Number(card.dataset.index) === selected && playing;
      card.classList.toggle('is-playing', active);
      card.parentElement.classList.toggle('is-playing', active);
      const button = card.querySelector('.music-cover-button');
      button.querySelector('.music-play').textContent = active ? '❚❚' : '▶';
      button.setAttribute('aria-label', `${active ? 'Pause' : 'Play'} placeholder preview for ${releases[card.dataset.index].title}`);
    });
  }
  function pulse() {
    refreshPosition();
    const beat = Math.floor(position * 4);
    if (beat === lastBeat) return;
    lastBeat = beat;
    const notes = [220, 261.63, 329.63, 293.66, 220, 196, 261.63, 329.63];
    const oscillator = context.createOscillator(), envelope = context.createGain();
    oscillator.type = 'sine';
    oscillator.frequency.value = notes[(beat + selected) % notes.length];
    envelope.gain.setValueAtTime(0.0001, context.currentTime);
    envelope.gain.exponentialRampToValueAtTime(0.17, context.currentTime + .02);
    envelope.gain.exponentialRampToValueAtTime(0.0001, context.currentTime + .19);
    oscillator.connect(envelope).connect(master);
    oscillator.start(); oscillator.stop(context.currentTime + .2);
  }
  async function startAudio() {
    if (playing) return;
    const request = ++requestId;
    try {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) throw new Error('Web Audio is not supported');
      if (!context) context = new AudioContextClass();
      window.dispatchEvent(new Event('release-audio-start'));
      await context.resume();
      if (request !== requestId) return;
      if (context.state !== 'running') throw new Error('Audio could not start');
      master = context.createGain(); master.gain.value = .35; master.connect(context.destination);
      playing = true; startedAt = context.currentTime - position; lastBeat = -1;
      pulse(); ticker = setInterval(pulse, 40); updateControls();
    } catch (error) {
      if (request !== requestId) return;
      playing = false; updateControls();
      timeLabel.textContent = 'Audio unavailable';
      console.warn('Preview audio could not start:', error);
    }
  }
  function pauseAudio() {
    requestId++;
    if (!playing) return;
    refreshPosition(); playing = false; clearInterval(ticker);
    if (master) { master.disconnect(); master = null; }
    updateControls();
  }
  function selectRelease(index, scroll) {
    pauseAudio(); selected = (index + releases.length) % releases.length; position = 0;
    const release = releases[selected];
    bar.hidden = false; document.body.classList.add('has-audio-bar');
    document.getElementById('audio-cover').src = release.cover;
    document.getElementById('audio-title').textContent = release.title;
    document.getElementById('audio-artist').textContent = release.artist;
    document.getElementById('audio-spotify').href = release.spotifyUrl;
    document.getElementById('audio-apple').href = release.appleUrl;
    refreshPosition(); play(release, scroll); startAudio();
  }
  window.addEventListener('studio-audio-start', pauseAudio);
  audioToggle.addEventListener('click', () => playing ? pauseAudio() : startAudio());
  document.getElementById('audio-prev').addEventListener('click', () => selectRelease(selected - 1, false));
  document.getElementById('audio-next').addEventListener('click', () => selectRelease(selected + 1, false));
  document.getElementById('audio-close').addEventListener('click', () => { pauseAudio(); bar.hidden = true; document.body.classList.remove('has-audio-bar'); });
  progress.addEventListener('input', () => { position = Number(progress.value); if (playing) startedAt = context.currentTime - position; lastBeat = -1; refreshPosition(); });

  function play(release, scroll) {
    playerTitle.textContent = `${release.artist} · ${release.title}`;
    playerLink.href = release.spotifyUrl;
    playerLink.textContent = release.embedUrl ? 'Open in Spotify →' : 'Search on Spotify →';
    player.hidden = !release.embedUrl;
    unavailable.hidden = !!release.embedUrl;
    if (release.embedUrl) {
      player.src = release.embedUrl;
      player.title = `${release.artist} — ${release.title} (Spotify player)`;
    } else {
      player.removeAttribute('src');
    }
    if (scroll) document.getElementById('listen').scrollIntoView({ behavior: reduceMotion.matches ? 'auto' : 'smooth' });
  }

  function card(release) {
    const shell = document.createElement('div'); shell.className = 'vinyl-shell';
    const disc = document.createElement('div'); disc.className = 'vinyl-disc'; disc.setAttribute('aria-hidden', 'true');
    const article = document.createElement('article');
    article.className = 'release music-release'; article.dataset.index = releases.indexOf(release);
    if (matchMedia('(hover: hover) and (pointer: fine)').matches && !reduceMotion.matches) {
      article.addEventListener('pointermove', event => {
        const rect = article.getBoundingClientRect();
        article.style.setProperty('--tilt-x', `${((event.clientY - rect.top) / rect.height - .5) * -7}deg`);
        article.style.setProperty('--tilt-y', `${((event.clientX - rect.left) / rect.width - .5) * 7}deg`);
      });
      article.addEventListener('pointerleave', () => { article.style.setProperty('--tilt-x', '0deg'); article.style.setProperty('--tilt-y', '0deg'); });
    }
    const image = document.createElement('img');
    image.className = 'cover-bg'; image.src = release.cover; image.alt = ''; image.loading = 'lazy';
    const button = document.createElement('button');
    button.type = 'button'; button.className = 'music-cover-button';
    button.setAttribute('aria-label', `Load ${release.title} by ${release.artist} in Now Playing`);
    button.innerHTML = '<span class="music-play" aria-hidden="true">▶</span>';
    button.addEventListener('click', () => { const index = releases.indexOf(release); if (selected === index && playing) pauseAudio(); else if (selected === index && !bar.hidden) startAudio(); else selectRelease(index, true); });
    const info = document.createElement('div'); info.className = 'release-info';
    const type = document.createElement('span'); type.className = 'r-type';
    type.textContent = [release.type, release.title === 'Siteesa' ? 'Feature' : '', release.year].filter(Boolean).join(' · ');
    const title = document.createElement('h3'); title.textContent = release.title;
    const artist = document.createElement('p'); artist.textContent = release.artist;
    const platforms = document.createElement('div'); platforms.className = 'platforms';
    [['Spotify', release.spotifyUrl, 'spot'], ['Apple Music', release.appleUrl, 'am']].forEach(([name, url, className]) => {
      const link = document.createElement('a'); link.className = `plat-link ${className}`;
      link.href = url; link.target = '_blank'; link.rel = 'noopener noreferrer';
      link.textContent = name; link.setAttribute('aria-label', `${name}: ${release.title}`);
      platforms.append(link);
    });
    info.append(type, title, artist, platforms); article.append(image, button, info);
    shell.append(disc, article);
    return shell;
  }

  function render() {
    const query = search.value.trim().toLocaleLowerCase();
    const matches = releases.filter(r => (state.artist === 'All' || r.artist.toLocaleLowerCase().includes(state.artist.toLocaleLowerCase())) && (state.type === 'All' || r.type === state.type) && r.title.toLocaleLowerCase().includes(query));
    // Unknown years always remain last; the array order breaks ties.
    matches.sort ( (a, b) => a.year == null ? (b.year == null ? 0 : 1) : b.year == null ? -1 : (sort.value === 'newest' ? b.year - a.year : a.year - b.year));
    grid.replaceChildren(...matches.map(card));
    empty.hidden = matches.length !== 0;
    updateControls();
  }
  document.querySelectorAll('#music .music-chip').forEach(chip => chip.addEventListener('click', () => {
    state[chip.dataset.filter] = chip.dataset.value;
    document.querySelectorAll(`#music .music-chip[data-filter="${chip.dataset.filter}"]`).forEach(button => {
      const active = button === chip; button.classList.toggle('active', active); button.setAttribute('aria-pressed', String(active));
    });
    render();
  }));
  search.addEventListener('input', render);
  sort.addEventListener('change', render);
  render();
})();
