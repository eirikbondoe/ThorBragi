import { o as __toESM } from "../_runtime.mjs";
import { J as require_react, Y as require_jsx_runtime, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { _ as putAudio, f as activeTake, g as hydrateStudio, h as getAudio, m as formatTime, p as activeVideoTake, v as songDuration, y as useStudio } from "./mark-B_LUwk5P.mjs";
import { n as LyricLink } from "./lyric-link-Cd225CpH.mjs";
import { A as ChevronLeft, C as Headphones, D as Columns2, E as Drum, F as AudioLines, M as Captions, N as Cable, O as Circle, P as Bot, R as Activity, S as ListMusic, T as Ear, _ as Radio, a as Users, b as Mic, d as Sparkles, f as SlidersHorizontal, g as Repeat, h as Scissors, i as Video, j as Cast, k as ChevronRight, l as Timer, m as ScrollText, n as Waves, o as Tv, p as Share2, r as WandSparkles, t as Wind, u as Square, v as Play, w as FileAudio, x as MessageSquare, y as Music2 } from "../_libs/lucide-react.mjs";
import { a as __exportAll, n as Route } from "./router-DmqAseqw.mjs";
import { t as Shell } from "./shell-BV9UliRZ.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/sang._id-B1rZXg9j.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function producerAdvice(song) {
	const notes = [];
	const withAudio = song.tracks.filter((track) => activeTake(track));
	if (song.tracks.length === 0) notes.push({
		id: "start",
		title: "Begynn i ett spor",
		text: "Syng og spill i ett opptak. Headset på, så høyttaleren ikke blir med.",
		job: "opptak"
	});
	for (const track of withAudio) {
		const take = activeTake(track);
		if (!take) continue;
		if (take.peak > .94) notes.push({
			id: `hot-${track.id}`,
			title: `${track.name} er for sterk`,
			text: "Lydnivået slo i taket. Hold mikrofonen litt lenger unna, og ta opp på nytt.",
			job: "opptak"
		});
		else if (take.peak < .06 && take.duration > .8) notes.push({
			id: `quiet-${track.id}`,
			title: `${track.name} er nesten borte`,
			text: "Hold mikrofonen nærmere, eller skru sporet opp i Balanse.",
			job: "balanse"
		});
		if (take.peaks.slice(0, 4).every((p) => p < .04) && take.peaks.some((p) => p > .18)) notes.push({
			id: `trim-${track.id}`,
			title: `Stille før ${track.name.toLowerCase()}`,
			text: "Det er stille før lyden starter. Klipp det vekk.",
			job: "klipp"
		});
	}
	const vocal = withAudio.find((t) => t.kind === "stemme" || t.kind === "samtidig" || t.kind === "kor");
	const guitar = withAudio.find((t) => t.kind === "gitar");
	if (vocal && guitar && vocal.volume + .12 < guitar.volume) notes.push({
		id: "mask",
		title: "Gitaren tar stemmen",
		text: "Skru stemmen opp, eller gitaren ned, i Balanse.",
		job: "balanse"
	});
	if (vocal && vocal.room === "tort") notes.push({
		id: "room",
		title: "Stemmen er tørr",
		text: "Velg Stue under Romklang hvis stemmen høres tørr ut.",
		job: "rom"
	});
	if (song.tracks.length === 1 && song.tracks[0]?.kind !== "samtidig" && withAudio.length === 1) notes.push({
		id: "layer",
		title: "Ett lag til",
		text: "Ta opp det som mangler oppå det du har. Headset på.",
		job: "opptak"
	});
	if (!activeVideoTake(song)) notes.push({
		id: "video",
		title: "Film det samtidig",
		text: "Kamera og mikrofon i samme opptak. Filmen lagres på telefonen.",
		job: "bilde"
	});
	else notes.push({
		id: "koble",
		title: "Bilde til OBS eller Prism",
		text: "En lenke OBS eller Prism kan legge oppå kameraet. ThorSound sender ikke.",
		job: "koble"
	});
	if (song.lyrics.trim()) notes.push({
		id: "sammen",
		title: "Flere kan se teksten",
		text: "Si koden. Teksten går nedover på de andre skjermene.",
		job: "sammen"
	});
	if (withAudio.length > 0 || activeVideoTake(song)) notes.push({
		id: "ut",
		title: "Klar til å legge ut",
		text: "YouTube, Smule eller en kort film. Du limer inn selv.",
		job: "ut"
	});
	if (!song.lyrics.trim()) notes.push({
		id: "lyrics",
		title: "Teksten er tom",
		text: "Skriv linjene. De vises store neste gang du tar opp.",
		job: "tekst"
	});
	if (song.sections.length === 0) notes.push({
		id: "form",
		title: "Låten har ingen deler",
		text: "Merk vers og refreng, så formen er synlig.",
		job: "deler"
	});
	if (song.bpm >= 140) notes.push({
		id: "bpm",
		title: "Tempoet er høyt",
		text: "Det går fort. Senk tempoet hvis ordene ikke rekker fram.",
		job: "tempo"
	});
	if (withAudio.length > 0 && notes.filter((n) => n.id !== "lyrics" && n.id !== "form").length === 0) notes.push({
		id: "finish",
		title: "Klar for å høres ferdig ut",
		text: "Velg Ferdig lyd, og hør før og etter.",
		job: "ferdig"
	});
	return notes.slice(0, 5);
}
function encodeWav(buffer) {
	const channels = Math.min(2, buffer.numberOfChannels);
	const sampleRate = buffer.sampleRate;
	const length = buffer.length;
	const block = channels * 2;
	const dataSize = length * block;
	const out = new ArrayBuffer(44 + dataSize);
	const view = new DataView(out);
	writeStr(view, 0, "RIFF");
	view.setUint32(4, 36 + dataSize, true);
	writeStr(view, 8, "WAVE");
	writeStr(view, 12, "fmt ");
	view.setUint32(16, 16, true);
	view.setUint16(20, 1, true);
	view.setUint16(22, channels, true);
	view.setUint32(24, sampleRate, true);
	view.setUint32(28, sampleRate * block, true);
	view.setUint16(32, block, true);
	view.setUint16(34, 16, true);
	writeStr(view, 36, "data");
	view.setUint32(40, dataSize, true);
	const chans = [];
	for (let c = 0; c < channels; c++) chans.push(buffer.getChannelData(c));
	let offset = 44;
	for (let i = 0; i < length; i++) for (let c = 0; c < channels; c++) {
		const sample = Math.max(-1, Math.min(1, chans[c][i] ?? 0));
		view.setInt16(offset, sample < 0 ? sample * 32768 : sample * 32767, true);
		offset += 2;
	}
	return new Blob([out], { type: "audio/wav" });
}
function writeStr(view, offset, text) {
	for (let i = 0; i < text.length; i++) view.setUint8(offset + i, text.charCodeAt(i));
}
function measureBuffer(buffer, bars = 72) {
	const data = buffer.getChannelData(0);
	const size = Math.max(1, Math.floor(data.length / bars));
	const peaks = [];
	let peak = 0;
	for (let i = 0; i < bars; i++) {
		let max = 0;
		const start = i * size;
		const end = Math.min(data.length, start + size);
		for (let j = start; j < end; j += 8) max = Math.max(max, Math.abs(data[j] ?? 0));
		peaks.push(max);
		peak = Math.max(peak, max);
	}
	return {
		peaks,
		peak
	};
}
var KEYS = [
	{
		id: "C",
		root: 261.63,
		chords: [
			{
				name: "C",
				freqs: [
					261.63,
					329.63,
					392
				]
			},
			{
				name: "F",
				freqs: [
					174.61,
					220,
					261.63
				]
			},
			{
				name: "G",
				freqs: [
					196,
					246.94,
					293.66
				]
			},
			{
				name: "Am",
				freqs: [
					220,
					261.63,
					329.63
				]
			}
		]
	},
	{
		id: "G",
		root: 196,
		chords: [
			{
				name: "G",
				freqs: [
					196,
					246.94,
					293.66
				]
			},
			{
				name: "C",
				freqs: [
					261.63,
					329.63,
					392
				]
			},
			{
				name: "D",
				freqs: [
					146.83,
					185,
					220
				]
			},
			{
				name: "Em",
				freqs: [
					164.81,
					196,
					246.94
				]
			}
		]
	},
	{
		id: "D",
		root: 293.66,
		chords: [
			{
				name: "D",
				freqs: [
					146.83,
					185,
					220
				]
			},
			{
				name: "G",
				freqs: [
					196,
					246.94,
					293.66
				]
			},
			{
				name: "A",
				freqs: [
					220,
					277.18,
					329.63
				]
			},
			{
				name: "Bm",
				freqs: [
					246.94,
					293.66,
					369.99
				]
			}
		]
	},
	{
		id: "A",
		root: 220,
		chords: [
			{
				name: "A",
				freqs: [
					220,
					277.18,
					329.63
				]
			},
			{
				name: "D",
				freqs: [
					146.83,
					185,
					220
				]
			},
			{
				name: "E",
				freqs: [
					164.81,
					207.65,
					246.94
				]
			},
			{
				name: "F#m",
				freqs: [
					185,
					220,
					277.18
				]
			}
		]
	},
	{
		id: "E",
		root: 164.81,
		chords: [
			{
				name: "E",
				freqs: [
					164.81,
					207.65,
					246.94
				]
			},
			{
				name: "A",
				freqs: [
					220,
					277.18,
					329.63
				]
			},
			{
				name: "B",
				freqs: [
					246.94,
					311.13,
					369.99
				]
			},
			{
				name: "C#m",
				freqs: [
					138.59,
					164.81,
					207.65
				]
			}
		]
	},
	{
		id: "B",
		root: 246.94,
		chords: [
			{
				name: "B",
				freqs: [
					246.94,
					311.13,
					369.99
				]
			},
			{
				name: "F#",
				freqs: [
					185,
					233.08,
					277.18
				]
			},
			{
				name: "G#m",
				freqs: [
					207.65,
					246.94,
					311.13
				]
			},
			{
				name: "E",
				freqs: [
					164.81,
					207.65,
					246.94
				]
			}
		]
	},
	{
		id: "Am",
		root: 220,
		chords: [
			{
				name: "Am",
				freqs: [
					220,
					261.63,
					329.63
				]
			},
			{
				name: "F",
				freqs: [
					174.61,
					220,
					261.63
				]
			},
			{
				name: "C",
				freqs: [
					261.63,
					329.63,
					392
				]
			},
			{
				name: "G",
				freqs: [
					196,
					246.94,
					293.66
				]
			}
		]
	},
	{
		id: "Em",
		root: 164.81,
		chords: [
			{
				name: "Em",
				freqs: [
					164.81,
					196,
					246.94
				]
			},
			{
				name: "C",
				freqs: [
					261.63,
					329.63,
					392
				]
			},
			{
				name: "G",
				freqs: [
					196,
					246.94,
					293.66
				]
			},
			{
				name: "D",
				freqs: [
					146.83,
					185,
					220
				]
			}
		]
	}
];
function keyInfo(name) {
	return KEYS.find((k) => k.id === name) ?? KEYS[1];
}
var NOTE_NAMES = [
	"C",
	"C#",
	"D",
	"D#",
	"E",
	"F",
	"F#",
	"G",
	"G#",
	"A",
	"A#",
	"B"
];
function detectPitch(samples, sampleRate) {
	const size = samples.length;
	if (size < 256) return null;
	let rms = 0;
	for (let i = 0; i < size; i++) rms += samples[i] * samples[i];
	rms = Math.sqrt(rms / size);
	if (rms < .012) return null;
	const minLag = Math.floor(sampleRate / 880);
	const maxLag = Math.min(Math.floor(sampleRate / 70), size - 2);
	let bestLag = -1;
	let best = 0;
	for (let lag = minLag; lag <= maxLag; lag++) {
		let sum = 0;
		for (let i = 0; i < size - lag; i += 2) sum += samples[i] * samples[i + lag];
		if (sum > best) {
			best = sum;
			bestLag = lag;
		}
	}
	if (bestLag < 0) return null;
	const freq = sampleRate / bestLag;
	if (freq < 70 || freq > 880) return null;
	const midi = Math.round(69 + 12 * Math.log2(freq / 440));
	const exact = 69 + 12 * Math.log2(freq / 440);
	const cents = Math.round((exact - midi) * 100);
	return {
		note: NOTE_NAMES[(midi % 12 + 12) % 12] ?? "?",
		cents,
		freq
	};
}
function pitchHint(cents) {
	if (Math.abs(cents) <= 12) return "treffer";
	return cents < 0 ? "litt under" : "litt over";
}
var STRINGS = [
	{
		id: "E2",
		name: "E",
		freq: 82.41
	},
	{
		id: "A2",
		name: "A",
		freq: 110
	},
	{
		id: "D3",
		name: "D",
		freq: 146.83
	},
	{
		id: "G3",
		name: "G",
		freq: 196
	},
	{
		id: "B3",
		name: "B",
		freq: 246.94
	},
	{
		id: "E4",
		name: "E",
		freq: 329.63
	}
];
var OPEN_CHORDS = [
	{
		name: "C",
		freqs: [
			261.63,
			329.63,
			392
		]
	},
	{
		name: "D",
		freqs: [
			146.83,
			185,
			220
		]
	},
	{
		name: "E",
		freqs: [
			164.81,
			207.65,
			246.94
		]
	},
	{
		name: "F",
		freqs: [
			174.61,
			220,
			261.63
		]
	},
	{
		name: "G",
		freqs: [
			196,
			246.94,
			293.66
		]
	},
	{
		name: "A",
		freqs: [
			220,
			277.18,
			329.63
		]
	},
	{
		name: "B",
		freqs: [
			246.94,
			311.13,
			369.99
		]
	},
	{
		name: "Am",
		freqs: [
			220,
			261.63,
			329.63
		]
	},
	{
		name: "Dm",
		freqs: [
			146.83,
			174.61,
			220
		]
	},
	{
		name: "Em",
		freqs: [
			164.81,
			196,
			246.94
		]
	},
	{
		name: "F#m",
		freqs: [
			185,
			220,
			277.18
		]
	},
	{
		name: "Bm",
		freqs: [
			246.94,
			293.66,
			369.99
		]
	}
];
function nearestString(freq) {
	let best = STRINGS[0];
	let bestGap = Infinity;
	for (const string of STRINGS) {
		const gap = Math.abs(1200 * Math.log2(freq / string.freq));
		if (gap < bestGap) {
			bestGap = gap;
			best = string;
		}
	}
	return bestGap < 70 ? best : null;
}
function stringCents(freq, target) {
	return Math.round(1200 * Math.log2(freq / target));
}
var JOBS = [
	{
		id: "opptak",
		title: "Ta opp",
		text: "Med telling, eller med en gang. Flere spor og forsøk.",
		icon: Mic
	},
	{
		id: "utstyr",
		title: "Koble utstyr",
		text: "Fra det du har, til lyd som virker.",
		icon: Cable
	},
	{
		id: "ai",
		title: "Rådgiver",
		text: "Hører på låten her i telefonen. Ingenting sendes ut.",
		icon: Bot
	},
	{
		id: "prov",
		title: "Prøv noe",
		text: "Telefon, kor eller robot. Trykk en gang til for å angre.",
		icon: WandSparkles
	},
	{
		id: "bilde",
		title: "Bilde og lyd",
		text: "Film og mikrofon samtidig.",
		icon: Video
	},
	{
		id: "sending",
		title: "Sending",
		text: "Tittel og tekst oppå bildet. Ingenting går ut.",
		icon: Radio
	},
	{
		id: "koble",
		title: "Koble bilde",
		text: "OBS eller Prism. Én kanal, eller seks til åtte.",
		icon: Cast
	},
	{
		id: "filmklipp",
		title: "Klipp filmen",
		text: "Kutt endene, eller del den i TikTok- og Instagram-lengder.",
		icon: Scissors
	},
	{
		id: "filmlagre",
		title: "Lagre filmen",
		text: "WebM eller MP4, hvis nettleseren kan skrive det.",
		icon: Share2
	},
	{
		id: "monitor",
		title: "Sjekk mikrofon",
		text: "Viser om lyden er for svak eller for sterk.",
		icon: Headphones
	},
	{
		id: "rens",
		title: "Rens og tekst",
		text: "Demper støy, løfter stemmer, skriver teksten.",
		icon: FileAudio
	},
	{
		id: "lagai",
		title: "AI-DJ",
		text: "Korte lyder blir en sang eller en rap, med tekst.",
		icon: WandSparkles
	},
	{
		id: "tempo",
		title: "Tempo og klikk",
		text: "Hvor fort låten går, og et klikk å spille mot.",
		icon: Timer
	},
	{
		id: "loop",
		title: "Loop",
		text: "Et stykke som spilles om igjen.",
		icon: Repeat
	},
	{
		id: "trommer",
		title: "Trommer",
		text: "En rytme under. Kan skrus av.",
		icon: Drum
	},
	{
		id: "grep",
		title: "Akkorder og stemming",
		text: "Spill grepa. Stem de seks strengene.",
		icon: Music2
	},
	{
		id: "tekst",
		title: "Tekst",
		text: "Ordene vises store mens du tar opp.",
		icon: ScrollText
	},
	{
		id: "sammen",
		title: "Sammen",
		text: "Samme tekst på flere skjermer. Den går av seg selv.",
		icon: Captions
	},
	{
		id: "ut",
		title: "Legg ut",
		text: "YouTube, Smule eller en kort film. Du limer inn selv.",
		icon: Tv
	},
	{
		id: "deler",
		title: "Delene i låten",
		text: "Vers, refreng og bro.",
		icon: ListMusic
	},
	{
		id: "forsok",
		title: "Velg forsøk",
		text: "Velg hvilket opptak som skal høres.",
		icon: Sparkles
	},
	{
		id: "klipp",
		title: "Klipp",
		text: "Kutt endene. Fade inn og fade ut.",
		icon: Scissors
	},
	{
		id: "balanse",
		title: "Balanse",
		text: "Hvor høyt hvert spor skal være.",
		icon: SlidersHorizontal
	},
	{
		id: "tone",
		title: "Tone",
		text: "Varm, klar eller radio.",
		icon: AudioLines
	},
	{
		id: "jevn",
		title: "Jevn lyd",
		text: "Hvisking og roping blir likere.",
		icon: Activity
	},
	{
		id: "rom",
		title: "Romklang",
		text: "Tørt, stue, scene eller kirke.",
		icon: Waves
	},
	{
		id: "ekko",
		title: "Ekko",
		text: "Et kort svar bak stemmen.",
		icon: Repeat
	},
	{
		id: "sus",
		title: "Sus og romling",
		text: "Tar brum. Lar pusten være.",
		icon: Wind
	},
	{
		id: "tvilling",
		title: "Tvillingstemme",
		text: "En myk kopi ved siden av stemmen.",
		icon: Users
	},
	{
		id: "ab",
		title: "Før og etter",
		text: "Hør rått, og hør med lyden på.",
		icon: Columns2
	},
	{
		id: "ferdig",
		title: "Ferdig lyd",
		text: "Hjemme, radio eller myk. Ett valg.",
		icon: Ear
	},
	{
		id: "rad",
		title: "Produsentens råd",
		text: "Korte beskjeder om det som ligger i låten.",
		icon: MessageSquare
	},
	{
		id: "del",
		title: "Lagre og del",
		text: "WAV, MP3 og de formatene nettleseren kan skrive.",
		icon: Share2
	}
];
var JOB_GROUPS = [
	{
		title: "Start",
		ids: [
			"opptak",
			"utstyr",
			"monitor",
			"rens",
			"lagai"
		]
	},
	{
		title: "Låten",
		ids: [
			"tempo",
			"loop",
			"trommer",
			"grep",
			"tekst",
			"deler",
			"sammen"
		]
	},
	{
		title: "Lyden",
		ids: [
			"forsok",
			"klipp",
			"balanse",
			"tone",
			"jevn",
			"rom",
			"ekko",
			"sus",
			"tvilling",
			"prov",
			"ab",
			"ferdig"
		]
	},
	{
		title: "Bildet",
		ids: [
			"bilde",
			"sending",
			"koble",
			"filmklipp",
			"filmlagre"
		]
	},
	{
		title: "Ut",
		ids: [
			"ai",
			"rad",
			"ut",
			"del"
		]
	}
];
var EMPTY_SNAP = {
	playing: false,
	recording: false,
	counting: false,
	listening: false,
	countLeft: null,
	position: 0,
	level: 0,
	note: null,
	hint: null,
	freq: null,
	chords: false,
	chordIndex: -1,
	error: null,
	notice: null
};
var PATTERNS = {
	ingen: {
		kick: [
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0
		],
		snare: [
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0
		],
		hat: [
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0
		]
	},
	ro: {
		kick: [
			1,
			0,
			0,
			0,
			1,
			0,
			0,
			0
		],
		snare: [
			0,
			0,
			1,
			0,
			0,
			0,
			1,
			0
		],
		hat: [
			1,
			0,
			1,
			0,
			1,
			0,
			1,
			0
		]
	},
	sprett: {
		kick: [
			1,
			0,
			0,
			1,
			0,
			0,
			1,
			0
		],
		snare: [
			0,
			0,
			1,
			0,
			0,
			0,
			1,
			0
		],
		hat: [
			1,
			1,
			1,
			1,
			1,
			1,
			1,
			1
		]
	},
	ballade: {
		kick: [
			1,
			0,
			0,
			0,
			0,
			0,
			1,
			0
		],
		snare: [
			0,
			0,
			0,
			0,
			1,
			0,
			0,
			0
		],
		hat: [
			1,
			0,
			1,
			0,
			1,
			0,
			1,
			1
		]
	}
};
function createContext$1() {
	const w = window;
	const Ctor = window.AudioContext ?? w.webkitAudioContext;
	if (!Ctor) throw new Error("Denne nettleseren kan ikke spille lyd.");
	return new Ctor();
}
function sleep(ms) {
	return new Promise((resolve) => setTimeout(resolve, ms));
}
function micError(err) {
	const name = err instanceof DOMException ? err.name : "";
	if (name === "NotAllowedError" || name === "PermissionDeniedError") return "Mikrofonen er ikke tillatt. Si ja til mikrofon i nettleseren, og prøv igjen.";
	if (name === "NotFoundError") return "Fant ingen mikrofon.";
	return "Fikk ikke tak i mikrofonen. Sjekk at den er koblet til.";
}
function pickMime() {
	if (typeof MediaRecorder === "undefined") return "";
	return [
		"audio/webm;codecs=opus",
		"audio/webm",
		"audio/mp4"
	].find((type) => MediaRecorder.isTypeSupported(type)) ?? "";
}
function makeNoise(ctx) {
	const len = Math.floor(ctx.sampleRate * .5);
	const buffer = ctx.createBuffer(1, len, ctx.sampleRate);
	const data = buffer.getChannelData(0);
	for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
	return buffer;
}
function makeImpulse(ctx) {
	const len = Math.floor(ctx.sampleRate * 2.2);
	const buffer = ctx.createBuffer(2, len, ctx.sampleRate);
	for (let c = 0; c < 2; c++) {
		const data = buffer.getChannelData(c);
		for (let i = 0; i < len; i++) {
			const t = i / len;
			data[i] = (Math.random() * 2 - 1) * (1 - t) ** 2.4;
		}
	}
	return buffer;
}
function glide(param, value, ctx) {
	if (typeof OfflineAudioContext !== "undefined" && ctx instanceof OfflineAudioContext) {
		param.setValueAtTime(value, 0);
		return;
	}
	param.setTargetAtTime(value, ctx.currentTime, .04);
}
function structureKey(song) {
	return JSON.stringify({
		bpm: song.bpm,
		click: song.click,
		drums: song.drums,
		loop: song.loop,
		tracks: song.tracks.map((track) => [
			track.id,
			track.activeTakeId,
			track.trimStart,
			track.trimEnd,
			track.fadeIn ?? 0,
			track.fadeOut ?? 0
		])
	});
}
function envGain(ctx, when, peak, dur) {
	const gain = ctx.createGain();
	gain.gain.setValueAtTime(1e-4, when);
	gain.gain.exponentialRampToValueAtTime(peak, when + .008);
	gain.gain.exponentialRampToValueAtTime(1e-4, when + dur);
	return gain;
}
function toneGains(tone) {
	if (tone === "varm") return {
		low: 4,
		mid: -1,
		high: -2.5
	};
	if (tone === "klar") return {
		low: -1.5,
		mid: 3.2,
		high: 2
	};
	if (tone === "radio") return {
		low: -2,
		mid: 4,
		high: 3.2
	};
	return {
		low: 0,
		mid: 0,
		high: 0
	};
}
function roomSend(room) {
	if (room === "stue") return .18;
	if (room === "scene") return .34;
	if (room === "kirke") return .52;
	return 0;
}
function echoSettings(echo, bpm) {
	if (echo === "kort") return {
		time: .16,
		fb: .22,
		mix: .22
	};
	if (echo === "syng") return {
		time: Math.min(1.2, 60 / bpm * .75),
		fb: .36,
		mix: .28
	};
	return {
		time: .16,
		fb: 0,
		mix: 0
	};
}
function masterSettings(style) {
	if (style === "radio") return {
		low: .4,
		high: 2.6,
		threshold: -18,
		ratio: 3.6,
		out: 1.2
	};
	if (style === "myk") return {
		low: 3,
		high: -2.2,
		threshold: -14,
		ratio: 1.7,
		out: 1
	};
	return {
		low: 1.4,
		high: .6,
		threshold: -12,
		ratio: 2,
		out: 1.05
	};
}
function audioLength(song, buffers) {
	let max = 0;
	for (const track of song.tracks) {
		const take = activeTake(track);
		if (!take) continue;
		const total = buffers.get(take.audioId)?.duration ?? take.duration;
		max = Math.max(max, total - track.trimStart - track.trimEnd);
	}
	return Math.max(0, max);
}
function arrangementLength(song) {
	return (song.sections.reduce((sum, section) => sum + section.bars, 0) || 8) * 4 * (60 / song.bpm);
}
function hit(ctx, dest, noise, song, index, when, hold) {
	const step = index % 8;
	const pattern = PATTERNS[song.drums];
	if (pattern.kick[step]) {
		const osc = ctx.createOscillator();
		const gain = envGain(ctx, when, .85, .22);
		osc.type = "sine";
		osc.frequency.setValueAtTime(148, when);
		osc.frequency.exponentialRampToValueAtTime(46, when + .09);
		osc.connect(gain).connect(dest);
		osc.start(when);
		osc.stop(when + .24);
		hold.push(osc);
	}
	if (pattern.snare[step]) {
		const src = ctx.createBufferSource();
		src.buffer = noise;
		const filter = ctx.createBiquadFilter();
		filter.type = "bandpass";
		filter.frequency.value = 1800;
		filter.Q.value = .7;
		const gain = envGain(ctx, when, .45, .16);
		src.connect(filter).connect(gain).connect(dest);
		src.start(when);
		src.stop(when + .18);
		hold.push(src);
	}
	if (pattern.hat[step]) {
		const src = ctx.createBufferSource();
		src.buffer = noise;
		const filter = ctx.createBiquadFilter();
		filter.type = "highpass";
		filter.frequency.value = 7e3;
		const gain = envGain(ctx, when, .16, .05);
		src.connect(filter).connect(gain).connect(dest);
		src.start(when);
		src.stop(when + .06);
		hold.push(src);
	}
	if (song.click && step % 2 === 0) {
		const osc = ctx.createOscillator();
		const accent = step === 0;
		const gain = envGain(ctx, when, accent ? .14 : .07, .04);
		osc.type = "square";
		osc.frequency.value = accent ? 1400 : 900;
		osc.connect(gain).connect(dest);
		osc.start(when);
		osc.stop(when + .05);
		hold.push(osc);
	}
}
function scheduleSpan(ctx, dest, noise, song, offset, duration, t0, hold) {
	if (duration <= 0) return;
	if (song.drums === "ingen" && !song.click) return;
	const step = 60 / song.bpm / 2;
	const first = Math.floor(offset / step + 1e-6);
	const last = Math.ceil((offset + duration) / step - 1e-6);
	for (let i = first; i <= last; i++) {
		const when = t0 + (i * step - offset);
		if (when < t0 - .001) continue;
		hit(ctx, dest, noise, song, i, when, hold);
	}
}
var StudioEngine = class {
	onChange;
	ctx = null;
	song = null;
	buffers = /* @__PURE__ */ new Map();
	live = null;
	hold = [];
	noise = null;
	drumTimer = null;
	raf = 0;
	dead = false;
	gen = 0;
	playing = false;
	looping = false;
	recording = false;
	counting = false;
	listening = false;
	recordAbort = false;
	startedCtx = 0;
	startedOffset = 0;
	pausedAt = 0;
	recordStarted = 0;
	countLeft = null;
	level = 0;
	note = null;
	hint = null;
	freq = null;
	chordOn = false;
	chordIndex = -1;
	chordGen = 0;
	chordTimer = null;
	refOsc = null;
	error = null;
	notice = null;
	stream = null;
	recorder = null;
	chunks = [];
	analyser = null;
	meterSource = null;
	meterData = /* @__PURE__ */ new Float32Array(2048);
	gateReady = false;
	lastEmit = 0;
	constructor(onChange) {
		this.onChange = onChange;
		this.raf = requestAnimationFrame(this.tick);
	}
	dispose() {
		this.dead = true;
		this.gen += 1;
		this.recordAbort = true;
		cancelAnimationFrame(this.raf);
		this.stopChords();
		this.reference(null);
		this.stopPerformance();
		this.stopStream();
		this.ctx?.close();
	}
	setSong(song) {
		const prev = this.song;
		this.song = song;
		if (!prev || !this.playing || !this.live) return;
		if (structureKey(prev) !== structureKey(song)) {
			const pos = this.position();
			this.play(Math.max(0, pos));
		} else this.applyMix(song);
	}
	async toggle() {
		if (this.playing) this.pause();
		else await this.play(this.pausedAt);
	}
	async seek(position) {
		const pos = Math.max(0, position);
		this.pausedAt = pos;
		if (this.playing) await this.play(pos);
		else this.emit();
	}
	async play(offset = 0) {
		const song = this.song;
		if (!song || this.dead) return;
		const token = ++this.gen;
		try {
			const ctx = this.ensureCtxSync();
			await this.ensureBuffers(this.song ?? song);
			const current = this.song;
			if (!current || token !== this.gen || this.dead) return;
			const length = audioLength(current, this.buffers);
			const region = activeLoop(current, length);
			const musical = current.drums !== "ingen" || current.click;
			if (length < .05 && !musical && !region) {
				this.playing = false;
				this.notice = "Ingenting å spille av ennå. Ta opp, eller skru på trommer.";
				this.emit();
				return;
			}
			this.stopPerformance();
			this.notice = null;
			this.error = null;
			const from = region && offset >= region.end - .05 ? region.start : offset;
			this.looping = !region && length < .05;
			this.playing = true;
			this.startedOffset = from;
			this.startedCtx = ctx.currentTime;
			this.pausedAt = from;
			const when = ctx.currentTime + .05;
			const hold = [];
			this.hold = hold;
			this.live = this.build(ctx, current, this.noise, ctx.destination, when, from, this.looping || region ? 0 : Math.max(0, length - from), hold, region);
			if (this.looping && this.live) this.startLoop(current, this.live.drum);
			if (region && this.live) this.startRegionDrums(current, this.live.drum, from, region, when);
			this.emit();
		} catch (err) {
			this.playing = false;
			this.error = err instanceof Error ? err.message : "Kunne ikke spille av.";
			this.emit();
		}
	}
	pause() {
		if (!this.playing && !this.live) {
			this.emit();
			return;
		}
		const pos = this.playing ? this.position() : this.pausedAt;
		const length = this.song ? audioLength(this.song, this.buffers) : 0;
		this.pausedAt = this.looping ? 0 : Math.max(0, Math.min(pos, length || pos));
		this.playing = false;
		this.looping = false;
		this.stopPerformance();
		this.emit();
	}
	async beginRecord(count = true) {
		if (this.recording || this.counting || !this.song) return;
		if (typeof MediaRecorder === "undefined") {
			this.error = "Denne nettleseren kan ikke ta opp lyd.";
			this.emit();
			return;
		}
		this.recordAbort = false;
		this.pause();
		this.ensureCtxSync();
		try {
			if (!this.stream) {
				this.stream = await navigator.mediaDevices.getUserMedia({ audio: {
					echoCancellation: false,
					noiseSuppression: false,
					autoGainControl: false
				} });
				this.attachMeter(this.stream);
			}
		} catch (err) {
			this.error = micError(err);
			this.emit();
			return;
		}
		this.listening = true;
		this.error = null;
		if (count) {
			this.counting = true;
			this.emit();
			await this.countIn(this.song);
			if (this.recordAbort || this.dead) {
				this.counting = false;
				this.countLeft = null;
				this.emit();
				return;
			}
		} else this.emit();
		const mime = pickMime();
		const rec = new MediaRecorder(this.stream, mime ? { mimeType: mime } : void 0);
		this.chunks = [];
		rec.ondataavailable = (event) => {
			if (event.data.size) this.chunks.push(event.data);
		};
		this.recorder = rec;
		rec.start();
		this.counting = false;
		this.countLeft = null;
		this.recording = true;
		this.recordStarted = performance.now();
		this.emit();
		await this.play(0);
	}
	async endRecord() {
		const rec = this.recorder;
		if (!rec) {
			this.recording = false;
			this.counting = false;
			this.emit();
			return null;
		}
		const blob = await new Promise((resolve) => {
			rec.addEventListener("stop", () => resolve(new Blob(this.chunks, { type: rec.mimeType || "audio/webm" })), { once: true });
			if (rec.state !== "inactive") rec.stop();
			else resolve(new Blob(this.chunks, { type: rec.mimeType || "audio/webm" }));
		});
		this.recorder = null;
		this.recording = false;
		this.pause();
		this.stopStream();
		this.emit();
		return blob.size > 0 ? blob : null;
	}
	cancelRecord() {
		this.recordAbort = true;
		const rec = this.recorder;
		this.recorder = null;
		this.chunks = [];
		if (rec && rec.state !== "inactive") rec.stop();
		this.recording = false;
		this.counting = false;
		this.countLeft = null;
		this.pause();
		this.stopStream();
		this.emit();
	}
	async startListen() {
		if (this.recording || this.counting) return;
		this.ensureCtxSync();
		try {
			if (!this.stream) {
				this.stream = await navigator.mediaDevices.getUserMedia({ audio: {
					echoCancellation: false,
					noiseSuppression: false,
					autoGainControl: false
				} });
				this.attachMeter(this.stream);
			}
			this.listening = true;
			this.error = null;
			this.emit();
		} catch (err) {
			this.error = micError(err);
			this.emit();
		}
	}
	stopListen() {
		if (this.recording || this.counting) return;
		this.listening = false;
		this.stopStream();
		this.emit();
	}
	previewChord(freqs) {
		this.strum(freqs);
	}
	strum(freqs) {
		this.playStrum(freqs);
	}
	loopChords(chords, bpm) {
		this.stopChords();
		const playable = chords.filter((chord) => chord.length > 0);
		if (!playable.length) return;
		const gen = ++this.chordGen;
		this.chordOn = true;
		const bar = 60 / Math.max(40, Math.min(220, bpm)) * 4 * 1e3;
		let index = 0;
		const step = () => {
			if (this.dead || this.chordGen !== gen) return;
			this.chordIndex = index % playable.length;
			this.playStrum(playable[this.chordIndex]);
			this.emit();
			index += 1;
			this.chordTimer = window.setTimeout(step, bar);
		};
		step();
	}
	stopChords() {
		this.chordGen += 1;
		if (this.chordTimer !== null) window.clearTimeout(this.chordTimer);
		this.chordTimer = null;
		this.chordOn = false;
		this.chordIndex = -1;
		this.emit();
	}
	reference(freq) {
		try {
			this.refOsc?.stop();
		} catch {}
		this.refOsc?.disconnect();
		this.refOsc = null;
		if (freq == null || this.dead) return;
		const ctx = this.ensureCtxSync();
		const osc = ctx.createOscillator();
		const gain = ctx.createGain();
		osc.type = "sine";
		osc.frequency.value = freq;
		gain.gain.value = .12;
		osc.connect(gain).connect(ctx.destination);
		osc.start();
		this.refOsc = osc;
	}
	playStrum(freqs) {
		const ctx = this.ensureCtxSync();
		const now = ctx.currentTime + .02;
		const bus = ctx.createGain();
		const filter = ctx.createBiquadFilter();
		bus.gain.value = .34;
		filter.type = "lowpass";
		filter.frequency.value = 2200;
		bus.connect(filter).connect(ctx.destination);
		freqs.forEach((freq, index) => {
			const osc = ctx.createOscillator();
			const body = ctx.createOscillator();
			const gain = ctx.createGain();
			const start = now + index * .03;
			osc.type = "triangle";
			body.type = "sine";
			osc.frequency.value = freq;
			body.frequency.value = freq * 2;
			gain.gain.setValueAtTime(1e-4, start);
			gain.gain.exponentialRampToValueAtTime(.42, start + .018);
			gain.gain.exponentialRampToValueAtTime(1e-4, start + 1.35);
			osc.connect(gain);
			body.connect(gain);
			gain.connect(bus);
			osc.start(start);
			body.start(start);
			osc.stop(start + 1.4);
			body.stop(start + 1.4);
		});
	}
	async decodeTake(blob) {
		const ctx = this.ensureCtxSync();
		const raw = await blob.arrayBuffer();
		const audio = await ctx.decodeAudioData(raw.slice(0));
		const { peaks, peak } = measureBuffer(audio);
		const audioId = crypto.randomUUID();
		await putAudio(audioId, blob);
		this.buffers.set(audioId, audio);
		return {
			audioId,
			duration: audio.duration,
			peak,
			peaks
		};
	}
	async renderBuffer(song) {
		const live = this.ensureCtxSync();
		await this.ensureBuffers(song);
		const recorded = audioLength(song, this.buffers);
		const span = recorded > .05 ? recorded : arrangementLength(song);
		const rate = live.sampleRate;
		const offline = new OfflineAudioContext(2, Math.max(1, Math.ceil((span + 1.4) * rate)), rate);
		const noise = makeNoise(offline);
		this.build(offline, song, noise, offline.destination, .02, 0, span, []);
		return offline.startRendering();
	}
	async renderWav(song) {
		return encodeWav(await this.renderBuffer(song));
	}
	ensureCtxSync() {
		if (!this.ctx) {
			this.ctx = createContext$1();
			this.ctx.audioWorklet.addModule("/worklets/gate.js").then(() => {
				this.gateReady = true;
			}).catch(() => {
				this.gateReady = false;
			});
			this.noise = makeNoise(this.ctx);
		}
		this.ctx.resume();
		return this.ctx;
	}
	async ensureBuffers(song) {
		const ctx = this.ensureCtxSync();
		for (const track of song.tracks) {
			const take = activeTake(track);
			if (!take || this.buffers.has(take.audioId)) continue;
			const blob = await getAudio(take.audioId);
			if (!blob) continue;
			const raw = await blob.arrayBuffer();
			try {
				const audio = await ctx.decodeAudioData(raw.slice(0));
				this.buffers.set(take.audioId, audio);
			} catch {
				this.notice = `Klarte ikke å lese ${track.name}. Ta opp det sporet på nytt.`;
			}
		}
	}
	async countIn(song) {
		const ctx = this.ensureCtxSync();
		const beat = 60 / Math.max(60, song.bpm);
		const gain = ctx.createGain();
		gain.gain.value = .9;
		gain.connect(ctx.destination);
		for (let i = 0; i < 4; i++) {
			if (this.recordAbort || this.dead) return;
			this.countLeft = 4 - i;
			this.emit();
			const osc = ctx.createOscillator();
			const env = envGain(ctx, ctx.currentTime, i === 0 ? .16 : .1, .05);
			osc.type = "square";
			osc.frequency.value = 1200;
			osc.connect(env).connect(gain);
			osc.start();
			osc.stop(ctx.currentTime + .06);
			await sleep(beat * 1e3);
		}
		gain.disconnect();
	}
	build(ctx, song, noise, destination, when, offset, span, hold, region = null) {
		const bus = ctx.createGain();
		const masterLow = ctx.createBiquadFilter();
		masterLow.type = "lowshelf";
		masterLow.frequency.value = 220;
		const masterHigh = ctx.createBiquadFilter();
		masterHigh.type = "highshelf";
		masterHigh.frequency.value = 6500;
		const masterComp = ctx.createDynamicsCompressor();
		masterComp.attack.value = .012;
		masterComp.release.value = .24;
		masterComp.knee.value = 10;
		const limiter = ctx.createDynamicsCompressor();
		limiter.threshold.value = -2.2;
		limiter.knee.value = 0;
		limiter.ratio.value = 12;
		limiter.attack.value = .003;
		limiter.release.value = .12;
		const out = ctx.createGain();
		const verb = ctx.createConvolver();
		verb.buffer = makeImpulse(ctx);
		const verbTone = ctx.createBiquadFilter();
		verbTone.type = "lowpass";
		verbTone.frequency.value = 6500;
		verb.connect(verbTone).connect(bus);
		const drum = ctx.createGain();
		drum.gain.value = .4;
		drum.connect(bus);
		bus.connect(masterLow).connect(masterHigh).connect(masterComp).connect(out).connect(limiter).connect(destination);
		const live = {
			tracks: /* @__PURE__ */ new Map(),
			masterLow,
			masterHigh,
			masterComp,
			out,
			drum
		};
		for (const track of song.tracks) {
			const take = activeTake(track);
			if (!take) continue;
			const buffer = this.buffers.get(take.audioId);
			if (!buffer) continue;
			const start = track.trimStart + offset;
			const dur = buffer.duration - track.trimStart - track.trimEnd - offset;
			if (dur <= .03 || start >= buffer.duration) continue;
			const source = ctx.createBufferSource();
			source.buffer = buffer;
			if (region) {
				const loopStart = Math.max(0, Math.min(buffer.duration - .05, track.trimStart + region.start));
				const loopEnd = Math.min(buffer.duration, track.trimStart + region.end);
				if (loopEnd - loopStart >= .2) {
					source.loop = true;
					source.loopStart = loopStart;
					source.loopEnd = loopEnd;
				}
			}
			const nodes = this.wireTrack(ctx, verb, bus);
			const fade = ctx.createGain();
			const fadeIn = Math.min(Math.max(0, track.fadeIn ?? 0), dur / 2);
			const fadeOut = Math.min(Math.max(0, track.fadeOut ?? 0), Math.max(0, dur / 2));
			source.connect(fade);
			fade.connect(nodes.hp);
			if (!source.loop && (fadeIn > .02 || fadeOut > .02)) {
				fade.gain.setValueAtTime(fadeIn > .02 ? 1e-4 : 1, when);
				if (fadeIn > .02) fade.gain.linearRampToValueAtTime(1, when + fadeIn);
				const outAt = Math.max(when + fadeIn + .01, when + dur - fadeOut);
				if (fadeOut > .02 && outAt < when + dur - .01) {
					fade.gain.setValueAtTime(1, outAt);
					fade.gain.linearRampToValueAtTime(1e-4, when + dur);
				}
			} else fade.gain.setValueAtTime(1, when);
			if (source.loop) source.start(when, Math.min(start, buffer.duration - .02));
			else source.start(when, start, dur);
			hold.push(source);
			live.tracks.set(track.id, nodes);
			hold.push(...nodes.extras);
		}
		if (span > 0) scheduleSpan(ctx, drum, noise, song, offset, span, when, hold);
		this.applyMix(song, live, ctx);
		return live;
	}
	wireTrack(ctx, verb, bus) {
		const hp = ctx.createBiquadFilter();
		hp.type = "highpass";
		hp.frequency.value = 70;
		hp.Q.value = .7;
		const low = ctx.createBiquadFilter();
		low.type = "lowshelf";
		low.frequency.value = 240;
		const mid = ctx.createBiquadFilter();
		mid.type = "peaking";
		mid.frequency.value = 2800;
		mid.Q.value = .8;
		const high = ctx.createBiquadFilter();
		high.type = "highshelf";
		high.frequency.value = 8e3;
		const comp = ctx.createDynamicsCompressor();
		comp.attack.value = .015;
		comp.release.value = .2;
		comp.knee.value = 14;
		const makeup = ctx.createGain();
		const fader = ctx.createGain();
		const dry = ctx.createGain();
		dry.gain.value = 1;
		const twinDelay = ctx.createDelay(.1);
		twinDelay.delayTime.value = .024;
		const twin = ctx.createGain();
		twin.gain.value = 0;
		const echoDelay = ctx.createDelay(1.5);
		const echoFb = ctx.createGain();
		const echoMix = ctx.createGain();
		const verbSend = ctx.createGain();
		const phone = ctx.createBiquadFilter();
		phone.type = "bandpass";
		phone.frequency.value = 1400;
		phone.Q.value = .85;
		const phoneMix = ctx.createGain();
		phoneMix.gain.value = 0;
		const chorusDelay = ctx.createDelay(.05);
		chorusDelay.delayTime.value = .018;
		const chorusLfo = ctx.createOscillator();
		chorusLfo.frequency.value = .33;
		const chorusDepth = ctx.createGain();
		chorusDepth.gain.value = .005;
		const chorusMix = ctx.createGain();
		chorusMix.gain.value = 0;
		const ring = ctx.createGain();
		ring.gain.value = 0;
		const ringOsc = ctx.createOscillator();
		ringOsc.frequency.value = 48;
		const ringMix = ctx.createGain();
		ringMix.gain.value = 0;
		let gate;
		let head = hp;
		if (this.gateReady && ctx instanceof AudioContext) {
			gate = new AudioWorkletNode(ctx, "lydvenn-gate");
			hp.connect(gate);
			head = gate;
		}
		head.connect(low).connect(mid).connect(high).connect(comp).connect(makeup).connect(fader);
		fader.connect(dry).connect(bus);
		fader.connect(phone).connect(phoneMix).connect(bus);
		chorusLfo.connect(chorusDepth).connect(chorusDelay.delayTime);
		fader.connect(chorusDelay).connect(chorusMix).connect(bus);
		ringOsc.connect(ring.gain);
		fader.connect(ring).connect(ringMix).connect(bus);
		const started = ctx.currentTime;
		chorusLfo.start(started);
		ringOsc.start(started);
		fader.connect(twinDelay).connect(twin);
		twin.connect(bus);
		fader.connect(echoDelay);
		echoDelay.connect(echoFb).connect(echoDelay);
		echoDelay.connect(echoMix);
		echoMix.connect(bus);
		fader.connect(verbSend).connect(verb);
		return {
			low,
			mid,
			high,
			hp,
			comp,
			makeup,
			fader,
			dry,
			twin,
			echoMix,
			echoFb,
			echoDelay,
			verbSend,
			phoneMix,
			chorusMix,
			ringMix,
			extras: [chorusLfo, ringOsc],
			gate
		};
	}
	applyMix(song, live = this.live, ctx = this.ctx) {
		if (!live || !ctx) return;
		const dry = song.compareDry;
		const anySolo = song.tracks.some((track) => track.solo);
		for (const track of song.tracks) {
			const nodes = live.tracks.get(track.id);
			if (!nodes) continue;
			const on = !track.muted && (!anySolo || track.solo);
			glide(nodes.fader.gain, on ? track.volume : 0, ctx);
			const tone = dry ? {
				low: 0,
				mid: 0,
				high: 0
			} : toneGains(track.tone);
			glide(nodes.low.gain, tone.low, ctx);
			glide(nodes.mid.gain, tone.mid, ctx);
			glide(nodes.high.gain, tone.high, ctx);
			glide(nodes.hp.frequency, dry ? 45 : 45 + track.hush * 190, ctx);
			const even = dry ? 0 : track.even;
			glide(nodes.comp.threshold, -8 - even * 24, ctx);
			glide(nodes.comp.ratio, 1 + even * 5, ctx);
			glide(nodes.makeup.gain, 1 + even * 1.15, ctx);
			glide(nodes.twin.gain, dry ? 0 : track.twin * .5, ctx);
			const trick = dry ? "ingen" : track.trick ?? "ingen";
			glide(nodes.dry.gain, trick === "telefon" ? .16 : trick === "robot" ? .72 : 1, ctx);
			glide(nodes.phoneMix.gain, trick === "telefon" ? .95 : 0, ctx);
			glide(nodes.chorusMix.gain, trick === "kor" ? .5 : 0, ctx);
			glide(nodes.ringMix.gain, trick === "robot" ? .32 : 0, ctx);
			const echo = dry ? {
				time: .16,
				fb: 0,
				mix: 0
			} : echoSettings(track.echo, song.bpm);
			glide(nodes.echoDelay.delayTime, echo.time, ctx);
			glide(nodes.echoFb.gain, echo.fb, ctx);
			glide(nodes.echoMix.gain, echo.mix, ctx);
			glide(nodes.verbSend.gain, dry ? 0 : roomSend(track.room), ctx);
			nodes.gate?.port.postMessage({ threshold: dry ? 0 : track.hush * .04 });
		}
		const master = dry ? {
			low: 0,
			high: 0,
			threshold: 0,
			ratio: 1,
			out: 1
		} : masterSettings(song.master);
		glide(live.masterLow.gain, master.low, ctx);
		glide(live.masterHigh.gain, master.high, ctx);
		glide(live.masterComp.threshold, master.threshold, ctx);
		glide(live.masterComp.ratio, master.ratio, ctx);
		glide(live.out.gain, master.out, ctx);
	}
	startRegionDrums(song, drum, offset, region, when) {
		const ctx = this.ctx;
		const noise = this.noise;
		if (!ctx || !noise || song.drums === "ingen" && !song.click) return;
		let pos = offset;
		let cursor = when;
		this.drumTimer = window.setInterval(() => {
			if (!this.playing || !this.song?.loop) return;
			const step = 60 / (this.song.bpm || 96) / 2;
			const horizon = ctx.currentTime + .3;
			while (cursor < horizon) {
				const grid = Math.ceil((pos + 1e-4) / step) * step;
				const wrap = grid >= region.end - 1e-4;
				const dest = wrap ? region.end : grid;
				const du = dest - pos;
				if (du <= 1e-4) {
					pos = region.start;
					continue;
				}
				if (!wrap) hit(ctx, drum, noise, this.song, Math.round(grid / step), cursor + du, this.hold);
				cursor += du;
				if (wrap) {
					if (Math.abs(region.start / step - Math.round(region.start / step)) < .02) hit(ctx, drum, noise, this.song, Math.round(region.start / step), cursor, this.hold);
					pos = region.start;
				} else pos = dest;
				if (this.hold.length > 120) this.hold.splice(0, 40);
			}
		}, 40);
	}
	startLoop(song, drum) {
		const ctx = this.ctx;
		const noise = this.noise;
		if (!ctx || !noise) return;
		let index = 0;
		let next = ctx.currentTime + .08;
		this.drumTimer = window.setInterval(() => {
			if (!this.playing || !this.looping || !this.song) return;
			const step = 60 / this.song.bpm / 2;
			const horizon = ctx.currentTime + .28;
			while (next < horizon) {
				hit(ctx, drum, noise, this.song ?? song, index, next, this.hold);
				index += 1;
				next += step;
				if (this.hold.length > 80) this.hold.splice(0, 40);
			}
		}, 40);
	}
	stopPerformance() {
		if (this.drumTimer != null) {
			window.clearInterval(this.drumTimer);
			this.drumTimer = null;
		}
		for (const node of this.hold) try {
			node.stop();
		} catch {}
		this.hold = [];
		this.live?.out.disconnect();
		this.live = null;
	}
	attachMeter(stream) {
		if (!this.ctx || this.analyser) return;
		const source = this.ctx.createMediaStreamSource(stream);
		const analyser = this.ctx.createAnalyser();
		analyser.fftSize = 2048;
		source.connect(analyser);
		this.meterSource = source;
		this.analyser = analyser;
		this.meterData = new Float32Array(analyser.fftSize);
	}
	stopStream() {
		this.stream?.getTracks().forEach((track) => track.stop());
		this.stream = null;
		this.listening = false;
		this.meterSource?.disconnect();
		this.meterSource = null;
		this.analyser = null;
		this.level = 0;
		this.note = null;
		this.hint = null;
		this.freq = null;
	}
	readMeter() {
		if (!this.analyser || !this.ctx) return;
		this.analyser.getFloatTimeDomainData(this.meterData);
		let peak = 0;
		for (let i = 0; i < this.meterData.length; i += 4) peak = Math.max(peak, Math.abs(this.meterData[i] ?? 0));
		this.level = peak;
		const pitch = detectPitch(this.meterData, this.ctx.sampleRate);
		this.note = pitch?.note ?? null;
		this.hint = pitch ? pitchHint(pitch.cents) : null;
		this.freq = pitch?.freq ?? null;
	}
	position() {
		if (!this.playing || !this.ctx) return this.pausedAt;
		const raw = this.startedOffset + (this.ctx.currentTime - this.startedCtx);
		const length = this.song ? audioLength(this.song, this.buffers) : 0;
		return wrappedPosition(raw, this.song ? activeLoop(this.song, length) : null);
	}
	tick = () => {
		if (this.dead) return;
		this.readMeter();
		if (this.playing && !this.looping && this.song) {
			const length = audioLength(this.song, this.buffers);
			if (!activeLoop(this.song, length) && length > .05 && this.position() >= length + .35) this.pause();
		}
		const active = this.playing || this.recording || this.counting || this.listening || this.chordOn;
		const now = performance.now();
		if (active && now - this.lastEmit > 80) {
			this.lastEmit = now;
			this.emit();
		}
		this.raf = requestAnimationFrame(this.tick);
	};
	emit() {
		if (this.dead) return;
		this.lastEmit = performance.now();
		this.onChange(this.snapshot());
	}
	snapshot() {
		return {
			playing: this.playing,
			recording: this.recording,
			counting: this.counting,
			listening: this.listening,
			countLeft: this.countLeft,
			position: this.position(),
			level: this.level,
			note: this.note,
			hint: this.hint,
			freq: this.freq,
			chords: this.chordOn,
			chordIndex: this.chordIndex,
			error: this.error,
			notice: this.notice
		};
	}
};
function activeLoop(song, length) {
	const loop = song.loop;
	if (!loop) return null;
	const start = Math.max(0, loop.start);
	const end = length > .05 ? Math.min(loop.end, length) : loop.end;
	if (end - start < .25) return null;
	return {
		start,
		end
	};
}
function wrappedPosition(raw, loop) {
	if (!loop) return raw;
	const span = loop.end - loop.start;
	if (span < .25 || raw < loop.end) return raw;
	return loop.start + (raw - loop.end) % span;
}
function useEngine(song) {
	const [snap, setSnap] = (0, import_react.useState)(EMPTY_SNAP);
	const engine = (0, import_react.useRef)(null);
	const songRef = (0, import_react.useRef)(song);
	songRef.current = song;
	(0, import_react.useEffect)(() => {
		const next = new StudioEngine(setSnap);
		engine.current = next;
		if (songRef.current) next.setSong(songRef.current);
		return () => next.dispose();
	}, []);
	(0, import_react.useEffect)(() => {
		if (song) engine.current?.setSong(song);
	}, [song]);
	return {
		snap,
		engine
	};
}
var JobPanel = (0, import_react.lazy)(() => import("./panels-NzaOG0_5.mjs").then((mod) => ({ default: mod.JobPanel })));
function StudioScreen({ id }) {
	const [ready, setReady] = (0, import_react.useState)(false);
	const [job, setJob] = (0, import_react.useState)(null);
	const [more, setMore] = (0, import_react.useState)(false);
	const openedFor = (0, import_react.useRef)(null);
	const [focusId, setFocusId] = (0, import_react.useState)(null);
	const song = useStudio((state) => state.songs.find((item) => item.id === id) ?? null);
	const renameSong = useStudio((state) => state.renameSong);
	const { snap, engine } = useEngine(song);
	(0, import_react.useEffect)(() => {
		hydrateStudio().then(() => setReady(true));
	}, []);
	(0, import_react.useEffect)(() => {
		if (!song) return;
		if (focusId && song.tracks.some((track) => track.id === focusId)) return;
		setFocusId(song.tracks[0]?.id ?? null);
	}, [song, focusId]);
	(0, import_react.useEffect)(() => {
		if (!song || openedFor.current === song.id) return;
		openedFor.current = song.id;
		setMore(false);
		setJob(null);
	}, [song]);
	(0, import_react.useEffect)(() => {
		window.scrollTo(0, 0);
	}, [job]);
	if (!ready || !song) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "mx-auto min-h-dvh w-full max-w-3xl px-5 pt-8",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/",
				className: "inline-flex min-h-11 items-center text-sm text-muted",
				children: "Til sangene"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "mt-4 font-display text-3xl tracking-tight",
				children: ready ? "Fant ikke sangen" : "ThorSound"
			}),
			ready ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-muted",
				children: "Den kan ha blitt slettet i denne nettleseren."
			}) : null
		]
	}) });
	const length = songDuration(song);
	const looping = length < .05 && (song.drums !== "ingen" || song.click);
	const advice = producerAdvice(song)[0];
	const locked = snap.recording || snap.counting;
	const hasAudio = length >= .05;
	const groups = hasAudio || more ? JOB_GROUPS : JOB_GROUPS.filter((group) => group.title === "Start");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LyricLink, {
		song,
		snap,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shell, {
			back: {
				to: "/",
				label: "Sanger"
			},
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
				className: "mx-auto flex w-full max-w-3xl flex-1 flex-col px-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						"aria-label": "Navn på sangen",
						placeholder: "Uten navn",
						value: song.title,
						onChange: (event) => renameSong(song.id, event.target.value),
						className: "w-full min-h-12 bg-transparent font-display text-3xl leading-tight text-fg"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-1 text-sm text-muted",
						children: [
							song.keyName,
							" · ",
							song.bpm,
							" slag · ",
							song.tracks.length,
							" spor"
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-4 flex-1 pb-4",
						children: job ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setJob(null),
							className: "mb-2 inline-flex min-h-11 items-center gap-1 text-sm text-muted",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { className: "size-4" }), "Tilbake"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "panel-in rounded-md border border-line bg-raised p-4",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_react.Suspense, {
								fallback: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm text-muted",
									children: "Åpner…"
								}),
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(JobPanel, {
									job,
									song,
									engine,
									snap,
									focusId,
									setFocusId,
									go: setJob
								})
							})
						})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
							advice && hasAudio ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setJob(advice.job),
								className: "mb-3 w-full rounded-md border border-line bg-raised px-4 py-3 text-left",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xs font-medium tracking-widest text-lamp uppercase",
										children: "Neste"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "mt-1 block font-medium",
										children: advice.title
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "mt-1 block text-sm text-muted",
										children: advice.text
									})
								]
							}) : null,
							length < .05 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mb-4 rounded-md border border-line bg-raised p-4",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "font-medium",
										children: "Ingen lyd ennå"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-1 text-sm text-muted",
										children: "Trykk Ta opp. Telefonen spør om mikrofonen. Den teller fire slag, så starter opptaket."
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setJob("opptak"),
										className: "mt-4 flex min-h-12 w-full items-center justify-center rounded-md bg-signal text-sm font-medium text-signal-ink",
										children: "Ta opp"
									})
								]
							}) : null,
							groups.map((group) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
								className: "mb-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "mb-2 text-xs font-medium tracking-widest text-muted uppercase",
									children: group.title
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
									className: "overflow-hidden rounded-md border border-line bg-raised",
									children: group.ids.map((id) => {
										const item = JOBS.find((jobItem) => jobItem.id === id);
										if (!item) return null;
										const Icon = item.icon;
										return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
											className: "border-b border-line last:border-b-0",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => setJob(item.id),
												className: "row-link flex w-full items-center gap-3 px-3 py-3 text-left",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "grid size-10 shrink-0 place-items-center rounded-md bg-surface text-crystal",
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
															className: "size-5",
															"aria-hidden": true
														})
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "min-w-0 flex-1",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "block font-medium",
															children: item.title
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "mt-0.5 block truncate text-sm text-muted",
															children: item.text
														})]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, {
														className: "row-chevron size-4 shrink-0 text-muted",
														"aria-hidden": true
													})
												]
											})
										}, item.id);
									})
								})]
							}, group.title)),
							!hasAudio && !more ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setMore(true),
								className: "mb-4 min-h-11 text-sm text-muted",
								children: "Vis alle verktøy"
							}) : null
						] })
					}),
					snap.error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						role: "status",
						className: "mb-2 text-sm text-signal",
						children: snap.error
					}) : null,
					snap.notice ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						role: "status",
						className: "mb-2 text-sm text-muted",
						children: snap.notice
					}) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "sticky bottom-0 z-10 -mx-5 mt-auto border-t border-line bg-raised/95 px-5 py-3 backdrop-blur-sm",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									"aria-label": snap.recording ? "Opptak pågår" : "Ta opp",
									onClick: () => setJob("opptak"),
									className: `flex size-12 shrink-0 items-center justify-center rounded-md bg-signal text-signal-ink ${snap.recording ? "rec-pulse" : ""}`,
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Circle, { className: "size-4 fill-current" })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									disabled: locked,
									"aria-label": snap.playing ? "Stopp" : "Spill",
									onClick: () => void engine.current?.toggle(),
									className: `flex size-12 shrink-0 items-center justify-center rounded-md bg-fg text-ink transition-shadow duration-150 disabled:opacity-40 ${snap.playing ? "is-live" : ""}`,
									children: snap.playing ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Square, { className: "size-5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "size-5" })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0 flex-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										className: "studio-range w-full",
										type: "range",
										min: 0,
										max: Math.max(length, .1),
										step: .1,
										disabled: looping || locked || length < .05,
										value: Math.min(snap.position, Math.max(length, .1)),
										"aria-label": "Hvor i låten",
										onChange: (event) => void engine.current?.seek(Number(event.target.value))
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex justify-between text-xs text-muted tabular-nums",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: formatTime(snap.position) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: song.loop ? `Loop ${formatTime(song.loop.start)}–${formatTime(song.loop.end)}` : looping ? "Trommene går til du stopper" : formatTime(length) })]
									})]
								})
							]
						})
					})
				]
			})
		})
	});
}
var sang_$id_exports = /* @__PURE__ */ __exportAll({ component: () => SongRoute });
function SongRoute() {
	const { id } = Route.useParams();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StudioScreen, { id });
}
//#endregion
export { keyInfo as a, encodeWav as c, STRINGS as i, measureBuffer as l, KEYS as n, nearestString as o, OPEN_CHORDS as r, stringCents as s, sang_$id_exports as t, producerAdvice as u };
