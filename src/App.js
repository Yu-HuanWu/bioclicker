import './App.css';
import { useBioStore } from "./store.js"
import { AutoIncrementByOrganisms } from './gameplay/autoincrement.js'
import { OrganismList } from './gameplay/organisms.js'
import { TraitList } from './gameplay/traits.js'
import { Hud, Polymerization, Phosphorylation } from './gameplay/biomass.js'
import { Events } from './gameplay/events.js'
import { EraButton, EraModal } from './gameplay/era.js'
import { DnaIcon } from './gameplay/icons.js'

function App() {
  const evolvedTraits = useBioStore(s => s.evolvedTraits)
  const carbohydrateEvolved = evolvedTraits.filter(trait=> {
    return trait.name === "Carbohydrate";
  }).length > 0;
  return (
    <div className="App">
      <header className="App-header">
        <div className="App-brand">
          <DnaIcon className="App-logoIcon" />
          <h1 className="App-title">BIO CLICKER</h1>
        </div>
        <EraButton />
      </header>
      <EraModal />
      <div className="Game">
        <div className="Left">
          <OrganismList/>
        </div>
        <div className="Center">
          <div className="CenterStage">
            <div className="CenterEvents">
              <Events/>
            </div>
            <Hud showEnergy={carbohydrateEvolved} />
          </div>
          <div className="CenterClicker">
            <Polymerization/>
            {carbohydrateEvolved &&
              <Phosphorylation/>
            }
          </div>
        </div>
        <div className="Right">
          <TraitList/>
        </div>
        <AutoIncrementByOrganisms/>
      </div>
    </div>
  );
}

export default App;
