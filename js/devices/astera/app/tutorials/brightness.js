/**
 * Tutorial Astera App: Helligkeit einstellen.
 * Quelle: AsteraApp-Handbuch (Reiter Brightness: Master und Helligkeit je Target;
 * „Double tap and be 100 % accurate“ für die exakte Zahleneingabe).
 */
export default {
  id: 'astera-brightness',
  title: 'Helligkeit einstellen',
  summary: 'Master-Helligkeit und Helligkeit einzelner Targets ändern.',
  steps: [
    { screen: 'targets', text: 'Wechsle zum Reiter Brightness.', target: 'aa-tab-brightness', advance: 'click' },
    { screen: 'brightness', text: 'Der Master regelt alle Leuchten gemeinsam. Ziehe den Schieber, dann „Weiter“. (Doppelt tippen auf den Wert öffnet die genaue Eingabe.)', target: 'aa-master', advance: 'next' },
    { text: 'Darunter hat jedes Target seinen eigenen Schieber. Stelle z. B. „Tubes Bühne“ dunkler. Dann „Weiter“.', target: 'aa-brightness-t1', advance: 'next' }
  ]
};
