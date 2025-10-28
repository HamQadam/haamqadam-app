export const userModes = [
    { id: "chill", category: "energy", emoji: "😎", label: "Chill", color: "text-emerald-400" },
    { id: "focused", category: "energy", emoji: "🎯", label: "Focused", color: "text-blue-400" },
    { id: "happy", category: "emotion", emoji: "😄", label: "Happy", color: "text-yellow-400" },
    { id: "sad", category: "emotion", emoji: "😢", label: "Sad", color: "text-sky-400" },
    { id: "angry", category: "emotion", emoji: "😡", label: "Angry", color: "text-red-500" },
    { id: "inspired", category: "creative", emoji: "💡", label: "Inspired", color: "text-amber-300" },
    { id: "dreamy", category: "creative", emoji: "🌙", label: "Dreamy", color: "text-indigo-400" },
    { id: "party", category: "social", emoji: "🥳", label: "Party", color: "text-pink-400" },
    { id: "offline", category: "social", emoji: "📴", label: "Offline", color: "text-gray-400" },
    { id: "zen", category: "vibe", emoji: "🍃", label: "Zen", color: "text-lime-400" },
    { id: "chaos", category: "vibe", emoji: "🌪️", label: "Chaos", color: "text-purple-500" },
    { id: "cosmic", category: "vibe", emoji: "🪐", label: "Cosmic", color: "text-cyan-400" },
] as const;

export type userModeTypes = typeof userModes[number]['id'];
