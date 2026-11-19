// tiny registry so route components can notify the animation engine
let engine = null;
export const setEngine = (e) => { engine = e; };
export const getEngine = () => engine;
