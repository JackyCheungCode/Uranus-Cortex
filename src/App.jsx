import { useState } from 'react';
import { Button } from '@astryxdesign/core/Button';
import { Card } from '@astryxdesign/core/Card';
import { Heading } from '@astryxdesign/core/Heading';
import { VStack } from '@astryxdesign/core/VStack';
import { Text } from '@astryxdesign/core/Text';
import WheelScene from './components/WheelScene.jsx';

const wheelModels = [
  { id: 'split-5', name: 'Split Five', detail: 'Directional · Monoblock' },
  { id: 'mesh-10', name: 'Mesh Ten', detail: 'Classic mesh · Monoblock' },
  { id: 'y-spoke', name: 'Y-Spoke', detail: 'Motorsport · Monoblock' },
];

const finishes = [
  { name: 'Satin Bronze', color: '#b58a58' },
  { name: 'Gloss Black', color: '#242424' },
  { name: 'Titanium', color: '#929493' },
  { name: 'Brushed Silver', color: '#c4c4bd' },
];

export default function App() {
  const [model, setModel] = useState(wheelModels[0]);
  const [finish, setFinish] = useState(finishes[0]);
  const [diameter, setDiameter] = useState('20');

  return (
    <main className="studio">
      <header className="topbar">
        <a className="wordmark" href="/" aria-label="Yoo home">YOO<span>.</span></a>
        <div className="topbar-meta">FORGED WHEEL CONFIGURATOR</div>
        <div className="topbar-step">01 <span>/</span> CONFIGURE</div>
      </header>
      <div className="workspace">
        <section className="viewer" aria-label="Interactive 3D wheel preview">
          <div className="viewer-heading">
            <div><div className="eyebrow">LIVE PRODUCT VIEW</div><Heading level={2}>{model.name}</Heading></div>
            <div className="viewer-hint">DRAG TO ROTATE · SCROLL TO ZOOM</div>
          </div>
          <WheelScene model={model.id} finish={finish.color} />
          <div className="viewer-footer"><span>YOO / FORGED COLLECTION</span><span>3D PREVIEW · CONCEPT MODEL</span></div>
        </section>
        <aside className="controls">
          <VStack gap="lg">
            <div><div className="eyebrow">01 / MODEL</div><Heading level={3}>Choose your wheel</Heading><Text color="secondary">Switch models at any time in the configurator.</Text></div>
            <div className="model-list">
              {wheelModels.map((item, index) => (
                <button className={'model-option ' + (model.id === item.id ? 'is-selected' : '')} key={item.id} onClick={() => setModel(item)} type="button">
                  <span className="model-index">0{index + 1}</span>
                  <span className="model-copy"><strong>{item.name}</strong><small>{item.detail}</small></span>
                  <span className="model-check">{model.id === item.id ? 'SELECTED' : 'VIEW'}</span>
                </button>
              ))}
            </div>
            <div className="control-group">
              <div className="eyebrow">02 / FINISH</div><Heading level={3}>Surface color</Heading>
              <div className="swatches">
                {finishes.map((item) => (
                  <button aria-label={item.name} aria-pressed={finish.color === item.color} className={'swatch ' + (finish.color === item.color ? 'is-selected' : '')} key={item.name} onClick={() => setFinish(item)} style={{ '--swatch': item.color }} type="button" />
                ))}
              </div>
              <Text color="secondary">{finish.name}</Text>
            </div>
            <div className="control-group">
              <div className="eyebrow">03 / DIMENSIONS</div><Heading level={3}>Wheel diameter</Heading>
              <div className="size-options">
                {['19', '20', '21', '22'].map((size) => (
                  <button className={'size-option ' + (diameter === size ? 'is-selected' : '')} key={size} onClick={() => setDiameter(size)} type="button">{size}<small>IN</small></button>
                ))}
              </div>
            </div>
            <Card>
              <VStack gap="sm">
                <div className="eyebrow">CURRENT CONFIGURATION</div>
                <Heading level={3}>{model.name}</Heading>
                <Text color="secondary">{diameter}" · {finish.name}</Text>
                <Button variant="primary" label="Continue configuration" />
              </VStack>
            </Card>
          </VStack>
        </aside>
      </div>
      <footer className="footer"><span>YOO FORGED WHEELS</span><span>DESIGN YOUR OWN FITMENT</span></footer>
    </main>
  );
}
