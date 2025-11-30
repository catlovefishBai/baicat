export type TabId = 'home' | 'card' | 'settings';

export interface NavItemProps {
  id: TabId;
  label: string;
  icon: string;
  isActive: boolean;
  onClick: (id: TabId) => void;
}