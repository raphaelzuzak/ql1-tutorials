/**
 * Tutorial DaVinci Resolve: Timeline auf der Edit-Seite.
 * Quelle: DaVinci Resolve Reference Manual (Blackmagic Design) – Edit-Seite,
 * Blade Edit Mode (B), Selection Mode (A), Inspector.
 */
import { step } from '../../shared/components.js';

export default {
  id: 'dr-timeline',
  title: 'Timeline: Clips schneiden',
  summary: 'Media Pool, Clips auf den Spuren, Blade und Selection, Wiedergabe und Inspector.',
  params: {},
  steps: [
    step('Wechsle unten im Seitenumschalter auf Edit.', 'dr-page-edit', null, { scenario: 'default', page: 'color' }),
    step('Links ist der Media Pool mit allen Clips des Projekts, sortiert in Bins.', 'dr-media-pool', null, { page: 'edit' }, { advance: 'next' }),
    step('Unten liegt die Timeline. Tippe auf den Clip „Interview_A.mov“ auf Spur V1, um ihn auszuwählen.', 'dr-clip-interview', null, { page: 'edit', tool: 'selection' }),
    step('Wähle das Blade-Werkzeug (Rasierklinge, Taste B) über der Timeline.', 'dr-tool-blade', null, { page: 'edit', select: 'interview', tool: 'selection' }),
    step('Tippe jetzt mit dem Blade auf den Clip „Interview_A.mov“ – er wird an der getippten Stelle geteilt.', 'dr-clip-interview', null, { page: 'edit', tool: 'blade' }),
    step('Der Clip ist jetzt in zwei Teile geteilt. Wechsle mit Selection Mode (Taste A) zurück zum Auswahlwerkzeug.', 'dr-tool-selection', null, { page: 'edit', tool: 'blade', split: 'interview' }),
    step('Starte die Wiedergabe mit ▶ unter dem Timeline Viewer (Leertaste).', 'dr-viewer-play', null, { page: 'edit', tool: 'selection' }),
    step('Rechts zeigt der Inspector die Einstellungen des gewählten Clips, z. B. Zoom, Position und Deckkraft.', 'dr-inspector', null, { page: 'edit' }, { advance: 'next' })
  ]
};
