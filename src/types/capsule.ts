export interface Capsule {
    id: string;
    title: string;
    description: string;
    fileUrl: string;
    recipient: string;
    unlockDate: string;
    status: 'locked' | 'unlocked';
    createdAt: string;
    creator: string;
  }
  
  export interface CreateCapsuleForm {
    title: string;
    description: string;
    file: File | null;
    recipient: string;
    unlockDate: string;
  }
  