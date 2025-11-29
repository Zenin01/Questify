import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export type ChatMessageType = 'text' | 'image' | 'file' | 'voice' | 'code';

export interface ChatAttachment {
  id: string;
  name: string;
  type: string;
  url?: string;
}

export interface ChatMember {
  id: string;
  name: string;
  avatar: string;
  status: 'Online' | 'Idle' | 'In Voice';
}

export interface ChatRoom {
  id: string;
  name: string;
  type: 'group' | 'direct' | 'voice';
  category?: string;
  description?: string;
  members: ChatMember[];
  unreadCount: number;
}

export interface ChatMessage {
  id: string;
  roomId: string;
  senderId: string;
  senderName: string;
  avatar: string;
  content: string;
  timestamp: string;
  type: ChatMessageType;
  reactions: { emoji: string; users: string[] }[];
  isPinned?: boolean;
  mentions?: string[];
  editedAt?: string;
  attachments?: ChatAttachment[];
}

interface SendMessagePayload {
  roomId: string;
  senderId: string;
  senderName: string;
  avatar: string;
  content: string;
  type?: ChatMessageType;
  attachments?: ChatAttachment[];
}

interface ReactionPayload {
  roomId: string;
  messageId: string;
  emoji: string;
  userId: string;
}

interface EditPayload {
  roomId: string;
  messageId: string;
  content: string;
}

interface DeletePayload {
  roomId: string;
  messageId: string;
}

interface ChatState {
  rooms: ChatRoom[];
  activeRoomId: string;
  messages: Record<string, ChatMessage[]>;
  isTyping: boolean;
  error: string | null;
}

const generateId = () => `${Date.now()}-${Math.random().toString(16).slice(2)}`;

const formatTimestamp = () =>
  new Intl.DateTimeFormat('en', {
    hour: 'numeric',
    minute: '2-digit',
  }).format(new Date());

const sampleRooms: ChatRoom[] = [
  {
    id: 'general',
    name: 'General Chat',
    type: 'group',
    category: 'Community',
    description: 'Announcements and casual conversations',
    members: [
      { id: 'u1', name: 'Alex Morgan', avatar: 'AM', status: 'Online' },
      { id: 'u2', name: 'Jamie Lee', avatar: 'JL', status: 'Idle' },
      { id: 'u3', name: 'You', avatar: 'YOU', status: 'Online' },
    ],
    unreadCount: 2,
  },
  {
    id: 'tech',
    name: 'Tech Discussion',
    type: 'group',
    category: 'Knowledge',
    description: 'Deep dives into engineering challenges',
    members: [
      { id: 'u1', name: 'Alex Morgan', avatar: 'AM', status: 'Online' },
      { id: 'u4', name: 'Priya Nair', avatar: 'PN', status: 'Online' },
      { id: 'u5', name: 'Luis Ramirez', avatar: 'LR', status: 'In Voice' },
    ],
    unreadCount: 0,
  },
  {
    id: 'design-review',
    name: 'Design Review',
    type: 'group',
    category: 'Product',
    description: 'Share previews and gather feedback',
    members: [
      { id: 'u6', name: 'Mia Chen', avatar: 'MC', status: 'Online' },
      { id: 'u3', name: 'You', avatar: 'YOU', status: 'Online' },
    ],
    unreadCount: 3,
  },
  {
    id: 'dm-alex',
    name: 'Alex Morgan',
    type: 'direct',
    category: 'Direct Messages',
    description: '1:1 product syncs',
    members: [
      { id: 'u1', name: 'Alex Morgan', avatar: 'AM', status: 'Online' },
      { id: 'u3', name: 'You', avatar: 'YOU', status: 'Online' },
    ],
    unreadCount: 0,
  },
  {
    id: 'voice-standup',
    name: 'Daily Standup',
    type: 'voice',
    category: 'Voice Channels',
    description: 'Drop-in voice room for daily updates',
    members: [
      { id: 'u2', name: 'Jamie Lee', avatar: 'JL', status: 'In Voice' },
      { id: 'u5', name: 'Luis Ramirez', avatar: 'LR', status: 'In Voice' },
    ],
    unreadCount: 0,
  },
];

