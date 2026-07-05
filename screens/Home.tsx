import { StyleSheet, ScrollView, TouchableNativeFeedback, View, useWindowDimensions } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useTranslation } from 'react-i18next';

import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';

import { DECKS } from '@/storage/decks';

type Tile = {
	// route name to navigate to
	route: string;
	// i18n key for the label
	labelKey: string;
	// params passed to the route (deck screens need their deckId)
	params?: Record<string, unknown>;
};

export default function HomeScreen() {
	const { t } = useTranslation();
	const navigation = useNavigation<{ navigate: (route: string, params?: object) => void }>();

	const { width } = useWindowDimensions();
	const gap = 16;
	const horizontalPadding = 16;
	const tileSize = (width - horizontalPadding * 2 - gap) / 2;

	const tiles: Tile[] = [
		...DECKS.map((deck) => ({
			route: deck.id,
			labelKey: deck.titleKey,
			params: { deckId: deck.id },
		})),
		{ route: 'Settings', labelKey: 'Settings' },
	];

	return (
		<ScrollView contentContainerStyle={styles.content}>
			<View style={[styles.grid, { gap }]}>
				{tiles.map((tile) => (
					<View key={tile.route} style={[styles.tileWrapper, { width: tileSize, height: tileSize }]}>
						<TouchableNativeFeedback onPress={() => navigation.navigate(tile.route, tile.params)}>
							<ThemedView style={styles.tile}>
								<ThemedText style={styles.tileLabel}>
									{t(tile.labelKey)}
								</ThemedText>
							</ThemedView>
						</TouchableNativeFeedback>
					</View>
				))}
			</View>
		</ScrollView>
	);
}

const styles = StyleSheet.create({
	content: {
		flexGrow: 1,
		justifyContent: 'center',
		paddingHorizontal: 16,
		paddingVertical: 32,
	},
	grid: {
		flexDirection: 'row',
		flexWrap: 'wrap',
		justifyContent: 'space-between',
	},
	tileWrapper: {
		borderRadius: 16,
		overflow: 'hidden',
		elevation: 4,
		shadowColor: '#000',
		shadowOffset: { width: 0, height: 2 },
		shadowOpacity: 0.25,
		shadowRadius: 4,
	},
	tile: {
		flex: 1,
		borderWidth: 1,
		borderColor: '#ccc',
		borderRadius: 16,
		alignItems: 'center',
		justifyContent: 'center',
		padding: 12,
	},
	tileLabel: {
		textAlign: 'center',
		fontSize: 22,
	},
});
