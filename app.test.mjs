import assert from 'node:assert/strict';
import test from 'node:test';
import { analyzePolygon } from './app.mjs';

test('moving one vertex changes the area while retaining edge order', () => {
  const vertices = [[-4, -2], [5, -2], [0, 4]];
  assert.equal(analyzePolygon(vertices).area, 27);
  vertices[1] = [4, -2];
  assert.equal(analyzePolygon(vertices).area, 24);
});

test('compute signed triangle terms and flip sign on reverse', () => {
  const vertices = [[0, 0], [4, 0], [0, 3]];
  assert.deepEqual(analyzePolygon(vertices), { signed: 6, area: 6, contributions: [0, 6, 0], crossing: false });
  const reversed = analyzePolygon([...vertices].reverse());
  assert.equal(reversed.signed, -6);
  assert.equal(reversed.area, 6);
});

test('concavity preserves a valid area', () => {
  const result = analyzePolygon([[-4, -2], [4, -2], [4, 4], [0, 2], [-4, 4]]);
  assert.equal(result.signed, 40);
  assert.equal(result.area, 40);
});

test('crossings, backtracking and repeated vertices have no simple area', () => {
  for (const points of [
    [[-4, -2], [4, 2], [-4, 2], [4, -2]],
    [[-4, -2], [4, -2], [0, -2], [0, 2]],
    [[0, 0], [4, 0], [0, 0], [0, 4]],
  ]) {
    const report = analyzePolygon(points);
    assert.equal(report.crossing, true);
    assert.equal(report.area, null);
  }
});

test('an incomplete path has no area and invalid coordinates fail', () => {
  assert.equal(analyzePolygon([[1, 1], [2, 3]]).signed, null);
  assert.throws(() => analyzePolygon([[9, 9]]), RangeError);
});
