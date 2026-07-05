# Metaphorical Cards

This is an Android app with two decks of metaphorical cards.

You can choose a deck, ask any question and the universe will send a card in response. Look at it, think about what it tells you, and then turn the card over and read its meaning.

You don't need internet to use it. Just download and install the [metaphorical-cards.apk](https://drive.google.com/file/d/1WNJg4TVFhx4B8-yyfhXkUhUnUlb8dshp/view?usp=sharing) file.

---

## Technologies Used

Metaphorical Cards app was built using the following technologies:

-   **React Native**: Mobile app framework for Android.
-	**i18next**: For multiple languages

## Start Metro

adb reverse tcp:8081 tcp:8081

npx react-native start

-------------------------------------------
Reset cache:

cd android

./gradlew clean

cd ..

npx react-native start --reset-cache

-------------------------------------------

npx react-native run-android - in another tab

npx react-native log-android - logs

-------------------------------------------

Before build needs update fields:

MYAPP_RELEASE_STORE_PASSWORD and MYAPP_RELEASE_KEY_PASSWORD in

android/gradle.properties