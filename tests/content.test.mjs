import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import test from 'node:test';
import { projects, team } from '../src/content.ts';

test('portfolio credits and screenshot galleries have their required assets', () => {
  assert.equal(team.length, 4);
  assert.deepEqual(team.filter(person => person.role === 'Ketua tim').map(person => person.first), ['Silvana Eunike']);
  assert.deepEqual(projects.map(project => project.name), ['CivicRef', 'Siaga K3']);
  const images = team.map(person => person.photo);
  for (const project of projects) {
    assert.equal(new URL(project.url).protocol, 'https:');
    assert.ok(project.screens.length > 0);
    images.push(...project.screens.map(screen => screen.image));
  }
  for (const name of images) {
    assert.ok(existsSync(new URL('../public/images/' + name + '.webp', import.meta.url)), name);
  }
});
