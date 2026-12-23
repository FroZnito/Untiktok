import { createFakeTiktok, type FakeOptions } from '../dev/fakeTiktok';
import { CleanEngine, defaultPacing, type Pacing, type RunMode, type RunPlan } from '../src/core/engine';
import { defaultFilter, defaultOptions, makeDecider, type CleanOptions, type ItemFilter } from '../src/core/filters';
import type { Action, Category, Decision, Item, Source } from '../src/core/types';
import { AbortedError } from '../src/core/util';
import { connect, type BridgeDeps } from '../src/platform/tiktok';

export const tick = (ms = 0) => new Promise(r => setTimeout(r, ms));

/** Instant sleep that still honours abort signals, and remembers what was asked. */
export function makeSleep() {
  const calls: number[] = [];
  const sleep = (ms: number, signal?: AbortSignal) => {
    calls.push(ms);
    return signal?.aborted ? Promise.reject(new AbortedError()) : Promise.resolve();
  };
  return { sleep, calls };
}

export const page = (user: unknown = null) => ({
  getElementById: () => ({ textContent: JSON.stringify({ __DEFAULT_SCOPE__: { 'webapp.app-context': { user } } }) }) as unknown as HTMLElement,
});

export async function setup(over: FakeOptions = {}, pacing: Partial<Pacing> = {}, deps: BridgeDeps = {}) {
  const fake = createFakeTiktok({ size: 70, ...over });
  const root: Record<string, unknown> = {};
  fake.installInto(root);
  const { sleep, calls } = makeSleep();
  const bridge = (await connect(new AbortController().signal, () => {}, { root, doc: page(), sleep, ...deps }))!;
  const logs: string[] = [];
  const matched: { item: Item; action: Action }[] = [];
  const takenBack: Item[] = [];
  const results: { item: Item; decision: Decision; outcome: string; error?: string }[] = [];
  const engine = new CleanEngine(bridge, { ...defaultPacing(), cooldownEvery: 0, ...pacing }, {
    log: (level, key) => logs.push(`${level}:${key}`),
    stats: () => {},
    match: (item, action) => matched.push({ item, action }),
    result: (item, decision, outcome, error) => results.push({ item, decision, outcome, error }),
    takenBack: item => void takenBack.push(item),
  }, { sleep, random: () => 0.5 });
  return { fake, bridge, engine, logs, matched, results, takenBack, sleeps: calls };
}

export const src = (category: Category): Source => ({ id: category, category, name: null });

export const plan = (mode: RunMode, sources: (Category | Source)[], filter: Partial<ItemFilter> = {}, options: Partial<CleanOptions> = {}): RunPlan => ({
  mode, sources: sources.map(s => (typeof s === 'string' ? src(s) : s)),
  decide: makeDecider({ ...defaultFilter(), ...filter }, { ...defaultOptions(), ...options }, sources.map(s => (typeof s === 'string' ? s : s.category))),
});

export const item = (n: number, over: Partial<Item> = {}): Item => ({
  key: `reposts:${n}`, source: 'reposts', category: 'reposts', id: String(n), kind: 'video', title: '', text: 'salut', createdAt: Date.UTC(2026, 0, 1) + n,
  author: { id: '1', name: 'Léa', username: 'lea', avatar: null, verified: false }, link: null, cover: null, media: null, videoId: String(n), rank: n,
  relation: null, mine: true, unavailable: false, ref: {}, ...over,
});
