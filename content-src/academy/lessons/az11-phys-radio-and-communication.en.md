@title Radio and communication
@level Grade 11 · Physics · Electromagnetic oscillations and waves
## intro
When you call a friend, stream music or check a map on your phone, your voice and data travel as electromagnetic waves — through mobile towers, satellites and fibre cables — and arrive in a fraction of a second. All of this grew from radio, the first wireless communication. In 1895 Alexander Popov in Saint Petersburg and Guglielmo Marconi in Italy independently built devices that sent and received radio signals, and in 1901 Marconi sent a signal across the Atlantic Ocean. Azerbaijan launched its own communication satellite, **Azerspace-1**, in 2013. In this lesson you will learn how radio works: modulation, the transmitter and receiver, tuning by resonance, how radio waves travel around the Earth, and how radar, television, satellites and mobile networks use the same physics.
## objectives
- Explain why radio uses a high-frequency carrier wave and modulation.
- Describe amplitude and frequency modulation.
- Describe the main parts of a transmitter and a receiver.
- Explain tuning by resonance and calculate the frequency of a circuit.
- Explain how radio waves propagate and how radar and satellites work.
## explanation
**1. Why a carrier wave is needed.** Sound has frequencies of only 20–20 000 Hz, and such low-frequency electromagnetic waves are radiated very weakly and would need antennas many kilometres long. So radio uses a **carrier wave** of high frequency (from about 100 kHz to many GHz), which an antenna radiates efficiently, and “loads” the sound or data onto it. Changing a property of the carrier in step with the signal is called **modulation**. Different stations use different carrier frequencies, so they do not interfere.

**2. Types of modulation.** In **amplitude modulation (AM)** the amplitude of the carrier changes with the sound signal while its frequency stays constant; AM is used for long, medium and short waves. In **frequency modulation (FM)** the frequency of the carrier changes slightly while its amplitude stays constant; FM, used at about 88–108 MHz, is less affected by electrical noise and gives better sound quality. Modern digital radio, television, Wi-Fi and mobile networks encode **digital** signals (sequences of 0 and 1) by changing amplitude, frequency and phase together.

**3. The transmitter.** A radio transmitter contains a **generator of high-frequency oscillations** (an oscillating circuit kept going by transistors), a **microphone** that turns sound into an electrical signal, a **modulator** that combines the signal with the carrier, an **amplifier** and an **antenna** that radiates the modulated waves. A transmitter’s power can range from milliwatts (a phone) to hundreds of kilowatts (a broadcasting station), and tall masts are used to send the waves further.

**4. The receiver and tuning.** The receiving antenna is reached by waves from many stations, which induce weak currents in it. A **tuning circuit** of a coil L and a variable capacitor C selects one station by **resonance**: its natural frequency **ν = 1/(2π√(LC))** is set equal to the station’s frequency, so only that station’s oscillations become large. Then the **detector** (demodulator) extracts the sound signal from the modulated carrier, an **amplifier** strengthens it, and a **loudspeaker** turns it back into sound. Example: L = 0.25 mH and C = 100 pF give ν = 1/(2π√(2.5·10⁻¹⁴)) ≈ **1 MHz** — a medium-wave station.

**5. Propagation of radio waves.** **Long and medium waves** bend around the Earth’s surface as **ground waves** and travel hundreds of kilometres. **Short waves** are reflected by the **ionosphere** — layers of charged particles 60–400 km high — and by repeated reflection can go around the world. **VHF and UHF waves** (FM radio, TV, mobile phones, Wi-Fi) pass through the ionosphere and travel only within **line of sight**, so they need tall towers, a dense network of cells or **satellites**. A satellite in **geostationary orbit** at about 36 000 km above the equator turns with the Earth and seems fixed in the sky, so dishes can point at it permanently.

