import { test } from 'node:test';
import assert from 'node:assert/strict';
import firebase from 'firebase/compat/app';
import 'firebase/compat/firestore';
import { initStore } from '../store.js';
import { addPost, fetchPosts, updateUserPost } from '../actions/PostActions.js';

test('Redux and Firestore compat contracts: input, snapshot, write and unsubscribe', async (t) => {
  const original = firebase.firestore;
  let written, unsubscribed = false;
  const query = {
    orderBy(field, order) { assert.deepEqual([field, order], ['timestamp', 'desc']); return this; },
    limit(n) { assert.equal(n, 50); return this; },
    onSnapshot(callback) {
      callback([{id:'p1', data:()=>({post:'existing'})}]);
      return () => { unsubscribed = true; };
    },
    async add(data) { written = data; }
  };
  firebase.firestore = Object.assign(() => ({collection(name) { assert.equal(name, 'posts'); return query; }}), {FieldValue: original.FieldValue});
  t.after(() => { firebase.firestore = original; });
  const store = initStore();
  store.dispatch(updateUserPost('hello'));
  store.dispatch({type:'unrelated'});
  assert.equal(store.getState().userPost,'hello');
  const unsubscribe = store.dispatch(fetchPosts());
  assert.deepEqual(store.getState().posts,[{id:'p1',post:'existing'}]);
  await store.dispatch(addPost('hello'));
  assert.equal(written.post,'hello');
  assert.ok(written.timestamp);
  assert.equal(store.getState().userPost,'');
  unsubscribe();
  assert.ok(unsubscribed);
});
