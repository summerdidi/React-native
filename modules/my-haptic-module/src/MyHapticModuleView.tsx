import { requireNativeView } from 'expo';
import * as React from 'react';

import { MyHapticModuleViewProps } from './MyHapticModule.types';

const NativeView: React.ComponentType<MyHapticModuleViewProps> =
  requireNativeView('MyHapticModule');

export default function MyHapticModuleView(props: MyHapticModuleViewProps) {
  return <NativeView {...props} />;
}
