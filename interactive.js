(() => {
  const pads = [...document.querySelectorAll('.stem-pad')];
  const status = document.getElementById('studio-status');
  const enabled = { drums: false, bass: false, melody: false, vocal: false };
  let context, master, gains, timer, nextTime, step = 0, generation = 0;
  const stepDuration = 60 / 110 / 4;

  function updatePads() {
    pads.forEach(pad => {
      const active = enabled[pad.dataset.stem];
      pad.setAttribute('aria-pressed', String(active));
      pad.classList.toggle('active', active);
      pad.querySelector('.stem-state').textContent = active ? 'ON' : 'OFF';
    });
    const count = Object.values(enabled).filter(Boolean).length;
    status.textContent = count ? `${count} demo ${count === 1 ? 'layer' : 'layers'} active · tap to mute` : 'All layers muted. Tap a pad to start.';
  }
  function stopAll() {
    generation++;
    if (timer) clearInterval(timer);
    timer = null;
    if (master) master.disconnect();
    master = null; gains = null;
    Object.keys(enabled).forEach(key => enabled[key] = false);
    updatePads();
  }
  function tone(layer, frequency, time, duration, shape, volume, endFrequency) {
    const osc = context.createOscillator(), envelope = context.createGain();
    osc.type = shape; osc.frequency.setValueAtTime(frequency, time);
    if (endFrequency) osc.frequency.exponentialRampToValueAtTime(endFrequency, time + duration);
    envelope.gain.setValueAtTime(.0001, time);
    envelope.gain.exponentialRampToValueAtTime(volume, time + .01);
    envelope.gain.exponentialRampToValueAtTime(.0001, time + duration);
    osc.connect(envelope).connect(gains[layer]); osc.start(time); osc.stop(time + duration + .01);
  }
  function schedule() {
    while (nextTime < context.currentTime + .12) {
      const beat = step % 16;
      if (beat % 4 === 0) tone('drums', 140, nextTime, .14, 'sine', .5, 45);
      if (beat === 4 || beat === 12) tone('drums', 230, nextTime, .08, 'triangle', .22, 95);
      if (beat % 2 === 0) tone('drums', 3200, nextTime, .035, 'square', .018, 1800);
      if ([0, 3, 6, 10, 14].includes(beat)) tone('bass', [55, 65.4, 73.4, 65.4][Math.floor(beat / 4)], nextTime, .19, 'sine', .35, 45);
      if ([0, 2, 5, 7, 10, 13].includes(beat)) tone('melody', [440, 523.25, 587.33, 659.25, 523.25, 440][[0, 2, 5, 7, 10, 13].indexOf(beat)], nextTime, .18, 'triangle', .18);
      if ([3, 7, 11, 15].includes(beat)) tone('vocal', beat % 8 === 3 ? 330 : 392, nextTime, .11, 'sawtooth', .06, beat % 8 === 3 ? 440 : 330);
      nextTime += stepDuration; step++;
    }
  }
  async function start() {
    const currentGeneration = ++generation;
    try {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) throw new Error('Web Audio is not supported');
      if (!context) context = new AudioContextClass();
      await context.resume();
      if (currentGeneration !== generation || !Object.values(enabled).some(Boolean)) return;
      if (context.state !== 'running') throw new Error('Audio could not start');
      window.dispatchEvent(new Event('studio-audio-start'));
      master = context.createGain(); master.gain.value = .45; master.connect(context.destination);
      gains = {};
      Object.keys(enabled).forEach(key => { gains[key] = context.createGain(); gains[key].gain.value = enabled[key] ? 1 : 0; gains[key].connect(master); });
      step = 0; nextTime = context.currentTime + .04; schedule(); timer = setInterval(schedule, 25);
    } catch (error) {
      if (currentGeneration !== generation) return;
      stopAll(); status.textContent = 'Audio unavailable in this browser. Please check your audio settings.';
      console.warn('Soundboard audio unavailable:', error);
    }
  }
  pads.forEach(pad => pad.addEventListener('click', () => {
    const key = pad.dataset.stem;
    enabled[key] = !enabled[key];
    updatePads();
    if (!Object.values(enabled).some(Boolean)) { stopAll(); return; }
    if (gains) gains[key].gain.setTargetAtTime(enabled[key] ? 1 : 0, context.currentTime, .01);
    else start();
  }));
  window.addEventListener('release-audio-start', stopAll);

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
