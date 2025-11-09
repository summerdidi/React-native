import * as React from 'react';

import { MyHapticModuleViewProps } from './MyHapticModule.types';

export default function MyHapticModuleView(props: MyHapticModuleViewProps) {
  return (
    <div>
      <iframe
        style={{ flex: 1 }}
        src={props.url}
        onLoad={() => props.onLoad({ nativeEvent: { url: props.url } })}
      />
    </div>
  );
}
