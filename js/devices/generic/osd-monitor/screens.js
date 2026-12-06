/**
 * osd-monitor/screens.js – Tutorial-Fenster des Monitors: Bildinhalt in einem
 * festen Zustand (Testbild + OSD-Menü an der passenden Stelle). Gleicher
 * Renderer wie das Live-Bild (osd.js).
 */
import { renderMonitor } from './osd.js';

export const SCREENS = {
  monitor: {
    title: 'Bildschirm mit OSD-Menü',
    render: (params) => renderMonitor(params)
  }
};
