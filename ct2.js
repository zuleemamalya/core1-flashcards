window.CT2=`
3|Storage|SAS|Recall: key facts|Serial attached SCSI. Enterprise server drives
3|Storage|M.2|Recall: key facts|Small stick-shaped drive. Can be SATA or NVMe
3|Storage|mSATA|Recall: key facts|Older small SATA drive for laptops
3|Storage|Removable|Recall: key facts|Flash drives, memory cards (SD), optical drives (DVD, Blu-ray)
3|RAID: several drives working as one|0|Recall: plain words, min drives, drives that can fail, usable space|Plain words: Striping: data split across drives for speed ~ Min drives: 2 ~ Drives that can fail: None ~ Usable space: All of it
3|RAID: several drives working as one|1|Recall: plain words, min drives, drives that can fail, usable space|Plain words: Mirroring: an exact copy on a second drive ~ Min drives: 2 ~ Drives that can fail: 1 ~ Usable space: Half
3|RAID: several drives working as one|5|Recall: plain words, min drives, drives that can fail, usable space|Plain words: Striping with parity (rebuild info) ~ Min drives: 3 ~ Drives that can fail: 1 ~ Usable space: All but 1 drive
3|RAID: several drives working as one|6|Recall: plain words, min drives, drives that can fail, usable space|Plain words: Striping with double parity ~ Min drives: 4 ~ Drives that can fail: 2 ~ Usable space: All but 2 drives
3|RAID: several drives working as one|10|Recall: plain words, min drives, drives that can fail, usable space|Plain words: A stripe of mirrors (1 + 0) ~ Min drives: 4 ~ Drives that can fail: 1 per mirror pair ~ Usable space: Half
3|Motherboards, CPUs and add-on cards|Form factors|What is it, in plain words?|Form factors from biggest to smallest: ATX, microATX, Mini-ITX. The case must fit the board.
3|Motherboards, CPUs and add-on cards|Slots and connectors|What is it, in plain words?|PCIe (x1, x4, x8, x16 lanes; graphics cards use x16), older PCI, SATA, eSATA, M.2, power connectors, and headers (pins for front-panel buttons, USB, fans, audio).
3|Motherboards, CPUs and add-on cards|CPU socket|What is it, in plain words?|CPU socket must match the CPU. Intel and AMD use different sockets. Multisocket boards (servers) hold more than one CPU.
3|Motherboards, CPUs and add-on cards|CPU architecture|What is it, in plain words?|x86/x64 (most Windows PCs, Intel and AMD) vs ARM (phones, tablets, newer Macs; uses less power). Core count matters for multitasking.
3|Motherboards, CPUs and add-on cards|Expansion cards|What is it, in plain words?|Sound card, video (graphics) card, capture card (records video from a camera or game console), network card.
3|Motherboards, CPUs and add-on cards|Cooling|What is it, in plain words?|Fans, heat sinks, thermal paste or pads between the CPU and heat sink, and liquid cooling.
3|BIOS/UEFI settings (the PC's startup control panel)|Boot options|Recall: what it does|Which drive the PC starts from first
3|BIOS/UEFI settings (the PC's startup control panel)|USB permissions|Recall: what it does|Turn USB ports on or off (security)
3|BIOS/UEFI settings (the PC's startup control panel)|TPM|Recall: what it does|Security chip that stores encryption keys (BitLocker uses it)
3|BIOS/UEFI settings (the PC's startup control panel)|Secure Boot|Recall: what it does|Only lets trusted, signed startup software load
3|BIOS/UEFI settings (the PC's startup control panel)|Boot password / BIOS password|Recall: what it does|Password to start the PC / to change firmware settings
3|BIOS/UEFI settings (the PC's startup control panel)|Fans and temperature monitoring|Recall: what it does|Fan speeds and heat warnings
3|BIOS/UEFI settings (the PC's startup control panel)|Virtualization support|Recall: what it does|Intel VT-x or AMD-V, needed to run virtual machines
3|BIOS/UEFI settings (the PC's startup control panel)|HSM|Recall: what it does|Not a BIOS setting: a separate hardware device that stores and manages encryption keys for servers
3|Power supplies|Input|What is it, in plain words?|110-120 volts AC (US) or 220-240 volts AC (Europe and much of the world). Some PSUs switch automatically, some have a switch.
3|Power supplies|Output|What is it, in plain words?|12V for the CPU, graphics card, fans and motors; 5V and 3.3V for smaller electronics.
3|Power supplies|20+4 pin connector|What is it, in plain words?|20+4 pin connector is the main motherboard power.
3|Power supplies|Redundant PSU|What is it, in plain words?|Two power supplies, so one can fail without shutting down (servers).
3|Power supplies|Modular PSU|What is it, in plain words?|Cables unplug, so you only attach what you need.
3|Power supplies|Wattage rating|What is it, in plain words?|Pick more than the parts need, with room to spare. Energy efficiency: 80 Plus ratings mean less power wasted as heat.
3|Printers and multifunction devices|Connect by|What is it, in plain words?|Connect by USB, Ethernet or wireless. Share it through printer sharing on a PC or a print server.
3|Printers and multifunction devices|Settings|What is it, in plain words?|Duplex (two-sided), orientation (portrait or landscape), tray settings, quality.
3|Printers and multifunction devices|Security|What is it, in plain words?|User sign-in, badge release (badging), audit logs, secured prints (the job waits until you're at the printer).
3|Printers and multifunction devices|Scan to|What is it, in plain words?|Scan to email, a shared network folder (SMB) or cloud services. ADF (automatic document feeder) scans stacks; the flatbed is the glass for single pages.
3|Printers and multifunction devices|Laser|Recall: how it works, maintenance|How it works: Toner fused onto paper with heat ~ Maintenance: Replace toner, apply maintenance kit (new fuser and rollers), calibrate, clean
3|Printers and multifunction devices|Inkjet|Recall: how it works, maintenance|How it works: Sprays tiny drops of ink ~ Maintenance: Clean printheads, replace cartridges, calibrate (align), clear jams
3|Printers and multifunction devices|Thermal|Recall: how it works, maintenance|How it works: Heats special paper (receipts, labels) ~ Maintenance: Replace paper, clean heating element, remove debris
3|Printers and multifunction devices|Impact|Recall: how it works, maintenance|How it works: Pins strike an ink ribbon ~ Maintenance: Replace ribbon, printhead and paper. Only type for multipart carbon forms
4|Virtual machines|Why use them|What is it, in plain words?|A sandbox (safe place to test risky files), testing and development, running old software or an old OS, running another OS (cross-platform), and application virtualization.
4|Virtual machines|Requirements|What is it, in plain words?|Enough CPU, RAM and storage, a virtual network setup, security, and hardware virtualization turned on in UEFI/BIOS.
4|Virtual machines|Type 1 hypervisor|What is it, in plain words?|Type 1 hypervisor (bare metal): installed straight on the server. Examples: VMware ESXi, Microsoft Hyper-V. Data centers.
4|Virtual machines|Type 2 hypervisor|What is it, in plain words?|Type 2 hypervisor (hosted): an app inside Windows or macOS. Examples: VirtualBox, VMware Workstation. Desktops and testing.
4|Virtual machines|Containers|What is it, in plain words?|Package just an app and what it needs, sharing the host's OS kernel. Lighter and faster than full VMs. Docker is the well-known example.
4|Virtual machines|VDI (virtual desktop infrastructure)|What is it, in plain words?|Desktops run on central servers and users connect from thin clients or any device.
4|Cloud models (the restaurant way)|IaaS|Recall: restaurant comparison, you manage, example|Restaurant comparison: Renting an empty commercial kitchen ~ You manage: OS, apps, data ~ Example: Renting virtual servers
4|Cloud models (the restaurant way)|PaaS|Recall: restaurant comparison, you manage, example|Restaurant comparison: Renting a kitchen with staff and equipment; you bring the recipe ~ You manage: Your app and data ~ Example: A platform that runs your code
4|Cloud models (the restaurant way)|SaaS|Recall: restaurant comparison, you manage, example|Restaurant comparison: Ordering the finished meal ~ You manage: Just your account and data ~ Example: Gmail, Microsoft 365, Zoom
4|Cloud models (the restaurant way)|Public cloud|Recall: plain words|Shared provider infrastructure anyone can rent
4|Cloud models (the restaurant way)|Private cloud|Recall: plain words|Cloud resources for one organization only
4|Cloud models (the restaurant way)|Hybrid cloud|Recall: plain words|A mix of private and public
4|Cloud models (the restaurant way)|Community cloud|Recall: plain words|Shared by organizations with the same needs (hospitals, government agencies)
4|Cloud models (the restaurant way)|Shared vs dedicated resources|Recall: plain words|Sharing hardware with other customers vs having it to yourself
4|Cloud models (the restaurant way)|Metered utilization|Recall: plain words|Pay for what you use. Ingress = data coming in (often free), egress = data going out (often charged)
4|Cloud models (the restaurant way)|Elasticity|Recall: plain words|Grows and shrinks with demand automatically
4|Cloud models (the restaurant way)|Availability|Recall: plain words|How reliably it stays up
4|Cloud models (the restaurant way)|File synchronization|Recall: plain words|Files match across all your devices
4|Cloud models (the restaurant way)|Multitenancy|Recall: plain words|Many customers on the same system, each kept separate
5|Motherboard, RAM, CPU and power|POST beeps, no display|What is the likely cause or fix?|RAM or video card. Reseat RAM first, check the beep code
5|Motherboard, RAM, CPU and power|Blue screen (BSOD) or other crash screen|What is the likely cause or fix?|Bad RAM, drivers or overheating
5|Motherboard, RAM, CPU and power|No power at all, no fans|What is the likely cause or fix?|Power supply, wall outlet, power switch or cable
5|Motherboard, RAM, CPU and power|Fans spin but nothing on screen|What is the likely cause or fix?|RAM, CPU, video card or motherboard. Reseat parts
5|Motherboard, RAM, CPU and power|Sluggish performance|What is the likely cause or fix?|Overheating, not enough RAM, failing drive
5|Motherboard, RAM, CPU and power|Shuts down under heavy use, case hot|What is the likely cause or fix?|Overheating: dust, dead fan, old thermal paste. Or a weak PSU
5|Motherboard, RAM, CPU and power|Burning smell|What is the likely cause or fix?|Power off and unplug right away. PSU or capacitor
5|Motherboard, RAM, CPU and power|Random shutdowns|What is the likely cause or fix?|Overheating or power supply
5|Motherboard, RAM, CPU and power|Application crashes|What is the likely cause or fix?|RAM, drivers or the app itself
5|Motherboard, RAM, CPU and power|Unusual noise|What is the likely cause or fix?|Failing fan or drive
5|Motherboard, RAM, CPU and power|Bulging or leaking capacitors|What is the likely cause or fix?|Failing motherboard or PSU. Replace it
5|Motherboard, RAM, CPU and power|Wrong date and time, settings reset|What is the likely cause or fix?|Dead CMOS battery (CR2032)
5|Drives and RAID|Clicking or grinding|What is the likely cause or fix?|Failing hard drive. Back up now
5|Drives and RAID|"Bootable device not found"|What is the likely cause or fix?|Boot order, loose cable, or a dead drive
5|Drives and RAID|S.M.A.R.T. failure warning|What is the likely cause or fix?|The drive predicts its own failure. Back up and replace
5|Drives and RAID|Slow reads and writes, low IOPS|What is the likely cause or fix?|Failing or overloaded drive
5|Drives and RAID|Data loss or corruption|What is the likely cause or fix?|Failing drive or bad shutdowns
5|Drives and RAID|Drive missing in the OS|What is the likely cause or fix?|Not initialized or partitioned, loose cable, or failed
5|Drives and RAID|RAID degraded, audible alarm, status LED amber|What is the likely cause or fix?|A drive in the array failed. Replace it and rebuild
5|Drives and RAID|RAID array missing|What is the likely cause or fix?|Controller problem or too many drives failed
5|Video, projectors and displays|"No signal"|What is the likely cause or fix?|Wrong input source or loose cable
5|Video, projectors and displays|Fuzzy image|What is the likely cause or fix?|Not at native resolution
5|Video, projectors and displays|Image too big, small or stretched|What is the likely cause or fix?|Resolution or scaling setting
5|Video, projectors and displays|Flashing or flickering|What is the likely cause or fix?|Loose cable, refresh rate or failing panel
5|Video, projectors and displays|Wrong colors|What is the likely cause or fix?|Loose or damaged cable, color settings
5|Video, projectors and displays|Dim image|What is the likely cause or fix?|Brightness setting, failing backlight or inverter
5|Video, projectors and displays|Ghost of an old image stays|What is the likely cause or fix?|Burn-in (OLED)
5|Video, projectors and displays|Single dots stuck black or one color|What is the likely cause or fix?|Dead pixels
5|Video, projectors and displays|Projector: no image at all|What is the likely cause or fix?|Burnt-out bulb
5|Video, projectors and displays|Projector shuts off after warming up|What is the likely cause or fix?|Overheating: clean filter and vents, check fan
5|Video, projectors and displays|No sound through HDMI|What is the likely cause or fix?|Wrong audio output device selected
5|Mobile devices|Swollen battery|What is the likely cause or fix?|Stop using it. Replace and dispose of it safely
5|Mobile devices|Poor battery health, fast drain|What is the likely cause or fix?|Old battery, rogue app, poor signal
5|Mobile devices|Overheating|What is the likely cause or fix?|Rogue app or malware, heavy use, bad battery
5|Mobile devices|Improper charging|What is the likely cause or fix?|Bad cable or charger, lint in the port, damaged port
5|Mobile devices|Touches land in the wrong place, cursor drift|What is the likely cause or fix?|Digitizer problem; recalibrate or replace screen
5|Mobile devices|Stylus doesn't work|What is the likely cause or fix?|Charge or pair it, check it's compatible
5|Mobile devices|Can't install apps|What is the likely cause or fix?|Storage full, or blocked by MDM policy
5|Mobile devices|Slow (degraded performance)|What is the likely cause or fix?|Storage full, too many apps running, malware, old OS
5|Mobile devices|Liquid damage|What is the likely cause or fix?|Power off, don't charge it. Check the liquid indicator sticker
5|Mobile devices|Poor or no connectivity|What is the likely cause or fix?|Airplane mode, Wi-Fi or cellular off, bad antenna
5|Networks|169.254.x.x address (limited connectivity)|What is the likely cause or fix?|APIPA: no DHCP. Check cable/Wi-Fi, then DHCP server
5|Networks|IP addresses work, names don't|What is the likely cause or fix?|DNS
5|Networks|Wi-Fi drops for everyone in one area|What is the likely cause or fix?|Interference (microwave, walls), access point placement, crowded channel
5|Networks|Weak Wi-Fi on one device everywhere|What is the likely cause or fix?|That device: antenna, network card or driver
5|Networks|Slow network speeds|What is the likely cause or fix?|Congestion, bad cable, interference, wrong channel width
5|Networks|Jitter, poor VoIP call quality|What is the likely cause or fix?|Set up QoS so voice goes first
5|Networks|High latency|What is the likely cause or fix?|Satellite link, congestion, long path
5|Networks|Port flapping (link up, down, up)|What is the likely cause or fix?|Bad cable, loose connector, failing NIC
5|Networks|Authentication failures on Wi-Fi|What is the likely cause or fix?|Wrong password, wrong security type (WPA2 vs WPA3), RADIUS problem
5|Networks|Internet drops in and out|What is the likely cause or fix?|Modem, provider outage, loose coax or fiber
5|Printers|Lines down the page|What is the likely cause or fix?|Laser: scratched drum. Inkjet: clogged nozzles, clean printhead
5|Printers|Garbled print (random symbols)|What is the likely cause or fix?|Wrong or corrupt driver
5|Printers|Paper jams|What is the likely cause or fix?|Wrong paper, worn rollers, debris
5|Printers|Faded prints|What is the likely cause or fix?|Low toner or ink, density setting. Thermal: old paper or dirty heating element
5|Printers|Paper not feeding|What is the likely cause or fix?|Worn pickup rollers
5|Printers|Several sheets feed at once (multipage misfeed)|What is the likely cause or fix?|Worn separation pad, humid or static paper
5|Printers|Jobs stuck in the queue (frozen queue)|What is the likely cause or fix?|Clear the queue, restart the Print Spooler service
5|Printers|Speckles on the page|What is the likely cause or fix?|Toner leak or dirty drum
5|Printers|Double or echo images (ghosting)|What is the likely cause or fix?|Drum not being cleaned
5|Printers|Toner smears or rubs off|What is the likely cause or fix?|Fuser
5|Printers|Grinding noise|What is the likely cause or fix?|Gears or rollers, or a jam
5|Printers|Staple jams, hole punch problems|What is the likely cause or fix?|Finisher unit: clear and refill
5|Printers|Wrong page orientation|What is the likely cause or fix?|Driver or app orientation setting
5|Printers|Tray not recognized|What is the likely cause or fix?|Tray not seated, or tray not set up in the driver
5|Printers|Connectivity issues|What is the likely cause or fix?|Printer IP changed (use a DHCP reservation), cable, Wi-Fi
last|Last-day sheet|169.254.x.x|What's the answer?|APIPA, DHCP failed
last|Last-day sheet|Names fail, IP addresses work|What's the answer?|DNS
last|Last-day sheet|Same IP every time from DHCP|What's the answer?|Reservation
last|Last-day sheet|Keep addresses out of the DHCP pool|What's the answer?|Exclusion
last|Last-day sheet|Secure remote command line|What's the answer?|SSH, port 22
last|Last-day sheet|Remote Windows desktop|What's the answer?|RDP, port 3389
last|Last-day sheet|Mail synced on all devices|What's the answer?|IMAP 143 (POP3 110 downloads and removes)
last|Last-day sheet|Windows file sharing|What's the answer?|SMB 445
last|Last-day sheet|Encrypted web|What's the answer?|HTTPS 443
last|Last-day sheet|Mail record / anti-spoofing records|What's the answer?|MX / TXT (SPF, DKIM, DMARC)
last|Last-day sheet|2.4 GHz non-overlapping channels|What's the answer?|1, 6, 11
last|Last-day sheet|6 GHz Wi-Fi|What's the answer?|Wi-Fi 6E and Wi-Fi 7
last|Last-day sheet|Rural plus delay|What's the answer?|Satellite
last|Last-day sheet|Fiber enters the building at|What's the answer?|ONT
last|Last-day sheet|Power over the network cable|What's the answer?|PoE
last|Last-day sheet|Find a cable in a bundle / test a port|What's the answer?|Toner probe / loopback plug
last|Last-day sheet|Laptop RAM / server RAM|What's the answer?|SODIMM / ECC
last|Last-day sheet|Fastest storage|What's the answer?|NVMe (M.2 over PCIe)
last|Last-day sheet|RAID 0 / 1 / 5 / 6 / 10|What's the answer?|Speed only / mirror / 3+ drives, 1 fails / 4+ drives, 2 fail / 4+ drives, mirror + stripe
last|Last-day sheet|Main PSU rail for CPU and GPU|What's the answer?|12V
last|Last-day sheet|Ceiling air space cable|What's the answer?|Plenum-rated
last|Last-day sheet|10 Gbps at 100 m|What's the answer?|Cat 6a
last|Last-day sheet|Clock resets every boot|What's the answer?|CMOS battery
last|Last-day sheet|Clicking drive|What's the answer?|Back up now, replace
last|Last-day sheet|Fuzzy LCD text|What's the answer?|Set native resolution
last|Last-day sheet|Toner smears / ghosting / garbled|What's the answer?|Fuser / drum / driver
last|Last-day sheet|Stuck print queue|What's the answer?|Restart Print Spooler
last|Last-day sheet|Bare metal / hosted hypervisor|What's the answer?|Type 1 / Type 2
last|Last-day sheet|Rent servers / run my code / use the app|What's the answer?|IaaS / PaaS / SaaS
last|Last-day sheet|Grows with demand|What's the answer?|Elasticity
last|Last-day sheet|Swollen battery|What's the answer?|Stop using it, replace safely
last|Last-day sheet|FIRST step questions|What's the answer?|Least invasive: ask, check the obvious, back up
`;
