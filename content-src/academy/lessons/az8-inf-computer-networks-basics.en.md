@title Computer networks basics
@level Grade 8 · Informatics · Algorithms and programming
## intro
When you send a message from Baku to a friend in Ganja, it travels in less than a second through cables, routers and sometimes radio waves. Printing a document from any computer in the school, watching a video, playing online games — all of this is possible because computers are joined into **networks**. In this lesson you will learn what a computer network is, the main types and topologies, the devices that make networks work, what IP addresses and DNS are, and the basic rules — protocols — that let computers understand each other.
## objectives
- Define a computer network and its advantages.
- Distinguish LAN, WAN and the Internet.
- Describe star, bus, ring and mesh topologies.
- Name network devices and explain their roles.
- Explain IP addresses, DNS and basic protocols.
## explanation
**1. What is a network?** A **computer network** is two or more devices connected to **share data and resources**: files, printers, Internet access. Advantages: fast communication, shared resources, central storage and backup. Disadvantages: viruses spread faster, and a failure of the main device can stop the network.

**2. Types by size.** **LAN** (local area network) covers a home, a classroom or a building. **WAN** (wide area network) connects computers across cities and countries. The **Internet** is the largest WAN — a network of networks connecting billions of devices.

**3. Topologies.** A **topology** is the way devices are connected. **Star**: all devices connect to a central switch — if one cable breaks, only one device is affected; most common today. **Bus**: all devices on one main cable — cheap, but a break stops everything. **Ring**: each device connects to two neighbours in a circle. **Mesh**: many connections between devices — very reliable, used in the Internet backbone.

**4. Network devices.** A **switch** connects devices within a LAN and sends data to the right device. A **router** connects different networks (for example, your home LAN to the Internet) and chooses the route for data. A **modem** converts signals for the telephone or cable line. A **Wi-Fi access point** connects wireless devices. Each device has a **network card** with a unique **MAC address**.

**5. Addresses and DNS.** Every device in a network has an **IP address**. An IPv4 address has four numbers from 0 to 255, for example `192.168.1.5`; the newer **IPv6** has much longer addresses. People remember names like `azprep.app`, so **DNS** (Domain Name System) translates names into IP addresses — like a phone book.

**6. Connections and protocols.** **Wired** connections: Ethernet cables, **fibre optic** cables (light, very fast). **Wireless**: Wi-Fi, Bluetooth, mobile networks. Speed (bandwidth) is measured in **Mbps** (megabits per second). **Protocols** are rules for communication: **TCP/IP** divides data into packets and delivers them; **HTTP** and secure **HTTPS** are used for web pages. A **firewall** and strong passwords protect a network.
## concepts
- Network: connected devices that share data and resources.
- LAN, WAN, Internet.
- Topologies: star, bus, ring, mesh.
- Devices: switch, router, modem, access point.
- IP address, MAC address, DNS.
- Protocols: TCP/IP, HTTP, HTTPS; firewall.
## terms
Computer network (kompüter şəbəkəsi) :: devices connected to share data and resources.
LAN (lokal şəbəkə) :: a network in a small area such as a home or school.
Router (marşrutlaşdırıcı) :: a device that connects networks and directs data between them.
IP address (IP ünvanı) :: a numerical address that identifies a device in a network.
DNS (DNS) :: a system that converts domain names into IP addresses.
Protocol (protokol) :: a set of rules for exchanging data.
## definitions
Computer network :: a system of two or more devices connected by cables or wireless links to share data and resources; networks are classified by size (LAN, WAN, the Internet) and topology (star, bus, ring, mesh), use devices such as switches, routers, modems and access points, identify devices by IP and MAC addresses, use DNS to translate names, and follow protocols such as TCP/IP, HTTP and HTTPS.
## steps
1. Identify the devices to connect.
2. Choose the network type by area.
3. Choose a topology.
4. Choose wired or wireless connections.
5. Connect devices with a switch and a router.
6. Set up addresses, passwords and a firewall.
## examples
- A school computer lab with a switch and shared printer is a LAN with star topology.
- Typing `azprep.app` in a browser: DNS finds the IP address, then HTTPS loads the page.
- Home Wi-Fi: the router connects phones and laptops to the Internet.
- Fibre optic cables under the sea connect continents.
- A speed of 100 Mbps means about 12.5 megabytes per second.
## applications
Networks are used for the Internet, online lessons, banking, e-government services, cloud storage, video calls, smart homes and online games.
## formulas
$$ 1 byte = 8 bits → 100 Mbps ≈ 12.5 MB/s || speed
$$ name → DNS → IP address → connection || finding a website
## diagram
<figure><svg viewBox="0 0 540 210" role="img" aria-label="Six cards. Types: LAN, a local network in a home or school; WAN, a wide network; the Internet is the largest WAN. Topologies: star, bus, ring, mesh. Devices: router, switch, modem, Wi-Fi access point. Addresses: IP address such as 192.168.1.5; MAC address of the network card; DNS turns names into IP addresses. Connections: cable, Ethernet and fibre optics; wireless, Wi-Fi and Bluetooth; speed in megabits per second. Protocols and safety: TCP/IP, HTTP and HTTPS; firewall and strong passwords." xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12"><text x="270" y="22" text-anchor="middle" fill="#f4efe4" font-weight="bold" font-size="13">Computer networks basics</text><rect x="16" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#5dade2"/><text x="98" y="53" text-anchor="middle" fill="#5dade2" font-weight="bold" font-size="12">Types</text><text x="98" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">LAN: home, school</text><text x="98" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">WAN: country, world</text><text x="98" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">Internet</text><rect x="188" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#c8b07e"/><text x="270" y="53" text-anchor="middle" fill="#c8b07e" font-weight="bold" font-size="12">Topologies</text><text x="270" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">star</text><text x="270" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">bus, ring</text><text x="270" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">mesh</text><rect x="360" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#7bbf6a"/><text x="442" y="53" text-anchor="middle" fill="#7bbf6a" font-weight="bold" font-size="12">Devices</text><text x="442" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">router</text><text x="442" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">switch</text><text x="442" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">modem, Wi-Fi</text><rect x="16" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#ef3340"/><text x="98" y="139" text-anchor="middle" fill="#ef3340" font-weight="bold" font-size="12">Addresses</text><text x="98" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">IP: 192.168.1.5</text><text x="98" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">MAC address</text><text x="98" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">DNS: name → IP</text><rect x="188" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#c97fb0"/><text x="270" y="139" text-anchor="middle" fill="#c97fb0" font-weight="bold" font-size="12">Connections</text><text x="270" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">Ethernet cable</text><text x="270" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">fibre optics</text><text x="270" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">Wi-Fi, Bluetooth</text><rect x="360" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#e8e2d4"/><text x="442" y="139" text-anchor="middle" fill="#e8e2d4" font-weight="bold" font-size="12">Protocols</text><text x="442" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">TCP/IP</text><text x="442" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">HTTP, HTTPS</text><text x="442" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">firewall</text></svg><figcaption>A computer network connects devices to share data and resources; networks differ in size and topology, use routers and switches, identify devices by IP addresses and follow protocols such as TCP/IP and HTTPS.</figcaption></figure>
## mistakes
- Confusing the Internet with the World Wide Web; the web is a service that runs on the Internet.
- Confusing a router with a switch.
- Thinking Mbps and MB/s are the same.
- Thinking a star network stops if one computer fails.
- Using HTTP pages to enter passwords instead of HTTPS.
## memorize
- LAN — local; WAN — wide; Internet — largest WAN.
- Star — central switch.
- Router connects networks.
- IP — device address; DNS — names to IP.
- HTTPS — secure web.
## connections
This lesson follows **Functions** and builds on Grade 7 **Number systems: binary** (bits and bytes).
## advanced
**Packets.** Data is split into small packets; each may travel by a different route and they are reassembled at the destination.

