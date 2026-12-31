import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {futureIntro,pagePath,moved} from '../routes.mjs'
import {introduction} from '../future-text.mjs'
import {forceN,signalMW} from '../future-calc.mjs'
import {loads} from '../future-figures.mjs'
import {futureChapters} from '../future.mjs'

test('単位換算・面積の二乗則と光変調器の電力',()=>{
  assert.deepEqual(loads,[10,20,30])
  assert.equal(loads[2]/loads[1],1.5)
  assert.deepEqual([1,10,20].map(cm=>forceN(cm,2.5)),[250,25000,100000])
  assert.equal(forceN(20,10),400000)
  assert.deepEqual([110,130].map(r=>signalMW(r).toFixed(3)),['0.649','0.767'])
})
const read=p=>readFileSync('dist'+p+'index.html','utf8')
for(const base of ['/','/en/'])test('序章は独立した記事。本文と5図、12の調査項目のリンク '+base,()=>{
  const url=base+pagePath(futureIntro)
  assert.equal(url,base+'future/introduction/')
  assert.ok(!moved.includes(futureIntro))
  const article=read(url), parent=base+'future/'
  assert.ok(read(parent).includes('href="'+url+'"'))
  const data=JSON.parse(article.match(/<script type="application\/ld\+json">(.*?)<\/script>/)[1])
  assert.equal(data['@type'],'Article')
  assert.deepEqual(data.isPartOf.map(c=>c.url),['https://features.bussei.jp'+parent])
  for(const [id] of introduction)assert.ok(article.includes('href="#'+id+'"')&&article.includes('id="'+id+'"'))
  for(const row of futureChapters.flatMap(c=>c.topics)){
    assert.ok(article.includes('href="'+parent+'#'+row.id+'"'))
    assert.ok(article.includes('href="'+row.url+'"'))
  }
  assert.equal(article.match(/<figure /g).length,5)
  assert.equal(article.match(/<math /g).length,4)
  for(const value of [120,30])assert.ok(article.includes(value+' K'))
  assert.ok(article.includes('d5470-17r24'))
  for(const c of article.matchAll(/<figcaption>(.*?)<\/figcaption>/gs))assert.match(c[1],/href="#ref-/)
  for(const marker of ['s42004-026-02293-z','s41928-026-01724-y','20260006849','409 Wh/kg','0.649 mW','25,000 N'])assert.ok(article.includes(marker),marker)
})
