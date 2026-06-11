export interface UserStats {
  totalFilesSaved: number;
  totalChats: number;
  totalExecutions?: number;
}

export interface SavedFile {
  name: string;
  path: string;
  language: string;
  content: string;
  size: string;
  createdAt: string;
}

export interface UserProfile {
  username: string;
  displayName: string;
  avatarUrl?: string;
  bio?: string;
  joinedDate: string;
  stats: UserStats;
  recentFiles: SavedFile[];
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
}
