import { Difficulty } from '../types';

const easyPassages = [
  "The sun set over the hill. Birds sang in the trees. A dog ran down the path. The air was warm and still. It was a good day to sit and rest.",
  "She put the cup on the desk. The tea was hot and fresh. Rain fell on the roof. The room was dim and calm. A clock on the wall ticked on.",
  "The cat sat by the door and watched the fish swim in the tank. It was a quiet day. The wind blew through the open gap. Leaves fell to the ground.",
  "He ran to the store to get milk and bread. The sun was bright. Cars drove by on the road. A bird sat on the fence. He walked back home with a full bag.",
  "The boat moved through the still lake. The sky was blue and clear. Fish jumped out of the dark cold depths. Trees stood tall on the far shore.",
];

const mediumPassages = [
  "The ancient library contained thousands of dusty volumes, each holding secrets from centuries past. Scholars traveled from distant lands to study the fragile manuscripts, carefully turning yellowed pages beneath soft lamplight while taking meticulous notes.",
  "Programming requires both logical thinking and creative problem solving. The best developers understand that elegant code is not just functional but readable. They write software that other humans can maintain and extend with confidence.",
  "The thunderstorm rolled across the valley with tremendous force, lighting up the mountain ridges with brilliant flashes. Farmers hurried to secure their livestock while children pressed their faces against foggy windowpanes, counting the seconds between thunder and lightning.",
  "Jazz musicians have a unique ability to communicate through improvisation, responding to each other in real time without rehearsal. The saxophone player begins a phrase and the pianist answers, creating something entirely new in the space between notes.",
  "The research laboratory buzzed with activity as scientists prepared for the critical experiment. Precision instruments were calibrated, safety protocols reviewed, and data collection systems activated. Everyone understood that months of preparation led to this singular moment.",
];

const hardPassages = [
  "Quantum entanglement — a phenomenon Einstein skeptically dubbed \"spooky action at a distance\" — occurs when particles become correlated such that the quantum state of each particle cannot be described independently; measuring one instantaneously constrains the other, regardless of the spatial separation between them.",
  "The archaeological excavation at Göbekli Tepe fundamentally challenged prevailing theories about Neolithic civilization: its 11,600-year-old megalithic structures, featuring intricate T-shaped pillars adorned with zoomorphic reliefs, predate agriculture — suggesting that complex ritualistic behavior preceded (and perhaps catalyzed) the development of farming.",
  "Implementing a distributed consensus algorithm like Raft requires handling edge cases meticulously: split-brain scenarios, log compaction, membership changes, and Byzantine fault tolerance must all be addressed. Each node maintains a replicated state machine, and leader election employs randomized timeouts to prevent perpetual tie-breaking cycles.",
  "The phenomenological reduction — Husserl's epoché — demands that philosophers \"bracket\" their natural attitude toward the world, suspending presuppositions about objects' existence to investigate pure consciousness. This transcendental method reveals intentionality: consciousness is always consciousness-of-something; it constitutively structures experience through noetic-noematic correlations.",
  "Polyglot persistence architectures leverage heterogeneous databases — e.g., PostgreSQL for transactions, Redis for caching, Elasticsearch for full-text search, and Neo4j for graph traversals — each optimized for specific access patterns. The trade-off: operational complexity increases quadratically, requiring sophisticated orchestration layers, schema migration tooling, and cross-datastore consistency guarantees.",
];

const passageMap: Record<Difficulty, string[]> = {
  easy: easyPassages,
  medium: mediumPassages,
  hard: hardPassages,
};

export function getRandomPassage(difficulty: Difficulty): string {
  const passages = passageMap[difficulty];
  return passages[Math.floor(Math.random() * passages.length)];
}
