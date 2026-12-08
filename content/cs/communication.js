/* CS · Paper 2 · 4.9.1–4.9.2 Communication and networking */
(function(){
  // asynchronous frame for 'A' = 1000001 sent LSB first with 8 data bits 01000001 -> bits sent: 1,0,0,0,0,0,1,0
  const bits = [1,1, 0, 1,0,0,0,0,0,1,0, 1, 1,1];   // idle, idle, start, 8 data (LSB first), stop, idle
  const lvl = t => { const k = Math.floor(t); return bits[Math.max(0, Math.min(bits.length-1, k))] ? 1 : 0; };
  Atlas.register('cs/communication', {
    intro:'Data moves between devices either one bit after another down one wire (<b>serial</b>) or several bits at once (<b>parallel</b>). Sender and receiver must agree on timing: a shared clock (<b>synchronous</b>) or start and stop bits around each character (<b>asynchronous</b>). Networks connect many devices in a <b>topology</b>, either as equals (<b>peer-to-peer</b>) or as clients and servers, and increasingly <b>wirelessly</b>.',
    big:{ cols:3, rowGap:40,
      nodes:[
        { id:'sp', col:1, row:1, cls:'core', t:'Serial vs parallel', x:'serial wins over distance: no skew, less crosstalk, cheaper' },
        { id:'sa', col:2, row:1, cls:'core', t:'Synchronous vs asynchronous', x:'shared clock vs start/stop bits' },
        { id:'basics', col:3, row:1, cls:'soft', t:'Basics', x:'baud rate · bit rate · bandwidth · latency · protocol' },
        { id:'top', col:1, row:2, t:'Topology', x:'physical star · logical bus' },
        { id:'hosts', col:2, row:2, t:'Peer-to-peer vs client–server', x:'equal status vs clients request, servers provide' },
        { id:'wifi', col:3, row:2, cls:'core', t:'Wi-Fi', x:'wireless LAN to international standards' },
        { id:'sec', col:2, row:3, t:'Securing Wi-Fi', x:'WPA2 encryption · hide SSID · MAC allow list' },
        { id:'csma', col:3, row:3, cls:'soft', t:'CSMA/CA', x:'listen, wait, transmit · optional RTS/CTS' },
      ],
      links:[ { from:'sp', to:'sa', label:'' }, { from:'sa', to:'basics', label:'' }, { from:'top', to:'hosts', label:'' }, { from:'hosts', to:'wifi', label:'' }, { from:'wifi', to:'sec', label:'' }, { from:'wifi', to:'csma', label:'avoid collisions', strong:true } ]
    },
    formulas:{ title:'Rates', hint:'Baud rate vs bit rate', cols:3,
      groups:[
        { id:'g1', col:1, row:1, title:'Bit rate', items:[
          { id:'br', tex:'\\text{bit rate} = \\text{baud rate} \\times \\text{bits per signal change}', label:'with 4 voltage levels, each change carries 2 bits', src:'derived' } ]},
        { id:'g2', col:2, row:1, title:'Bandwidth', items:[
          { id:'bw', tex:'\\text{bit rate} \\propto \\text{bandwidth}', label:'bit rate is directly proportional to bandwidth', src:'memorise' } ]},
        { id:'g3', col:3, row:1, title:'Levels', items:[
          { id:'lv', tex:'\\text{bits per change} = \\log_2(\\text{number of levels})', label:'2 levels → 1 bit · 4 → 2 · 8 → 3', src:'derived' } ]},
      ],
      links:[ { from:'lv', to:'br', label:'', arrowOnly:true } ]
    },
    graphsTitle:'Signals and networks', graphsHint:'',
    graphs:[
      { title:'Asynchronous transmission of one character', wide:true, plot:{ w:640, h:200, x:[0,14], y:[-0.6,1.7], xLabel:'time', yLabel:'',
          curves:[{ f:lvl, from:0, to:14, n:2800, color:'acc', width:2.4 }],
          vlines:[2,3,11,12].map(x=>({x, color:'soft'})),
          labels:[ {x:1,y:1.4,html:'idle (1)',cls:'small'},{x:2.5,y:1.4,html:'start',cls:'small'},{x:7,y:1.4,html:'8 data bits (01000001 = ‘A’, sent least significant bit first)',cls:'small'},{x:11.5,y:1.4,html:'stop',cls:'small'},{x:13,y:1.4,html:'idle',cls:'small'} ],
          ticks:{ y:[{v:1,label:'1'}] } },
        cap:'The line rests at 1. The start bit (0) makes a change the receiver can’t miss, so it starts timing; the stop bit (1) returns the line to idle, ready for the next start bit. Sender and receiver only have to agree the bit rate.' },
      { kind:'html', html:`<div class="cols2"><div class="mini"><h3>Physical star, logical bus</h3><p>Every computer is cabled to a central switch or hub — physically a <b>star</b>. If the central device simply passes every signal to every computer (a bus protocol), the network <b>behaves</b> like a single shared cable: a <b>logical bus</b>. Physical star advantages: a cable fault only affects one computer, easy to add machines, and a switch can send data only to its destination (more secure, fewer collisions). Disadvantage: if the centre fails, everything fails; more cable.</p></div>
        <div class="mini"><h3>CSMA/CA (Wi-Fi)</h3><ol style="margin:0;padding-left:20px;font-size:14.5px;color:var(--ink2)"><li>Want to send: listen. Is the channel idle?</li><li>If busy: wait a random back-off time, then listen again.</li><li>If idle: transmit the frame.</li><li>Wait for an acknowledgement (ACK). None → assume a collision, back off, retry.</li></ol>
          <p style="margin-top:8px"><b>With RTS/CTS:</b> before sending, the node sends Request to Send; the access point replies Clear to Send to <b>everyone</b>, so other nodes stay quiet — this solves the “hidden node” problem (two nodes that can both reach the AP but not each other).</p></div></div>` },
    ],
    defs:[
      { term:'Serial transmission', def:'Bits are sent one after another along a single wire/channel.' },
      { term:'Parallel transmission', def:'Several bits are sent at the same time along several parallel wires.' },
      { term:'Why serial over parallel', def:'Parallel bits can arrive at slightly different times (skew) and wires interfere (crosstalk), which gets worse with distance and speed. Serial needs fewer wires, so it is cheaper and reliable over long distances and can be clocked faster.' },
      { term:'Synchronous transmission', def:'Data is sent continuously, with sender and receiver kept in step by a shared clock signal (or timing).' },
      { term:'Asynchronous transmission', def:'Each character is sent separately, with a start bit before it and a stop bit after it, so no shared clock is needed.' },
      { term:'Start and stop bits', def:'The start bit tells the receiver that data is arriving and synchronises its timing; the stop bit marks the end and returns the line to the idle state.' },
      { term:'Baud rate', def:'The number of signal changes per second.' },
      { term:'Bit rate', def:'The number of bits transmitted per second. It can be higher than the baud rate if more than one bit is encoded in each signal change.' },
      { term:'Bandwidth', def:'The range of frequencies a transmission medium can carry. Bit rate is directly proportional to bandwidth.' },
      { term:'Latency', def:'The time delay between something being sent and it being received.' },
      { term:'Protocol', def:'A set of agreed rules for how data is transmitted and received.' },
      { term:'Peer-to-peer network', def:'Each computer has equal status and can share resources with the others. Used e.g. for small home networks and file sharing.', ref:'4.9.2.2' },
      { term:'Client–server network', def:'Most computers are clients, and one or more are servers. The clients request services from the servers, which provide them (e.g. file server, email server).', ref:'4.9.2.2' },
      { term:'Wi-Fi', def:'A wireless local area network based on international standards, used to let devices connect to a network wirelessly. Needs a wireless network adapter in each device and a wireless access point.', ref:'4.9.2.3' },
      { term:'SSID', def:'Service Set Identifier: the name that identifies a wireless network. Disabling its broadcast hides the network from casual users.' },
    ],
    examples:[
{ title:'Serial vs parallel; bit rate', marks:4, source:'In the style of AQA 7517/2 (2023 Q10)',
        q:`<p>(a) Why is serial transmission used over long distances? [2] (b) Explain the difference between baud rate and bit rate. [2]</p>`,
        a:`<p><b>(a)</b> Parallel wires suffer <b>skew</b> (bits arrive at slightly different times) and <b>crosstalk</b> over long distances; serial needs fewer wires (cheaper) and can be clocked faster reliably.</p>
        <p><b>(b)</b> Baud rate = signal changes per second. Bit rate = bits per second. If each signal change encodes more than one bit, bit rate > baud rate. Bit rate is directly proportional to bandwidth.</p>`,
        tip:'Asynchronous transmission uses start and stop bits to synchronise each character.' },
      { title:'Wi-Fi: CSMA/CA', marks:3, source:'In the style of AQA 7517/2',
        q:`<p>Describe how CSMA/CA with RTS/CTS avoids collisions on a wireless network.</p>`,
        a:`<p>A station listens; if the channel is busy it waits a random back-off time. When idle it sends <b>Request to Send</b>; the access point replies <b>Clear to Send</b> (other stations hear this and wait). The station transmits, and the receiver sends an acknowledgement; no ACK → retransmit.</p>`,
        tip:'RTS/CTS solves the “hidden node” problem.' },
{ title:'Asynchronous transmission overhead', marks:4, source:'In the style of AQA 7517/2',
        q:`<p>A message of 100 ASCII characters is sent by asynchronous serial transmission. Each character uses 7 data bits, 1 parity bit, 1 start bit and 1 stop bit. The bit rate is 2400 bps.</p>
        <p>(a) Calculate the time taken to send the message. [2]</p>
        <p>(b) What percentage of the bits sent are not data? [1]</p>
        <p>(c) Explain the purpose of the start bit. [1]</p>`,
        a:`<p><b>(a)</b> 10 bits per character × 100 = 1000 bits. Time $= \\dfrac{1000}{2400} = 0.42\\text{ s}$.</p>
        <p><b>(b)</b> 3 of every 10 bits are extra: 30%.</p>
        <p><b>(c)</b> It tells the receiver a character is about to arrive, so it can start its clock and sample the following bits in time with the sender.</p>`,
        tip:'Asynchronous = no shared clock. The start bit synchronises the receiver for each character; the stop bit gives a gap before the next one.' },
{ title:'From baud rate to bit rate', marks:3, source:'In the style of AQA 7517/2',
        q:`<p>A link has a baud rate of 2000 and uses 16 different voltage levels. (a) How many bits does each signal change carry? [1] (b) Calculate the bit rate. [1] (c) How long does a 500 000-byte file take to send, ignoring any overheads? [1]</p>`,
        a:`<p>(a) $16 = 2^4$, so each signal change carries 4 bits.</p>
        <p>(b) Bit rate = baud rate × bits per signal = $2000 \\times 4 = 8000$ bits per second.</p>
        <p>(c) $500\\,000 \\times 8 = 4\\,000\\,000$ bits; $4\\,000\\,000 \\div 8000 = 500$ s.</p>`,
        tip:'Doubling the number of voltage levels adds only one bit per signal change. Remember to turn bytes into bits.' }
    ], // end examples
  });
})();
