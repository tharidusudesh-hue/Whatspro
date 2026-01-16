
// Add React import to fix namespace error for React.ReactNode
import React from 'react';

export type ToolType = 
  | 'direct-chat' 
  | 'text-repeater' 
  | 'fancy-text' 
  | 'ai-helper' 
  | 'blank-message' 
  | 'link-generator' 
  | 'image-generator' 
  | 'text-to-emoji' 
  | 'captions' 
  | 'walk-chat' 
  | 'qr-generator' 
  | 'status-saver'
  | 'view-once'
  | 'video-downloader'
  | 'auto-react'
  | 'coin-center'
  | 'help-center'
  | 'contact-us'
  | 'feedback'
  | 'bot-hosting'
  | 'youtube-section'
  | 'rush-ai';

export interface UserProfile {
  email: string;
  name: string;
  avatar: string;
  coins: number;
}

export interface Tool {
  id: ToolType;
  title: string;
  description: string;
  icon: React.ReactNode;
}

export interface FancyTextOption {
  name: string;
  transform: (text: string) => string;
}
