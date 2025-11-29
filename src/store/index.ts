import { configureStore } from '@reduxjs/toolkit';
import authReducer from './authSlice';
import chatReducer from './chatSlice';
import mentorReducer from './mentorSlice';
import safeVoiceReducer from './safeVoiceSlice';
import postsReducer from './postsSlice';
import questReducer from './questSlice';
import battlePassReducer from './battlePassSlice';
import podReducer from './podSlice';
import monetizationReducer from './monetizationSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    chat: chatReducer,
    mentor: mentorReducer,
    safeVoice: safeVoiceReducer,
    posts: postsReducer,
    quests: questReducer,
    battlePass: battlePassReducer,
    pods: podReducer,
    monetization: monetizationReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

