import test from 'node:test';
import assert from 'node:assert/strict';
import {cloudflareWorkspaceReply,CHAT_MODELS,resetChatModel} from '../src/cloudflare-ai.js';

const env=(handler)=>({CLOUDFLARE_AI_ENABLED:'true',CLOUDFLARE_AI_ONLY:'true',CLOUDFLARE_AI_ACCOUNT_ID:'a'.repeat(32),CLOUDFLARE_AI_TOKEN:'t'.repeat(24),
  CLOUDFLARE_AI_FETCH:async(url)=>handler(url.split('/ai/run/')[1])});
const ok=(result)=>new Response(JSON.stringify({success:true,result}),{status:200});
const gone=()=>new Response('{}',{status:410});

test('a retired model (410) falls through to the next current model, and the winner is remembered',async()=>{
  resetChatModel();const calls=[];
  const e=env(model=>{calls.push(model);return model===CHAT_MODELS[0]?gone():ok({response:'Oi! Posso ajudar.'});});
  assert.equal(await cloudflareWorkspaceReply(e,'Atenda a loja.','oi'),'Oi! Posso ajudar.');
  assert.deepEqual(calls,[CHAT_MODELS[0],CHAT_MODELS[1]]);
  calls.length=0;
  await cloudflareWorkspaceReply(e,'Atenda a loja.','oi de novo');
  assert.deepEqual(calls,[CHAT_MODELS[1]]);
});

test('the retired llama-3.1-8b-instruct-fp8 is only the last resort',()=>{
  assert.equal(CHAT_MODELS.at(-1),'@cf/meta/llama-3.1-8b-instruct-fp8');
});

test('an auth error stops at once instead of trying every model',async()=>{
  resetChatModel();let n=0;
  await assert.rejects(cloudflareWorkspaceReply(env(()=>{n++;return new Response('{}',{status:401});}),'x','oi'),/401/);
  assert.equal(n,1);
});

test('OpenAI-style answers and <think> blocks are read correctly',async()=>{
  resetChatModel();
  const e=env(()=>ok({choices:[{message:{content:'<think>plano</think> Resposta final'}}]}));
  assert.equal(await cloudflareWorkspaceReply(e,'x','oi'),'Resposta final');
});
