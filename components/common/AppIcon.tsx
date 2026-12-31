import { SymbolView, type SymbolViewProps } from 'expo-symbols';

const symbols = {
  home: { ios: 'house.fill', android: 'home', web: 'home' },
  search: { ios: 'magnifyingglass', android: 'search', web: 'search' },
  scan: {
    ios: 'doc.text.viewfinder',
    android: 'document_scanner',
    web: 'document_scanner',
  },
  mathematics: { ios: 'function', android: 'calculate', web: 'calculate' },
  documents: { ios: 'doc.text', android: 'description', web: 'description' },
  pdf: { ios: 'doc.richtext', android: 'picture_as_pdf', web: 'picture_as_pdf' },
  image: { ios: 'photo', android: 'image', web: 'image' },
  profile: {
    ios: 'person.crop.circle',
    android: 'person',
    web: 'person',
  },
  settings: {
    ios: 'gearshape.fill',
    android: 'settings',
    web: 'settings',
  },
  handwriting: {
    ios: 'pencil.and.outline',
    android: 'edit_note',
    web: 'edit_note',
  },
  business: {
    ios: 'briefcase',
    android: 'business_center',
    web: 'business_center',
  },
  mixed: {
    ios: 'square.stack.3d.up',
    android: 'layers',
    web: 'layers',
  },
  other: {
    ios: 'folder',
    android: 'folder',
    web: 'folder',
  },
  arrowRight: {
    ios: 'arrow.right',
    android: 'arrow_forward',
    web: 'arrow_forward',
  },
} satisfies Record<string, SymbolViewProps['name']>;

export type AppIconName = keyof typeof symbols;

type AppIconProps = Omit<SymbolViewProps, 'name'> & {
  name: AppIconName;
};

export function AppIcon({ name, ...props }: AppIconProps) {
  return <SymbolView {...props} name={symbols[name]} />;
}
