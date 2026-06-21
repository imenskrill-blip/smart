export type UserRole = 'student' | 'teacher' | 'parent' | 'admin';

export interface Course {
  id: string;
  name: string;
  description: string;
  ageRange: string;
  price: string;
  icon: string;
  enrolledCount: number;
}

export interface Submission {
  id: string;
  studentName: string;
  projectName: string;
  imageUrl: string;
  status: 'pending' | 'approved' | 'rejected';
}

export interface KitOrder {
  id: string;
  studentName: string;
  courseName: string;
  address: string;
  status: 'pending' | 'shipped' | 'delivered';
}

export interface Payment {
  id: string;
  parentName: string;
  courseName: string;
  amount: string;
  date: string;
  status: 'paid' | 'refunded' | 'pending';
}

export interface Badge {
  id: string;
  name: string;
  icon: string;
  earnedAt: string;
}