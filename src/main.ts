import './styles.css'
import { startBlobScene } from './blobScene'

startBlobScene({
  container: '#app',
  appearance: {
    butterfly: true,
    blobScale: 0.42,
    textureAmountTop: 0.22,
    textureAmountBottom: 0.18,
    textureFrequencyTop: 0.78,
    textureFrequencyBottom: 0.88,
    textureOctaves: 2,
    spinSpeedY: 0.15,
    wobbleAmountX: 0.04,
    bobAmountY: 0.02,
  },
})
