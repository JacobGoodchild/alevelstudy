/* CS · Paper 2 · 4.9.3–4.9.4 The Internet, security and TCP/IP */
(function(){
  Atlas.register('cs/internet', {
    intro:'The Internet is a network of networks. Data is split into <b>packets</b> that are routed separately and put back together at the end. <b>TCP/IP</b> is a stack of four layers, each with one job. Names like <code>www.example.com</code> are turned into <b>IP addresses</b> by the <b>DNS</b>. Security comes from <b>firewalls</b>, <b>encryption</b> and <b>digital signatures and certificates</b>. Web apps talk to servers using <b>REST</b> and <b>JSON</b>.',
    big:{ cols:3, rowGap:40,
      nodes:[
        { id:'pkt', col:1, row:1, cls:'core', t:'Packet switching', x:'header (source, destination, number, TTL) · payload · trailer (checksum)' },
        { id:'rt', col:2, row:1, t:'Routers and gateways', x:'forward between networks · gateway joins different protocols' },
        { id:'dns', col:3, row:1, t:'Names', x:'URL · FQDN · domain name · DNS · registries' },
        { id:'stack', col:1, row:2, cls:'core', t:'TCP/IP stack', x:'application · transport · network · link' },
        { id:'addr', col:2, row:2, cls:'core', t:'Addressing', x:'IP (network + host) · subnet mask · v4/v6 · public/private · MAC' },
        { id:'nat', col:3, row:2, t:'DHCP · NAT · port forwarding', x:'hand out, share and expose addresses' },
        { id:'sec', col:1, row:3, cls:'soft', t:'Security', x:'firewall · symmetric/asymmetric · signatures · certificates · malware' },
        { id:'proto', col:2, row:3, t:'Protocols and ports', x:'HTTP(S) · FTP · SMTP · POP3 · SSH · sockets' },
        { id:'web', col:3, row:3, cls:'soft', t:'Client–server web', x:'WebSocket · CRUD/REST · JSON vs XML · thin vs thick client' },
      ],
      links:[ { from:'pkt', to:'rt', label:'' }, { from:'rt', to:'dns', label:'' }, { from:'pkt', to:'stack', label:'' }, { from:'stack', to:'addr', label:'network layer', strong:true }, { from:'addr', to:'nat', label:'' }, { from:'stack', to:'sec', label:'' }, { from:'stack', to:'proto', label:'application layer' }, { from:'proto', to:'web', label:'' } ]
    },
    formulas:{ title:'Addresses and ports', hint:'Numbers worth knowing', cols:3,
      groups:[
        { id:'g1', col:1, row:1, title:'Subnet mask', items:[
          { id:'s1', tex:'\\text{network ID} = \\text{IP} \\ \\text{AND}\\ \\text{mask}', label:'bitwise AND; the rest of the address is the host ID', src:'memorise', display:false },
          { id:'s2', tex:'192.168.10.77 \\ \\text{AND}\\ 255.255.255.192', label:'last byte: 01001101 AND 11000000 = 01000000 → network 192.168.10.64, host 13', src:'derived', display:false } ]},
        { id:'g2', col:2, row:1, title:'IP versions', items:[
          { id:'v4', tex:'\\text{IPv4: } 32 \\text{ bits} \\approx 4.3\\times10^9', label:'running out: too many devices', src:'memorise', display:false },
          { id:'v6', tex:'\\text{IPv6: } 128 \\text{ bits} \\approx 3.4\\times10^{38}', label:'why v6 was introduced', src:'memorise', display:false } ]},
        { id:'g3', col:3, row:1, title:'Well-known ports (0–1023)', items:[
          { id:'p', tex:'\\text{HTTP }80\\ \\ \\text{HTTPS }443\\ \\ \\text{SSH }22', label:'FTP 21 (and 20 for data) · SMTP 25 · POP3 110. Client ports are temporary, numbered above 1023.', src:'memorise', display:false } ]},
      ],
      links:[ { from:'s1', to:'s2', label:'' }, { from:'v4', to:'v6', label:'' } ]
    },
    graphsTitle:'How it fits together', graphsHint:'',
    graphs:[
      { kind:'html', html:`<div class="tablewrap"><table class="t">
        <tr><th>Layer</th><th>Job</th><th>Adds / uses</th></tr>
        <tr><td><b>Application</b></td><td>The protocol the program speaks (HTTP, FTP, SMTP, POP3, SSH)</td><td>The data, formatted for that protocol</td></tr>
        <tr><td><b>Transport</b></td><td>TCP: sets up the connection, splits into numbered segments, checks they all arrive (resends lost ones), puts them in order</td><td>Source and destination <b>port</b> numbers</td></tr>
        <tr><td><b>Network</b> (Internet)</td><td>Routes each packet across networks</td><td>Source and destination <b>IP addresses</b>; TTL</td></tr>
        <tr><td><b>Link</b></td><td>Moves frames across one physical network (Ethernet, Wi-Fi)</td><td>Source and destination <b>MAC addresses</b> — change at every hop</td></tr></table></div>
        <p class="note">Sending goes down the stack (each layer wraps the data); receiving goes back up (each layer unwraps). A <b>socket</b> is one endpoint of a connection: IP address + port number, e.g. 192.168.1.5:80.</p>` },
      { kind:'html', html:`<div class="cols2">
        <div class="mini"><h3>Visiting a web page</h3><ol style="margin:0;padding-left:20px;font-size:14.5px;color:var(--ink2)">
          <li>Browser asks a DNS server for the IP address of the domain (DNS servers ask each other down the hierarchy if needed).</li>
          <li>Browser opens a TCP connection to that IP, port 443 (HTTPS), from a temporary client port.</li>
          <li>It sends an HTTP <code>GET</code> request; packets are routed hop by hop by routers.</li>
          <li>The web server sends back the page in text form (HTML); the browser fetches the other resources (CSS, images, scripts) and <b>renders</b> the page.</li></ol></div>
        <div class="mini"><h3>Encryption, signatures, certificates</h3><ul>
          <li><b>Symmetric</b>: one shared key encrypts and decrypts. Fast, but the key must be exchanged safely.</li>
          <li><b>Asymmetric</b>: encrypt with the recipient’s <b>public</b> key; only their <b>private</b> key decrypts. Often used to exchange a symmetric key (key exchange).</li>
          <li><b>Digital signature</b>: hash the message, encrypt the hash with the sender’s private key. The receiver decrypts it with the sender’s public key and compares it with their own hash. A match proves who sent it and that it wasn’t changed.</li>
          <li><b>Digital certificate</b>: issued by a Certificate Authority, it links a public key to an identity. The CA signs it, so you can trust the public key belongs to who it says.</li></ul></div>
      </div>` },
      { kind:'html', html:`<div class="cols2">
        <div class="mini"><h3>Application-layer protocols in use</h3><ul>
          <li><b>FTP</b>: an FTP client connects to an FTP server to upload/download files. <b>Anonymous</b> access: anyone can log in (often as “anonymous”) to public files; <b>non-anonymous</b>: needs a username and password.</li>
          <li><b>SSH</b>: log in securely (encrypted) to a remote computer and run commands on it — remote management of servers. An SSH client can also open a TCP connection to another port and type application-level commands directly, e.g. <code>GET /index.html</code> for HTTP, <code>HELO</code>/<code>MAIL FROM</code>/<code>RCPT TO</code> for SMTP, <code>USER</code>/<code>PASS</code>/<code>RETR</code> for POP3.</li></ul></div>
        <div class="mini"><h3>Servers and browsers</h3><ul>
          <li><b>Email server</b>: receives outgoing mail from your client by <b>SMTP</b> and relays it (SMTP again) to the recipient’s mail server, which stores it in their mailbox. The recipient’s client <b>retrieves</b> it with <b>POP3</b> (downloads it).</li>
          <li><b>Web server</b>: receives HTTP(S) requests and serves up web pages in text form (HTML, CSS, JavaScript) plus other resources.</li>
          <li><b>Web browser</b>: requests the page, then each resource it refers to (images, scripts, styles), and <b>renders</b> them into what you see.</li></ul></div>
      </div>` },
      { kind:'html', html:`<div class="cols2">
        <div class="mini"><h3>REST and CRUD</h3><div class="tablewrap"><table class="t">
          <tr><th>CRUD</th><th>HTTP method</th><th>SQL</th></tr>
          <tr><td>Create</td><td>POST</td><td>INSERT</td></tr><tr><td>Retrieve</td><td>GET</td><td>SELECT</td></tr>
          <tr><td>Update</td><td>PUT</td><td>UPDATE</td></tr><tr><td>Delete</td><td>DELETE</td><td>DELETE</td></tr></table></div>
          <p class="note">JavaScript in the browser calls a REST API on the server over HTTP; data comes back as JSON (or XML). JSON vs XML: easier for a human to read, more compact, easier to create, and easier and quicker for computers to parse.</p></div>
        <div class="mini"><h3>Malware</h3><ul>
          <li><b>Virus</b>: attaches to a program or file; spreads when it’s run or copied.</li>
          <li><b>Worm</b>: standalone; spreads itself across networks by exploiting vulnerabilities.</li>
          <li><b>Trojan</b>: pretends to be useful so the user installs it.</li></ul>
          <p style="margin-top:6px">They exploit software bugs (e.g. buffer overflows), unpatched systems, weak passwords and users who click. Defences: better code quality (testing, code review, safer languages), keeping software up to date, anti-malware monitoring, firewalls, least privilege, user training.</p></div>
      </div>` },
    ],
    defs:[
      { term:'Packet switching', def:'Data is split into packets that are sent independently, possibly by different routes, and reassembled in order at the destination.' },
      { term:'Router', def:'A device that forwards packets between networks, choosing the next hop towards the destination using its routing table.' },
      { term:'Gateway', def:'A device that connects networks that use different protocols, translating between them.' },
      { term:'URL', def:'Uniform Resource Locator: the full address of a resource on the Internet, e.g. https://www.example.com/page.html (protocol, domain, path).' },
      { term:'Domain name / FQDN', def:'A domain name identifies an area of the Internet (e.g. example.com). A fully qualified domain name includes the host name and every level, e.g. www.example.com.' },
      { term:'IP address', def:'A unique address for a device on a network, split into a network identifier part and a host identifier part.' },
      { term:'DNS', def:'The Domain Name System: a hierarchy of servers that translates domain names into IP addresses.' },
      { term:'Internet registries', def:'Organisations that allocate IP addresses and keep records of domain names, so that each one is globally unique.' },
      { term:'Firewall', def:'Hardware or software that controls traffic between networks: packet filtering (allow/block by IP, port, protocol), proxy server (makes requests on clients’ behalf, hiding them), stateful inspection (checks packets belong to a valid connection).' },
      { term:'MAC address', def:'A unique physical address of a network interface, used to deliver frames on the local network (link layer).' },
      { term:'Public / private IP address', def:'Public addresses are routable on the Internet and unique worldwide; private ones (e.g. 192.168.x.x, 10.x.x.x) are non-routable and only used inside a local network.' },
      { term:'DHCP', def:'Dynamic Host Configuration Protocol: automatically gives a device an IP address (and subnet mask, gateway, DNS server) from a pool when it joins a network.' },
      { term:'NAT', def:'Network Address Translation: a router swaps the private addresses of local devices for its one public address, and back again for replies. Saves public IPv4 addresses and hides internal devices.' },
      { term:'Port forwarding', def:'The router sends incoming traffic for a particular port to a particular private device, so a server inside the network can be reached from outside.' },
      { term:'WebSocket', def:'A protocol giving a persistent, full-duplex connection between a web browser and a server over TCP, so both can send data at any time — e.g. chat, live games, live updates.' },
      { term:'Thin / thick client', def:'A thin client relies on the server for most processing and storage (cheap, easy to manage, needs a good network). A thick client does most processing itself (works offline, less server load, but each machine needs more power and maintenance).' },
    ],
    examples:[
{ title:'Transport layer and ports', marks:5, source:'In the style of AQA 7517/2 (2023 Q11)',
        q:`<p>(a) Describe the role of the transport layer when an email is sent from a computer to its email server. [3] (b) What is a well-known port and why must an email server use one? [2]</p>`,
        a:`<p><b>(a)</b> TCP sets up a connection with the server; splits the data into numbered segments; adds source and destination port numbers (e.g. 25 for SMTP); checks segments arrive and resends any that are lost; puts them back in order at the other end.</p>
        <p><b>(b)</b> A port number 0–1023 reserved for a standard service. Clients need to know which port to connect to without being told, so the server listens on the agreed one.</p>`,
        tip:'Know the four layers and what each adds: application, transport (ports), network (IP addresses), link (MAC addresses).' },
      { title:'Digital signature (6-mark)', marks:6, source:'In the style of AQA 7517/2 (2023 Q11 extended response)',
        q:`<p>Computer A sends an encrypted, signed message to Computer B. Explain how this is done and how B decrypts it and verifies it came from A. Refer to the keys used.</p>`,
        a:`<ol><li>A hashes the message to make a digest.</li><li>A encrypts the digest with <b>A’s private key</b> — the digital signature — and attaches it.</li>
        <li>A encrypts the message (plus signature) with <b>B’s public key</b>.</li><li>B decrypts with <b>B’s private key</b> (only B has it).</li>
        <li>B decrypts the signature with <b>A’s public key</b> (obtained from A’s digital certificate, issued by a CA) to get the digest.</li><li>B hashes the message itself; if the two digests match, the message came from A and wasn’t altered.</li></ol>`,
        tip:'Extended responses reward a logical sequence that names the right key at every step.' },
      { title:'Subnet masks', marks:2, source:'In the style of AQA 7517/2',
        q:`<p>A device has IP address 192.168.10.77 and subnet mask 255.255.255.192. Find the network identifier.</p>`,
        a:`<p>Last byte: 77 = 0100 1101; 192 = 1100 0000. AND → 0100 0000 = 64. Network ID 192.168.10.64.</p>`,
        tip:'Network ID = IP AND mask.' }
    ], // end examples
  });
})();
