import { SymbolView, type SymbolViewProps } from 'expo-symbols';

const symbols = {
  home: { ios: 'house.fill', android: 'home', web: 'home' },
  scan: {
    ios: 'doc.text.viewfinder',
    android: 'document_scanner',
    web: 'document_scanner',
  },
  documents: { ios: 'doc.text', android: 'description', web: 'description' },
  profile: {
    ios: 'person.crop.circle',
    android: 'person',
    web: 'person',
  },
} satisfies Record<string, SymbolViewProps['name']>;

type AppIconProps = Omit<SymbolViewProps, 'name'> & {
  name: keyof typeof symbols;
};

export function AppIcon({ name, ...props }: AppIconProps) {
  return <SymbolView {...props} name={symbols[name]} />;
}
