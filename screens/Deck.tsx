import { useCallback, useState } from 'react';
import { StyleSheet, ScrollView, RefreshControl } from 'react-native';
import { useFocusEffect, useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { useTranslation } from 'react-i18next';

import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';

import Answer from '@/components/Answer';
import Question from '@/components/Question';

import { DECK_MAP, DeckId } from '@/storage/decks';
import { useLanguage } from '@/contexts/LanguageContext';

type DeckRouteParams = {
	deckId: DeckId;
	dailyCard?: { description: string; fileName: string };
};

export default function DeckScreen() {
	const { t } = useTranslation();
	const route = useRoute<RouteProp<Record<string, DeckRouteParams>, string>>();
	const navigation = useNavigation();
	const { language } = useLanguage();

	const deckId = route.params?.deckId;
	const deck = DECK_MAP[deckId];

	const [answer, setAnswer] = useState({ description: '', fileName: '' });
	const [refreshing, setRefreshing] = useState(false);

	const onRefresh = () => {
		setRefreshing(true);
		setTimeout(() => {
			setAnswer({ description: '', fileName: '' });
			setRefreshing(false);
		}, 1000);
	};

	useFocusEffect(
		useCallback(() => {
			const dailyCard = route.params?.dailyCard;
			if (dailyCard) {
				setAnswer({ description: dailyCard.description, fileName: dailyCard.fileName });
				navigation.setParams({ dailyCard: undefined } as never);
			}
		}, [route.params, navigation])
	);

	return (
		<ScrollView
			style={styles.scrollView}
			refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
		>
			{!answer.fileName ? (
				<>
					<ThemedView style={styles.titleContainer}>
						<ThemedText type='title'>{t(deck.titleKey)}</ThemedText>
					</ThemedView>

					{deck.descriptionKey && (
						<ThemedView style={styles.stepContainer}>
							<ThemedText>{t(deck.descriptionKey)}</ThemedText>
						</ThemedView>
					)}

					<Question deckId={deckId} setAnswer={setAnswer} language={language} />
				</>
			) : (
				<Answer answer={answer} />
			)}
		</ScrollView>
	);
}

const styles = StyleSheet.create({
	titleContainer: {
		flexDirection: 'row',
		alignItems: 'center',
		justifyContent: 'center',
		gap: 8,
		paddingTop: 30,
	},
	stepContainer: {
		gap: 8,
		marginBottom: 8,
		padding: 10,
	},
	scrollView: {
		paddingTop: 0,
	},
});
