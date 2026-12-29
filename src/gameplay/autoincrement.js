import React, { useCallback, useEffect, useRef } from "react";
import { useBioStore } from "../store.js"

function useInterval(callback, delay) {
    const savedCallback = useRef();

    // Remember the latest callback.
    useEffect(() => {
        savedCallback.current = callback;
    }, [callback]);

    // Set up the interval.
    useEffect(() => {
        function tick() {
            savedCallback.current();
        }
        if (delay !== null) {
            let id = setInterval(tick, delay);
            return () => clearInterval(id);
        }
    }, [delay]);
}

export function AutoIncrement({tbps, teps}) {
    const actions = useBioStore(s => s.actions);
    const incBiomass = useCallback(() => {
        actions.changeBiomass(tbps)
        actions.changeEnergy(teps)
        actions.increaseCounter()
    }, [
        actions,
        tbps,
        teps,
    ]);
    useInterval(incBiomass, 1000);
    return null
}

export function computeProductionRates({ event, evolvedTraits, organisms, evolvedSpecies }) {
    const carbohydrateEvolved = evolvedTraits.filter(trait => {
        return trait.name === "Carbohydrate";
    }).length > 0;
    let totalBiomassPerSecond = 0;
    let totalEnergyPerSecond = 0;

    Object.keys(evolvedSpecies).forEach(organismName => {
        if (event.name === "Ice Age") {
            totalBiomassPerSecond = 0;
            totalEnergyPerSecond = 0;
        } else if (event.name === "Sunny" && organisms[organismName].role === 1) {
            totalBiomassPerSecond += ((organisms[organismName].bps * evolvedSpecies[organismName]) *2);
            if (carbohydrateEvolved) {
                totalEnergyPerSecond += ((organisms[organismName].eps * evolvedSpecies[organismName]) *2);
            }
        } else {
            totalBiomassPerSecond += (organisms[organismName].bps * evolvedSpecies[organismName]);
            if (carbohydrateEvolved) {
                totalEnergyPerSecond += (organisms[organismName].eps * evolvedSpecies[organismName]);
            }
        }
    })

    return { totalBiomassPerSecond, totalEnergyPerSecond }
}

export function AutoIncrementByOrganisms() {
    const event = useBioStore(s => s.event)
    const evolvedTraits = useBioStore(s => s.evolvedTraits)
    const organisms = useBioStore(s => s.organisms)
    const evolvedSpecies = useBioStore(s => s.evolvedSpecies);
    const counter = useBioStore(s => s.counter)
    if (counter < 0) { 
        return
    }

    const { totalBiomassPerSecond, totalEnergyPerSecond } = computeProductionRates({
        event,
        evolvedTraits,
        organisms,
        evolvedSpecies,
    })
    return (
        <AutoIncrement tbps={totalBiomassPerSecond} teps={totalEnergyPerSecond} />
    );
}