const baseMessages: Record<string, ChatMessage[]> = {
  general: [
    {
      id: generateId(),
      roomId: 'general',
      senderId: 'u1',
      senderName: 'Alex Morgan',
      avatar: 'AM',
      content: 'Morning everyone! 🌅 Standup in 10 minutes.',
      timestamp: formatTimestamp(),
      type: 'text',
      reactions: [
        { emoji: '⚡', users: ['u3'] },
        { emoji: '🔥', users: ['u2'] },
      ],
      isPinned: true,
    },
    {
      id: generateId(),
      roomId: 'general',
      senderId: 'u3',
      senderName: 'You',
      avatar: 'YOU',
      content: 'On it! I’ll also share the new onboarding designs today.',
      timestamp: formatTimestamp(),
      type: 'text',
      reactions: [{ emoji: '🙌', users: ['u1', 'u2'] }],
    },
  ],
  tech: [
    {
      id: generateId(),
      roomId: 'tech',
      senderId: 'u4',
      senderName: 'Priya Nair',
      avatar: 'PN',
      content: 'Pushed the latest API contracts to the repo. Please review.',
      timestamp: formatTimestamp(),
      type: 'text',
      reactions: [],
      attachments: [
        { id: generateId(), name: 'api-v2-contracts.json', type: 'application/json' },
      ],
    },
  ],
  'design-review': [
    {
      id: generateId(),
      roomId: 'design-review',
      senderId: 'u6',
      senderName: 'Mia Chen',
      avatar: 'MC',
      content: 'Latest profile dashboard mock below 👇',
      timestamp: formatTimestamp(),
      type: 'image',
      reactions: [{ emoji: '😍', users: ['u3'] }],
      attachments: [{ id: generateId(), name: 'dashboard-v4.png', type: 'image/png' }],
    },
  ],
  'dm-alex': [
    {
      id: generateId(),
      roomId: 'dm-alex',
      senderId: 'u1',
      senderName: 'Alex Morgan',
      avatar: 'AM',
      content: 'Let’s sync on the roadmap after lunch?',
      timestamp: formatTimestamp(),
      type: 'text',
      reactions: [],
    },
  ],
  'voice-standup': [],
};

const initialState: ChatState = {
  rooms: sampleRooms,
  activeRoomId: sampleRooms[0].id,
  messages: baseMessages,
  isTyping: false,
  error: null,
};

const chatSlice = createSlice({
  name: 'chat',
  initialState,
  reducers: {
    setActiveRoom(state, action: PayloadAction<string>) {
      state.activeRoomId = action.payload;
      state.rooms = state.rooms.map((room) =>
        room.id === action.payload ? { ...room, unreadCount: 0 } : room
      );
    },
    setTyping(state, action: PayloadAction<boolean>) {
      state.isTyping = action.payload;
    },
    sendMessage(state, action: PayloadAction<SendMessagePayload>) {
      const { roomId, senderId, senderName, avatar, content, type = 'text', attachments } =
        action.payload;

      const newMessage: ChatMessage = {
        id: generateId(),
        roomId,
        senderId,
        senderName,
        avatar,
        content,
        timestamp: formatTimestamp(),
        type,
        reactions: [],
        attachments,
      };

      const roomMessages = state.messages[roomId] ?? [];
      state.messages[roomId] = [...roomMessages, newMessage];
      state.isTyping = false;
    },
    addReaction(state, action: PayloadAction<ReactionPayload>) {
      const { roomId, messageId, emoji, userId } = action.payload;
      const roomMessages = state.messages[roomId];
      if (!roomMessages) return;
      const message = roomMessages.find((msg) => msg.id === messageId);
      if (!message) return;

      const reaction = message.reactions.find((item) => item.emoji === emoji);
      if (reaction) {
        if (!reaction.users.includes(userId)) {
          reaction.users.push(userId);
        } else {
          reaction.users = reaction.users.filter((id) => id !== userId);
        }
      } else {
        message.reactions.push({ emoji, users: [userId] });
      }
    },
    editMessage(state, action: PayloadAction<EditPayload>) {
      const { roomId, messageId, content } = action.payload;
      const message = state.messages[roomId]?.find((msg) => msg.id === messageId);
      if (message) {
        message.content = content;
        message.editedAt = formatTimestamp();
      }
    },
    deleteMessage(state, action: PayloadAction<DeletePayload>) {
      const { roomId, messageId } = action.payload;
      state.messages[roomId] = state.messages[roomId]?.filter((msg) => msg.id !== messageId) ?? [];
    },
    togglePin(state, action: PayloadAction<DeletePayload>) {
      const { roomId, messageId } = action.payload;
      const message = state.messages[roomId]?.find((msg) => msg.id === messageId);
      if (message) {
        message.isPinned = !message.isPinned;
      }
    },
  },
});

export const {
  setActiveRoom,
  sendMessage,
  addReaction,
  editMessage,
  deleteMessage,
  togglePin,
  setTyping,
} = chatSlice.actions;

export default chatSlice.reducer;

