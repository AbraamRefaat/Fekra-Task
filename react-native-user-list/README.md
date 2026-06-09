# React Native User List (Expo)

A user directory app built with **Expo**, **Redux Toolkit**, and **FlatList**, with offline support via AsyncStorage.

## Features
- Fetches users from `https://jsonplaceholder.typicode.com/users`
- Stores users in Redux
- **Offline support**: data cached with AsyncStorage; falls back to cache when the network is unavailable
- `FlatList` for efficient rendering, with performance props tuned
- Reusable, memoized `UserCard` showing `name`, `email`, `address`
- Search bar to filter by name
- "Load More" pagination button
- Address fields combined into one string: `street, city, zipcode`

## Tech
- Expo (React Native)
- Redux Toolkit (`createAsyncThunk` for the fetch + cache flow)
- @react-native-async-storage/async-storage

## Getting Started
```bash
npm install
npm start
```
Scan the QR code with the Expo Go app, or press `i` / `a` for a simulator.

## Structure
```
App.js                       # Provider + screen
src/
├── components/
│   ├── UserListScreen.js     # FlatList, search, load-more, loading/error states
│   ├── UserCard.js           # memoized reusable card
│   └── SearchBar.js
└── redux/
    ├── store.js
    └── usersSlice.js         # fetch thunk, caching, transform, search, pagination selectors
```

## Notes on the requirements
- **Data transformation** (`street, city, zipcode`) happens once in `transformUser` at fetch time, so the rest of the app works with clean data.
- **Offline**: the thunk writes to AsyncStorage on success and reads from it on failure; a banner shows when cached data is in use.
- **FlatList performance**: `React.memo` on cards, stable `renderItem`/`keyExtractor` callbacks, plus `initialNumToRender`, `maxToRenderPerBatch`, `windowSize`, and `removeClippedSubviews`.
- **Pagination** is client-side here (the endpoint returns 10 users at once), revealing `PAGE_SIZE` more rows per tap. Swapping in a real paginated endpoint would only change the thunk.
