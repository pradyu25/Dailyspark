export type LeaderboardEntry = {
  id: string;
  name: string;
  avatar: string;
  score: number;
  streak: number;
  isCurrentUser?: boolean;
};

export const GLOBAL_LEADERBOARD: LeaderboardEntry[] = [
  { id: '1', name: 'Alex Rivers', avatar: 'https://picsum.photos/seed/1/100/100', score: 12500, streak: 45 },
  { id: '2', name: 'Sarah Chen', avatar: 'https://picsum.photos/seed/2/100/100', score: 11200, streak: 32 },
  { id: '3', name: 'Jordan Blake', avatar: 'https://picsum.photos/seed/3/100/100', score: 10800, streak: 28 },
  { id: '4', name: 'Casey Smith', avatar: 'https://picsum.photos/seed/4/100/100', score: 9500, streak: 15 },
  { id: '5', name: 'Morgan Lee', avatar: 'https://picsum.photos/seed/5/100/100', score: 8700, streak: 12 },
  { id: '6', name: 'You', avatar: 'https://picsum.photos/seed/6/100/100', score: 4200, streak: 7, isCurrentUser: true },
];

export const FRIENDS_LEADERBOARD: LeaderboardEntry[] = [
  { id: '3', name: 'Jordan Blake', avatar: 'https://picsum.photos/seed/3/100/100', score: 10800, streak: 28 },
  { id: '6', name: 'You', avatar: 'https://picsum.photos/seed/6/100/100', score: 4200, streak: 7, isCurrentUser: true },
  { id: '7', name: 'Jamie Doe', avatar: 'https://picsum.photos/seed/7/100/100', score: 3800, streak: 5 },
  { id: '8', name: 'Riley Vance', avatar: 'https://picsum.photos/seed/8/100/100', score: 1200, streak: 2 },
];