import { DECKS, DeckId, describeFile, pickRandomFileName } from '@/storage/decks';

export type { DeckId };

export type DailyCard = {
	deck: DeckId;
	fileName: string;
};

export function pickDailyCard(): DailyCard {
	const deck = DECKS[Math.floor(Math.random() * DECKS.length)].id;
	const fileName = pickRandomFileName(deck);
	return { deck, fileName };
}

export function describeCard(card: DailyCard, language: string): string {
	return describeFile(card.deck, card.fileName, language);
}
