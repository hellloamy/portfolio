import { photos, type XPhoneFlow } from '../data/xPrototype'
import PhoneDemo from './PhoneDemo'
import XScreens from './XScreens'

/** The X prototype, playing by itself. Needs Inter, which XRedesign.tsx loads. */
export default function XPhone({ flow }: { flow: XPhoneFlow }) {
  return (
    <PhoneDemo flow={flow} photos={photos}>
      {(scene) => <XScreens scene={scene} />}
    </PhoneDemo>
  )
}
