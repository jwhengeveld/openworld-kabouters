// Kabouters: iedereen die loopt of staat is een stuk kleiner en draagt een rode puntmuts. Wie fietst houdt zijn maat (anders past hij niet op
// het zadel) maar krijgt de muts wel; in een auto blijft alles zoals het was.
import * as T from 'three';
import { GB, mensen } from 'openworld';

// één puntmuts voor iedereen: een kegel met een smalle rand, met de onderkant op het nulpunt
const muts = new GB()
  .mat(0.85)
  .col([0.55, 0.025, 0.015])
  .at(0, 0.21, -0.0)
  .add(new T.ConeGeometry(0.135, 0.42, 14))
  .at(0, 0.008, 0)
  .cyl(0.142, 0.142, 0.03, 14)
  .build();

mensen(uiterlijk => {
  uiterlijk.maat *= 0.62;
  uiterlijk.op.push({ geo: muts, bot: 'hoofd', plek: [0.01, 0.12, 0] });
});