**6. Radar, television and mobile networks.** **Radar** sends short pulses and receives their echoes; the distance to an object is **s = c·t/2**, where t is the time between sending and receiving. Example: t = 0.2 ms gives s = 3·10⁸·2·10⁻⁴/2 = **30 km**. Radar guides aircraft and ships, watches storms and measures car speeds. **Television** transmits images and sound; **mobile networks** divide the land into cells, each with a base station, and pass your call from cell to cell as you move. Satellite navigation (GPS, GLONASS, Galileo) finds your position from the travel times of signals from several satellites.
## concepts
- Carrier wave of high frequency; modulation loads the signal onto it.
- AM: amplitude changes; FM: frequency changes; digital: 0 and 1.
- Transmitter: generator, microphone, modulator, amplifier, antenna.
- Receiver: antenna, tuning circuit, detector, amplifier, loudspeaker.
- Tuning by resonance: ν = 1/(2π√(LC)).
- Ground waves, ionosphere, line of sight; radar s = ct/2; geostationary satellites.
## terms
Carrier wave (daşıyıcı dalğa) :: a high-frequency wave whose properties are changed to carry a signal.
Modulation (modulyasiya) :: changing the amplitude, frequency or phase of a carrier wave in step with a signal.
Detection (detektəetmə) :: extracting the low-frequency signal from a modulated carrier wave.
Resonance (rezonans) :: a sharp increase of oscillations when the frequency of a source equals the natural frequency.
Ionosphere (ionosfer) :: layers of the upper atmosphere containing charged particles that reflect short radio waves.
Radar (radiolokator) :: a device that finds objects by sending radio pulses and receiving their echoes.
## definitions
Radio communication :: the transmission of information by electromagnetic waves, in which a transmitter modulates a high-frequency carrier wave with a signal and radiates it through an antenna, and a receiver selects the station by resonance at ν = 1/(2π√(LC)), detects the signal and reproduces it.
## steps
1. Identify the carrier frequency or wavelength (λ = c/ν).
2. Decide which band it belongs to and how it propagates.
3. For tuning, use ν = 1/(2π√(LC)) and solve for L or C.
4. For radar, use s = c·t/2.
5. For signal delay, use t = s/c.
6. Check units: kHz, MHz, μs, km.
## examples
- FM station 100 MHz: **λ = 3 m**.
- L = 0.25 mH, C = 100 pF: **ν ≈ 1 MHz**.
- Radar echo after 0.2 ms: **s = 30 km**.
- Signal to a geostationary satellite and back: **≈ 0.24 s**.
- Short waves reach other continents by **ionospheric reflection**.
## applications
Radio communication is used in broadcasting, television, mobile phones and Wi-Fi, satellite internet and television through satellites like Azerspace-1, satellite navigation, air-traffic control and weather radar, police speed radars, emergency and military radio, space probes, remote controls, RFID tags and contactless payment cards.
## formulas
$$ λ = c/ν || wavelength of a station
$$ ν = 1/(2π√(LC)) || tuning frequency
$$ s = c·t/2 || radar distance
$$ t = s/c || signal travel time
$$ c = 3·10⁸ m/s || speed of radio waves
## diagram
<figure><svg viewBox="0 0 540 210" role="img" aria-label="Six cards. History: Popov and Marconi, 1895; Marconi crossed the Atlantic in 1901; wireless telegraph. Modulation: a carrier wave of high frequency; AM changes amplitude; FM changes frequency. Transmitter: a generator of oscillations; a modulator with a microphone; an antenna. Receiver: antenna; tuning by resonance, nu equals 1 over 2 pi root L C; detector, amplifier, speaker. Propagation: ground waves; sky waves via the ionosphere; line of sight for VHF. Radar and satellites: distance equals c t over 2; geostationary orbit at 36 000 kilometres; Azerspace-1, 2013." xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12"><text x="270" y="22" text-anchor="middle" fill="#f4efe4" font-weight="bold" font-size="13">Radio and communication</text><rect x="16" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#5dade2"/><text x="98" y="53" text-anchor="middle" fill="#5dade2" font-weight="bold" font-size="12">History</text><text x="98" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">Popov, Marconi, 1895</text><text x="98" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">Atlantic, 1901</text><text x="98" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">wireless telegraph</text><rect x="188" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#c8b07e"/><text x="270" y="53" text-anchor="middle" fill="#c8b07e" font-weight="bold" font-size="12">Modulation</text><text x="270" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">high-frequency carrier</text><text x="270" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">AM: amplitude</text><text x="270" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">FM: frequency</text><rect x="360" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#7bbf6a"/><text x="442" y="53" text-anchor="middle" fill="#7bbf6a" font-weight="bold" font-size="12">Transmitter</text><text x="442" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">oscillation generator</text><text x="442" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">modulator, microphone</text><text x="442" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">antenna</text><rect x="16" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#ef3340"/><text x="98" y="139" text-anchor="middle" fill="#ef3340" font-weight="bold" font-size="12">Receiver</text><text x="98" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">antenna</text><text x="98" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">tuning: ν = 1/(2π√(LC))</text><text x="98" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">detector, speaker</text><rect x="188" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#c97fb0"/><text x="270" y="139" text-anchor="middle" fill="#c97fb0" font-weight="bold" font-size="12">Propagation</text><text x="270" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">ground waves</text><text x="270" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">ionosphere: sky waves</text><text x="270" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">VHF: line of sight</text><rect x="360" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#e8e2d4"/><text x="442" y="139" text-anchor="middle" fill="#e8e2d4" font-weight="bold" font-size="12">Radar, satellites</text><text x="442" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">s = c·t/2</text><text x="442" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">geostationary 36 000 km</text><text x="442" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">Azerspace-1, 2013</text></svg><figcaption>Radio transmits a signal by modulating a high-frequency carrier wave; the receiver selects a station by resonance and detects the signal, while satellites and radar use the same waves for communication and location.</figcaption></figure>
## mistakes
- Thinking sound waves themselves travel from the transmitter.
- Confusing AM (amplitude) with FM (frequency).
- Forgetting to divide by 2 in the radar formula.
- Thinking all radio waves are reflected by the ionosphere.
- Thinking a larger capacitance tunes to a higher frequency.
## memorize
- Carrier + modulation.
- AM: amplitude; FM: frequency.
- ν = 1/(2π√(LC)).
- Radar: s = ct/2.
- Geostationary: 36 000 km.
## connections
This lesson builds on **Electromagnetic waves**, **Alternating current**, **Sound** and **Capacitors**.
## advanced
**Bandwidth and information.** A modulated signal occupies a band of frequencies around the carrier; the more information per second (high-quality music, video), the wider the band needed. This is why video streaming uses high frequencies such as 2.4 and 5 GHz, and why radio frequencies are a limited resource shared by international agreements.