**Client–server.** In a client–server network a powerful server provides services (web, email) to many clients; in peer-to-peer all computers are equal.
## summary
A computer network connects devices to share data and resources. By size, networks are LAN (a home or school), WAN (cities and countries) and the Internet, the largest WAN. Topologies describe connections: star (central switch, most common), bus, ring and mesh. A switch connects devices in a LAN, a router connects networks, a modem converts signals and an access point connects wireless devices. Each device has an IP address, and DNS translates names into IP addresses. Connections can be wired (Ethernet, fibre) or wireless (Wi-Fi, Bluetooth), with speed in Mbps. Protocols such as TCP/IP, HTTP and HTTPS govern communication, and firewalls and passwords protect networks.
## revision
- What is a network?
- Types by size.
- Topologies.
- Network devices.
- Addresses and DNS.
- Connections and protocols.
## practice
What type of network is in a school computer room? :: **A LAN (local area network).**
What does DNS do? :: **It converts domain names into IP addresses.**
Which device connects a home network to the Internet? :: **A router.**
Why is HTTPS better than HTTP? :: **It encrypts the data, so passwords and personal information are protected.**
## mcq
The largest WAN is… | a LAN | *the Internet | a router | Bluetooth || Types.
In a star topology devices connect to… | one long cable | *a central switch | two neighbours | nothing || Topology.
An IPv4 address consists of… | two words | *four numbers from 0 to 255 | ten letters | one byte || Address.
Data on the Internet travels in… | letters | *packets | folders | pictures only || Packets.
## written
Compare star and bus topologies. :: **In a star topology every device connects to a central switch, so one broken cable affects only one device; in a bus topology all devices share one cable, which is cheap but a break stops the whole network.**
Describe what happens when you type a website name into a browser. :: **The browser asks DNS for the IP address of the name, then connects to that server through routers using TCP/IP, and the page is loaded using HTTP or HTTPS.**
## assessment
A network in one building is a… | WAN | *LAN | MAN of countries | Internet || Size.
A switch is used to… | convert signals for the phone line | *connect devices within a LAN | translate names | store websites || Devices.
A unique address of a network card is the… | IP address | *MAC address | DNS name | URL || MAC.
The most reliable topology with many links is… | bus | *mesh | ring | star with one cable || Mesh.
Fibre optic cables carry data using… | sound | *light | water | magnets || Fibre.
Rules for exchanging data are called… | topologies | *protocols | routers | packets || Protocol.
## sources
- Azerbaijan Ministry of Science and Education — Informatics textbook, Grade 8.
- Cisco Networking Academy — Networking Basics.
- BBC Bitesize — Computer networks.
