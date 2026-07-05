import { createContext, useContext, useEffect, useState, PropsWithChildren } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

import ModalWindow from '@/components/Modal';
import i18n from '@/i18n';

type LanguageContextValue = {
	language: string;
	setLanguage: (language: string) => void;
};

const LanguageContext = createContext<LanguageContextValue>({
	language: '',
	setLanguage: () => {},
});

export function useLanguage() {
	return useContext(LanguageContext);
}

export function LanguageProvider({ children }: PropsWithChildren) {
	const [language, setLanguage] = useState('');
	const [modalVisible, setModalVisible] = useState(false);

	useEffect(() => {
		(async () => {
			const value = await AsyncStorage.getItem('language');
			if (value !== null) {
				setLanguage(value);
				i18n.changeLanguage(value);
			} else {
				setModalVisible(true);
				i18n.changeLanguage('en');
			}
		})();
	}, []);

	return (
		<LanguageContext.Provider value={{ language, setLanguage }}>
			{children}
			<ModalWindow
				modalVisible={modalVisible}
				setModalVisible={setModalVisible}
				setLanguage={setLanguage}
			/>
		</LanguageContext.Provider>
	);
}
