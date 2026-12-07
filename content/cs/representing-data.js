/* CS · Paper 2 · 4.5.6 Representing images, sound and other data */
(function(){
  const sig = t => 3.2*Math.sin(2*Math.PI*t/8) + 1.3*Math.sin(2*Math.PI*t/3.1);
  const samples = Array.from({length:17},(_,k)=>k);
  const q = v => Math.round(v);   // quantise to whole levels
  Atlas.register('cs/representing-data', {
    intro:'Everything in a computer is a bit pattern, so pictures and sound have to be turned into numbers. A <b>bitmap</b> stores a colour for every pixel; a <b>vector graphic</b> stores a list of shapes. <b>Sound</b> is sampled: measure the wave many times a second and store each measurement. Files get big, so we <b>compress</b> them, and we <b>encrypt</b> them to keep them secret.',
    big:{ cols:3, rowGap:40,
      nodes:[
        { id:'ad', col:1, row:1, cls:'soft', t:'Analogue vs digital', x:'continuous vs discrete values · ADC and DAC' },
        { id:'bmp', col:2, row:1, cls:'core', t:'Bitmaps', x:'pixels · colour depth · resolution · metadata' },
        { id:'vec', col:3, row:1, cls:'core', t:'Vector graphics', x:'list of objects with properties' },
        { id:'snd', col:1, row:2, cls:'core', t:'Sound', x:'sampling rate · sample resolution · Nyquist' },
        { id:'midi', col:2, row:2, t:'MIDI', x:'event messages, not recorded sound' },
        { id:'comp', col:3, row:2, cls:'core', t:'Compression', x:'lossy vs lossless · RLE · dictionary' },
        { id:'enc', col:2, row:3, cls:'soft', t:'Encryption', x:'Caesar (easily cracked) · Vernam (perfect security)' },
      ],
      links:[ { from:'ad', to:'snd', label:'ADC' }, { from:'bmp', to:'vec', label:'compare' }, { from:'bmp', to:'comp', label:'' }, { from:'snd', to:'midi', label:'alternative' }, { from:'snd', to:'comp', label:'', bend:-15 }, { from:'comp', to:'enc', label:'' } ]
    },
    formulas:{ title:'File sizes', hint:'Ignoring metadata and headers', cols:3,
      groups:[
        { id:'g1', col:1, row:1, title:'Bitmap', items:[
          { id:'b1', tex:'\\text{size in pixels} = \\text{width} \\times \\text{height}', label:'', src:'memorise' },
          { id:'b2', tex:'\\text{bits} = \\text{size in pixels} \\times \\text{colour depth}', label:'colour depth = bits per pixel; $2^d$ colours', src:'memorise' } ]},
        { id:'g2', col:2, row:1, title:'Sound', items:[
          { id:'s1', tex:'\\text{bits} = \\text{rate} \\times \\text{resolution} \\times \\text{seconds}', label:'× channels for stereo', src:'memorise' },
          { id:'s2', tex:'\\text{rate} \\ge 2 \\times f_{\\max}', label:'Nyquist: sample at least twice the highest frequency', src:'memorise' } ]},
        { id:'g3', col:3, row:1, title:'Then', items:[
          { id:'by', tex:'\\text{bytes} = \\text{bits} \\div 8', label:'', src:'memorise' } ]},
      ],
      links:[ { from:'b1', to:'b2', label:'' }, { from:'b2', to:'by', label:'' }, { from:'s1', to:'by', label:'' } ],
      note:'<b>Examples:</b> 1920 × 1080 image, 24-bit colour: 1920 × 1080 × 24 = 49 766 400 bits = 6 220 800 bytes ≈ 6.2 MB. One minute of CD-quality stereo (44 100 Hz, 16-bit, 2 channels): 44 100 × 16 × 2 × 60 / 8 = 10 584 000 bytes ≈ 10.6 MB.'
    },
    graphsTitle:'Graphs and examples', graphsHint:'Sampling drawn from a real waveform',
    graphs:[
      { title:'Sampling and quantising (ADC)', wide:true, plot:{ w:640, h:260, x:[0,16.5], y:[-5,5], xLabel:'time', yLabel:'amplitude',
          curves:[{ f:sig, from:0, to:16.5, color:'soft', width:1.8, label:'analogue signal', labelAt:13.6, labelY:4.3 }],
          segs: samples.map(k=>({x1:k,y1:0,x2:k,y2:q(sig(k)),color:'acc',width:2})).concat(samples.slice(0,-1).map(k=>({x1:k,y1:q(sig(k)),x2:k+1,y2:q(sig(k)),color:'pos',width:1.8}))),
          points: samples.map(k=>({x:k,y:q(sig(k)),r:3,color:'acc'})),
          ticks:{ y:[-4,-2,2,4].map(v=>({v,label:String(v)})) } },
        cap:'At each sample time the amplitude is measured and rounded to the nearest level (here whole numbers: about a 4-bit sample resolution). The red steps are what a DAC would rebuild. More samples per second and more levels → closer to the original, but a bigger file.' },
      { kind:'html', html:`<div class="cols2">
        <div class="mini"><h3>Run length encoding (lossless)</h3><p>Row of pixels: <code>WWWWWWBBBWWWWRRRRRR</code> (19 values) → <code>6W 3B 4W 6R</code> (4 pairs). Works well when there are long runs of the same value; can make data <b>bigger</b> if there aren’t.</p></div>
        <div class="mini"><h3>Dictionary-based (lossless)</h3><p>Build a dictionary of repeated patterns and replace each one with its short index: “the cat sat on the mat” → store “the” once as 1, then write 1 each time. The dictionary is sent with the data (or built as you go, as in LZW).</p></div>
      </div>` },
      { kind:'html', html:`<div class="cols2">
        <div class="mini"><h3>Caesar cipher (shift 3)</h3><p>Plaintext <code>ATTACK</code> → ciphertext <code>DWWDFN</code>. Decrypt by shifting back 3. Easily cracked: only 25 possible keys to try (brute force), and letter frequencies are kept (frequency analysis).</p></div>
        <div class="mini"><h3>Vernam cipher (one-time pad)</h3><p>XOR each bit of the plaintext with the key: 'H' = 01001000, key 10110101 → ciphertext 11111101. XOR again with the same key → 01001000 = 'H'. Perfect security <b>if</b> the key is truly random, at least as long as the message, used only once, and kept secret.</p></div>
      </div>` },
    ],
    defs:[
      { term:'Analogue / digital', def:'Analogue data and signals vary continuously; digital data and signals take only discrete values.', ref:'4.5.6.2' },
      { term:'ADC / DAC', def:'An analogue-to-digital converter samples an analogue signal (e.g. from a sensor) and turns each sample into a binary number. A digital-to-analogue converter does the reverse; its most common use is turning digital audio into an analogue signal for speakers.', ref:'4.5.6.3' },
      { term:'Colour depth', def:'The number of bits stored for each pixel.', ref:'4.5.6.4' },
      { term:'Resolution', def:'Expressed as the number of dots per inch, where a dot is a pixel. (The size of an image in pixels is sometimes also called its resolution.)', ref:'4.5.6.4' },
      { term:'Metadata', def:'Data about the data stored in the file, e.g. width, height and colour depth of an image.', ref:'4.5.6.4' },
      { term:'Vector graphic', def:'Represents an image as a list of geometric objects/shapes, storing the properties of each (e.g. type, coordinates, radius, line colour, fill colour, line width).', ref:'4.5.6.5' },
      { term:'Sampling rate / sample resolution', def:'Sampling rate is the number of samples taken per second (Hz). Sample resolution is the number of bits used to store each sample.' },
      { term:'Nyquist theorem', def:'To reproduce a signal accurately, you must sample at a rate of at least twice the highest frequency in the signal.' },
      { term:'MIDI', def:'Musical Instrument Digital Interface: stores music as event messages (e.g. note on/off, pitch, velocity, instrument) rather than as sampled sound.' },
      { term:'Lossless / lossy compression', def:'Lossless compression lets the original be rebuilt exactly. Lossy compression removes data that is less noticeable, so the original can’t be rebuilt exactly, but files get much smaller.' },
      { term:'Encryption', def:'Turning plaintext into ciphertext using a cipher and a key, so it can’t be understood without the key. Cipher: the algorithm; plaintext: the original message; ciphertext: the encrypted message.' },
      { term:'Computational security', def:'A cipher is computationally secure if it can’t be broken in a reasonable time with current computing power. Every cipher except Vernam can, in theory, be broken given enough ciphertext and time.' },
    ],
    extras:[
      { title:'Comparisons', html:`<div class="cols2">
        <div class="mini"><h3>Vector vs bitmap</h3><div class="tablewrap"><table class="t">
          <tr><th>Vector</th><th>Bitmap</th></tr>
          <tr><td>Scales without losing quality</td><td>Goes blocky (pixelated) when enlarged</td></tr>
          <tr><td>Small files for simple images</td><td>File size depends on pixels × depth</td></tr>
          <tr><td>Logos, diagrams, fonts, maps</td><td>Photos and realistic images</td></tr>
          <tr><td>Each object easy to edit</td><td>Edit individual pixels</td></tr></table></div></div>
        <div class="mini"><h3>Why MIDI?</h3><ul><li>Much smaller files than sampled audio.</li><li>Easy to edit: change notes, tempo, instruments.</li><li>Can be played back on any MIDI instrument or synthesiser.</li><li>But it can’t store voices or real recorded sounds, and it sounds only as good as the playback device.</li></ul>
          <h3 style="margin-top:10px">Lossy vs lossless</h3><ul><li>Lossy (JPEG, MP3): much smaller; fine for photos, music, streaming.</li><li>Lossless (PNG, ZIP, FLAC): must use for text and programs, where every bit matters.</li></ul></div>
      </div>` }
    ],
    examples:[
{ title:'Sound file size and Nyquist', marks:4, source:'In the style of AQA 7517/2 (2023 Q1)',
        q:`<p>A 3-minute stereo recording is sampled at 44.1 kHz with 16-bit samples. (a) Calculate its size in megabytes (1 MB = 10⁶ bytes), to 2 d.p. [2] (b) Why is 44.1 kHz chosen when human hearing goes up to about 20 kHz? [1] (c) Name the component that converts the analogue signal from a microphone into digital data. [1]</p>`,
        a:`<p><b>(a)</b> $44\\,100\\times16\\times2\\times180 = 254\\,016\\,000$ bits $= 31\\,752\\,000$ bytes $= 31.75\\text{ MB}$.</p>
        <p><b>(b)</b> Nyquist’s theorem: sample at least twice the highest frequency (2 × 20 kHz = 40 kHz) to reproduce it accurately.</p>
        <p><b>(c)</b> An analogue-to-digital converter (ADC).</p>`,
        tip:'Sample rate × bits per sample × channels × seconds = bits. Divide by 8 for bytes.' },
      { title:'Vernam cipher', marks:3, source:'In the style of AQA 7517/2 (2023 Q3)',
        q:`<p>(a) State two conditions for the Vernam cipher to be perfectly secure. (b) Why is the Caesar cipher easy to crack?</p>`,
        a:`<p><b>(a)</b> The key must be truly random, at least as long as the message, used only once, and kept secret (shared securely).</p>
        <p><b>(b)</b> There are only 25 possible shifts, so brute force works instantly; and letter frequencies are preserved, so frequency analysis works too.</p>`,
        tip:'Vernam is the only cipher with perfect security; others are only computationally secure.' },
      { title:'Bitmap image size', marks:2, source:'In the style of AQA 7517/2',
        q:`<p>Calculate the size in MB of a 1920 × 1080 bitmap with 24-bit colour depth (ignore metadata).</p>`,
        a:`<p>$1920\\times1080\\times24 = 49\\,766\\,400$ bits $= 6\\,220\\,800$ bytes $\\approx 6.22\\text{ MB}$.</p>`,
        tip:'Colour depth $n$ bits → $2^n$ colours.' }
    ], // end examples
  });
})();
