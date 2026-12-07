import Fulcrum from '@/storage/fulcrum/fulcrum.json';
import InternalCompass from '@/storage/internalCompass/internalCompass.json';
import HarmonyOfSoul from '@/storage/harmonyOfSoul/harmonyOfSoul.json';
import { cardsPaths } from '@/storage/cards_paths';

export type DeckId = 'internalCompass' | 'fulcrum' | 'harmonyOfSoul' | 'innerResource' | 'artWays';

export type Deck = {
	id: DeckId;
	// i18n key resolving to the deck's display name
	titleKey: string;
	// i18n key for the intro paragraph, or null if the deck has none
	descriptionKey: string | null;
	// per-card descriptions keyed by fileName then language, or null if the deck has no texts
	json: Record<string, Record<string, string>> | null;
};

export const DECKS: Deck[] = [
	{
		id: 'internalCompass',
		titleKey: 'Internal compass',
		descriptionKey: 'Internal compass description',
		json: InternalCompass as Record<string, Record<string, string>>,
	},
	{
		id: 'fulcrum',
		titleKey: 'Fulcrum',
		descriptionKey: 'Fulcrum description',
		json: Fulcrum as Record<string, Record<string, string>>,
	},
	{
		id: 'harmonyOfSoul',
		titleKey: 'Harmony of soul',
		descriptionKey: null,
		json: HarmonyOfSoul as Record<string, Record<string, string>>,
	},
	{
		id: 'innerResource',
		titleKey: 'Inner resource',
		descriptionKey: null,
		json: null,
	},
	{
		id: 'artWays',
		titleKey: 'Art ways',
		descriptionKey: null,
		json: null,
	},
];

export const DECK_MAP: Record<DeckId, Deck> = DECKS.reduce((acc, deck) => {
	acc[deck.id] = deck;
	return acc;
}, {} as Record<DeckId, Deck>);

// All card file names bundled for a deck, derived from the image registry so we
// never hard-code counts or extensions (innerResource mixes .png and .jpg).
export function deckFileNames(id: DeckId): string[] {
	return Object.keys(cardsPaths).filter((name) => name.startsWith(`${id}_`));
}

export function pickRandomFileName(id: DeckId): string {
	const files = deckFileNames(id);
	return files[Math.floor(Math.random() * files.length)];
}

export function describeFile(id: DeckId, fileName: string, language: string): string {
	const json = DECK_MAP[id].json;
	if (!json) return '';
	return json[fileName]?.[language] ?? '';
}
