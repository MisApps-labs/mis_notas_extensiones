// SPDX-License-Identifier: GPL-3.0-or-later
// Copyright (C) 2026 ferlagod
// Mis Notas para navegadores — limpieza de la dirección del servidor.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { normalizeServer } from '../src/lib/nextcloud.js';

test('limpia la dirección del servidor', () => {
  assert.equal(normalizeServer('nube.es/'), 'https://nube.es');
  assert.equal(normalizeServer('https://nube.es/nextcloud/'), 'https://nube.es/nextcloud');
  assert.equal(normalizeServer('https://https://nube.es'), 'https://nube.es');
  assert.equal(normalizeServer('https://vieja.eshttps://nueva.es'), 'https://nueva.es');
  assert.equal(normalizeServer('\u200Bhttps://nube.es\u00A0'), 'https://nube.es');
  assert.throws(() => normalizeServer('  '), /server-empty/);
});
