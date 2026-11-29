(() => {
  const pads = [...document.querySelectorAll('.stem-pad')];
  const status = document.getElementById('studio-status');
  const enabled = { drums: false, bass: false, melody: false, vocal: false };
  const buffers = {}, voices = {}, uploads = {};
  let context, epoch = null, generation = 0;
  const maxFileSize = 20 * 1024 * 1024;

  function getContext() {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) throw new Error('Web Audio is not supported');
    if (!context) context = new AudioContextClass();
    return context;
  }
  function updatePads() {
    pads.forEach(pad => {
      const key = pad.dataset.stem, active = enabled[key];
      pad.setAttribute('aria-pressed', String(active));
      pad.classList.toggle('active', active);
      pad.querySelector('.stem-state').textContent = active ? 'ON' : buffers[key] ? 'OFF' : 'NO AUDIO';
    });
    const count = Object.values(enabled).filter(Boolean).length;
    status.textContent = count ? `${count} ${count === 1 ? 'layer' : 'layers'} active · tap to mute` : 'Choose audio files, then tap a pad to play.';
  }
  function stopVoices() {
    Object.values(voices).forEach(voice => { voice.source.stop(); voice.source.disconnect(); voice.gain.disconnect(); });
    Object.keys(voices).forEach(key => delete voices[key]);
    epoch = null;
  }
  function stopAll() {
    generation++;
    stopVoices();
    Object.keys(enabled).forEach(key => enabled[key] = false);
    updatePads();
  }
  function startVoice(key) {
    const buffer = buffers[key];
    const source = context.createBufferSource(), gain = context.createGain();
    source.buffer = buffer; source.loop = true; gain.gain.value = enabled[key] ? 0.45 : 0;
    source.connect(gain).connect(context.destination);
    const when = context.currentTime + .04;
    if (epoch === null) epoch = when;
    // Each stem shares the same timeline; matching loop lengths and tempo stay aligned.
    const offset = Math.max(0, when - epoch) % buffer.duration;
    source.start(when, offset);
    voices[key] = { source, gain };
  }
  document.querySelectorAll('.stem-file').forEach(input => input.addEventListener('change', async () => {
    const key = input.dataset.upload, file = input.files[0];
    if (!file) return;
    const request = uploads[key] = (uploads[key] || 0) + 1;
    if (file.size > maxFileSize) { status.textContent = 'Please choose an audio file under 20 MB.'; input.value = ''; return; }
    try {
      status.textContent = `Loading ${file.name}…`;
      const decoded = await getContext().decodeAudioData(await file.arrayBuffer());
      if (uploads[key] !== request) return;
      if (!decoded.duration) throw new Error('Empty audio file');
      if (voices[key]) { voices[key].source.stop(); voices[key].source.disconnect(); voices[key].gain.disconnect(); delete voices[key]; }
      buffers[key] = decoded;
      document.getElementById(`stem-name-${key}`).textContent = file.name;
      if (epoch !== null) startVoice(key);
      updatePads();
      const lengths = Object.values(buffers).map(buffer => buffer.duration);
      if (lengths.length > 1 && Math.max(...lengths) - Math.min(...lengths) > .05) status.textContent = 'Loops have different lengths and may drift. Use matching lengths and tempo for sync.';
    } catch (error) {
      if (uploads[key] !== request) return;
      status.textContent = 'Could not read that audio file. Try a supported MP3, WAV, or M4A file.';
      console.warn('Soundboard audio unavailable:', error);
    } finally { if (uploads[key] === request) input.value = ''; }
  }));
  pads.forEach(pad => pad.addEventListener('click', async () => {
    const key = pad.dataset.stem;
    if (!buffers[key]) { status.textContent = 'Choose an audio file for this pad first.'; return; }
    if (enabled[key]) {
      enabled[key] = false;
      if (voices[key]) voices[key].gain.gain.setTargetAtTime(0, context.currentTime, .01);
      if (!Object.values(enabled).some(Boolean)) stopAll(); else updatePads();
      return;
    }
    const request = ++generation;
    try {
      const audio = getContext();
      await audio.resume();
      if (request !== generation) return;
      if (audio.state !== 'running') throw new Error('Audio could not start');
      window.dispatchEvent(new Event('studio-audio-start'));
      enabled[key] = true;
      if (epoch === null) Object.keys(buffers).forEach(startVoice);
      else if (!voices[key]) startVoice(key);
      if (voices[key]) voices[key].gain.gain.setTargetAtTime(.45, audio.currentTime, .01);
      updatePads();
    } catch (error) {
      if (request !== generation) return;
      status.textContent = 'Audio unavailable. Check your browser audio settings.';
      console.warn('Soundboard audio unavailable:', error);
    }
  }));
  window.addEventListener('release-audio-start', stopAll);
  updatePads();

  const places = {
    kampala: { title: 'Kampala', kicker: 'Listener hub · Uganda', description: 'Quency is based in Kampala and has listeners across Uganda. City-level listener figures are not available here.', booking: 'city' },
    lagos: { title: 'Lagos', kicker: 'Listener hub · Nigeria', description: 'Quency has listeners across Nigeria. City-level listener figures are not available here.', booking: 'city' },
    accra: { title: 'Accra', kicker: 'Listener hub · Ghana', description: 'Quency has listeners across Ghana. City-level listener figures are not available here.', booking: 'city' },
    khulted: { title: 'Khulted Live Rooms', kicker: 'Live show highlight', description: 'Listed among Quency’s live performances. Contact 7H to discuss a booking.', booking: 'venue' },
    yuko: { title: 'An Evening with Yuko', kicker: 'Live show highlight', description: 'Listed among Quency’s live performances. Contact 7H to discuss a booking.', booking: 'venue' },
    kitmart: { title: 'Kampala Social | Kitmart', kicker: 'Live show highlight', description: 'Listed among Quency’s live performances. Contact 7H to discuss a booking.', booking: 'venue' }
  };
  const reachButtons = [...document.querySelectorAll('[data-reach]')];
  reachButtons.forEach(button => button.addEventListener('click', () => {
    const place = places[button.dataset.reach];
    document.getElementById('reach-kicker').textContent = place.kicker;
    document.getElementById('reach-title').textContent = place.title;
    document.getElementById('reach-description').textContent = place.description;
    document.getElementById('reach-artists').textContent = 'Quency';
    const book = document.getElementById('reach-book');
    book.firstChild.textContent = `Book for your ${place.booking} `;
    book.dataset.msg = `Booking enquiry: ${place.title} — artist, date, venue and budget:`;
    reachButtons.forEach(pin => pin.setAttribute('aria-pressed', String(pin.dataset.reach === button.dataset.reach)));
  }));
})();