**Fibre optics.** Most long-distance internet traffic travels not through the air but as infrared light in glass fibres, guided by total internal reflection; a single fibre can carry many terabits per second.
## summary
Radio transmits information by electromagnetic waves: because low-frequency sound signals radiate poorly, they are loaded onto a high-frequency carrier wave by modulation. In amplitude modulation the carrier’s amplitude changes, in frequency modulation its frequency changes, and digital systems encode 0s and 1s. A transmitter consists of a generator of high-frequency oscillations, a microphone, a modulator, an amplifier and an antenna; a receiver selects one station by resonance with ν = 1/(2π√(LC)), detects the signal and drives a loudspeaker. Long and medium waves travel as ground waves, short waves are reflected by the ionosphere, and VHF and UHF waves need line of sight, towers or satellites. Radar measures distance by s = ct/2, and the same physics underlies television, mobile networks, satellite navigation and satellites such as Azerspace-1.
## revision
- Why a carrier wave is needed.
- Types of modulation.
- The transmitter.
- The receiver and tuning.
- Propagation of radio waves.
- Radar, television and mobile networks.
## practice
Find the wavelength of an FM station at 105 MHz. :: **λ = 3·10⁸/1.05·10⁸ ≈ 2.86 m.**
A radar echo returns after 50 μs. How far away is the object? :: **s = 3·10⁸·5·10⁻⁵/2 = 7 500 m = 7.5 km.**
How should the capacitance change to tune a receiver to a higher frequency? :: **It should be decreased, because ν = 1/(2π√(LC)).**
Which waves reach other continents by reflection from the ionosphere? :: **Short waves.**
## mcq
In FM the carrier wave’s… | amplitude changes | *frequency changes | speed changes | polarisation changes || Modulation.
A receiver selects a station by… | amplification | *resonance | detection | reflection || Tuning.
Radar distance is found from… | s = c·t | *s = c·t/2 | s = 2c·t | s = c/t || Radar.
A geostationary satellite orbits at about… | 400 km | *36 000 km | 3 600 km | 384 000 km || Satellites.
## written
Explain why FM radio and mobile phones need many towers or satellites, while short-wave radio can be heard on other continents. :: **FM and mobile signals use VHF and UHF waves, which pass through the ionosphere without reflection and travel only in straight lines within line of sight, so the curvature of the Earth limits their range and many towers or satellites are needed. Short waves are reflected by the ionosphere and the ground several times, so they can travel around the Earth.**
A tuning circuit has L = 2 μH. What capacitance is needed to receive a 100 MHz station? :: **C = 1/(4π²ν²L) = 1/(4·9.87·10¹⁶·2·10⁻⁶) ≈ 1.27·10⁻¹² F ≈ 1.3 pF.**
## assessment
Radio was invented independently in 1895 by Popov and… | Edison | *Marconi | Hertz | Tesla || History.
Modulation is… | amplifying a signal | *changing a carrier wave in step with a signal | reflecting waves | tuning a receiver || Modulation.
The part of a receiver that extracts sound from the carrier is the… | antenna | *detector | modulator | generator || Receiver.
Short waves travel far because they are reflected by… | mountains | *the ionosphere | the oceans | clouds only || Propagation.
An echo returns after 0.2 ms. The object is… | 60 km away | *30 km away | 3 km away | 300 km away || Radar.
Azerbaijan’s first communication satellite Azerspace-1 was launched in… | 2008 | *2013 | 2018 | 2020 || Satellites.
## sources
- Azerbaijan Ministry of Science and Education — Physics textbook, Grade 11.
- OpenStax — College Physics 2e, Section 24.4: The electromagnetic spectrum (radio and TV waves) (openstax.org).
- Azercosmos — Azerspace-1 satellite (azercosmos.az).
