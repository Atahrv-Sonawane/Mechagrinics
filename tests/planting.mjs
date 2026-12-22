import test from 'node:test';
import assert from 'node:assert/strict';
import { esp32Service as machine } from '../src/app/services/esp32Service.ts';

test('rapid restart keeps one planting timer and emergency stops it', async t => {
  t.mock.timers.enable({ apis: ['setInterval'] });
  t.mock.method(Math, 'random', () => 0.5);
  await machine.sendCommand('start');
  await machine.sendCommand('pause');
  await machine.sendCommand('start');
  t.mock.timers.tick(2000);
  assert.equal((await machine.getStatus()).plantedSaplings, 1);
  await machine.sendCommand('emergency');
  t.mock.timers.tick(4000);
  assert.equal((await machine.getStatus()).plantedSaplings, 1);
});
