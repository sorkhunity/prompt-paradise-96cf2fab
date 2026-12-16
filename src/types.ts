export interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: 'owner' | 'admin' | 'member';
  status: 'active' | 'suspended';
  profile: {
    educationLevel?: string;
    aiSkillLevel?: string;
    goal?: string;
  };
  plan?: {
    id: string;
    name: string;
    status: 'pending' | 'approved' | 'rejected';
    updated_at: string;
  };
  created_at: string;
}

export interface PromptItem {
  id: string;
  title: string;
  originalText: string;
  compressedText: string;
  category: string;
  tags: string[];
  likes: number;
  created_at: string;
}

export interface MiniLesson {
  id: string;
  title: string;
  duration: string;
  level: string;
  description: string;
  videoUrl?: string;
  completed?: boolean;
  created_at?: string;
}

export interface InspirationItem {
  id: string;
  title: string;
  prompt: string;
  imageUrl: string;
  category: string;
  likes: number;
  created_at?: string;
}

export interface PurchaseRequest {
  id: string;
  userId: string;
  userName: string;
  userEmail: string;
  planId: string;
  planName: string;
  amount: number;
  currency: string;
  status: 'pending' | 'approved' | 'rejected';
  note?: string;
  created_at: string;
}

export interface ContentItem {
  id: string;
  kind: 'text' | 'image' | 'video';
  title: string;
  body: string;
  mediaPath?: string;
  status: 'draft' | 'published';
  created_at: string;
}
