'use client';
import { useEffect } from 'react';
import { getEngine } from '../lib/bus';

// Tells the animation engine that a route has just been mounted.
export default function Ready() {
  useEffect(() => {
    getEngine()?.pageReady();
  }, []);
  return null;
}
