import { NativeModule, requireNativeModule } from 'expo';

import { MyHapticModuleEvents } from './MyHapticModule.types';

declare class MyHapticModule extends NativeModule<MyHapticModuleEvents> {
  trigger(type: string): void;
}

// This call loads the native module object from the JSI.
export default requireNativeModule<MyHapticModule>('MyHapticsModule');
