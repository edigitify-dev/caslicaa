export type WithChildren<T = unknown> = T & {
  children: React.ReactNode;
};

export interface NavItem {
  label: string;
  href: string;
}
