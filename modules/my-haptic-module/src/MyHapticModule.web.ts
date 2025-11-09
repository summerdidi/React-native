import { registerWebModule, NativeModule } from 'expo';

import { ChangeEventPayload } from './MyHapticModule.types';

type MyHapticModuleEvents = {
  onChange: (params: ChangeEventPayload) => void;
}

class MyHapticModule extends NativeModule<MyHapticModuleEvents> {
  PI = Math.PI;
  async setValueAsync(value: string): Promise<void> {
    this.emit('onChange', { value });
  }
  hello() {
    return 'Hello world! 👋';
  }
};

export default registerWebModule(MyHapticModule, 'MyHapticModule');
