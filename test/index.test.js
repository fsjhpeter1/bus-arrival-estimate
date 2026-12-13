import test from 'node:test'; import assert from 'node:assert/strict';
import {estimateArrival,arrivalLabel} from '../src/index.js';
test('basic estimate',()=>{const r=estimateArrival({distanceMeters:5000,speedKmh:30,stopsRemaining:3});assert.equal(r.seconds,660);assert.equal(r.minutes,11);assert.equal(arrivalLabel(r),'約 11 分鐘');});
test('arriving soon label',()=>{const r=estimateArrival({distanceMeters:100,speedKmh:30});assert.equal(arrivalLabel(r),'即將進站');});
test('traffic slows estimate',()=>{const a=estimateArrival({distanceMeters:10000,speedKmh:40});const b=estimateArrival({distanceMeters:10000,speedKmh:40,trafficFactor:1.5});assert.ok(b.seconds>a.seconds);});
test('eta uses provided now',()=>{const now=new Date('2026-01-01T08:00:00Z');const r=estimateArrival({distanceMeters:0,now});assert.equal(r.eta.getTime(),now.getTime());});
test('invalid input throws',()=>assert.throws(()=>estimateArrival({distanceMeters:-1})));
