import test from 'node:test';
import assert from 'node:assert/strict';
import { JSDOM } from 'jsdom';
import { createElement as h, act } from 'react';
import * as api from './index.js';

const {window} = new JSDOM('<button>Start</button><main></main>');
Object.assign(globalThis,{window,document:window.document,IS_REACT_ACT_ENVIRONMENT:true});
const {createRoot} = await import('react-dom/client');
const root = createRoot(document.querySelector('main'));
const render = element => act(()=>root.render(element));

test('stagger, cancellation and motion preference',async()=>{
  const delays=[];
  let cancelled=0;
  window.Element.prototype.animate=(_,opts)=>{
    delays.push(opts.delay);
    return {cancel(){cancelled++}};
  };
  const gallery = key=>h(api.StaggerLane,{step:35,replayKey:key},h('i'),h('i'));
  await render(gallery(1));
  assert.deepEqual(delays,[0,35]);
  window.matchMedia=()=>({matches:true});
  await render(gallery(2));
  assert.equal(cancelled,2);
  assert.equal(delays.length,2);
  await act(()=>root.unmount());
});
