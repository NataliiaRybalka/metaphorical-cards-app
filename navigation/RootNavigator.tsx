import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useTranslation } from 'react-i18next';

import HomeScreen from '@/screens/Home';
import DeckScreen from '@/screens/Deck';
import SettingsScreen from '@/screens/Settings';
import NotFoundScreen from '@/screens/NotFound';

import { DECKS } from '@/storage/decks';

const Stack = createNativeStackNavigator();

export default function RootNavigator() {
	const { t } = useTranslation();

	return (
		<Stack.Navigator>
			<Stack.Screen name='Home' component={HomeScreen} options={{ headerShown: false }} />
			{DECKS.map((deck) => (
				<Stack.Screen
					key={deck.id}
					name={deck.id}
					component={DeckScreen}
					initialParams={{ deckId: deck.id }}
					options={{ title: t(deck.titleKey) }}
				/>
			))}
			<Stack.Screen name='Settings' component={SettingsScreen} options={{ title: t('Settings') }} />
			<Stack.Screen name='NotFound' component={NotFoundScreen} options={{ title: 'Oops!' }} />
		</Stack.Navigator>
	);
}
