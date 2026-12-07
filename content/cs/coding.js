/* CS · Paper 2 · 4.5.5 Information coding systems */
(function(){
  Atlas.register('cs/coding', {
    intro:'Text is stored as numbers: each character has a <b>character code</b>. <b>ASCII</b> uses 7 bits (128 characters, English only); <b>Unicode</b> has room for every writing system and emoji. Data can be corrupted on the way, so we add extra information to <b>detect</b> (and sometimes <b>correct</b>) errors: parity bits, majority voting, checksums and check digits.',
    big:{ cols:3, rowGap:40,
      nodes:[
        { id:'char', col:1, row:1, cls:'soft', t:'Character code vs pure binary', x:'“7” is 0110111 · the number 7 is 0000111' },
        { id:'ascii', col:2, row:1, cls:'core', t:'ASCII', x:'7 bits · 128 characters · Latin alphabet only' },
        { id:'uni', col:3, row:1, cls:'core', t:'Unicode', x:'up to 32 bits per character · all languages, symbols, emoji · ASCII codes kept' },
        { id:'par', col:1, row:2, t:'Parity bit', x:'even/odd number of 1s · detects 1-bit errors' },
        { id:'maj', col:2, row:2, t:'Majority voting', x:'send each bit 3 times · corrects single errors' },
        { id:'chk', col:3, row:2, t:'Checksum', x:'value calculated from a block of data, sent with it' },
        { id:'cd', col:2, row:3, t:'Check digit', x:'extra digit from the others · ISBN, barcodes' },
      ],
      links:[ { from:'char', to:'ascii', label:'' }, { from:'ascii', to:'uni', label:'why? more characters', strong:true }, { from:'par', to:'maj', label:'can also correct' }, { from:'maj', to:'chk', label:'' }, { from:'maj', to:'cd', label:'' } ]
    },
    graphsTitle:'Worked examples', graphsHint:'',
    graphs:[
      { kind:'html', html:`<div class="cols2">
        <div class="mini"><h3>Character codes</h3><div class="tablewrap"><table class="t">
          <tr><th>Character</th><th>ASCII (decimal)</th><th>Binary</th></tr>
          <tr><td>'0'</td><td>48</td><td>011 0000</td></tr><tr><td>'7'</td><td>55</td><td>011 0111</td></tr>
          <tr><td>'A'</td><td>65</td><td>100 0001</td></tr><tr><td>'a'</td><td>97</td><td>110 0001</td></tr></table></div>
          <p class="note">Digits and letters are in order, so 'C' = 67 and 'a' − 'A' = 32. The <b>character</b> '7' is not the <b>number</b> 7 (0000111): you can’t do arithmetic on character codes directly.</p></div>
        <div class="mini"><h3>Parity (even)</h3><div class="tablewrap"><table class="t">
          <tr><th>Data (7 bits)</th><th>1s</th><th>Parity bit</th><th>Sent</th></tr>
          <tr><td>1011001</td><td>4</td><td>0</td><td>0 1011001</td></tr><tr><td>1101101</td><td>5</td><td>1</td><td>1 1101101</td></tr></table></div>
          <p class="note">The receiver counts the 1s; an odd count means an error. Two bits flipped cancel out and go <b>undetected</b>. Parity can’t say <b>which</b> bit is wrong.</p></div>
      </div>` },
      { kind:'html', html:`<div class="cols2">
        <div class="mini"><h3>Majority voting</h3><p>Send each bit three times: 1 → 111, 0 → 000. Received 110 101 000 → majority in each group → 1 1 0. One flipped bit per group is <b>corrected</b>. Cost: three times the data.</p></div>
        <div class="mini"><h3>Check digit (ISBN-13)</h3><p>978-0-306-40615-?  Multiply digits alternately by 1 and 3 and add: 9 + 21 + 8 + 0 + 3 + 0 + 6 + 12 + 0 + 18 + 1 + 15 = 93. Check digit = (10 − 93 mod 10) mod 10 = <b>7</b>. Catches mistyped digits and most swapped neighbours.</p></div>
      </div>` },
    ],
    defs:[
      { term:'ASCII', def:'A 7-bit character code representing 128 characters: English letters, digits, punctuation and control codes. (Extended ASCII uses 8 bits.)' },
      { term:'Unicode', def:'A character set that gives a unique code to characters from all the world’s writing systems plus symbols and emoji, using up to 32 bits per character. It was introduced because ASCII could not represent other alphabets. Its first 128 codes match ASCII.' },
      { term:'Parity bit', def:'An extra bit added so the total number of 1s is even (even parity) or odd (odd parity). Detects an odd number of bit errors, but not which bit.' },
      { term:'Majority voting', def:'Each bit is sent (usually) three times and the receiver takes the majority value, so single-bit errors can be corrected.' },
      { term:'Checksum', def:'A value calculated from a block of data and sent with it. The receiver recalculates it; if they don’t match, the data has been corrupted.' },
      { term:'Check digit', def:'An extra digit calculated from the other digits of a number (e.g. ISBN, barcode) and appended to it, to detect data-entry errors.' },
    ],
    examples:[
{ title:'Error detection', marks:4, source:'In the style of AQA 7517/2 (2023 Q10)',
        q:`<p>A system uses even parity with 7-bit ASCII plus a parity bit. (a) Which of these could be valid: 1011 0010, 0110 1011, 1111 1111? (b) Give one limitation of parity. (c) How does majority voting detect and correct errors?</p>`,
        a:`<p><b>(a)</b> Count the 1s: 4 (valid), 5 (invalid), 8 (valid).</p>
        <p><b>(b)</b> If an even number of bits flip, the parity is still correct, so the error isn’t detected. It also can’t say which bit is wrong.</p>
        <p><b>(c)</b> Each bit is sent several times (e.g. 3); the receiver takes the value that appears most often, so a single flipped copy is corrected.</p>`,
        tip:'Know four methods: parity bits, majority voting, checksums, check digits.' },
      { title:'ASCII vs Unicode', marks:2, source:'In the style of AQA 7517/2',
        q:`<p>Explain why Unicode was introduced.</p>`,
        a:`<p>ASCII (7 bits, 128 characters) can only represent English letters, digits and some symbols. Unicode uses more bits so it can represent characters from all the world’s writing systems (and emoji), with the first 128 codes matching ASCII.</p>`,
        tip:'Mention the number of characters and compatibility with ASCII.' },
{ title:'Parity and majority voting', marks:4, source:'In the style of AQA 7517/2',
        q:`<p>(a) Even parity is used, with the parity bit as the most significant bit. Which of these received bytes contains an error? <code>01101100</code>, <code>11000111</code>. [2]</p>
        <p>(b) With majority voting, each bit is sent three times. Decode <code>110 001 111 010</code>. [2]</p>`,
        a:`<p><b>(a)</b> <code>01101100</code> has four 1s (even): accepted. <code>11000111</code> has five 1s (odd): an error has occurred.</p>
        <p><b>(b)</b> Take the majority in each group: 110 → 1, 001 → 0, 111 → 1, 010 → 0. Data: <code>1010</code>.</p>
        <p>Parity only detects an odd number of flipped bits; majority voting can also <b>correct</b> a single flipped bit in each group, but triples the amount of data sent.</p>`,
        tip:'Count the 1s including the parity bit itself. Two flipped bits keep the parity correct, so the error goes unnoticed.' }
    ], // end examples
  });
})();
