
export interface Task {
  id: string;
  text: string;
  completed: boolean;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'team_member_1' | 'team_member_2';
  name: string;
  avatar: string;
  text: string;
  timestamp: string;
}

export enum DocumentType {
    LETTER = 'Formal Letter',
    REPORT = 'Business Report',
    CONTRACT = 'Service Contract',
}
