import { PropsWithChildren, useState } from 'react';
import { StyleSheet, ScrollView, TextInput, TouchableNativeFeedback, View } from 'react-native';
import { useTranslation } from 'react-i18next';

import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';

import { DeckId, describeFile, pickRandomFileName } from '@/storage/decks';

type Props = PropsWithChildren<{
	deckId: DeckId;
	setAnswer: (answer: { description: string; fileName: string }) => void;
	language: string;
}>;

export default function Question({ deckId, setAnswer, language }: Props) {
	const { t } = useTranslation();

	const [inputQuestion, setInputQuestion] = useState('');

	const getResult = async () => {
		const fileName = pickRandomFileName(deckId);

		setAnswer({
			description: describeFile(deckId, fileName, language),
			fileName,
		});
	};

	return (
		<ScrollView>
			<ThemedView style={styles.container}>
				{/* <ThemedText type='defaultSemiBold' style={styles.containerQuestion}>
					{t('Write your question')}:
				</ThemedText>
				<TextInput style={styles.input} value={inputQuestion} onChangeText={setInputQuestion} /> */}

				<ThemedView style={styles.buttonContainer}>
					<TouchableNativeFeedback onPress={getResult} >
						<View style={styles.button}>
							<ThemedText>
								{t('Get an answer')}
							</ThemedText>
						</View>
					</TouchableNativeFeedback>
				</ThemedView>
			</ThemedView>
		</ScrollView>
	);
}

const styles = StyleSheet.create({
	input: {
		backgroundColor: 'lightgrey',
		marginLeft: 10,
		marginRight: 10,
		paddingLeft: 10,
		paddingRight: 10,
		height: 40,
		borderRadius: 10,
		shadowColor: '#000',
		shadowOffset: {
			width: 0,
			height: 2,
		},
		shadowOpacity: 0.25,
		shadowRadius: 4,
		elevation: 5,
		fontFamily: 'CormorantGaramond-Regular',
		fontSize: 18,
	},
	buttonContainer: {
		flex: 1,
		alignItems: 'center',
		justifyContent: 'center',
        marginTop: 10
	},
	button: {
		backgroundColor: 'darkgrey',
		marginTop: 10,
		marginBottom: 10,
		padding: 10,
		alignItems: 'center',
		width: 200,
		borderRadius: 20,
		shadowColor: '#000',
		shadowOffset: {
			width: 0,
			height: 2,
		},
		shadowOpacity: 0.25,
		shadowRadius: 4,
		elevation: 5,
	},
	container: {
		paddingBottom: 20,
	},
	containerQuestion: {
		paddingTop: 10,
		paddingBottom: 10,
	},
});
