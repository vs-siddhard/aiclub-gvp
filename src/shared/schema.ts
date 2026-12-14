export interface TeamMember {
  id: number;
  name: string;
  role: string;
  category: 'faculty' | 'student' | 'core' | 'core2026leads' | 'core2026teams' | 'Core Team (2026\u20132027)' | 'all' | 'pastcoordinators' | 'pastmembers';
  description: string;
  linkedin?: string;
  image?: string;
  imageUrl?: string;
  avatarColor?: string;
  department?: string;
}
