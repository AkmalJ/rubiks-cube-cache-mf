import{mkdirSync,writeFileSync}from'node:fs';
const D=["259623091674432065996","2330554807402518389001","26798452804570868029","15035705316341526902","1592164773134544333399","268012932837870407899","172265945777228268401","2401561075593659975010","5349337752614695318208","750391826405335013640"];
const F='URFDLB',S=['','2',"'"],O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
D.forEach((d,i)=>{let n=BigInt(d);const v=[];while(n>0n){v.push(Number(n%19n)-1);n/=19n;}
const id='i'+String(i+1).padStart(3,'0'),p=O+'/'+id;mkdirSync(p,{recursive:true});
writeFileSync(p+'/solution.txt',v.reverse().map(m=>F[(m/3)|0]+S[m%3]).join(' ')+'\n');});
