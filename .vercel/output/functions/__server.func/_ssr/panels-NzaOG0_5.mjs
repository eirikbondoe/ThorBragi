import { o as __toESM } from "../_runtime.mjs";
import { J as require_react, Y as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { _ as putAudio, c as SECTION_LABEL, d as Wave, f as activeTake, h as getAudio, i as KIND_LABEL, l as Slider, m as formatTime, n as Button, o as Meter, p as activeVideoTake, r as Choices, s as PanelHead, u as TrackChips, v as songDuration, y as useStudio } from "./mark-B_LUwk5P.mjs";
import { i as SammenPanel, l as useLyricLink, o as lyricIndex, r as Prompter, s as lyricLines } from "./lyric-link-Cd225CpH.mjs";
import { I as ArrowUp, L as ArrowDown, c as Trash2 } from "../_libs/lucide-react.mjs";
import { n as TSS_SERVER_FUNCTION, r as getServerFnById, t as createServerFn } from "./ssr.mjs";
import { t as Rig } from "./rig-screen-DDmvAE3C.mjs";
import { a as keyInfo, c as encodeWav, i as STRINGS, l as measureBuffer, n as KEYS, o as nearestString, r as OPEN_CHORDS, s as stringCents, u as producerAdvice } from "./sang._id-B1rZXg9j.mjs";
import { t as Sr } from "../_libs/breezystack__lamejs.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/panels-NzaOG0_5.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var AUDIO_ALWAYS = [{
	id: "wav",
	label: "WAV",
	ext: "wav",
	mime: "audio/wav",
	kind: "audio"
}, {
	id: "mp3",
	label: "MP3",
	ext: "mp3",
	mime: "audio/mpeg",
	kind: "audio"
}];
var AUDIO_IF_BROWSER = [
	{
		id: "m4a",
		label: "M4A",
		ext: "m4a",
		mimes: ["audio/mp4", "audio/mp4;codecs=mp4a.40.2"]
	},
	{
		id: "ogg",
		label: "Ogg",
		ext: "ogg",
		mimes: ["audio/ogg;codecs=opus", "audio/ogg"]
	},
	{
		id: "opus",
		label: "Opus",
		ext: "webm",
		mimes: ["audio/webm;codecs=opus", "audio/webm"]
	}
];
var VIDEO_IF_BROWSER = [
	{
		id: "webm",
		label: "WebM",
		ext: "webm",
		mimes: [
			"video/webm;codecs=vp9,opus",
			"video/webm;codecs=vp8,opus",
			"video/webm"
		]
	},
	{
		id: "mp4",
		label: "MP4",
		ext: "mp4",
		mimes: ["video/mp4;codecs=avc1.42E01E,mp4a.40.2", "video/mp4"]
	},
	{
		id: "ogg",
		label: "Ogg",
		ext: "ogv",
		mimes: ["video/ogg;codecs=theora,vorbis", "video/ogg"]
	}
];
function supportedMime(mimes) {
	if (typeof MediaRecorder === "undefined") return "";
	return mimes.find((mime) => MediaRecorder.isTypeSupported(mime)) ?? "";
}
function audioFormats() {
	const extra = AUDIO_IF_BROWSER.flatMap((item) => {
		const mime = supportedMime(item.mimes);
		return mime ? [{
			id: item.id,
			label: item.label,
			ext: item.ext,
			mime,
			kind: "audio"
		}] : [];
	});
	return [...AUDIO_ALWAYS, ...extra];
}
function videoFormats() {
	return VIDEO_IF_BROWSER.flatMap((item) => {
		const mime = supportedMime(item.mimes);
		return mime ? [{
			id: item.id,
			label: item.label,
			ext: item.ext,
			mime,
			kind: "video"
		}] : [];
	});
}
async function encodeAudio(buffer, format) {
	if (format.id === "wav") return encodeWav(buffer);
	if (format.id === "mp3") return encodeMp3(buffer);
	return recordBuffer(buffer, format.mime);
}
function downloadBlob(blob, name) {
	const url = URL.createObjectURL(blob);
	const link = document.createElement("a");
	link.href = url;
	link.download = name;
	link.click();
	window.setTimeout(() => URL.revokeObjectURL(url), 1500);
}
function floatTo16(input) {
	const out = new Int16Array(input.length);
	for (let i = 0; i < input.length; i++) {
		const sample = Math.max(-1, Math.min(1, input[i] ?? 0));
		out[i] = sample < 0 ? sample * 32768 : sample * 32767;
	}
	return out;
}
function encodeMp3(buffer) {
	const channels = Math.min(2, buffer.numberOfChannels);
	const encoder = new Sr(channels, buffer.sampleRate, 320);
	const left = floatTo16(buffer.getChannelData(0));
	const right = channels > 1 ? floatTo16(buffer.getChannelData(1)) : left;
	const chunks = [];
	const block = 1152;
	for (let i = 0; i < left.length; i += block) {
		const l = left.subarray(i, i + block);
		const r = right.subarray(i, i + block);
		const mp3 = channels > 1 ? encoder.encodeBuffer(l, r) : encoder.encodeBuffer(l);
		if (mp3.length) chunks.push(mp3);
	}
	const end = encoder.flush();
	if (end.length) chunks.push(end);
	return new Blob(chunks, { type: "audio/mpeg" });
}
function recordBuffer(buffer, mime) {
	const ctx = new AudioContext();
	const dest = ctx.createMediaStreamDestination();
	const source = ctx.createBufferSource();
	source.buffer = buffer;
	source.connect(dest);
	const recorder = new MediaRecorder(dest.stream, { mimeType: mime });
	const chunks = [];
	return new Promise((resolve, reject) => {
		recorder.ondataavailable = (event) => {
			if (event.data.size) chunks.push(event.data);
		};
		recorder.onerror = () => {
			ctx.close();
			reject(/* @__PURE__ */ new Error("Klarte ikke å lage filen."));
		};
		recorder.onstop = () => {
			source.disconnect();
			ctx.close();
			resolve(new Blob(chunks, { type: recorder.mimeType || mime }));
		};
		recorder.start();
		source.onended = () => {
			if (recorder.state !== "inactive") recorder.stop();
		};
		source.start();
	});
}
/** Peak 0–1 from the input meter, as dBFS. Silence stays at -90. */
function dbFromLinear(level) {
	if (!Number.isFinite(level) || level <= 1e-5) return -90;
	return 20 * Math.log10(Math.min(1, level));
}
/** Strongest moment should sit between -12 and -6 dBFS. Near 0 clips. */
function readGain(level) {
	if (level < .02) return "ingen";
	const db = dbFromLinear(level);
	if (db >= -1) return "klipp";
	if (db > -6) return "sterk";
	if (db >= -12) return "bra";
	return "svak";
}
function gainSentence(read) {
	if (read === "ingen") return "Måleren rører seg ikke.";
	if (read === "svak") return "Svakt. La det sterkeste ligge mellom -12 og -6.";
	if (read === "bra") return "Bra. Det sterkeste ligger mellom -12 og -6.";
	if (read === "sterk") return "For sterkt. Litt lenger unna, eller skru ned forsterkningen.";
	return "Det klipper. Gå unna mikrofonen før du tar opp.";
}
/** ITU-R BS.1770 shelf + high-pass, then gated mean square. Result is LUFS. */
function integratedLufs(samples, sampleRate) {
	const weighted = kWeight(samples, sampleRate);
	const window = Math.max(1, Math.round(sampleRate * .4));
	const blocks = [];
	for (let i = 0; i + window <= weighted.length; i += window) {
		let sum = 0;
		for (let j = 0; j < window; j++) {
			const s = weighted[i + j] ?? 0;
			sum += s * s;
		}
		const mean = sum / window;
		if (mean > 1e-10) blocks.push(mean);
	}
	if (blocks.length === 0) return -90;
	const gate = blocks.reduce((sum, value) => sum + value, 0) / blocks.length * Math.pow(10, -1);
	const kept = blocks.filter((value) => value >= gate);
	const use = kept.length > 0 ? kept : blocks;
	const mean = use.reduce((sum, value) => sum + value, 0) / use.length;
	return -.691 + 10 * Math.log10(Math.max(mean, 1e-12));
}
function peakOf(samples) {
	let peak = 0;
	for (let i = 0; i < samples.length; i++) peak = Math.max(peak, Math.abs(samples[i] ?? 0));
	return peak;
}
/** Gain toward about -14 LUFS, then never past -1 dBFS. Caps a quiet file at +18 dB. */
function youtubeGain(samples, sampleRate) {
	const lufs = integratedLufs(samples, sampleRate);
	const peak = peakOf(samples);
	if (peak < 1e-6 || lufs < -80) return {
		gain: 1,
		lufs
	};
	let gain = Math.pow(10, (-14 - lufs) / 20);
	gain = Math.min(gain, Math.pow(10, 18 / 20));
	const ceiling = Math.pow(10, -1 / 20);
	if (peak * gain > ceiling) gain = ceiling / peak;
	return {
		gain,
		lufs
	};
}
function kWeight(samples, sampleRate) {
	const shelf = highShelf(sampleRate);
	const pass = highPass(sampleRate);
	const mid = new Float32Array(samples.length);
	const out = new Float32Array(samples.length);
	runBiquad(samples, mid, shelf);
	runBiquad(mid, out, pass);
	return out;
}
function highShelf(sampleRate) {
	const f0 = 1681.974450955533;
	const gainDb = 3.999843853973347;
	const q = .7071752369554196;
	const k = Math.tan(Math.PI * f0 / sampleRate);
	const vh = Math.pow(10, gainDb / 20);
	const vb = Math.pow(vh, .4996667741545416);
	const a0 = 1 + k / q + k * k;
	return {
		b0: (vh + vb * k / q + k * k) / a0,
		b1: 2 * (k * k - vh) / a0,
		b2: (vh - vb * k / q + k * k) / a0,
		a1: 2 * (k * k - 1) / a0,
		a2: (1 - k / q + k * k) / a0
	};
}
function highPass(sampleRate) {
	const f0 = 38.13547087602444;
	const q = .5003270373238773;
	const k = Math.tan(Math.PI * f0 / sampleRate);
	const a0 = 1 + k / q + k * k;
	return {
		b0: 1 / a0,
		b1: -2 / a0,
		b2: 1 / a0,
		a1: 2 * (k * k - 1) / a0,
		a2: (1 - k / q + k * k) / a0
	};
}
function runBiquad(input, output, filter) {
	let x1 = 0;
	let x2 = 0;
	let y1 = 0;
	let y2 = 0;
	for (let i = 0; i < input.length; i++) {
		const x = input[i] ?? 0;
		const y = filter.b0 * x + filter.b1 * x1 + filter.b2 * x2 - filter.a1 * y1 - filter.a2 * y2;
		output[i] = y;
		x2 = x1;
		x1 = x;
		y2 = y1;
		y1 = y;
	}
}
function monoMix(buffer) {
	const length = buffer.length;
	const out = new Float32Array(length);
	const channels = buffer.numberOfChannels;
	for (let channel = 0; channel < channels; channel++) {
		const data = buffer.getChannelData(channel);
		for (let i = 0; i < length; i++) out[i] = (out[i] ?? 0) + (data[i] ?? 0);
	}
	if (channels > 1) for (let i = 0; i < length; i++) out[i] = (out[i] ?? 0) / channels;
	return out;
}
function applyGain(buffer, gain) {
	const out = new AudioBuffer({
		length: buffer.length,
		numberOfChannels: buffer.numberOfChannels,
		sampleRate: buffer.sampleRate
	});
	for (let channel = 0; channel < buffer.numberOfChannels; channel++) {
		const src = buffer.getChannelData(channel);
		const dst = out.getChannelData(channel);
		for (let i = 0; i < src.length; i++) dst[i] = Math.max(-1, Math.min(1, (src[i] ?? 0) * gain));
	}
	return out;
}
function shapeForYoutube(buffer) {
	const { gain, lufs } = youtubeGain(monoMix(buffer), buffer.sampleRate);
	const shaped = applyGain(buffer, gain);
	const after = integratedLufs(monoMix(shaped), shaped.sampleRate);
	return {
		buffer: shaped,
		note: Math.abs(after + 14) < 1.5 ? `Omtrent ${after.toFixed(0)} LUFS. Toppen er under -1. Målet for YouTube er -14.` : `Omtrent ${after.toFixed(0)} LUFS. Toppen er holdt under -1, så den kom ikke helt til -14. Utgangspunktet var ${lufs.toFixed(0)}.`
	};
}
function useSaveFormats(kind) {
	const [formats, setFormats] = (0, import_react.useState)(() => kind === "audio" ? audioFormats().slice(0, 2) : []);
	const [id, setId] = (0, import_react.useState)(kind === "audio" ? "wav" : "webm");
	(0, import_react.useEffect)(() => {
		const next = kind === "audio" ? audioFormats() : videoFormats();
		setFormats(next);
		setId((current) => next.some((format) => format.id === current) ? current : next[0]?.id ?? current);
	}, [kind]);
	return {
		formats,
		id,
		setId,
		format: formats.find((item) => item.id === id) ?? formats[0]
	};
}
function FormatPick({ formats, value, onChange }) {
	if (formats.length === 0) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "text-sm text-muted",
		children: "Denne nettleseren kan ikke lage en filmfil."
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex flex-wrap gap-2",
		role: "group",
		"aria-label": "Filformat",
		children: formats.map((format) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
			variant: value === format.id ? "primary" : "quiet",
			"aria-pressed": value === format.id,
			onClick: () => onChange(format.id),
			children: format.label
		}, format.id))
	});
}
function LoopPanel({ song, snap, engine }) {
	const patchSong = useStudio((state) => state.patchSong);
	const recorded = songDuration(song);
	const max = recorded > .2 ? recorded : 32;
	const loop = song.loop;
	function setLoop(start, end) {
		const from = Math.max(0, Math.min(start, max - .3));
		const to = Math.max(from + .3, Math.min(end, max));
		patchSong(song.id, { loop: {
			start: from,
			end: to
		} });
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PanelHead, {
		title: "Loop",
		lede: "Velg et stykke. Når loopen er på, går avspillingen tilbake til starten av stykket. Skru den av, så spilles låten én gang."
	}), loop ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "text-sm",
				children: [
					"Fra ",
					formatTime(loop.start),
					" til ",
					formatTime(loop.end),
					". Det er ",
					formatTime(loop.end - loop.start),
					"."
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Slider, {
				label: "Start",
				min: 0,
				max: Math.max(.3, loop.end - .3),
				step: .1,
				value: loop.start,
				display: formatTime(loop.start),
				onChange: (value) => setLoop(value, loop.end)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Slider, {
				label: "Slutt",
				min: Math.min(max, loop.start + .3),
				max,
				step: .1,
				value: Math.min(max, loop.end),
				display: formatTime(loop.end),
				onChange: (value) => setLoop(loop.start, value)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap gap-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "quiet",
						onClick: () => setLoop(snap.position, loop.end),
						children: "Start her"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "quiet",
						onClick: () => setLoop(loop.start, Math.max(loop.start + .3, snap.position)),
						children: "Slutt her"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "quiet",
						onClick: () => patchSong(song.id, { loop: null }),
						children: "Skru av"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				onClick: () => void engine.current?.toggle(),
				children: snap.playing ? "Stopp" : "Spill loopen"
			})
		]
	}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm text-muted",
			children: "Ingen loop. Spill, og sett start og slutt der du står. Eller lag fire takter fra der du er."
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
			onClick: () => {
				const start = Math.min(snap.position, Math.max(0, max - .5));
				setLoop(start, start + 60 / song.bpm * 16);
			},
			children: "Lag en loop"
		})]
	})] });
}
function parseDjPlan(text, clipCount) {
	const raw = text.replace(/```json|```/g, "").trim();
	const start = raw.indexOf("{");
	const end = raw.lastIndexOf("}");
	let title = "AI-DJ";
	let bpm = 96;
	let lyrics = "";
	let order = [];
	if (start >= 0 && end > start) try {
		const data = JSON.parse(raw.slice(start, end + 1));
		if (data.title) title = String(data.title).trim().slice(0, 80);
		if (typeof data.bpm === "number" && data.bpm >= 70 && data.bpm <= 160) bpm = Math.round(data.bpm);
		if (data.lyrics) lyrics = String(data.lyrics).trim().slice(0, 1200);
		if (Array.isArray(data.order)) order = data.order.filter((n) => Number.isInteger(n) && n >= 0 && n < clipCount);
	} catch {
		lyrics = "";
	}
	if (order.length === 0 && clipCount > 0) order = Array.from({ length: Math.min(8, Math.max(4, clipCount * 2)) }, (_, i) => i % clipCount);
	return {
		title,
		bpm,
		lyrics,
		order: order.slice(0, 8)
	};
}
function noise(ctx) {
	const buffer = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
	const data = buffer.getChannelData(0);
	for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
	return buffer;
}
function env(ctx, when, peak, dur) {
	const gain = ctx.createGain();
	gain.gain.setValueAtTime(1e-4, when);
	gain.gain.exponentialRampToValueAtTime(Math.max(.001, peak), when + .008);
	gain.gain.exponentialRampToValueAtTime(1e-4, when + dur);
	return gain;
}
var ROOTS = [
	130.81,
	98,
	110,
	87.31
];
async function mixClips(clips, plan, vocal, rap) {
	const rate = clips[0]?.sampleRate || 48e3;
	const bar = 60 / plan.bpm * 4;
	const slot = bar * 2;
	const total = Math.max(slot, plan.order.length * slot);
	const ctx = new OfflineAudioContext(2, Math.ceil((total + .4) * rate), rate);
	const drumBus = ctx.createGain();
	drumBus.gain.value = rap ? .5 : .38;
	const clipBus = ctx.createGain();
	clipBus.gain.value = .72;
	const bassBus = ctx.createGain();
	bassBus.gain.value = rap ? .22 : .16;
	drumBus.connect(ctx.destination);
	clipBus.connect(ctx.destination);
	bassBus.connect(ctx.destination);
	const hat = noise(ctx);
	plan.order.forEach((index, slotIndex) => {
		const clip = clips[index];
		const when = slotIndex * slot;
		if (clip) {
			const source = ctx.createBufferSource();
			source.buffer = clip;
			source.loop = true;
			source.loopEnd = Math.min(clip.duration, 8);
			source.connect(clipBus);
			source.start(when, 0, slot);
			source.stop(when + slot);
		}
		const root = ROOTS[slotIndex % ROOTS.length] ?? 110;
		const bass = ctx.createOscillator();
		const bassGain = env(ctx, when, .7, slot * .9);
		bass.type = "sine";
		bass.frequency.value = root / 2;
		bass.connect(bassGain).connect(bassBus);
		bass.start(when);
		bass.stop(when + slot);
	});
	const step = 60 / plan.bpm / 2;
	const steps = Math.floor(total / step);
	for (let i = 0; i < steps; i++) {
		const when = i * step;
		const place = i % 8;
		if (place === 0 || rap && place === 3 || !rap && place === 4) {
			const osc = ctx.createOscillator();
			const gain = env(ctx, when, .8, .2);
			osc.type = "sine";
			osc.frequency.setValueAtTime(140, when);
			osc.frequency.exponentialRampToValueAtTime(48, when + .08);
			osc.connect(gain).connect(drumBus);
			osc.start(when);
			osc.stop(when + .22);
		}
		if (place === 4 || rap && place === 2) {
			const src = ctx.createBufferSource();
			src.buffer = hat;
			const filter = ctx.createBiquadFilter();
			filter.type = "bandpass";
			filter.frequency.value = 1800;
			const gain = env(ctx, when, .4, .14);
			src.connect(filter).connect(gain).connect(drumBus);
			src.start(when);
			src.stop(when + .16);
		}
		if (place % 2 === 0) {
			const src = ctx.createBufferSource();
			src.buffer = hat;
			const filter = ctx.createBiquadFilter();
			filter.type = "highpass";
			filter.frequency.value = 7e3;
			const gain = env(ctx, when, .12, .04);
			src.connect(filter).connect(gain).connect(drumBus);
			src.start(when);
			src.stop(when + .05);
		}
	}
	if (vocal) {
		const voice = ctx.createGain();
		voice.gain.value = .9;
		voice.connect(ctx.destination);
		const source = ctx.createBufferSource();
		source.buffer = vocal;
		source.connect(voice);
		const start = bar * 2;
		source.start(start);
	}
	return ctx.startRendering();
}
var createSsrRpc = (functionId) => {
	const url = "/_serverFn/" + functionId;
	const serverFnMeta = { id: functionId };
	const fn = async (...args) => {
		return (await getServerFnById(functionId, { origin: "server" }))(...args);
	};
	return Object.assign(fn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
function clean(input) {
	const data = input;
	const kind = data.kind === "bilde" || data.kind === "video" ? data.kind : "sang";
	const note = String(data.note ?? "").slice(0, 4e3);
	const images = (Array.isArray(data.images) ? data.images : []).filter((item) => typeof item === "string" && item.startsWith("data:image/")).slice(0, 2).map((item) => item.slice(0, 18e5));
	const image = images[0] || (typeof data.image === "string" && data.image.startsWith("data:image/") ? data.image.slice(0, 18e5) : "");
	if (!note.trim() && !image) throw new Error("Legg inn tekst eller et bilde først.");
	return {
		kind,
		note,
		image,
		images: images.length ? images : image ? [image] : []
	};
}
var startMake = createServerFn({ method: "POST" }).validator(clean).handler(createSsrRpc("77c64d7ddd1a1ed72798c22d77bd46e3ec73335211a1d62d5d364d11c9378859"));
var pollMake = createServerFn({ method: "POST" }).validator((input) => {
	const id = String(input.requestId ?? "");
	if (!/^[a-zA-Z0-9-]{8,80}$/.test(id)) throw new Error("Ukjent film.");
	return { requestId: id };
}).handler(createSsrRpc("de34718db53bdcc8ccff61e454e52e548a17e56e3cb13e2c2a0dfb6eb7170f3c"));
var planDj = createServerFn({ method: "POST" }).validator((input) => {
	const data = input;
	const style = data.style === "rap" ? "rap" : "sang";
	const cleanClips = (Array.isArray(data.clips) ? data.clips.slice(0, 4) : []).map((clip) => ({
		name: String(clip.name ?? "lyd").slice(0, 80),
		text: String(clip.text ?? "").slice(0, 300)
	}));
	if (cleanClips.length === 0) throw new Error("Last opp minst én kort lyd.");
	return {
		style,
		note: String(data.note ?? "").slice(0, 800),
		clips: cleanClips
	};
}).handler(createSsrRpc("01b4a6d69cc678f50273a6165a92cfc7fea3534a829a35405e7360340ad56ab7"));
var speakDj = createServerFn({ method: "POST" }).validator((input) => {
	const text = String(input.text ?? "").trim().slice(0, 600);
	if (text.length < 2) throw new Error("Ingen tekst å lese.");
	return { text };
}).handler(createSsrRpc("08c68cf196b6fc6180f8573d98653d4779fb98c247bcd9143184ee4da5a4b1ba"));
var KINDS$1 = [
	{
		id: "sang",
		label: "Sang",
		text: "Lydene dine blir rytmen. Teksten kan du synge selv."
	},
	{
		id: "rap",
		label: "Rap",
		text: "Samme miks, og en stemme leser teksten oppå beatet. Den synger ikke."
	},
	{
		id: "bilde",
		label: "Forside",
		text: "Ett bilde."
	},
	{
		id: "video",
		label: "Musikkvideo",
		text: "Bilde av deg og av den du spiller med. Filmen er 6 sekunder."
	}
];
async function stillOf(file) {
	const url = URL.createObjectURL(file);
	try {
		if (file.type.startsWith("video/")) {
			const video = document.createElement("video");
			video.src = url;
			video.muted = true;
			video.playsInline = true;
			await new Promise((resolve, reject) => {
				video.onloadeddata = () => resolve();
				video.onerror = () => reject(/* @__PURE__ */ new Error("Klarte ikke å lese videoen."));
			});
			video.currentTime = Math.min(.4, Math.max(0, (video.duration || 1) / 4));
			await new Promise((resolve) => {
				video.onseeked = () => resolve();
			});
			return draw(video);
		}
		const image = new Image();
		image.src = url;
		await new Promise((resolve, reject) => {
			image.onload = () => resolve();
			image.onerror = () => reject(/* @__PURE__ */ new Error("Klarte ikke å lese bildet."));
		});
		return draw(image);
	} finally {
		URL.revokeObjectURL(url);
	}
}
function draw(source) {
	const width = source.videoWidth || source.naturalWidth || 768;
	const height = source.videoHeight || source.naturalHeight || 768;
	const scale = Math.min(1, 768 / Math.max(width, height));
	const canvas = document.createElement("canvas");
	canvas.width = Math.max(2, Math.round(width * scale));
	canvas.height = Math.max(2, Math.round(height * scale));
	const ctx = canvas.getContext("2d");
	if (!ctx) throw new Error("Klarte ikke å lese bildet.");
	ctx.drawImage(source, 0, 0, canvas.width, canvas.height);
	return canvas.toDataURL("image/jpeg", .72);
}
function MakePanel({ song }) {
	const patchSong = useStudio((state) => state.patchSong);
	const setLyrics = useStudio((state) => state.setLyrics);
	const addTrack = useStudio((state) => state.addTrack);
	const patchTrack = useStudio((state) => state.patchTrack);
	const addTake = useStudio((state) => state.addTake);
	const setBpm = useStudio((state) => state.setBpm);
	const [kind, setKind] = (0, import_react.useState)("sang");
	const [note, setNote] = (0, import_react.useState)("");
	const [files, setFiles] = (0, import_react.useState)([]);
	const [clips, setClips] = (0, import_react.useState)([]);
	const [image, setImage] = (0, import_react.useState)("");
	const [photos, setPhotos] = (0, import_react.useState)([]);
	const [busy, setBusy] = (0, import_react.useState)("");
	const [error, setError] = (0, import_react.useState)("");
	const [title, setTitle] = (0, import_react.useState)("");
	const [lyrics, setLyricsOut] = (0, import_react.useState)("");
	const [chords, setChords] = (0, import_react.useState)("");
	const [picture, setPicture] = (0, import_react.useState)("");
	const [film, setFilm] = (0, import_react.useState)("");
	const [mixUrl, setMixUrl] = (0, import_react.useState)("");
	const [mixBlob, setMixBlob] = (0, import_react.useState)(null);
	const [bpm, setBpmOut] = (0, import_react.useState)(96);
	async function addFiles(list) {
		if (!list?.length) return;
		setError("");
		const next = [...files];
		let still = image;
		const added = [];
		for (const file of Array.from(list).slice(0, 4)) {
			if (next.length >= 4) break;
			if (file.type.startsWith("audio/") || /\.(mp3|wav|m4a|ogg|webm)$/i.test(file.name)) {
				if (file.size > 15728640) {
					setError("Lydfilen er for stor. Maks 15 MB.");
					continue;
				}
				const body = new FormData();
				body.append("file", file, file.name);
				const data = await (await fetch("/api/transcribe", {
					method: "POST",
					body
				})).json();
				const heard = data.ok && data.text ? data.text : "";
				setClips((current) => [...current, {
					name: file.name,
					text: heard,
					file
				}].slice(0, 4));
				next.push({
					name: file.name,
					detail: heard ? "Lyd, med tekst" : "Lyd, uten ord"
				});
			} else if (file.type.startsWith("image/") || file.type.startsWith("video/")) {
				still = await stillOf(file);
				if (file.type.startsWith("image/")) added.push(still);
				next.push({
					name: file.name,
					detail: file.type.startsWith("video/") ? "Ett bilde fra videoen" : "Bilde"
				});
			} else {
				const text = (await file.text()).slice(0, 4e3);
				setNote((current) => `${current}\n${text}`.trim().slice(0, 4e3));
				next.push({
					name: file.name,
					detail: "Tekst"
				});
			}
		}
		setFiles(next);
		setImage(still);
		if (added.length) setPhotos((current) => [...current, ...added].slice(0, 2));
	}
	async function setSlot(index, file) {
		if (!file) return;
		setError("");
		const still = await stillOf(file);
		setPhotos((current) => {
			const next = [current[0] ?? "", current[1] ?? ""];
			next[index] = still;
			return next;
		});
		setImage(still);
	}
	async function mixSong() {
		if (clips.length === 0) throw new Error("Last opp minst én kort lyd.");
		setBusy(kind === "rap" ? "Skriver rappen og mikser." : "Skriver sangen og mikser.");
		const planned = await planDj({ data: {
			style: kind === "rap" ? "rap" : "sang",
			note,
			clips: clips.map((clip) => ({
				name: clip.name,
				text: clip.text
			}))
		} });
		if (!planned.ok) throw new Error(planned.error);
		const plan = parseDjPlan(planned.text, clips.length);
		let vocal = null;
		const ctx = new AudioContext();
		if (kind === "rap" && plan.lyrics) {
			const spoken = await speakDj({ data: { text: plan.lyrics } });
			if (spoken.ok) {
				const binary = atob(spoken.audioBase64);
				const bytes = new Uint8Array(binary.length);
				for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
				vocal = await ctx.decodeAudioData(bytes.buffer.slice(0));
			} else setError("Beatet er klart. Stemmen kom ikke.");
		}
		const buffers = [];
		for (const clip of clips) {
			const raw = await clip.file.arrayBuffer();
			buffers.push(await ctx.decodeAudioData(raw.slice(0)));
		}
		const mixed = await mixClips(buffers, plan, vocal, kind === "rap");
		const blob = encodeWav(mixed);
		if (mixUrl) URL.revokeObjectURL(mixUrl);
		setMixBlob(blob);
		setMixUrl(URL.createObjectURL(blob));
		setTitle(plan.title);
		setLyricsOut(plan.lyrics);
		setBpmOut(plan.bpm);
		setChords("");
		await ctx.close();
	}
	async function run() {
		setError("");
		setTitle("");
		setLyricsOut("");
		setChords("");
		setPicture("");
		setFilm("");
		try {
			if (kind === "sang" || kind === "rap") {
				await mixSong();
				return;
			}
			const visual = kind === "video" ? "video" : "bilde";
			setBusy(visual === "video" ? "Lager filmen. Vent." : "Lager bildet.");
			const faces = photos.filter(Boolean).slice(0, 2);
			const result = await startMake({ data: {
				kind: visual,
				note,
				image: faces[0] || image,
				images: visual === "video" ? faces : []
			} });
			if (!result.ok) throw new Error(result.error);
			if (result.kind === "sang") {
				setTitle(result.title);
				setLyricsOut(result.lyrics);
				setChords(result.chords);
				return;
			}
			if (result.kind === "bilde") {
				setPicture(result.image);
				return;
			}
			if (result.kind !== "video") throw new Error("Fikk ikke startet filmen.");
			for (let i = 0; i < 20; i++) {
				await new Promise((resolve) => setTimeout(resolve, 4e3));
				const status = await pollMake({ data: { requestId: result.requestId } });
				if (!status.ok) throw new Error(status.error);
				if (status.kind === "status" && status.url) {
					setFilm(status.url);
					return;
				}
			}
			throw new Error("Filmen tok for lang tid. Prøv én gang til.");
		} catch (err) {
			setError(err instanceof Error ? err.message : "Fikk ikke laget det.");
		} finally {
			setBusy("");
		}
	}
	const chosen = KINDS$1.find((item) => item.id === kind);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PanelHead, {
			title: "AI-DJ",
			lede: "Last opp korte lyder. AI-DJ-en setter dem etter hverandre, legger på beat og skriver tekst. Rap får en stemme oppå. Den synger ikke. Ingenting lages før du trykker."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "flex flex-wrap gap-2",
			children: KINDS$1.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				variant: kind === item.id ? "primary" : "quiet",
				"aria-pressed": kind === item.id,
				onClick: () => setKind(item.id),
				children: item.label
			}, item.id))
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-2 text-sm text-muted",
			children: chosen?.text
		}),
		kind === "video" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-4 grid grid-cols-2 gap-3",
			children: [["Bilde av deg", "Bilde av den du spiller med"].map((label, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "text-sm",
				children: [
					label,
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						className: "mt-1 block w-full text-sm",
						type: "file",
						accept: "image/*",
						onChange: (event) => {
							setSlot(index, event.target.files?.[0]);
							event.target.value = "";
						}
					}),
					photos[index] ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: photos[index],
						alt: "",
						className: "mt-2 h-28 w-full rounded-md object-cover"
					}) : null
				]
			}, label)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "col-span-2 text-sm text-muted",
				children: "Begge bildene brukes. Ansiktene skal ligne bildene. Filmen er 6 sekunder."
			})]
		}) : null,
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
			className: "mt-4 block text-sm",
			htmlFor: "make-note",
			children: "Tekst"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
			id: "make-note",
			rows: 5,
			value: note,
			onChange: (event) => setNote(event.target.value.slice(0, 4e3)),
			placeholder: "Skriv, eller lim inn.",
			className: "mt-1 w-full rounded-md border border-line bg-surface px-4 py-3"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
			className: "mt-3 inline-flex cursor-pointer",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				className: "sr-only",
				type: "file",
				accept: "audio/*,image/*,video/*,.txt,.md",
				multiple: true,
				onChange: (event) => {
					addFiles(event.target.files);
					event.target.value = "";
				}
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "inline-flex h-10 items-center rounded-md border border-line px-4 text-sm",
				children: "Last opp filer"
			})]
		}),
		files.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "mt-3 space-y-1 text-sm",
			children: files.map((file) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [file.name, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "text-muted",
				children: [" · ", file.detail]
			})] }, file.name))
		}) : null,
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-2 text-sm text-muted",
			children: "Maks fire lyder. Hver lyd brukes i biter. Fra en video til forside eller film brukes ett bilde."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
			className: "mt-4",
			disabled: Boolean(busy),
			onClick: () => void run(),
			children: busy || (kind === "sang" || kind === "rap" ? "Miks" : "Lag")
		}),
		error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-3 text-sm text-muted",
			children: error
		}) : null,
		mixUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("audio", {
			className: "mt-4 w-full",
			src: mixUrl,
			controls: true
		}) : null,
		lyrics || mixUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-4 space-y-3",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-medium",
					children: title
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
					className: "whitespace-pre-wrap font-sans text-sm",
					children: lyrics
				}),
				chords ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-sm text-muted",
					children: ["Grep: ", chords]
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "quiet",
					onClick: () => {
						if (title) patchSong(song.id, { title });
						setLyrics(song.id, lyrics);
						if (mixBlob) {
							const audioId = crypto.randomUUID();
							putAudio(audioId, mixBlob).then(() => {
								const trackId = addTrack(song.id, "annet");
								patchTrack(song.id, trackId, { name: kind === "rap" ? "AI-DJ rap" : "AI-DJ" });
								const probe = new AudioContext();
								mixBlob.arrayBuffer().then(async (raw) => {
									const buffer = await probe.decodeAudioData(raw.slice(0));
									const { peaks, peak } = measureBuffer(buffer);
									addTake(song.id, trackId, {
										id: crypto.randomUUID(),
										audioId,
										duration: buffer.duration,
										peak,
										peaks,
										createdAt: Date.now()
									});
									probe.close();
								});
							});
							setBpm(song.id, bpm);
						}
					},
					children: mixBlob ? "Legg miksen og teksten inn i denne låten. Tittelen byttes også." : "Legg teksten inn i denne låten. Tittelen byttes også."
				})
			]
		}) : null,
		picture ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-4 space-y-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: picture,
				alt: "Forsidebilde",
				className: "max-h-80 rounded-md border border-line"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
				className: "text-sm text-lamp",
				href: picture,
				download: `${song.title || "forside"}.jpg`,
				children: "Last ned bildet"
			})]
		}) : null,
		film ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-4 space-y-3",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
					src: film,
					controls: true,
					playsInline: true,
					className: "max-h-96 w-full rounded-md border border-line bg-black"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
					className: "text-sm text-lamp",
					href: film,
					target: "_blank",
					rel: "noreferrer",
					children: "Åpne filmen"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted",
					children: "Lenken virker en stund. Lagre filmen hvis du vil beholde den."
				})
			]
		}) : null
	] });
}
var LOOK_FILTER = {
	rett: "none",
	varm: "sepia(0.28) saturate(1.2) contrast(1.04)",
	kveld: "contrast(1.08) saturate(0.8) brightness(0.9)",
	svartkvitt: "grayscale(1) contrast(1.08)"
};
function frameSize(frame) {
	return frame === "skjerm" ? {
		width: 1280,
		height: 720
	} : {
		width: 720,
		height: 1280
	};
}
function lyricLine(lyrics, ratio) {
	const lines = lyrics.split("\n").map((line) => line.trim()).filter(Boolean);
	if (lines.length === 0) return "";
	return lines[Math.min(lines.length - 1, Math.max(0, Math.floor(ratio * lines.length)))] ?? "";
}
function pickVideoMime() {
	if (typeof MediaRecorder === "undefined") return "";
	return [
		"video/webm;codecs=vp9,opus",
		"video/webm;codecs=vp8,opus",
		"video/webm",
		"video/mp4"
	].find((type) => MediaRecorder.isTypeSupported(type)) ?? "";
}
function measureVideo(blob) {
	return new Promise((resolve, reject) => {
		const url = URL.createObjectURL(blob);
		const video = document.createElement("video");
		video.preload = "metadata";
		video.onloadedmetadata = () => {
			const duration = video.duration;
			URL.revokeObjectURL(url);
			if (!Number.isFinite(duration)) reject(/* @__PURE__ */ new Error("Fant ikke lengden på filmen."));
			else resolve(duration);
		};
		video.onerror = () => {
			URL.revokeObjectURL(url);
			reject(/* @__PURE__ */ new Error("Klarte ikke å lese filmen."));
		};
		video.src = url;
	});
}
function drawCover(ctx, video, width, height, mirror) {
	const sourceWidth = video.videoWidth || width;
	const sourceHeight = video.videoHeight || height;
	const scale = Math.max(width / sourceWidth, height / sourceHeight);
	const drawWidth = sourceWidth * scale;
	const drawHeight = sourceHeight * scale;
	const x = (width - drawWidth) / 2;
	const y = (height - drawHeight) / 2;
	ctx.save();
	if (mirror) {
		ctx.translate(width, 0);
		ctx.scale(-1, 1);
	}
	ctx.drawImage(video, x, y, drawWidth, drawHeight);
	ctx.restore();
}
function drawCaption(ctx, width, height, title, line) {
	const bar = Math.round(height * .16);
	ctx.fillStyle = "rgba(16, 12, 9, 0.86)";
	ctx.fillRect(0, height - bar, width, bar);
	ctx.fillStyle = "#e4a23a";
	ctx.fillRect(0, height - bar, Math.max(4, Math.round(width * .008)), bar);
	ctx.fillStyle = "#f3eadf";
	ctx.font = `500 ${Math.round(width * .04)}px Oswald, sans-serif`;
	ctx.fillText(title.slice(0, 42), Math.round(width * .04), height - bar + bar * .42);
	if (!line) return;
	ctx.fillStyle = "#f3eadf";
	ctx.font = `400 ${Math.round(width * .03)}px Inter, sans-serif`;
	ctx.fillText(line.slice(0, 64), Math.round(width * .04), height - bar + bar * .76);
}
async function renderEditedVideo(options) {
	if (typeof HTMLCanvasElement.prototype.captureStream !== "function") throw new Error("Denne nettleseren kan ikke brenne tekst og klipp inn i filmen. Prøv Chrome.");
	const url = URL.createObjectURL(options.blob);
	const video = document.createElement("video");
	video.src = url;
	video.playsInline = true;
	video.volume = .8;
	await new Promise((resolve, reject) => {
		video.onloadeddata = () => resolve();
		video.onerror = () => reject(/* @__PURE__ */ new Error("Klarte ikke å åpne filmen."));
	});
	const end = Math.max(options.trimStart + .2, video.duration - options.trimEnd);
	video.currentTime = options.trimStart;
	await new Promise((resolve) => {
		video.onseeked = () => resolve();
	});
	const { width, height } = frameSize(options.frame);
	const canvas = document.createElement("canvas");
	canvas.width = width;
	canvas.height = height;
	const ctx = canvas.getContext("2d");
	if (!ctx) throw new Error("Klarte ikke å tegne filmen.");
	const picture = canvas.captureStream(30);
	const audioCtx = new AudioContext();
	const source = audioCtx.createMediaElementSource(video);
	const dest = audioCtx.createMediaStreamDestination();
	source.connect(dest);
	const mixed = new MediaStream([...picture.getVideoTracks(), ...dest.stream.getAudioTracks()]);
	const mime = options.mime && typeof MediaRecorder !== "undefined" && MediaRecorder.isTypeSupported(options.mime) ? options.mime : pickVideoMime();
	const recorder = new MediaRecorder(mixed, mime ? {
		mimeType: mime,
		videoBitsPerSecond: 25e5
	} : void 0);
	const chunks = [];
	recorder.ondataavailable = (event) => {
		if (event.data.size) chunks.push(event.data);
	};
	const stopped = new Promise((resolve) => {
		recorder.onstop = () => resolve();
	});
	recorder.start(200);
	await video.play();
	await new Promise((resolve) => {
		const draw = () => {
			if (video.ended || video.currentTime >= end - .03) {
				resolve();
				return;
			}
			ctx.filter = LOOK_FILTER[options.look];
			drawCover(ctx, video, width, height, options.mirror);
			ctx.filter = "none";
			if (options.showTitle || options.showLyrics) {
				const span = Math.max(.1, end - options.trimStart);
				const ratio = (video.currentTime - options.trimStart) / span;
				drawCaption(ctx, width, height, options.showTitle ? options.title || "Uten navn" : "", options.showLyrics ? lyricLine(options.lyrics, ratio) : "");
			}
			requestAnimationFrame(draw);
		};
		draw();
	});
	video.pause();
	if (recorder.state !== "inactive") recorder.stop();
	await stopped;
	source.disconnect();
	await audioCtx.close();
	URL.revokeObjectURL(url);
	const blob = new Blob(chunks, { type: recorder.mimeType || "video/webm" });
	if (blob.size < 500) throw new Error("Filmen ble tom. Prøv en gang til.");
	return blob;
}
async function posterJpeg(blob, atSeconds, mirror) {
	const url = URL.createObjectURL(blob);
	const video = document.createElement("video");
	video.src = url;
	video.muted = true;
	video.playsInline = true;
	try {
		await new Promise((resolve, reject) => {
			video.onloadeddata = () => resolve();
			video.onerror = () => reject(/* @__PURE__ */ new Error("Klarte ikke å lage forsidebildet."));
		});
		const at = Math.min(Math.max(0, atSeconds), Math.max(0, (video.duration || 1) - .05));
		if (at > 0) {
			video.currentTime = at;
			await new Promise((resolve) => {
				video.onseeked = () => resolve();
			});
		}
		const canvas = document.createElement("canvas");
		canvas.width = 1280;
		canvas.height = 720;
		const ctx = canvas.getContext("2d");
		if (!ctx) throw new Error("Klarte ikke å lage forsidebildet.");
		drawCover(ctx, video, 1280, 720, mirror);
		const jpeg = await new Promise((resolve) => canvas.toBlob(resolve, "image/jpeg", .86));
		if (!jpeg) throw new Error("Klarte ikke å lage forsidebildet.");
		return jpeg;
	} finally {
		URL.revokeObjectURL(url);
	}
}
var SPLIT_TARGETS = [
	{
		id: "to",
		label: "Del i to",
		seconds: 0,
		text: "Ett kutt der du vil."
	},
	{
		id: "tiktok",
		label: "TikTok",
		seconds: 60,
		text: "60 sekunder per del. Stående."
	},
	{
		id: "instagram",
		label: "Instagram",
		seconds: 90,
		text: "90 sekunder per del. Stående."
	},
	{
		id: "shorts",
		label: "Shorts",
		seconds: 180,
		text: "Tre minutter per del. Stående."
	}
];
function planParts(duration, trimStart, trimEnd, seconds) {
	const start = Math.max(0, trimStart);
	const end = Math.max(start, duration - Math.max(0, trimEnd));
	if (end - start < .4 || seconds < 1) return [];
	const parts = [];
	let cursor = start;
	let index = 1;
	while (cursor < end - .2 && parts.length < 24) {
		const next = Math.min(end, cursor + seconds);
		if (next - cursor < .4) break;
		parts.push({
			index,
			start: cursor,
			end: next
		});
		cursor = next;
		index += 1;
	}
	return parts;
}
function splitInTwo(duration, trimStart, trimEnd, at) {
	const start = Math.max(0, trimStart);
	const end = Math.max(start, duration - Math.max(0, trimEnd));
	const cut = Math.min(end - .4, Math.max(start + .4, at));
	if (end - start < .8) return [{
		index: 1,
		start,
		end
	}];
	return [{
		index: 1,
		start,
		end: cut
	}, {
		index: 2,
		start: cut,
		end
	}];
}
var LOOKS = [
	{
		id: "rett",
		label: "Rett",
		text: "Slik kameraet ser deg"
	},
	{
		id: "varm",
		label: "Varm",
		text: "Litt kveldslampe"
	},
	{
		id: "kveld",
		label: "Kveld",
		text: "Mørkere, roligere"
	},
	{
		id: "svartkvitt",
		label: "Svart-hvitt",
		text: "Uten farger"
	}
];
function useBlobUrl(id) {
	const [url, setUrl] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		if (!id) {
			setUrl(null);
			return;
		}
		let dead = false;
		let current = null;
		getAudio(id).then((blob) => {
			if (dead || !blob) return;
			current = URL.createObjectURL(blob);
			setUrl(current);
		});
		return () => {
			dead = true;
			if (current) URL.revokeObjectURL(current);
		};
	}, [id]);
	return url;
}
function sleep(ms) {
	return new Promise((resolve) => setTimeout(resolve, ms));
}
function cameraError(err) {
	const name = err instanceof DOMException ? err.name : "";
	if (name === "NotAllowedError" || name === "PermissionDeniedError") return "Kamera eller mikrofon er ikke tillatt. Si ja i nettleseren, og prøv igjen.";
	if (name === "NotFoundError") return "Fant ikke kamera.";
	return "Fikk ikke tak i kamera og mikrofon.";
}
function Stage({ frame, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: `relative mx-auto overflow-hidden rounded-2xl bg-raised ${frame === "skjerm" ? "frame-skjerm" : "frame-telefon"}`,
		children
	});
}
function LowerThird({ title, line }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "pointer-events-none absolute inset-x-0 bottom-0 bg-bg/80 px-3 py-3",
		children: [title ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm font-medium",
			children: title
		}) : null, line ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm text-muted",
			children: line
		}) : null]
	});
}
function FilmPreview({ song, video, url }) {
	const ref = (0, import_react.useRef)(null);
	const [ratio, setRatio] = (0, import_react.useState)(0);
	const take = activeVideoTake(song);
	const end = Math.max(.2, (take?.duration ?? 0) - video.trimEnd);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stage, {
		frame: video.frame,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
				ref,
				src: url,
				playsInline: true,
				className: `h-full w-full object-cover look-${video.look} ${video.mirror ? "mirror-x" : ""}`,
				onPlay: () => {
					const el = ref.current;
					if (el && el.currentTime < video.trimStart) el.currentTime = video.trimStart;
				},
				onTimeUpdate: () => {
					const el = ref.current;
					if (!el || !take) return;
					if (el.currentTime >= end) el.currentTime = video.trimStart;
					const span = Math.max(.1, end - video.trimStart);
					setRatio(Math.min(1, Math.max(0, (el.currentTime - video.trimStart) / span)));
				}
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				className: "absolute top-3 left-3 min-h-11 rounded-full bg-bg/80 px-4 text-sm",
				onClick: () => {
					const el = ref.current;
					if (!el) return;
					if (el.paused) el.play();
					else el.pause();
				},
				children: "Spill filmen"
			}),
			video.showTitle || video.showLyrics ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LowerThird, {
				title: video.showTitle ? song.title || "Uten navn" : "",
				line: video.showLyrics ? lyricLine(song.lyrics, ratio) : ""
			}) : null
		]
	});
}
function VideoBooth({ song, engine, snap, graphics }) {
	const liveRef = (0, import_react.useRef)(null);
	const streamRef = (0, import_react.useRef)(null);
	const recRef = (0, import_react.useRef)(null);
	const chunks = (0, import_react.useRef)([]);
	const cancel = (0, import_react.useRef)(false);
	const discard = (0, import_react.useRef)(false);
	const countToken = (0, import_react.useRef)(0);
	const songId = (0, import_react.useRef)(song.id);
	songId.current = song.id;
	const [phase, setPhase] = (0, import_react.useState)("off");
	const [count, setCount] = (0, import_react.useState)(null);
	const [seconds, setSeconds] = (0, import_react.useState)(0);
	const [error, setError] = (0, import_react.useState)(null);
	const [ratio, setRatio] = (0, import_react.useState)(0);
	const addVideoTake = useStudio((state) => state.addVideoTake);
	const video = song.video;
	const take = activeVideoTake(song);
	const savedUrl = useBlobUrl(phase === "off" ? take?.videoId ?? null : null);
	(0, import_react.useEffect)(() => {
		return () => {
			cancel.current = true;
			countToken.current += 1;
			if (recRef.current && recRef.current.state !== "inactive") recRef.current.stop();
			streamRef.current?.getTracks().forEach((track) => track.stop());
		};
	}, []);
	async function arm() {
		setError(null);
		if (snap.recording || snap.counting) {
			setError("Stopp lydopptaket først. Kameraet trenger mikrofonen alene.");
			return;
		}
		engine.current?.stopListen();
		try {
			const stream = await navigator.mediaDevices.getUserMedia({
				audio: {
					echoCancellation: false,
					noiseSuppression: false,
					autoGainControl: false
				},
				video: { facingMode: "user" }
			});
			streamRef.current = stream;
			setPhase("live");
		} catch (err) {
			setError(cameraError(err));
		}
	}
	(0, import_react.useEffect)(() => {
		const el = liveRef.current;
		const stream = streamRef.current;
		if (!el || !stream || phase === "off") return;
		el.srcObject = stream;
		el.play().catch(() => void 0);
	}, [phase]);
	function disarm() {
		countToken.current += 1;
		discard.current = true;
		setCount(null);
		if (recRef.current && recRef.current.state !== "inactive") {
			recRef.current.stop();
			return;
		}
		streamRef.current?.getTracks().forEach((track) => track.stop());
		streamRef.current = null;
		setPhase("off");
	}
	async function record() {
		const stream = streamRef.current;
		if (!stream) return;
		const token = ++countToken.current;
		setPhase("count");
		for (const n of [
			3,
			2,
			1
		]) {
			if (token !== countToken.current) return;
			setCount(n);
			await sleep(700);
		}
		if (token !== countToken.current) return;
		setCount(null);
		const mime = pickVideoMime();
		let recorder;
		try {
			recorder = new MediaRecorder(stream, mime ? {
				mimeType: mime,
				videoBitsPerSecond: 2e6
			} : void 0);
		} catch {
			recorder = new MediaRecorder(stream);
		}
		chunks.current = [];
		recorder.ondataavailable = (event) => {
			if (event.data.size) chunks.current.push(event.data);
		};
		recorder.onstop = () => {
			save(recorder.mimeType || mime || "video/webm");
		};
		recorder.start(250);
		recRef.current = recorder;
		setPhase("rec");
		const started = performance.now();
		const timer = window.setInterval(() => {
			const elapsed = (performance.now() - started) / 1e3;
			setSeconds(elapsed);
			setRatio(Math.min(1, elapsed / 45));
			if (elapsed >= 180 && recRef.current?.state === "recording") recRef.current.stop();
		}, 200);
		recorder.addEventListener("stop", () => {
			window.clearInterval(timer);
		}, { once: true });
		engine.current?.play(0);
	}
	async function save(mime) {
		engine.current?.pause();
		const dropped = discard.current;
		discard.current = false;
		if (cancel.current || dropped) {
			streamRef.current?.getTracks().forEach((track) => track.stop());
			streamRef.current = null;
			if (!cancel.current) setPhase("off");
			return;
		}
		setPhase("saving");
		try {
			const blob = new Blob(chunks.current, { type: mime });
			if (blob.size < 800) throw new Error("Opptaket ble tomt. Prøv en gang til.");
			const duration = await measureVideo(blob);
			const videoId = crypto.randomUUID();
			await putAudio(videoId, blob);
			addVideoTake(songId.current, {
				id: crypto.randomUUID(),
				videoId,
				duration,
				createdAt: Date.now()
			});
			setError(null);
		} catch (err) {
			setError(err instanceof Error ? err.message : "Kunne ikke lagre filmen.");
		} finally {
			if (streamRef.current) setPhase("live");
			else setPhase("off");
			setSeconds(0);
		}
	}
	const showLive = phase !== "off";
	const graphicsOn = graphics && video;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-4",
		children: [
			showLive ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stage, {
				frame: video.frame,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
						ref: liveRef,
						muted: true,
						playsInline: true,
						autoPlay: true,
						className: `h-full w-full object-cover look-${graphicsOn ? video.look : "rett"} ${graphicsOn && video.mirror ? "mirror-x" : ""}`
					}),
					phase === "count" && count ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "absolute inset-0 flex items-center justify-center font-display text-7xl text-lamp",
						children: count
					}) : null,
					phase === "rec" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "absolute top-3 right-3 rounded-full bg-signal px-3 py-2 text-sm text-signal-ink tabular-nums",
						children: formatTime(seconds)
					}) : null,
					graphicsOn && (video.showTitle || video.showLyrics) ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LowerThird, {
						title: video.showTitle ? song.title || "Uten navn" : "",
						line: video.showLyrics ? lyricLine(song.lyrics, ratio) : ""
					}) : null
				]
			}) : savedUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FilmPreview, {
				song,
				video,
				url: savedUrl
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "rounded-2xl border border-line bg-surface px-4 py-8 text-center text-sm text-muted",
				children: "Kameraet er av. Skru det på når du vil synge og filme på en gang."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap gap-2",
				children: [
					phase === "off" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						onClick: () => void arm(),
						children: "Skru på kamera"
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "quiet",
						onClick: disarm,
						children: "Slå av kamera"
					}),
					phase === "live" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "signal",
						onClick: () => void record(),
						children: "Ta opp bilde og lyd"
					}) : null,
					phase === "count" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "quiet",
						onClick: () => {
							countToken.current += 1;
							setPhase("live");
							setCount(null);
						},
						children: "Avbryt"
					}) : null,
					phase === "rec" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "signal",
						onClick: () => recRef.current?.stop(),
						children: "Stopp"
					}) : null,
					phase === "saving" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted",
						children: "Lagrer filmen…"
					}) : null
				]
			}),
			error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-signal",
				children: error
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted",
				children: "Headset på. Sangen spiller mens du filmer, så høyttaleren ikke blir med i opptaket. Vi sender ikke dette ut på nettet."
			})
		]
	});
}
function TakeList({ song }) {
	const useVideoTake = useStudio((state) => state.useVideoTake);
	const removeVideoTake = useStudio((state) => state.removeVideoTake);
	if (song.video.takes.length === 0) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "text-sm text-muted",
		children: "Ingen filmforsøk ennå."
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
		className: "space-y-2",
		children: song.video.takes.map((take, index) => {
			const on = take.id === song.video.activeTakeId;
			return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
				className: "flex flex-wrap items-center gap-2 rounded-2xl border border-line bg-surface px-3 py-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "text-sm",
						children: [
							"Forsøk ",
							index + 1,
							" · ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "tabular-nums text-muted",
								children: formatTime(take.duration)
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: on ? "primary" : "quiet",
						"aria-pressed": on,
						onClick: () => useVideoTake(song.id, take.id),
						children: on ? "Brukes nå" : "Bruk denne"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "danger",
						"aria-label": "Slett filmforsøk",
						onClick: () => removeVideoTake(song.id, take.id),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "size-4" })
					})
				]
			}, take.id);
		})
	});
}
function BildePanel(props) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PanelHead, {
			title: "Bilde og lyd",
			lede: "Kamera og mikrofon tar opp samtidig, mens låten spiller i headsettet. Ett forsøk er en hel fremføring. Tre minutter er maks."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(VideoBooth, {
			...props,
			graphics: false
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-5",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TakeList, { song: props.song })
		})
	] });
}
function SendingPanel(props) {
	const patchVideo = useStudio((state) => state.patchVideo);
	const video = props.song.video;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PanelHead, {
			title: "Sending",
			lede: "Slik en sending ser ut: tittel, tekst og et utseende oppå bildet. Du øver her. Filmen lagres på telefonen. Ingenting går ut på nett før du selv legger den ut."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mb-4 flex flex-wrap gap-2",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: video.frame === "telefon" ? "primary" : "quiet",
					"aria-pressed": video.frame === "telefon",
					onClick: () => patchVideo(props.song.id, { frame: "telefon" }),
					children: "Telefon"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: video.frame === "skjerm" ? "primary" : "quiet",
					"aria-pressed": video.frame === "skjerm",
					onClick: () => patchVideo(props.song.id, { frame: "skjerm" }),
					children: "Skjerm"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: video.mirror ? "primary" : "quiet",
					"aria-pressed": video.mirror,
					onClick: () => patchVideo(props.song.id, { mirror: !video.mirror }),
					children: "Speil"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: video.showTitle ? "primary" : "quiet",
					"aria-pressed": video.showTitle,
					onClick: () => patchVideo(props.song.id, { showTitle: !video.showTitle }),
					children: "Tittel"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: video.showLyrics ? "primary" : "quiet",
					"aria-pressed": video.showLyrics,
					onClick: () => patchVideo(props.song.id, { showLyrics: !video.showLyrics }),
					children: "Tekst"
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Choices, {
			value: video.look,
			onChange: (look) => patchVideo(props.song.id, { look }),
			options: LOOKS
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-4",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VideoBooth, {
				...props,
				graphics: true
			})
		})
	] });
}
function FilmklippPanel({ song }) {
	const patchVideo = useStudio((state) => state.patchVideo);
	const take = activeVideoTake(song);
	const url = useBlobUrl(take?.videoId ?? null);
	const video = song.video;
	const [target, setTarget] = (0, import_react.useState)(null);
	const [cutAt, setCutAt] = (0, import_react.useState)(0);
	const [busy, setBusy] = (0, import_react.useState)(null);
	const [message, setMessage] = (0, import_react.useState)("");
	const { formats, id, setId, format } = useSaveFormats("video");
	const spanStart = video.trimStart;
	const spanEnd = take ? Math.max(spanStart, take.duration - video.trimEnd) : spanStart;
	const parts = !take || !target ? [] : target === "to" ? splitInTwo(take.duration, video.trimStart, video.trimEnd, cutAt || (spanStart + spanEnd) / 2) : planParts(take.duration, video.trimStart, video.trimEnd, SPLIT_TARGETS.find((item) => item.id === target)?.seconds ?? 60);
	async function savePart(part) {
		if (!take || busy !== null) return;
		setBusy(part.index);
		setMessage("");
		try {
			const blob = await getAudio(take.videoId);
			if (!blob) throw new Error("Fant ikke filmen på telefonen.");
			if (!format) throw new Error("Denne nettleseren kan ikke lage en filmfil.");
			const social = target === "tiktok" || target === "instagram" || target === "shorts";
			downloadBlob(await renderEditedVideo({
				blob,
				trimStart: part.start,
				trimEnd: Math.max(0, take.duration - part.end),
				look: video.look,
				frame: social ? "telefon" : video.frame,
				mirror: video.mirror,
				title: song.title,
				lyrics: song.lyrics,
				showTitle: video.showTitle,
				showLyrics: video.showLyrics,
				mime: format.mime
			}), `${song.title.replace(/[^\p{L}\p{N}\-_ ]/gu, "").trim() || "film"}-${target ?? "del"}-del-${part.index}.${format.ext}`);
			setMessage(`Del ${part.index} er lastet ned som ${format.label}. ${formatTime(part.end - part.start)} lang.`);
		} catch (err) {
			setMessage(err instanceof Error ? err.message : "Kunne ikke dele filmen.");
		} finally {
			setBusy(null);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PanelHead, {
		title: "Klipp filmen",
		lede: "Kutt stillhet i endene. Deretter kan du dele resten i to, eller i lengder som passer TikTok, Instagram og Shorts. Én del lastes ned om gangen."
	}), take && url ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FilmPreview, {
				song,
				video,
				url
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Slider, {
				label: "Kutt starten",
				min: 0,
				max: Math.max(0, take.duration - video.trimEnd - .2),
				step: .1,
				value: video.trimStart,
				display: formatTime(video.trimStart),
				onChange: (value) => patchVideo(song.id, { trimStart: value })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Slider, {
				label: "Kutt slutten",
				min: 0,
				max: Math.max(0, take.duration - video.trimStart - .2),
				step: .1,
				value: video.trimEnd,
				display: formatTime(video.trimEnd),
				onChange: (value) => patchVideo(song.id, { trimEnd: value })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm font-medium",
					children: "Format"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-2",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormatPick, {
						formats,
						value: id,
						onChange: setId
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 text-sm font-medium",
					children: "Del opp"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-2 flex flex-wrap gap-2",
					children: SPLIT_TARGETS.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: target === item.id ? "primary" : "quiet",
						"aria-pressed": target === item.id,
						onClick: () => {
							setTarget(item.id);
							setCutAt((spanStart + spanEnd) / 2);
							setMessage("");
						},
						children: item.label
					}, item.id))
				}),
				target ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted",
					children: SPLIT_TARGETS.find((item) => item.id === target)?.text
				}) : null
			] }),
			target === "to" && spanEnd - spanStart >= .8 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Slider, {
				label: "Kuttet",
				min: spanStart + .4,
				max: spanEnd - .4,
				step: .1,
				value: Math.min(spanEnd - .4, Math.max(spanStart + .4, cutAt || (spanStart + spanEnd) / 2)),
				display: formatTime(cutAt || (spanStart + spanEnd) / 2),
				onChange: setCutAt
			}) : null,
			target && parts.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "divide-y divide-line border-y border-line",
				children: parts.map((part) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "flex items-center justify-between gap-3 py-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "text-sm",
						children: [
							"Del ",
							part.index,
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "mt-0.5 block tabular-nums text-muted",
								children: [
									formatTime(part.start),
									"–",
									formatTime(part.end)
								]
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "quiet",
						disabled: busy !== null,
						onClick: () => void savePart(part),
						children: busy === part.index ? "Lager…" : "Last ned"
					})]
				}, part.index))
			}) : null,
			target && parts.length === 24 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted",
				children: "De første 24 delene. Resten er ikke med."
			}) : null,
			message ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted",
				children: message
			}) : null
		]
	}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "text-muted",
		children: "Ta opp et bilde først."
	})] });
}
function FilmLagrePanel({ song }) {
	const [busy, setBusy] = (0, import_react.useState)(false);
	const [message, setMessage] = (0, import_react.useState)(null);
	const take = activeVideoTake(song);
	const { formats, id, setId, format } = useSaveFormats("video");
	async function download() {
		if (!take || !format) return;
		setBusy(true);
		setMessage(null);
		try {
			const blob = await getAudio(take.videoId);
			if (!blob) throw new Error("Fant ikke filmen på telefonen.");
			downloadBlob(await renderEditedVideo({
				blob,
				trimStart: song.video.trimStart,
				trimEnd: song.video.trimEnd,
				look: song.video.look,
				frame: song.video.frame,
				mirror: song.video.mirror,
				title: song.title,
				lyrics: song.lyrics,
				showTitle: song.video.showTitle,
				showLyrics: song.video.showLyrics,
				mime: format.mime
			}), `${song.title.replace(/[^\p{L}\p{N}\-_ ]/gu, "").trim() || "film"}.${format.ext}`);
			setMessage(`Filmen er lastet ned som ${format.label}, med klipp, utseende og tekst.`);
		} catch (err) {
			setMessage(err instanceof Error ? err.message : "Kunne ikke lage filmen.");
		} finally {
			setBusy(false);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PanelHead, {
			title: "Lagre filmen",
			lede: "Velg format. WebM virker i de fleste nettlesere. MP4 vises bare hvis denne nettleseren kan skrive MP4. ThorSound legger ikke ut filen."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormatPick, {
			formats,
			value: id,
			onChange: setId
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
			className: "mt-4",
			onClick: () => void download(),
			disabled: busy || !take || !format,
			children: busy ? "Klipper…" : `Last ned ${format?.label ?? "filmen"}`
		}),
		!take ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-3 text-sm text-muted",
			children: "Ta opp et bilde først."
		}) : null,
		message ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-3 text-sm text-muted",
			children: message
		}) : null
	] });
}
var COMMUNITIES = [
	{
		id: "youtube",
		label: "YouTube",
		text: "Liggende bilde, tittel og en tekst til under videoen.",
		frame: "skjerm",
		look: "varm",
		lyrics: true,
		mirror: true,
		maxSeconds: null
	},
	{
		id: "shorts",
		label: "Shorts",
		text: "Stående film til YouTube. Helst under tre minutter.",
		frame: "telefon",
		look: "rett",
		lyrics: true,
		mirror: true,
		maxSeconds: 180
	},
	{
		id: "smule",
		label: "Smule",
		text: "Karaoke på høykant. Teksten ligger i bildet, og noen kan synge med.",
		frame: "telefon",
		look: "varm",
		lyrics: true,
		mirror: true,
		maxSeconds: null
	},
	{
		id: "kort",
		label: "Korte filmer",
		text: "TikTok, Reels og lignende. Stående, helst under ett minutt.",
		frame: "telefon",
		look: "rett",
		lyrics: true,
		mirror: true,
		maxSeconds: 60
	}
];
function communityPreset(id) {
	return COMMUNITIES.find((item) => item.id === id) ?? COMMUNITIES[0];
}
function lyricBlock(lyrics, maxLines) {
	return lyrics.split("\n").map((line) => line.trim()).filter(Boolean).slice(0, maxLines).join("\n");
}
function communityPack(song, id) {
	const name = (song.title || "Min sang").trim().slice(0, 90);
	const lines = lyricBlock(song.lyrics, id === "kort" ? 2 : 8);
	const hook = lines.split("\n")[0] || name;
	if (id === "smule") return {
		title: name,
		body: `${lines}\n\nSyng med meg. Kode ${song.roomCode}.\nÅpne ThorSound, trykk Tekstkode, og skriv koden.`.trim()
	};
	if (id === "kort") return {
		title: hook.slice(0, 80),
		body: `${hook}\n\n#sang #musikk`.trim()
	};
	if (id === "shorts") return {
		title: name.slice(0, 70),
		body: `${lines}\n\n#shorts #sang`.trim()
	};
	return {
		title: name,
		body: `${lines}\n\nSpilt inn hjemme.\n\nmusikk, sang, original`.trim()
	};
}
function keptSeconds(duration, trimStart, trimEnd) {
	return Math.max(0, duration - trimStart - trimEnd);
}
function trimEndForMax(duration, trimStart, maxSeconds) {
	return Math.max(0, duration - trimStart - maxSeconds);
}
function fileSafe(title) {
	return title.replace(/[^\p{L}\p{N}\-_ ]/gu, "").trim() || "lat";
}
function saveBlob(blob, name) {
	downloadBlob(blob, name);
}
function UtPanel({ song, engine }) {
	const patchSong = useStudio((state) => state.patchSong);
	const patchVideo = useStudio((state) => state.patchVideo);
	const setMaster = useStudio((state) => state.setMaster);
	const [busy, setBusy] = (0, import_react.useState)(null);
	const [message, setMessage] = (0, import_react.useState)(null);
	const [copied, setCopied] = (0, import_react.useState)(null);
	const filmSave = useSaveFormats("video");
	const audioSave = useSaveFormats("audio");
	const choice = song.outlet;
	const preset = choice ? communityPreset(choice) : null;
	const pack = choice ? communityPack(song, choice) : null;
	const take = activeVideoTake(song);
	const seconds = take ? keptSeconds(take.duration, song.video.trimStart, song.video.trimEnd) : songDuration(song);
	function choose(id) {
		const next = communityPreset(id);
		patchSong(song.id, {
			outlet: id,
			compareDry: false
		});
		setMaster(song.id, "radio");
		patchVideo(song.id, {
			frame: next.frame,
			look: next.look,
			showTitle: true,
			showLyrics: next.lyrics,
			mirror: next.mirror
		});
		setMessage(null);
		setCopied(null);
	}
	function fit() {
		if (!take || !preset?.maxSeconds) return;
		patchVideo(song.id, { trimEnd: trimEndForMax(take.duration, song.video.trimStart, preset.maxSeconds) });
	}
	async function copy(kind, value) {
		try {
			await navigator.clipboard.writeText(value);
			setCopied(kind);
		} catch {
			setMessage("Merk teksten og kopier den selv.");
		}
	}
	async function downloadFilm() {
		if (!take || !preset || !filmSave.format) return;
		setBusy("film");
		setMessage(null);
		try {
			const blob = await getAudio(take.videoId);
			if (!blob) throw new Error("Fant ikke filmen på telefonen.");
			saveBlob(await renderEditedVideo({
				blob,
				trimStart: song.video.trimStart,
				trimEnd: song.video.trimEnd,
				look: song.video.look,
				frame: song.video.frame,
				mirror: song.video.mirror,
				title: song.title,
				lyrics: song.lyrics,
				showTitle: true,
				showLyrics: preset.lyrics,
				mime: filmSave.format.mime
			}), `${fileSafe(song.title)}-${preset.id}.${filmSave.format.ext}`);
			setMessage(`Filmen er lastet ned som ${filmSave.format.label}. Lim inn tittel og tekst i appen.`);
		} catch (err) {
			setMessage(err instanceof Error ? err.message : "Kunne ikke lage filmen.");
		} finally {
			setBusy(null);
		}
	}
	async function downloadAudio() {
		const engineRef = engine.current;
		if (!engineRef || !preset || !audioSave.format) return;
		setBusy("lyd");
		setMessage(null);
		try {
			saveBlob(await encodeAudio(await engineRef.renderBuffer(song), audioSave.format), `${fileSafe(song.title)}-${preset.id}.${audioSave.format.ext}`);
			setMessage(`Lyden er lastet ned som ${audioSave.format.label}.`);
		} catch (err) {
			setMessage(err instanceof Error ? err.message : "Kunne ikke lage lydfilen.");
		} finally {
			setBusy(null);
		}
	}
	async function downloadPoster() {
		if (!take) return;
		setBusy("bilde");
		setMessage(null);
		try {
			const blob = await getAudio(take.videoId);
			if (!blob) throw new Error("Fant ikke filmen på telefonen.");
			saveBlob(await posterJpeg(blob, song.video.trimStart + 1, song.video.mirror), `${fileSafe(song.title)}-forside.jpg`);
			setMessage("Forsidebildet er lastet ned. Det passer under videoen på YouTube.");
		} catch (err) {
			setMessage(err instanceof Error ? err.message : "Kunne ikke lage forsidebildet.");
		} finally {
			setBusy(null);
		}
	}
	const tooLong = preset?.maxSeconds != null && seconds > preset.maxSeconds + .2;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PanelHead, {
			title: "Legg ut",
			lede: "Velg hvor sangen skal bo. Bildet, lengden og teksten tilpasses. ThorSound legger ikke ut selv. Du limer inn."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "grid gap-2",
			children: COMMUNITIES.map((item) => {
				const on = choice === item.id;
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					"aria-pressed": on,
					onClick: () => choose(item.id),
					className: `min-h-11 rounded-md border px-4 py-3 text-left ${on ? "border-lamp bg-surface-2" : "border-line bg-surface"}`,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "block font-medium",
						children: item.label
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "mt-1 block text-sm text-muted",
						children: item.text
					})]
				}, item.id);
			})
		}),
		preset && pack ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-4 space-y-3",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-sm text-muted",
					children: [
						preset.frame === "skjerm" ? "Liggende bilde." : "Stående bilde.",
						" Lyden settes til Radio, så den sitter sammen med andre sanger.",
						seconds > 0 ? ` Lengde nå: ${formatTime(seconds)}.` : ""
					]
				}),
				tooLong && preset.maxSeconds ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-md border border-lamp/40 bg-surface px-4 py-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-sm",
						children: [
							"Denne er ",
							formatTime(seconds),
							". ",
							preset.label,
							" treffer best under ",
							formatTime(preset.maxSeconds),
							"."
						]
					}), take ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						className: "mt-3",
						variant: "quiet",
						onClick: fit,
						children: ["Kutt til ", formatTime(preset.maxSeconds)]
					}) : null]
				}) : null,
				choice === "youtube" && seconds > 0 && seconds < 60 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted",
					children: "Den er kort nok til Shorts, hvis du heller vil ha den stående."
				}) : null,
				choice === "smule" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-sm text-muted",
					children: [
						"Kode ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "code-mark text-lamp",
							children: song.roomCode
						}),
						". Den som vil synge med, skriver den på forsiden. Teksten går av seg selv."
					]
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
					className: "block text-sm text-muted",
					htmlFor: "ut-tittel",
					children: "Tittel"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
					id: "ut-tittel",
					readOnly: true,
					rows: 2,
					value: pack.title,
					className: "w-full rounded-md border border-line bg-surface px-4 py-3"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "quiet",
					onClick: () => void copy("tittel", pack.title),
					children: copied === "tittel" ? "Tittelen er kopiert" : "Kopier tittel"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
					className: "block text-sm text-muted",
					htmlFor: "ut-tekst",
					children: "Tekst til innlegget"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
					id: "ut-tekst",
					readOnly: true,
					rows: 6,
					value: pack.body,
					className: "w-full rounded-md border border-line bg-surface px-4 py-3"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "quiet",
					onClick: () => void copy("tekst", pack.body),
					children: copied === "tekst" ? "Teksten er kopiert" : "Kopier tekst"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm font-medium",
					children: "Filmformat"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormatPick, {
					formats: filmSave.formats,
					value: filmSave.id,
					onChange: filmSave.setId
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm font-medium",
					children: "Lydformat"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormatPick, {
					formats: audioSave.formats,
					value: audioSave.id,
					onChange: audioSave.setId
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							onClick: () => void downloadFilm(),
							disabled: busy !== null || !take,
							children: busy === "film" ? "Klipper…" : "Last ned filmen"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "quiet",
							onClick: () => void downloadAudio(),
							disabled: busy !== null,
							children: busy === "lyd" ? "Gjør klar…" : "Last ned lyden"
						}),
						choice === "youtube" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "quiet",
							onClick: () => void downloadPoster(),
							disabled: busy !== null || !take,
							children: busy === "bilde" ? "Lager bilde…" : "Forsidebilde"
						}) : null
					]
				}),
				!take ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted",
					children: "Uten kamera får du lyden. Ta opp bilde og lyd hvis du vil ha en film."
				}) : null
			]
		}) : null,
		message ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-3 text-sm text-muted",
			children: message
		}) : null
	] });
}
var TARGETS = [
	{
		id: "obs",
		label: "OBS Studio",
		text: "Teksten som et gjennomsiktig lag oppå kameraet ditt."
	},
	{
		id: "prism",
		label: "Prism",
		text: "Samme lag på telefon eller PC. Prism tar skjermen og sender."
	},
	{
		id: "flere",
		label: "Seks til åtte kanaler",
		text: "Samme bilde til flere steder på én gang. ThorSound sender ikke."
	},
	{
		id: "samtale",
		label: "Videosamtale",
		text: "Meet, Zoom eller Discord. Teksten kan ligge oppå samtalen."
	},
	{
		id: "direkte",
		label: "Én kanal",
		text: "YouTube eller ett annet sted. OBS eller Prism sender."
	}
];
function KoblePanel({ song }) {
	const link = useLyricLink();
	const live = (0, import_react.useRef)(link);
	live.current = link;
	const [target, setTarget] = (0, import_react.useState)("obs");
	const [note, setNote] = (0, import_react.useState)(null);
	const [copied, setCopied] = (0, import_react.useState)(false);
	const wide = song.video.frame === "skjerm";
	const origin = typeof window === "undefined" ? "" : window.location.origin;
	const obsUrl = `${origin}/lag/${link.code}?ren=1`;
	const pictureUrl = `${origin}/lag/${link.code}?kamera=1`;
	async function copy(url) {
		try {
			await navigator.clipboard.writeText(url);
			setCopied(true);
			setNote("Lenken er kopiert. Lim den inn i programmet.");
		} catch {
			setNote(url);
		}
	}
	async function floatText() {
		const api = window.documentPictureInPicture;
		if (!api) {
			setNote("Her kan ikke teksten flyte oppå. Del fanen i samtalen, så ser de bildet.");
			return;
		}
		const pip = await api.requestWindow({
			width: 640,
			height: 320
		});
		const body = pip.document.body;
		body.style.margin = "0";
		body.style.background = "#100c09";
		body.style.color = "#f3eadf";
		body.style.fontFamily = "sans-serif";
		body.style.height = "100vh";
		body.style.display = "flex";
		body.style.flexDirection = "column";
		body.style.justifyContent = "flex-end";
		body.style.padding = "24px";
		const title = pip.document.createElement("p");
		title.style.margin = "0";
		title.style.color = "#e4a23a";
		title.style.letterSpacing = "0.14em";
		title.style.textTransform = "uppercase";
		title.style.fontSize = "14px";
		const line = pip.document.createElement("p");
		line.style.margin = "8px 0 0";
		line.style.fontSize = "32px";
		line.style.lineHeight = "1.15";
		body.replaceChildren(title, line);
		const timer = window.setInterval(() => {
			const now = live.current;
			const lines = now.lines;
			const index = Math.min(lines.length - 1, Math.max(0, Math.round(now.index)));
			title.textContent = song.title || "Uten navn";
			line.textContent = lines[index] ?? "";
		}, 200);
		pip.addEventListener("pagehide", () => window.clearInterval(timer), { once: true });
		setNote("Teksten ligger oppå de andre vinduene. Del fanen hvis samtalen skal se bildet.");
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PanelHead, {
			title: "Koble bilde",
			lede: "OBS eller Prism sender. ThorSound gir dem teksten. Seks til åtte kanaler bruker samme tekstlag."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "grid gap-2",
			children: TARGETS.map((item) => {
				const on = target === item.id;
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					"aria-pressed": on,
					onClick: () => {
						setTarget(item.id);
						setCopied(false);
						setNote(null);
					},
					className: `min-h-11 rounded-md border px-4 py-3 text-left ${on ? "border-lamp bg-surface-2" : "border-line bg-surface"}`,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "block font-medium",
						children: item.label
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "mt-1 block text-sm text-muted",
						children: item.text
					})]
				}, item.id);
			})
		}),
		target === "obs" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ol", {
			className: "mt-4 list-decimal space-y-2 pl-5 text-sm",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Åpne bildet. Si ja til kameraet. Trykk fullskjerm." }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "I OBS: Kilder, Vindusfangst, og velg det vinduet." }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
					"Har du kamera i OBS fra før, kopier tekstlaget i stedet. Nettleserkilde, ",
					wide ? "1920 × 1080" : "1080 × 1920",
					", gjennomsiktig."
				] })
			]
		}) : null,
		target === "prism" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ol", {
			className: "mt-4 list-decimal space-y-2 pl-5 text-sm",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Åpne bildet og trykk fullskjerm." }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "I Prism: ta skjermen, ikke bare kameraet. Da følger teksten med." })]
		}) : null,
		target === "flere" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ol", {
			className: "mt-4 list-decimal space-y-2 pl-5 text-sm",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Ett tekstlag. Åpne bildet, eller kopier tekstlaget inn i OBS. Det samme laget følger med til alle kanalene." }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Bruk 1080, ikke 4K. Seks til åtte bilder i 4K får ikke plass på en vanlig linje." }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "I OBS: Docks, Multiple output. Tillegget heter obs-multi-rtmp, og det er gratis. Den første kanalen kan ligge i Innstillinger, Stream." }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Add target, én gang per ekstra kanal. Protocol RTMP. Server i ett felt, strømnøkkel i et annet. Ikke del nøkkelen." }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Output: Reuse the streaming encoder as OBS. Huk av Sync start with OBS og Sync stop with OBS. Enabled skal stå på." }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Legg inn til du har seks, sju eller åtte. Trykk Start all." }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Prism stopper på seks, og samtidig sending der krever PRISM Plus. Sju og åtte tar OBS-tillegget." }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Er opplastingen treg, send én gang til en tjeneste som kopierer videre. Da brukes linjen én gang, ikke én gang per kanal." }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Lyd og bilde rettes ett sted. Høyreklikk lydkilden, Advanced Audio Properties, Sync Offset. Alle kanalene får samme tall." })
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-3 text-sm text-muted",
			children: "Seks kanaler på 6 Mbit er omtrent 36 Mbit opp. Åtte er omtrent 48. Én kopi-tjeneste bruker bare den ene kanalens bitrate."
		})] }) : null,
		target === "samtale" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ol", {
			className: "mt-4 list-decimal space-y-2 pl-5 text-sm",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Åpne bildet. Det er det de skal se." }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "I Meet, Zoom eller Discord: del det vinduet." }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Tekst oppå samtalen er til deg, så du ser ordene mens du snakker." })
			]
		}) : null,
		target === "direkte" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ol", {
			className: "mt-4 list-decimal space-y-2 pl-5 text-sm",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Koble teksten til OBS eller Prism, som over." }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Der velger du YouTube eller en annen kanal og trykker send." }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "ThorSound ber ikke om strømmenøkkel, og sender ikke selv." })
			]
		}) : null,
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-4 flex flex-wrap gap-2",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					onClick: () => window.open(pictureUrl, "thorsound-bilde", "width=1280,height=720"),
					children: "Åpne bildet"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "quiet",
					onClick: () => void copy(target === "obs" ? obsUrl : pictureUrl),
					children: copied ? "Kopiert" : target === "obs" ? "Kopier tekstlag" : "Kopier lenken"
				}),
				target === "samtale" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "quiet",
					onClick: () => void floatText(),
					children: "Tekst oppå samtalen"
				}) : null
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-3 text-sm text-muted",
			children: "Hold sangen åpen her, og trykk spill. Teksten i det andre programmet følger med."
		}),
		note ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-2 text-sm text-muted",
			children: note
		}) : null
	] });
}
function consult(song, ask) {
	const heard = song.tracks.filter((track) => activeTake(track));
	const name = song.title.trim() || "låten";
	const vocal = heard.find((track) => track.kind === "stemme" || track.kind === "samtidig" || track.kind === "kor");
	const hot = heard.find((track) => (activeTake(track)?.peak ?? 0) > .94);
	const quiet = heard.find((track) => {
		const take = activeTake(track);
		return !!take && take.peak < .06 && take.duration > .8;
	});
	const seconds = songDuration(song);
	if (ask === "hor") {
		if (heard.length === 0) return {
			text: "Jeg hører ingenting. Det er ikke anstrengelsesastma, det er et tomt spor. Ta opp stemmen, så kan jeg være frekk med grunn.",
			moves: [{
				id: "opp",
				label: "Ta opp",
				job: "opptak"
			}]
		};
		const notes = [
			hot ? `${hot.name} slår i taket.` : "",
			quiet ? `${quiet.name} er nesten borte.` : "",
			song.bpm >= 140 ? "Tempoet er en bakke." : "",
			!song.lyrics.trim() ? "Teksten er tom." : "",
			vocal?.room === "tort" ? "Stemmen står i et skap." : "",
			vocal?.trick && vocal.trick !== "ingen" ? `Du har allerede ${vocal.trick} på stemmen.` : ""
		].filter(Boolean);
		return {
			text: notes.length ? `Jeg har hørt på ${name}. ${notes.join(" ")} Resten kan få være. Frisbeegolf hadde vært verre.` : `Jeg har hørt på ${name}. Den står. Ikke rot den til med en runde til. Vil du, gjør vi den frekkere.`,
			moves: [
				...hot ? [{
					id: "nytt",
					label: "Ta et nytt forsøk",
					job: "opptak"
				}] : [],
				...quiet ? [{
					id: "bal",
					label: "Åpne balanse",
					job: "balanse"
				}] : [],
				{
					id: "frekk",
					label: "Gjør den frekk",
					tone: "radio",
					echo: "kort",
					twin: .4,
					even: .55,
					master: "radio"
				}
			]
		};
	}
	if (ask === "frekk") return {
		text: "Frekk er ikke høyere. Frekk er tettere. Radio på klangen, et kort ekko, og en tvilling rett bak deg. Du blir sittende. Det er poenget.",
		moves: [{
			id: "frekk",
			label: "Legg på det frekke",
			tone: "radio",
			echo: "kort",
			twin: .42,
			even: .55,
			master: "radio",
			room: "stue"
		}]
	};
	if (ask === "klar") {
		const gaps = [
			heard.length === 0 ? "Det finnes ikke noe å legge ut ennå." : "",
			seconds > 180 ? "Den er lengre enn tre minutter. Korte filmer orker ikke det." : "",
			!song.lyrics.trim() ? "Uten tekst blir Smule bare en film av deg som mimrer." : "",
			!activeVideoTake(song) ? "Det er lyd, men ikke bilde." : "",
			hot ? "Noe slår i taket. Det høres ikke dyrt ut, det høres ødelagt ut." : ""
		].filter(Boolean);
		return {
			text: gaps.length ? `${name} er ikke klar. ${gaps.join(" ")}` : `${name} kan gå. Velg hvor den skal bo, og lim inn selv. Jeg sender ingenting.`,
			moves: [
				...seconds > 180 ? [{
					id: "klipp",
					label: "Klipp den ned",
					job: "klipp"
				}] : [],
				...!song.lyrics.trim() ? [{
					id: "tekst",
					label: "Skriv teksten",
					job: "tekst"
				}] : [],
				...!activeVideoTake(song) ? [{
					id: "bilde",
					label: "Ta bilde",
					job: "bilde"
				}] : [],
				{
					id: "ut",
					label: "Velg sted",
					job: "ut"
				}
			]
		};
	}
	return {
		text: "Tre ting du kan prøve uten å reise deg. Telefonen ringer fra hull sju. Koret er deg, litt sein. Roboten puster i takt og trenger ikke inhalator. Nattkjøkkenet er stort og mykt.",
		moves: [
			{
				id: "telefon",
				label: "Anrop fra banen",
				trick: "telefon",
				room: "tort",
				tone: "radio"
			},
			{
				id: "kor",
				label: "To av deg",
				trick: "kor",
				room: "stue",
				twin: .35
			},
			{
				id: "robot",
				label: "Metallpust",
				trick: "robot",
				even: .35
			},
			{
				id: "natt",
				label: "Nattkjøkken",
				trick: "ingen",
				room: "kirke",
				echo: "syng",
				master: "myk",
				drums: "ballade"
			}
		]
	};
}
var ASKS = [
	{
		id: "hor",
		label: "Hva hører du?"
	},
	{
		id: "frekk",
		label: "Gjør den frekkere"
	},
	{
		id: "klar",
		label: "Klar for å legge ut?"
	},
	{
		id: "prov",
		label: "Gi meg noe å prøve"
	}
];
function applyMove(song, move, go) {
	const { patchTrack, setDrums, setMaster } = useStudio.getState();
	if (move.drums) setDrums(song.id, move.drums);
	if (move.master) setMaster(song.id, move.master);
	const patch = {};
	if (move.trick) patch.trick = move.trick;
	if (move.room) patch.room = move.room;
	if (move.echo) patch.echo = move.echo;
	if (move.tone) patch.tone = move.tone;
	if (typeof move.twin === "number") patch.twin = move.twin;
	if (typeof move.even === "number") patch.even = move.even;
	if (Object.keys(patch).length > 0) for (const track of song.tracks) patchTrack(song.id, track.id, patch);
	if (move.job && go) go(move.job);
}
function AdvisorPanel({ song, go }) {
	const [ask, setAsk] = (0, import_react.useState)("hor");
	const [shown, setShown] = (0, import_react.useState)(false);
	const answer = consult(song, ask);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PanelHead, {
			title: "Rådgiveren",
			lede: "ThorSound hører på det som ligger i låten og sier ifra. Det skjer her i telefonen. Ingenting sendes ut."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "grid gap-2",
			children: ASKS.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				variant: shown && ask === item.id ? "primary" : "quiet",
				onClick: () => {
					setAsk(item.id);
					setShown(true);
				},
				children: item.label
			}, item.id))
		}),
		shown ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-5 border-l-2 border-lamp pl-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs font-medium tracking-widest text-lamp uppercase",
					children: "ThorSound sier"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-lg leading-snug",
					children: answer.text
				}),
				answer.moves.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-4 flex flex-wrap gap-2",
					children: answer.moves.map((move) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "quiet",
						onClick: () => applyMove(song, move, go),
						children: move.label
					}, move.id))
				}) : null
			]
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-5 text-muted",
			children: "Spør ham. Han svarer ut fra denne låten, ikke ut fra en generell tale."
		})
	] });
}
function TryPanel({ song, focusId, setFocusId }) {
	const patchTrack = useStudio((state) => state.patchTrack);
	const track = song.tracks.find((item) => item.id === focusId) ?? song.tracks[0] ?? null;
	const ideas = consult(song, "prov").moves;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PanelHead, {
			title: "Prøv noe",
			lede: "Ett trykk, så hører du det. Telefon, kor eller robot. Angre er det samme trykket en gang til, på Ingen."
		}),
		track ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrackChips, {
			song,
			trackId: track.id,
			onPick: setFocusId
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Choices, {
			label: track.name,
			value: track.trick ?? "ingen",
			onChange: (trick) => patchTrack(song.id, track.id, { trick }),
			options: [
				{
					id: "ingen",
					label: "Ingen",
					text: "Slik sporet er, uten påfunn"
				},
				{
					id: "telefon",
					label: "Telefon",
					text: "Smalt og nært, som et anrop fra banen"
				},
				{
					id: "kor",
					label: "Kor",
					text: "Deg, litt sein, så det blir bredt"
				},
				{
					id: "robot",
					label: "Robot",
					text: "En metallisk pust under stemmen"
				}
			]
		})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-muted",
			children: "Ta opp noe først. Trommene under kan du likevel vekke."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
			className: "mt-6 text-lg",
			children: "Hele stemningen"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-1 text-sm text-muted",
			children: "Disse rører alle sporene, pluss rytme og ferdig lyd."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-3 flex flex-wrap gap-2",
			children: ideas.map((move) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				variant: "quiet",
				onClick: () => applyMove(song, move),
				children: move.label
			}, move.id))
		})
	] });
}
function GearGuide({ go }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Rig, { go });
}
var MAX_SECONDS = 1200;
async function cleanSpeech(blob) {
	const ctx = new AudioContext();
	try {
		const decoded = await ctx.decodeAudioData(await blob.arrayBuffer());
		if (decoded.duration > MAX_SECONDS) throw new Error("For langt. Klipp det ned til tjue minutter.");
		const lifted = gateAndLift(await filterVoice(mixMono(decoded), decoded.sampleRate), decoded.sampleRate);
		const listenBuf = ctx.createBuffer(1, lifted.length, decoded.sampleRate);
		listenBuf.getChannelData(0).set(lifted);
		const speechBuf = speechBuffer(resampleLinear(lifted, decoded.sampleRate, 16e3), 16e3);
		return {
			listen: encodeWav(listenBuf),
			speech: encodeWav(speechBuf),
			duration: decoded.duration
		};
	} finally {
		await ctx.close();
	}
}
function mixMono(buffer) {
	const out = new Float32Array(buffer.length);
	const channels = buffer.numberOfChannels;
	for (let c = 0; c < channels; c++) {
		const data = buffer.getChannelData(c);
		for (let i = 0; i < data.length; i++) out[i] += data[i] / channels;
	}
	return out;
}
async function filterVoice(samples, sampleRate) {
	const offline = new OfflineAudioContext(1, samples.length, sampleRate);
	const buffer = offline.createBuffer(1, samples.length, sampleRate);
	buffer.getChannelData(0).set(samples);
	const src = offline.createBufferSource();
	src.buffer = buffer;
	const high = offline.createBiquadFilter();
	high.type = "highpass";
	high.frequency.value = 110;
	high.Q.value = .7;
	const mud = offline.createBiquadFilter();
	mud.type = "peaking";
	mud.frequency.value = 240;
	mud.gain.value = -4;
	mud.Q.value = .7;
	const presence = offline.createBiquadFilter();
	presence.type = "peaking";
	presence.frequency.value = 2800;
	presence.gain.value = 4.5;
	presence.Q.value = .9;
	const low = offline.createBiquadFilter();
	low.type = "lowpass";
	low.frequency.value = 7200;
	const comp = offline.createDynamicsCompressor();
	comp.threshold.value = -26;
	comp.knee.value = 12;
	comp.ratio.value = 5;
	comp.attack.value = .004;
	comp.release.value = .22;
	src.connect(high).connect(mud).connect(presence).connect(low).connect(comp).connect(offline.destination);
	src.start();
	return (await offline.startRendering()).getChannelData(0).slice();
}
function gateAndLift(samples, sampleRate) {
	const hop = Math.max(1, Math.floor(sampleRate * .01));
	const frame = hop * 2;
	const rms = [];
	for (let i = 0; i < samples.length; i += hop) {
		let sum = 0;
		const end = Math.min(samples.length, i + frame);
		for (let j = i; j < end; j++) sum += samples[j] * samples[j];
		rms.push(Math.sqrt(sum / (end - i)));
	}
	const sorted = [...rms].sort((a, b) => a - b);
	const noise = sorted[Math.floor(sorted.length * .2)] ?? .01;
	const open = Math.max(noise * 2.6, .012);
	const out = new Float32Array(samples.length);
	let gain = .08;
	for (let i = 0; i < samples.length; i++) {
		const target = (rms[Math.min(rms.length - 1, Math.floor(i / hop))] ?? 0) < open ? .05 : 1;
		gain += (target - gain) * (target > gain ? .03 : .004);
		out[i] = samples[i] * gain;
	}
	let peak = 0;
	for (let i = 0; i < out.length; i++) peak = Math.max(peak, Math.abs(out[i]));
	const lift = peak > .001 ? Math.min(.82 / peak, 4) : 1;
	for (let i = 0; i < out.length; i++) out[i] = Math.tanh(out[i] * lift);
	return out;
}
function resampleLinear(samples, from, to) {
	const length = Math.max(1, Math.ceil(samples.length / from * to));
	const out = new Float32Array(length);
	const ratio = from / to;
	const last = samples.length - 1;
	for (let i = 0; i < length; i++) {
		const pos = Math.min(last, i * ratio);
		const i0 = Math.floor(pos);
		const i1 = Math.min(last, i0 + 1);
		const frac = pos - i0;
		out[i] = samples[i0] * (1 - frac) + samples[i1] * frac;
	}
	return out;
}
function speechBuffer(samples, sampleRate) {
	const buffer = new OfflineAudioContext(1, samples.length, sampleRate).createBuffer(1, samples.length, sampleRate);
	buffer.getChannelData(0).set(samples);
	return buffer;
}
function CleanPanel({ song, go }) {
	const setLyrics = useStudio((state) => state.setLyrics);
	const [source, setSource] = (0, import_react.useState)(null);
	const [sourceName, setSourceName] = (0, import_react.useState)("");
	const [busy, setBusy] = (0, import_react.useState)("");
	const [error, setError] = (0, import_react.useState)("");
	const [note, setNote] = (0, import_react.useState)("");
	const [text, setText] = (0, import_react.useState)("");
	const [listenUrl, setListenUrl] = (0, import_react.useState)("");
	const [listenBlob, setListenBlob] = (0, import_react.useState)(null);
	const urlRef = (0, import_react.useRef)("");
	const takes = song.tracks.flatMap((track) => track.takes.map((take) => ({
		id: take.audioId,
		label: `${track.name} · ${Math.round(take.duration)}s`
	})));
	(0, import_react.useEffect)(() => () => {
		if (urlRef.current) URL.revokeObjectURL(urlRef.current);
	}, []);
	async function run() {
		if (!source || busy) return;
		setBusy("Renser…");
		setError("");
		setNote("");
		try {
			const cleaned = await cleanSpeech(source);
			if (urlRef.current) URL.revokeObjectURL(urlRef.current);
			const url = URL.createObjectURL(cleaned.listen);
			urlRef.current = url;
			setListenBlob(cleaned.listen);
			setListenUrl(url);
			setBusy("Skriver teksten…");
			const form = new FormData();
			form.append("file", cleaned.speech, "tale.wav");
			const res = await fetch("/api/transcribe", {
				method: "POST",
				body: form
			});
			const body = await res.json();
			if (!res.ok || !body.ok || !body.text) {
				setText("");
				setError(body.error || "Lyden er renset. Teksten kom ikke.");
				return;
			}
			setText(body.text);
			setNote("Lyden er renset. Les gjennom teksten før du bruker den.");
		} catch (err) {
			setError(err instanceof Error ? err.message : "Klarte ikke å lese filen.");
		} finally {
			setBusy("");
		}
	}
	async function mail() {
		const title = song.title || "Samtale";
		const body = `${title}\n\n${text}`;
		if (body.length > 1800) {
			await navigator.clipboard.writeText(body);
			window.location.href = `mailto:?subject=${encodeURIComponent(title)}&body=${encodeURIComponent("Teksten er kopiert. Lim den inn her.")}`;
			setNote("Teksten var lang, så den ligger i utklippstavlen. Lim den inn i e-posten.");
			return;
		}
		window.location.href = `mailto:?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(body)}`;
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PanelHead, {
			title: "Rens og tekst",
			lede: "Lomme, asfalt og den som puster i mikrofonen blir svakere. Stemmene blir stående. Teksten kan bli sangtekst, eller en e-post. Opptil tjue minutter."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
			className: "block text-sm",
			children: ["Lydfil", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				type: "file",
				accept: "audio/*",
				className: "mt-1 block w-full text-sm",
				onChange: (event) => {
					const file = event.target.files?.[0] ?? null;
					setSource(file);
					setSourceName(file?.name ?? "");
					setError("");
				}
			})]
		}),
		takes.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-4",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm",
				children: "Eller et opptak i låten"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-2 flex flex-wrap gap-2",
				children: takes.map((take) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: sourceName === take.label ? "primary" : "quiet",
					onClick: () => {
						getAudio(take.id).then((blob) => {
							if (!blob) {
								setError("Fant ikke opptaket.");
								return;
							}
							setSource(blob);
							setSourceName(take.label);
							setError("");
						});
					},
					children: take.label
				}, take.id))
			})]
		}) : null,
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-3 text-sm text-muted",
			children: sourceName || "Ingen lyd valgt."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
			className: "mt-3",
			disabled: !source || Boolean(busy),
			onClick: () => void run(),
			children: busy || "Rens og skriv tekst"
		}),
		error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-3 text-sm text-signal",
			children: error
		}) : null,
		note ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-3 text-sm text-muted",
			children: note
		}) : null,
		listenUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("audio", {
			className: "mt-4 w-full",
			controls: true,
			src: listenUrl
		}) : null,
		listenBlob ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
			className: "mt-2",
			variant: "quiet",
			onClick: () => {
				const url = URL.createObjectURL(listenBlob);
				const link = document.createElement("a");
				link.href = url;
				link.download = `${song.title || "samtale"}-rent.wav`;
				link.click();
				URL.revokeObjectURL(url);
			},
			children: "Last ned ren lyd"
		}) : null,
		text || listenUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
			value: text,
			onChange: (event) => setText(event.target.value),
			rows: 10,
			"aria-label": "Tekst fra samtalen",
			placeholder: "Teksten kommer her.",
			className: "mt-4 w-full rounded-md border border-line px-4 py-3 text-sm leading-relaxed"
		}) : null,
		text ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-3 flex flex-wrap gap-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				onClick: () => {
					setLyrics(song.id, text);
					go("tekst");
				},
				children: "Bruk som sangtekst"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				variant: "quiet",
				onClick: () => void mail(),
				children: "Send på e-post"
			})]
		}) : null
	] });
}
function chordAt(song, position) {
	const count = keyInfo(song.keyName).chords.length;
	if (count === 0) return -1;
	const bar = 60 / Math.max(40, song.bpm) * 4;
	return Math.floor(Math.max(0, position) / bar) % count;
}
function ChordBand({ song, position, active }) {
	const chords = keyInfo(song.keyName).chords;
	const on = active ? chordAt(song, position) : -1;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "chord-band",
		"aria-label": "Grep",
		children: chords.map((chord, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: index === on ? "is-on" : void 0,
			children: chord.name
		}, `${chord.name}-${index}`))
	});
}
function LyricRead({ song, position, active }) {
	const current = (0, import_react.useRef)(null);
	const lines = song.lyrics.trim() ? lyricLines(song.lyrics) : [];
	const on = active && lines.length > 0 ? Math.round(lyricIndex(song, position)) : -1;
	(0, import_react.useEffect)(() => {
		current.current?.scrollIntoView({ block: "nearest" });
	}, [on]);
	if (lines.length === 0) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
		className: "lyric-read",
		"aria-live": "polite",
		children: lines.map((line, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
			ref: index === on ? current : void 0,
			className: index === on ? "lyric-line is-on" : "lyric-line",
			children: line
		}, `${index}-${line}`))
	});
}
var KINDS = [
	{
		id: "samtidig",
		label: "Samtidig",
		text: "Syng og spill i ett opptak"
	},
	{
		id: "stemme",
		label: "Bare stemme",
		text: "Mikrofonen nær munnen"
	},
	{
		id: "gitar",
		label: "Bare gitar",
		text: "Et spor du kan legge sang oppå"
	},
	{
		id: "piano",
		label: "Piano",
		text: "Eller et annet tangentinstrument"
	},
	{
		id: "kor",
		label: "Kor",
		text: "En stemme til, over eller under"
	},
	{
		id: "annet",
		label: "Annet",
		text: "Det instrumentet du har i hånda"
	}
];
var SECTION_NAMES = [
	"intro",
	"vers",
	"refreng",
	"bro",
	"outro"
];
function focusedTrack(song, focusId) {
	return song.tracks.find((track) => track.id === focusId) ?? song.tracks[0] ?? null;
}
function levelText(level, listening) {
	if (!listening) return "Trykk Test inngang, og snakk eller spill som du skal gjøre på opptaket.";
	return gainSentence(readGain(level));
}
function distanceLine(kind) {
	if (kind === "gitar") return "Gitar: 20–30 cm mot 12. bånd. I et ekko-rom, nærmere.";
	if (kind === "piano") return "Piano: ikke inni lokket. En halv meter unna, mot strengene.";
	return "Stemme: 15–25 cm, litt til siden for munnen.";
}
function JobPanel({ job, ...props }) {
	switch (job) {
		case "opptak": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RecordPanel, { ...props });
		case "monitor": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MonitorPanel, { ...props });
		case "tempo": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TempoPanel, { ...props });
		case "loop": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoopPanel, {
			song: props.song,
			snap: props.snap,
			engine: props.engine
		});
		case "trommer": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DrumPanel, { ...props });
		case "grep": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(KeyPanel, { ...props });
		case "tekst": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LyricsPanel, { ...props });
		case "sammen": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SammenPanel, { song: props.song });
		case "ut": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UtPanel, {
			song: props.song,
			engine: props.engine
		});
		case "koble": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(KoblePanel, { song: props.song });
		case "prov": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TryPanel, {
			song: props.song,
			focusId: props.focusId,
			setFocusId: props.setFocusId
		});
		case "ai": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdvisorPanel, {
			song: props.song,
			go: props.go
		});
		case "utstyr": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GearGuide, { go: props.go });
		case "rens": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CleanPanel, {
			song: props.song,
			go: props.go
		});
		case "lagai": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MakePanel, { song: props.song });
		case "deler": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionsPanel, { ...props });
		case "forsok": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TakesPanel, { ...props });
		case "klipp": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrimPanel, { ...props });
		case "balanse": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BalancePanel, { ...props });
		case "tone": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TonePanel, { ...props });
		case "jevn": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EvenPanel, { ...props });
		case "rom": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RoomPanel, { ...props });
		case "ekko": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EchoPanel, { ...props });
		case "sus": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HushPanel, { ...props });
		case "tvilling": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TwinPanel, { ...props });
		case "ab": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ComparePanel, { ...props });
		case "ferdig": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MasterPanel, { ...props });
		case "rad": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdvicePanel, { ...props });
		case "del": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SharePanel, { ...props });
		case "bilde": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BildePanel, { ...props });
		case "sending": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SendingPanel, { ...props });
		case "filmklipp": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FilmklippPanel, { ...props });
		case "filmlagre": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FilmLagrePanel, { ...props });
		default: return null;
	}
}
function RecordPanel({ song, engine, snap }) {
	const [kind, setKind] = (0, import_react.useState)("samtidig");
	const [saving, setSaving] = (0, import_react.useState)(false);
	const [localError, setLocalError] = (0, import_react.useState)(null);
	const [heard, setHeard] = (0, import_react.useState)(0);
	const [mic, setMic] = (0, import_react.useState)("");
	const trackRef = (0, import_react.useRef)(null);
	const ensureTrack = useStudio((state) => state.ensureTrack);
	const addTrack = useStudio((state) => state.addTrack);
	const addTake = useStudio((state) => state.addTake);
	const vocal = kind === "stemme" || kind === "kor" || kind === "samtidig";
	const live = snap.listening || snap.recording || snap.counting;
	(0, import_react.useEffect)(() => {
		if (live && snap.level > heard) setHeard(snap.level);
	}, [
		live,
		snap.level,
		heard
	]);
	async function start(asNew, count = true) {
		setLocalError(null);
		trackRef.current = asNew ? addTrack(song.id, kind) : ensureTrack(song.id, kind);
		await engine.current?.beginRecord(count);
	}
	async function finish() {
		setSaving(true);
		setLocalError(null);
		try {
			const blob = await engine.current?.endRecord();
			const trackId = trackRef.current;
			if (!blob || !trackId) throw new Error("Opptaket ble tomt. Prøv en gang til.");
			const meta = await engine.current.decodeTake(blob);
			const when = (/* @__PURE__ */ new Date()).toLocaleString("nb-NO");
			const note = [
				song.title || "Uten navn",
				when,
				KIND_LABEL[kind],
				mic.trim()
			].filter(Boolean).join(" · ");
			addTake(song.id, trackId, {
				id: crypto.randomUUID(),
				createdAt: Date.now(),
				note,
				...meta
			});
		} catch (err) {
			setLocalError(err instanceof Error ? err.message : "Kunne ikke lagre opptaket.");
		} finally {
			setSaving(false);
		}
	}
	const busy = snap.counting || snap.recording || saving;
	const read = readGain(live ? Math.max(heard, snap.level) : heard);
	const silent = snap.listening && heard < .02;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PanelHead, {
			title: "Ta opp",
			lede: "Test inngangen først. Hodetelefoner på, så høyttaleren ikke piper. Telefonen teller fire slag, så starter opptaket."
		}),
		!busy ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mb-5 grid grid-cols-2 gap-2",
			children: KINDS.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				"aria-pressed": kind === item.id,
				onClick: () => setKind(item.id),
				className: kind === item.id ? "min-h-11 rounded-md border border-lamp bg-surface-2 px-3 py-3 text-left" : "min-h-11 rounded-md border border-line bg-surface px-3 py-3 text-left",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "block text-sm font-medium",
					children: item.label
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "mt-1 block text-sm text-muted",
					children: item.text
				})]
			}, item.id))
		}) : null,
		!busy ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mb-4 space-y-3",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: snap.listening ? "quiet" : "primary",
					onClick: () => snap.listening ? engine.current?.stopListen() : void engine.current?.startListen(),
					children: snap.listening ? "Stopp testen" : "Test inngang"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Meter, { level: Math.max(heard, snap.listening ? snap.level : 0) }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm",
					children: gainSentence(read)
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted",
					children: distanceLine(kind)
				}),
				silent ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
					className: "space-y-1 text-sm text-muted",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Måleren står stille. Sjekk disse, i denne rekkefølgen:" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "1. Riktig mikrofon er valgt i telefonen." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "2. Kabel og adapter sitter i." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "3. Mikrofonen er på, ikke på standby. Kondensatormikrofon trenger 48 volt." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "4. Appen har fått lov til å bruke mikrofonen." })
					]
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex flex-wrap gap-2",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "ghost",
						onClick: () => setHeard(0),
						children: "Nullstill måleren"
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
					className: "block text-sm text-muted",
					htmlFor: "mic-note",
					children: "Mikrofon, hvis du vil huske den"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					id: "mic-note",
					value: mic,
					onChange: (event) => setMic(event.target.value),
					className: "w-full min-h-11 rounded-md border border-line px-3"
				})
			]
		}) : null,
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "flex flex-col items-center gap-4 py-4",
			children: snap.counting ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-display text-6xl tabular-nums text-lamp",
					children: snap.countLeft ?? 4
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-muted",
					children: "Gjør deg klar"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "quiet",
					onClick: () => engine.current?.cancelRecord(),
					children: "Avbryt"
				})
			] }) : snap.recording ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm font-medium text-signal",
					children: "Opptak pågår"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "flex size-28 items-center justify-center rounded-full bg-signal text-sm font-medium text-signal-ink",
					onClick: () => void finish(),
					children: "Stopp"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RecordClock, {})
			] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				className: "flex size-28 items-center justify-center rounded-full bg-signal text-sm font-medium text-signal-ink",
				onClick: () => void start(false),
				disabled: saving,
				children: "Ta opp"
			})
		}),
		(snap.recording || snap.counting) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-2",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Meter, { level: snap.level }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted",
					children: gainSentence(readGain(snap.level))
				}),
				vocal && snap.note ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "font-display text-2xl",
					children: [
						snap.note,
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-base text-muted",
							children: snap.hint
						})
					]
				}) : null
			]
		}),
		localError ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-3 text-sm text-signal",
			children: localError
		}) : null,
		song.lyrics.trim() && (snap.recording || snap.counting || snap.playing) ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-5",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Prompter, {
				compact: true,
				lines: lyricLines(song.lyrics),
				index: lyricIndex(song, snap.position)
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChordBand, {
				song,
				position: snap.position,
				active: snap.playing || snap.recording
			})]
		}) : null,
		!busy ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-4 flex flex-wrap gap-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				variant: "ghost",
				onClick: () => void start(true),
				children: "Legg som nytt spor"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				variant: "ghost",
				onClick: () => void start(false, false),
				children: "Ta opp uten telling"
			})]
		}) : null
	] });
}
function RecordClock() {
	const started = (0, import_react.useRef)(performance.now());
	const [seconds, setSeconds] = (0, import_react.useState)(0);
	(0, import_react.useEffect)(() => {
		const id = window.setInterval(() => setSeconds((performance.now() - started.current) / 1e3), 200);
		return () => window.clearInterval(id);
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "tabular-nums text-muted",
		children: formatTime(seconds)
	});
}
function MonitorPanel({ engine, snap }) {
	(0, import_react.useEffect)(() => () => engine.current?.stopListen(), [engine]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PanelHead, {
			title: "Sjekk mikrofon",
			lede: "Hodetelefoner på. Lyden går ikke ut i høyttaleren. La det sterkeste ligge mellom -12 og -6. Sjekk den ferdige lyden på en høyttaler etterpå. Hodetelefoner skjuler rommet."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
			variant: snap.listening ? "quiet" : "primary",
			onClick: () => snap.listening ? engine.current?.stopListen() : void engine.current?.startListen(),
			children: snap.listening ? "Slutt å lytte" : "Lytt til mikrofonen"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-5 space-y-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Meter, { level: snap.level }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted",
				children: levelText(snap.level, snap.listening)
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
			className: "mt-6 space-y-2 text-sm text-muted",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Piping kommer når mikrofonen hører høyttaleren. Skru av høyttaleren." }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Syng og spill så høyt som du skal gjøre på ordentlig." }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Rød stolpe er for sterkt. En stolpe som ikke rører seg, er feil inngang eller dempet mikrofon." })
			]
		})
	] });
}
function TempoPanel({ song }) {
	const setBpm = useStudio((state) => state.setBpm);
	const setClick = useStudio((state) => state.setClick);
	const taps = (0, import_react.useRef)([]);
	function tap() {
		const now = performance.now();
		taps.current = [...taps.current.filter((time) => now - time < 2200), now];
		if (taps.current.length < 2) return;
		const gaps = [];
		for (let i = 1; i < taps.current.length; i++) gaps.push(taps.current[i] - taps.current[i - 1]);
		const avg = gaps.reduce((sum, gap) => sum + gap, 0) / gaps.length;
		setBpm(song.id, Math.round(6e4 / avg));
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PanelHead, {
			title: "Tempo og klikk",
			lede: "Tempo er hvor fort låten går. Ikke hvor fort du kommer deg til hull fire. Klikket er noe å spille mot, sittende."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "font-display text-6xl tabular-nums",
			children: song.bpm
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mb-4 text-sm text-muted",
			children: "slag i minuttet"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Slider, {
			label: "Tempo",
			min: 60,
			max: 180,
			value: song.bpm,
			display: String(song.bpm),
			onChange: (value) => setBpm(song.id, value)
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-4 flex flex-wrap gap-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				variant: "quiet",
				onClick: tap,
				children: "Bank tempo"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				variant: song.click ? "primary" : "quiet",
				onClick: () => setClick(song.id, !song.click),
				"aria-pressed": song.click,
				children: song.click ? "Klikk er på" : "Klikk er av"
			})]
		})
	] });
}
function DrumPanel({ song }) {
	const setDrums = useStudio((state) => state.setDrums);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PanelHead, {
			title: "Trommer",
			lede: "Legg trommer etterpå bare hvis du spilte mot klikk, eller tempoet er jevnt. Uten klikk vil trommene dra fra opptaket."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Choices, {
			value: song.drums,
			onChange: (drums) => setDrums(song.id, drums),
			options: [
				{
					id: "ingen",
					label: "Ingen",
					text: "Bare det du spiller selv"
				},
				{
					id: "ro",
					label: "Ro",
					text: "Jevn og stille, fin til sang og gitar"
				},
				{
					id: "sprett",
					label: "Sprett",
					text: "Lettere på tå, mer fart"
				},
				{
					id: "ballade",
					label: "Ballade",
					text: "Store slag, god plass mellom"
				}
			]
		}),
		song.drums !== "ingen" && !song.click ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-3 text-sm text-muted",
			children: "Klikket er av. Skru det på før du tar opp, ellers passer ikke trommene."
		}) : null
	] });
}
function KeyPanel({ song, engine, snap }) {
	const setKey = useStudio((state) => state.setKey);
	const info = keyInfo(song.keyName);
	const [tab, setTab] = (0, import_react.useState)("akkorder");
	const [stringId, setStringId] = (0, import_react.useState)("A2");
	const [hearing, setHearing] = (0, import_react.useState)(null);
	const target = STRINGS.find((item) => item.id === stringId) ?? STRINGS[1];
	const cents = snap.listening && snap.freq ? stringCents(snap.freq, target.freq) : null;
	const near = snap.listening && snap.freq ? nearestString(snap.freq) : null;
	const inTune = cents !== null && Math.abs(cents) <= 8;
	const others = OPEN_CHORDS.filter((chord) => !info.chords.some((own) => own.name === chord.name));
	(0, import_react.useEffect)(() => () => {
		engine.current?.stopListen();
		engine.current?.stopChords();
		engine.current?.reference(null);
	}, [engine]);
	function hearString(id) {
		const next = STRINGS.find((item) => item.id === id);
		if (!next) return;
		setStringId(id);
		if (hearing === id) {
			engine.current?.reference(null);
			setHearing(null);
			return;
		}
		engine.current?.reference(next.freq);
		setHearing(id);
	}
	let tuneText = "Velg en streng. Spill den. Nålen skal ligge i midten.";
	if (snap.listening && cents === null) tuneText = "Jeg hører ingenting ennå. Plukk strengen.";
	else if (cents !== null && Math.abs(cents) > 60) tuneText = near && near.id !== target.id ? `Det er ikke denne. Nærmest er ${near.name}.` : "Det er ikke denne strengen.";
	else if (inTune) tuneText = "Der. Den stemmer.";
	else if (cents !== null && cents < 0) tuneText = "Litt slakk. Stram forsiktig.";
	else if (cents !== null) tuneText = "Litt stram. Slipp forsiktig.";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PanelHead, {
			title: "Akkorder og stemming",
			lede: "Spill grepa som en gitar, i låtens tempo. Stem strengene mot en tone, ikke mot hukommelsen."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mb-4 grid grid-cols-2 gap-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				"aria-pressed": tab === "akkorder",
				onClick: () => setTab("akkorder"),
				className: tab === "akkorder" ? "min-h-11 rounded-md border border-lamp bg-surface-2" : "min-h-11 rounded-md border border-line bg-surface",
				children: "Akkorder"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				"aria-pressed": tab === "stemmer",
				onClick: () => setTab("stemmer"),
				className: tab === "stemmer" ? "min-h-11 rounded-md border border-lamp bg-surface-2" : "min-h-11 rounded-md border border-line bg-surface",
				children: "Stemmer"
			})]
		}),
		tab === "akkorder" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mb-4 flex flex-wrap gap-2",
				children: KEYS.map((key) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					"aria-pressed": song.keyName === key.id,
					onClick: () => setKey(song.id, key.id),
					className: song.keyName === key.id ? "min-h-11 min-w-11 rounded-md border border-lamp bg-surface-2 px-3" : "min-h-11 min-w-11 rounded-md border border-line bg-surface px-3",
					children: key.id
				}, key.id))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid grid-cols-4 gap-2",
				children: info.chords.map((chord, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => {
						engine.current?.stopChords();
						engine.current?.strum(chord.freqs);
					},
					className: snap.chords && snap.chordIndex === index ? "min-h-16 rounded-md border border-lamp bg-surface-2 font-display text-2xl" : "min-h-16 rounded-md border border-line bg-surface font-display text-2xl",
					children: chord.name
				}, chord.name))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-3 text-sm text-muted",
				children: [
					"Ett grep per takt. ",
					song.bpm,
					" slag."
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				className: "mt-3 w-full",
				onClick: () => snap.chords ? engine.current?.stopChords() : engine.current?.loopChords(info.chords.map((chord) => chord.freqs), song.bpm),
				children: snap.chords ? "Stopp runden" : "Spill runden"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
				className: "mt-6 text-sm font-medium",
				children: "Andre grep"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-2 grid grid-cols-4 gap-2",
				children: others.map((chord) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => {
						engine.current?.stopChords();
						engine.current?.strum(chord.freqs);
					},
					className: "min-h-12 rounded-md border border-line bg-surface font-display text-lg",
					children: chord.name
				}, chord.name))
			})
		] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid grid-cols-6 gap-1.5",
				children: STRINGS.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					"aria-pressed": stringId === item.id,
					"aria-label": `${item.name}-streng${hearing === item.id ? ", referansetone på" : ""}`,
					onClick: () => hearString(item.id),
					className: stringId === item.id ? "flex min-h-16 flex-col items-center justify-center rounded-md border border-lamp bg-surface-2" : "flex min-h-16 flex-col items-center justify-center rounded-md border border-line bg-surface",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-display text-xl",
						children: item.name
					}), hearing === item.id || item.id === "E2" || item.id === "E4" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: `text-[10px] ${hearing === item.id ? "text-lamp" : "text-muted"}`,
						children: hearing === item.id ? "lyd" : item.id === "E2" ? "lav" : "lys"
					}) : null]
				}, item.id))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-sm text-muted",
				children: "Trykk en streng for å høre den. Trykk igjen for å slå den av."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative mt-5 h-3 rounded-full bg-surface",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute top-0 left-1/2 h-3 w-px bg-lamp" }), cents !== null ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: `absolute top-1/2 size-4 -translate-x-1/2 -translate-y-1/2 rounded-full ${inTune ? "bg-lamp" : "bg-signal"}`,
					style: { left: `${50 + Math.max(-50, Math.min(50, cents))}%` }
				}) : null]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-3 font-display text-4xl",
				children: [
					snap.listening ? snap.note ?? "…" : target.name,
					" ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-lg text-muted",
						children: cents === null ? "" : `${cents > 0 ? "+" : ""}${cents} cent`
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-sm text-muted",
				children: tuneText
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				className: "mt-4",
				variant: snap.listening ? "quiet" : "primary",
				onClick: () => snap.listening ? engine.current?.stopListen() : void engine.current?.startListen(),
				children: snap.listening ? "Slutt å lytte" : "Lytt til strengen"
			})
		] })
	] });
}
function LyricsPanel({ song, snap }) {
	const setLyrics = useStudio((state) => state.setLyrics);
	const moving = snap.playing || snap.recording;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PanelHead, {
			title: "Tekst",
			lede: "Skriv som du vil. Vers og refreng kan stå som overskrifter. Når lyden går, blir linjen som synges cyan. Grepene ligger i båndet under."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
			value: song.lyrics,
			onChange: (event) => setLyrics(song.id, event.target.value),
			rows: 8,
			"aria-label": "Tekst",
			className: "w-full rounded-md border border-line px-4 py-3 font-display text-xl leading-snug"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LyricRead, {
			song,
			position: snap.position,
			active: moving
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChordBand, {
			song,
			position: snap.position,
			active: moving
		})
	] });
}
function SectionsPanel({ song }) {
	const addSection = useStudio((state) => state.addSection);
	const updateSection = useStudio((state) => state.updateSection);
	const moveSection = useStudio((state) => state.moveSection);
	const removeSection = useStudio((state) => state.removeSection);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PanelHead, {
			title: "Delene i låten",
			lede: "Formen er kartet. Åtte takter er et vanlig vers. Du kan flytte delene opp og ned."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
			className: "space-y-3",
			children: song.sections.map((section, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
				className: "rounded-md border border-line bg-surface p-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
							"aria-label": `Del ${index + 1}`,
							value: section.name,
							onChange: (event) => updateSection(song.id, section.id, { name: event.target.value }),
							className: "min-h-11 rounded-full border border-line px-3",
							children: SECTION_NAMES.map((name) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: name,
								children: SECTION_LABEL[name]
							}, name))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-sm text-muted tabular-nums",
							children: [section.bars, " takter"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "quiet",
							onClick: () => updateSection(song.id, section.id, { bars: Math.max(1, section.bars - 1) }),
							children: "Færre"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "quiet",
							onClick: () => updateSection(song.id, section.id, { bars: Math.min(32, section.bars + 1) }),
							children: "Flere"
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-2 flex gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "ghost",
							"aria-label": "Flytt opp",
							onClick: () => moveSection(song.id, section.id, -1),
							disabled: index === 0,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUp, { className: "size-4" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "ghost",
							"aria-label": "Flytt ned",
							onClick: () => moveSection(song.id, section.id, 1),
							disabled: index === song.sections.length - 1,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowDown, { className: "size-4" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "danger",
							onClick: () => removeSection(song.id, section.id),
							children: "Fjern"
						})
					]
				})]
			}, section.id))
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-4 flex flex-wrap gap-2",
			children: SECTION_NAMES.map((name) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				variant: "quiet",
				onClick: () => addSection(song.id, name),
				children: ["Legg til ", SECTION_LABEL[name].toLowerCase()]
			}, name))
		})
	] });
}
function TakesPanel({ song }) {
	const useTake = useStudio((state) => state.useTake);
	const removeTake = useStudio((state) => state.removeTake);
	if (song.tracks.length === 0) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PanelHead, {
		title: "Velg forsøk",
		lede: "Når du har tatt opp mer enn én gang, velger du hvilken som skal være med."
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "text-muted",
		children: "Ingen spor ennå."
	})] });
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PanelHead, {
		title: "Velg forsøk",
		lede: "Et forsøk er ett opptak. Den som er merket, er den som høres. De andre blir liggende."
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "space-y-5",
		children: song.tracks.map((track) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
				className: "mb-2 text-lg",
				children: track.name
			}),
			track.takes.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted",
				children: "Ingen opptak."
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "space-y-2",
				children: track.takes.map((take, index) => {
					const on = take.id === track.activeTakeId;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "rounded-md border border-line bg-surface p-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mb-2 flex items-center justify-between gap-2 text-sm",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Forsøk ", index + 1] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "tabular-nums text-muted",
									children: formatTime(take.duration)
								})]
							}),
							take.note ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mb-2 text-sm text-muted",
								children: take.note
							}) : null,
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wave, { peaks: take.peaks }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-3 flex gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									variant: on ? "primary" : "quiet",
									onClick: () => useTake(song.id, track.id, take.id),
									"aria-pressed": on,
									children: on ? "Brukes nå" : "Bruk denne"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									variant: "danger",
									"aria-label": "Slett forsøk",
									onClick: () => removeTake(song.id, track.id, take.id),
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "size-4" })
								})]
							})
						]
					}, take.id);
				})
			})
		] }, track.id))
	})] });
}
function TrimPanel({ song, focusId, setFocusId }) {
	const patchTrack = useStudio((state) => state.patchTrack);
	const track = focusedTrack(song, focusId);
	const take = track ? activeTake(track) : null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PanelHead, {
			title: "Klipp",
			lede: "Kutt stillhet i endene. Fade inn og fade ut gjør starten og slutten myk."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrackChips, {
			song,
			trackId: track?.id ?? null,
			onPick: setFocusId
		}),
		track && take ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wave, { peaks: take.peaks }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Slider, {
					label: "Kutt starten",
					min: 0,
					max: Math.max(0, take.duration - track.trimEnd - .1),
					step: .1,
					value: track.trimStart,
					display: formatTime(track.trimStart),
					onChange: (value) => patchTrack(song.id, track.id, { trimStart: value })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Slider, {
					label: "Kutt slutten",
					min: 0,
					max: Math.max(0, take.duration - track.trimStart - .1),
					step: .1,
					value: track.trimEnd,
					display: formatTime(track.trimEnd),
					onChange: (value) => patchTrack(song.id, track.id, { trimEnd: value })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Slider, {
					label: "Fade inn",
					min: 0,
					max: Math.max(0, Math.min(4, (take.duration - track.trimStart - track.trimEnd) / 2)),
					step: .1,
					value: track.fadeIn ?? 0,
					display: formatTime(track.fadeIn ?? 0),
					onChange: (value) => patchTrack(song.id, track.id, { fadeIn: value })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Slider, {
					label: "Fade ut",
					min: 0,
					max: Math.max(0, Math.min(4, (take.duration - track.trimStart - track.trimEnd) / 2)),
					step: .1,
					value: track.fadeOut ?? 0,
					display: formatTime(track.fadeOut ?? 0),
					onChange: (value) => patchTrack(song.id, track.id, { fadeOut: value })
				})
			]
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-muted",
			children: "Dette sporet har ikke et opptak å klippe."
		})
	] });
}
function BalancePanel({ song }) {
	const patchTrack = useStudio((state) => state.patchTrack);
	const removeTrack = useStudio((state) => state.removeTrack);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PanelHead, {
			title: "Balanse",
			lede: "Stemmen skal som regel sitte foran gitaren. Hysj skrur et spor av. Bare denne hører du alene."
		}),
		song.tracks.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-muted",
			children: "Ingen spor ennå."
		}) : null,
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "space-y-4",
			children: song.tracks.map((track) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
				className: "rounded-md border border-line bg-surface p-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mb-1 flex items-center justify-between gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-medium",
							children: track.name
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-sm text-muted",
							children: KIND_LABEL[track.kind]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Slider, {
						label: "Styrke",
						min: 0,
						max: 150,
						value: Math.round(track.volume * 100),
						display: String(Math.round(track.volume * 100)),
						onChange: (value) => patchTrack(song.id, track.id, { volume: value / 100 })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "quiet",
								onClick: () => {
									const take = activeTake(track);
									if (!take || take.peak < .01) return;
									const volume = Math.min(1.5, Math.max(.05, .5 / take.peak));
									patchTrack(song.id, track.id, { volume });
								},
								children: "Løft til -6"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: track.muted ? "primary" : "quiet",
								"aria-pressed": track.muted,
								onClick: () => patchTrack(song.id, track.id, { muted: !track.muted }),
								children: track.muted ? "Er stille" : "Hysj"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: track.solo ? "primary" : "quiet",
								"aria-pressed": track.solo,
								onClick: () => patchTrack(song.id, track.id, { solo: !track.solo }),
								children: "Bare denne"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "danger",
								onClick: () => removeTrack(song.id, track.id),
								children: "Slett spor"
							})
						]
					})
				]
			}, track.id))
		})
	] });
}
function TonePanel({ song, focusId, setFocusId }) {
	const patchTrack = useStudio((state) => state.patchTrack);
	const track = focusedTrack(song, focusId);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PanelHead, {
			title: "Tone",
			lede: "Dette er klang, ikke volum. Varm er mørkere. Klar løfter stemmen. Radio er den som skjærer gjennom."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrackChips, {
			song,
			trackId: track?.id ?? null,
			onPick: setFocusId
		}),
		track ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Choices, {
			value: track.tone,
			onChange: (tone) => patchTrack(song.id, track.id, { tone }),
			options: [
				{
					id: "rett",
					label: "Rett",
					text: "Slik mikrofonen hørte det"
				},
				{
					id: "varm",
					label: "Varm",
					text: "Mer kropp, mindre skarphet"
				},
				{
					id: "klar",
					label: "Klar",
					text: "Ordene blir lettere å høre"
				},
				{
					id: "radio",
					label: "Radio",
					text: "Tett og tydelig, litt mer push"
				}
			]
		}) : null
	] });
}
function EvenPanel({ song, focusId, setFocusId }) {
	const patchTrack = useStudio((state) => state.patchTrack);
	const track = focusedTrack(song, focusId);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PanelHead, {
			title: "Jevn lyd",
			lede: "Hvisking og roping kommer nærmere hverandre. Mye jevning kan høres klemt ut. Litt er ofte nok."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrackChips, {
			song,
			trackId: track?.id ?? null,
			onPick: setFocusId
		}),
		track ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Slider, {
			label: "Hvor jevnt",
			min: 0,
			max: 100,
			value: Math.round(track.even * 100),
			display: Math.round(track.even * 100) < 25 ? "lite" : Math.round(track.even * 100) > 70 ? "mye" : "passe",
			onChange: (value) => patchTrack(song.id, track.id, { even: value / 100 })
		}) : null
	] });
}
function RoomPanel({ song, focusId, setFocusId }) {
	const patchTrack = useStudio((state) => state.patchTrack);
	const track = focusedTrack(song, focusId);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PanelHead, {
			title: "Romklang",
			lede: "Tale til YouTube skal være tørr og nær. Sang tåler mer. For mye rom er når ordene henger igjen etter at du stopper."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrackChips, {
			song,
			trackId: track?.id ?? null,
			onPick: setFocusId
		}),
		track ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Choices, {
			value: track.room,
			onChange: (room) => patchTrack(song.id, track.id, { room }),
			options: [
				{
					id: "tort",
					label: "Tørt",
					text: "Ingen ekstra rom"
				},
				{
					id: "stue",
					label: "Stue",
					text: "Litt luft rundt stemmen"
				},
				{
					id: "scene",
					label: "Scene",
					text: "Som et lite lokale"
				},
				{
					id: "kirke",
					label: "Kirke",
					text: "Langt og stort"
				}
			]
		}) : null
	] });
}
function EchoPanel({ song, focusId, setFocusId }) {
	const patchTrack = useStudio((state) => state.patchTrack);
	const track = focusedTrack(song, focusId);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PanelHead, {
			title: "Ekko",
			lede: "Et kort ekko svarer med en gang. Syng-med følger tempoet, som en stemme et lite stykke bak."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrackChips, {
			song,
			trackId: track?.id ?? null,
			onPick: setFocusId
		}),
		track ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Choices, {
			value: track.echo,
			onChange: (echo) => patchTrack(song.id, track.id, { echo }),
			options: [
				{
					id: "av",
					label: "Av",
					text: "Ingen ekko"
				},
				{
					id: "kort",
					label: "Kort",
					text: "Et raskt svar"
				},
				{
					id: "syng",
					label: "Syng-med",
					text: "Følger slagene i låten"
				}
			]
		}) : null
	] });
}
function HushPanel({ song, focusId, setFocusId }) {
	const patchTrack = useStudio((state) => state.patchTrack);
	const track = focusedTrack(song, focusId);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PanelHead, {
			title: "Sus og romling",
			lede: "Tar ned brum fra rommet og smålyder mellom setningene. For mye spiser av gitaren og pusten."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrackChips, {
			song,
			trackId: track?.id ?? null,
			onPick: setFocusId
		}),
		track ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Slider, {
			label: "Hvor mye som dempes",
			min: 0,
			max: 100,
			value: Math.round(track.hush * 100),
			display: String(Math.round(track.hush * 100)),
			onChange: (value) => patchTrack(song.id, track.id, { hush: value / 100 })
		}) : null
	] });
}
function TwinPanel({ song, focusId, setFocusId }) {
	const patchTrack = useStudio((state) => state.patchTrack);
	const track = focusedTrack(song, focusId);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PanelHead, {
			title: "Tvillingstemme",
			lede: "Ikke automatisk rensing av toner. En myk kopi like ved siden av, så én stemme høres fyldigere ut. Ekte kor tar du opp selv."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrackChips, {
			song,
			trackId: track?.id ?? null,
			onPick: setFocusId
		}),
		track ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Slider, {
			label: "Hvor tydelig tvillingen er",
			min: 0,
			max: 100,
			value: Math.round(track.twin * 100),
			display: String(Math.round(track.twin * 100)),
			onChange: (value) => patchTrack(song.id, track.id, { twin: value / 100 })
		}) : null
	] });
}
function ComparePanel({ song }) {
	const setCompareDry = useStudio((state) => state.setCompareDry);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PanelHead, {
		title: "Før og etter",
		lede: "Samme opptak. Før er uten klang, jevning og ferdig lyd. Etter er slik produsenten har satt det. Balanse og trommer blir."
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Choices, {
		value: song.compareDry ? "for" : "etter",
		onChange: (value) => setCompareDry(song.id, value === "for"),
		options: [{
			id: "etter",
			label: "Etter",
			text: "Med tone, rom, jevning og ferdig lyd"
		}, {
			id: "for",
			label: "Før",
			text: "Rått opptak, bare styrke"
		}]
	})] });
}
function MasterPanel({ song }) {
	const setMaster = useStudio((state) => state.setMaster);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PanelHead, {
		title: "Ferdig lyd",
		lede: "Et lett løft: litt bunn vekk, litt jevnere topper. Det redder ikke et dårlig opptak. Tung kompresjon, støyfjerning og romklang hører ikke hjemme her."
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Choices, {
		value: song.master,
		onChange: (master) => setMaster(song.id, master),
		options: [
			{
				id: "hjemme",
				label: "Hjemme",
				text: "Nær og ærlig, lite pynt"
			},
			{
				id: "radio",
				label: "Radio",
				text: "Tydeligere og mer samlet"
			},
			{
				id: "myk",
				label: "Myk",
				text: "Varmere, mindre skarp"
			}
		]
	})] });
}
function AdvicePanel({ song, go }) {
	const notes = producerAdvice(song);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PanelHead, {
		title: "Produsentens råd",
		lede: "Ikke en fasit. Bare det jeg hadde sagt hvis jeg satt ved siden av deg."
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
		className: "space-y-3",
		children: notes.map((note) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
			type: "button",
			onClick: () => go(note.job),
			className: "w-full rounded-md border border-line bg-surface px-4 py-3 text-left",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "block font-medium",
				children: note.title
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "mt-1 block text-sm text-muted",
				children: note.text
			})]
		}) }, note.id))
	})] });
}
function SharePanel({ song, engine }) {
	const [busy, setBusy] = (0, import_react.useState)(false);
	const [message, setMessage] = (0, import_react.useState)(null);
	const { formats, id, setId, format } = useSaveFormats("audio");
	async function render() {
		const engineRef = engine.current;
		if (!engineRef) return null;
		return engineRef.renderBuffer(song);
	}
	async function saveWav() {
		setBusy(true);
		setMessage(null);
		try {
			const buffer = await render();
			if (!buffer) return;
			const wav = audioFormats().find((item) => item.id === "wav");
			if (!wav) return;
			downloadBlob(await encodeAudio(buffer, wav), `${safeName(song.title)}.wav`);
			setMessage("WAV, urørt. Denne er til å jobbe videre med.");
		} catch (err) {
			setMessage(err instanceof Error ? err.message : "Kunne ikke lage WAV.");
		} finally {
			setBusy(false);
		}
	}
	async function saveYoutube() {
		setBusy(true);
		setMessage(null);
		try {
			const buffer = await render();
			if (!buffer) return;
			const shaped = shapeForYoutube(buffer);
			const mp3 = audioFormats().find((item) => item.id === "mp3");
			if (!mp3) return;
			downloadBlob(await encodeAudio(shaped.buffer, mp3), `${safeName(song.title)}-youtube.mp3`);
			setMessage(shaped.note);
		} catch (err) {
			setMessage(err instanceof Error ? err.message : "Kunne ikke lage MP3.");
		} finally {
			setBusy(false);
		}
	}
	async function makeFile() {
		const engineRef = engine.current;
		if (!engineRef || !format) return null;
		setBusy(true);
		setMessage(null);
		try {
			const blob = await encodeAudio(await engineRef.renderBuffer(song), format);
			return new File([blob], `${safeName(song.title)}.${format.ext}`, { type: blob.type || format.mime });
		} catch (err) {
			setMessage(err instanceof Error ? err.message : "Kunne ikke lage lydfilen.");
			return null;
		} finally {
			setBusy(false);
		}
	}
	async function download() {
		const file = await makeFile();
		if (!file) return;
		downloadBlob(file, file.name);
		setMessage(`Lydfilen er lastet ned som ${format?.label ?? "fil"}. Uten loudness-justering.`);
	}
	async function share() {
		const file = await makeFile();
		if (!file) return;
		const nav = navigator;
		if (nav.share && nav.canShare?.({ files: [file] })) {
			await nav.share({
				files: [file],
				title: song.title
			});
			return;
		}
		downloadBlob(file, file.name);
		setMessage("Deling fra nettleseren finnes ikke her. Filen ble lastet ned i stedet.");
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PanelHead, {
			title: "Lagre og del",
			lede: "WAV er arbeidsfilen, urørt. YouTube-MP3 løftes mot omtrent -14 LUFS, og toppen holdes under -1. MP3 er 320 kbps."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-wrap gap-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				onClick: () => void saveWav(),
				disabled: busy,
				children: busy ? "Gjør klar…" : "Lagre WAV"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				variant: "quiet",
				onClick: () => void saveYoutube(),
				disabled: busy,
				children: "Lagre for YouTube"
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-6 text-sm text-muted",
			children: "Andre formater, uten loudness-justering. M4A vises hvis nettleseren kan skrive den."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-3",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormatPick, {
				formats,
				value: id,
				onChange: setId
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-4 flex flex-wrap gap-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				variant: "quiet",
				onClick: () => void download(),
				disabled: busy || !format,
				children: busy ? "Gjør klar…" : `Last ned ${format?.label ?? "lyd"}`
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				variant: "ghost",
				onClick: () => void share(),
				disabled: busy || !format,
				children: "Del"
			})]
		}),
		message ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-4 text-sm text-muted",
			children: message
		}) : null
	] });
}
function safeName(title) {
	return title.replace(/[^\p{L}\p{N}\-_ ]/gu, "").trim() || "lat";
}
//#endregion
export { JobPanel };
