var z0=Object.create;var th=Object.defineProperty;var B0=Object.getOwnPropertyDescriptor;var H0=Object.getOwnPropertyNames;var G0=Object.getPrototypeOf,V0=Object.prototype.hasOwnProperty;var W0=i=>{throw TypeError(i)};var X0=(i,t)=>()=>(t||i((t={exports:{}}).exports,t),t.exports),Ka=(i,t)=>{for(var e in t)th(i,e,{get:t[e],enumerable:!0})},Y0=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of H0(t))!V0.call(i,s)&&s!==e&&th(i,s,{get:()=>t[s],enumerable:!(n=B0(t,s))||n.enumerable});return i};var _f=(i,t,e)=>(e=i!=null?z0(G0(i)):{},Y0(t||!i||!i.__esModule?th(e,"default",{value:i,enumerable:!0}):e,i));var Lr=(i,t,e)=>t.has(i)?W0("Cannot add the same private member more than once"):t instanceof WeakSet?t.add(i):t.set(i,e);var pd=X0((CE,fd)=>{"use strict";var nt={};nt.generateIdentifier=function(){return Math.random().toString(36).substring(2,12)};nt.localCName=nt.generateIdentifier();nt.splitLines=function(i){return i.trim().split(`
`).map(t=>t.trim())};nt.splitSections=function(i){return i.split(`
m=`).map((e,n)=>(n>0?"m="+e:e).trim()+`\r
`)};nt.getDescription=function(i){let t=nt.splitSections(i);return t&&t[0]};nt.getMediaSections=function(i){let t=nt.splitSections(i);return t.shift(),t};nt.matchPrefix=function(i,t){return nt.splitLines(i).filter(e=>e.indexOf(t)===0)};nt.parseCandidate=function(i){let t;i.indexOf("a=candidate:")===0?t=i.substring(12).split(" "):t=i.substring(10).split(" ");let e={foundation:t[0],component:{1:"rtp",2:"rtcp"}[t[1]]||t[1],protocol:t[2].toLowerCase(),priority:parseInt(t[3],10),ip:t[4],address:t[4],port:parseInt(t[5],10),type:t[7]};for(let n=8;n<t.length;n+=2)switch(t[n]){case"raddr":e.relatedAddress=t[n+1];break;case"rport":e.relatedPort=parseInt(t[n+1],10);break;case"tcptype":e.tcpType=t[n+1];break;case"ufrag":e.ufrag=t[n+1],e.usernameFragment=t[n+1];break;default:e[t[n]]===void 0&&(e[t[n]]=t[n+1]);break}return e};nt.writeCandidate=function(i){let t=[];t.push(i.foundation);let e=i.component;e==="rtp"?t.push(1):e==="rtcp"?t.push(2):t.push(e),t.push(i.protocol.toUpperCase()),t.push(i.priority),t.push(i.address||i.ip),t.push(i.port);let n=i.type;return t.push("typ"),t.push(n),n!=="host"&&i.relatedAddress&&i.relatedPort!==void 0&&(t.push("raddr"),t.push(i.relatedAddress),t.push("rport"),t.push(i.relatedPort)),i.tcpType&&i.protocol.toLowerCase()==="tcp"&&(t.push("tcptype"),t.push(i.tcpType)),(i.usernameFragment||i.ufrag)&&(t.push("ufrag"),t.push(i.usernameFragment||i.ufrag)),"candidate:"+t.join(" ")};nt.parseIceOptions=function(i){return i.substring(14).split(" ")};nt.parseRtpMap=function(i){let t=i.substring(9).split(" "),e={payloadType:parseInt(t.shift(),10)};return t=t[0].split("/"),e.name=t[0],e.clockRate=parseInt(t[1],10),e.channels=t.length===3?parseInt(t[2],10):1,e.numChannels=e.channels,e};nt.writeRtpMap=function(i){let t=i.payloadType;i.preferredPayloadType!==void 0&&(t=i.preferredPayloadType);let e=i.channels||i.numChannels||1;return"a=rtpmap:"+t+" "+i.name+"/"+i.clockRate+(e!==1?"/"+e:"")+`\r
`};nt.parseExtmap=function(i){let t=i.substring(9).split(" ");return{id:parseInt(t[0],10),direction:t[0].indexOf("/")>0?t[0].split("/")[1]:"sendrecv",uri:t[1],attributes:t.slice(2).join(" ")}};nt.writeExtmap=function(i){return"a=extmap:"+(i.id||i.preferredId)+(i.direction&&i.direction!=="sendrecv"?"/"+i.direction:"")+" "+i.uri+(i.attributes?" "+i.attributes:"")+`\r
`};nt.parseFmtp=function(i){let t={},e=i.substring(i.indexOf(" ")+1).split(";");for(let n=0;n<e.length;n++){let[s,...r]=e[n].trim().split("=");t[s.trim()]=r.length?r.join("="):void 0}return t};nt.writeFmtp=function(i){let t="",e=i.payloadType;if(i.preferredPayloadType!==void 0&&(e=i.preferredPayloadType),i.parameters&&Object.keys(i.parameters).length){let n=[];Object.keys(i.parameters).forEach(s=>{i.parameters[s]!==void 0?n.push(s+"="+i.parameters[s]):n.push(s)}),t+="a=fmtp:"+e+" "+n.join(";")+`\r
`}return t};nt.parseRtcpFb=function(i){let t=i.substring(i.indexOf(" ")+1).split(" ");return{type:t.shift(),parameter:t.join(" ")}};nt.writeRtcpFb=function(i){let t="",e=i.payloadType;return i.preferredPayloadType!==void 0&&(e=i.preferredPayloadType),i.rtcpFeedback&&i.rtcpFeedback.length&&i.rtcpFeedback.forEach(n=>{t+="a=rtcp-fb:"+e+" "+n.type+(n.parameter&&n.parameter.length?" "+n.parameter:"")+`\r
`}),t};nt.parseSsrcMedia=function(i){let t=i.indexOf(" "),e={ssrc:parseInt(i.substring(7,t),10)},n=i.indexOf(":",t);return n>-1?(e.attribute=i.substring(t+1,n),e.value=i.substring(n+1)):e.attribute=i.substring(t+1),e};nt.parseSsrcGroup=function(i){let t=i.substring(13).split(" ");return{semantics:t.shift(),ssrcs:t.map(e=>parseInt(e,10))}};nt.getMid=function(i){let t=nt.matchPrefix(i,"a=mid:")[0];if(t)return t.substring(6)};nt.parseFingerprint=function(i){let t=i.substring(14).split(" ");return{algorithm:t[0].toLowerCase(),value:t[1].toUpperCase()}};nt.getDtlsParameters=function(i,t){return{role:"auto",fingerprints:nt.matchPrefix(i+t,"a=fingerprint:").map(nt.parseFingerprint)}};nt.writeDtlsParameters=function(i,t){let e="a=setup:"+t+`\r
`;return i.fingerprints.forEach(n=>{e+="a=fingerprint:"+n.algorithm+" "+n.value+`\r
`}),e};nt.parseCryptoLine=function(i){let t=i.substring(9).split(" ");return{tag:parseInt(t[0],10),cryptoSuite:t[1],keyParams:t[2],sessionParams:t.slice(3)}};nt.writeCryptoLine=function(i){return"a=crypto:"+i.tag+" "+i.cryptoSuite+" "+(typeof i.keyParams=="object"?nt.writeCryptoKeyParams(i.keyParams):i.keyParams)+(i.sessionParams?" "+i.sessionParams.join(" "):"")+`\r
`};nt.parseCryptoKeyParams=function(i){if(i.indexOf("inline:")!==0)return null;let t=i.substring(7).split("|");return{keyMethod:"inline",keySalt:t[0],lifeTime:t[1],mkiValue:t[2]?t[2].split(":")[0]:void 0,mkiLength:t[2]?t[2].split(":")[1]:void 0}};nt.writeCryptoKeyParams=function(i){return i.keyMethod+":"+i.keySalt+(i.lifeTime?"|"+i.lifeTime:"")+(i.mkiValue&&i.mkiLength?"|"+i.mkiValue+":"+i.mkiLength:"")};nt.getCryptoParameters=function(i,t){return nt.matchPrefix(i+t,"a=crypto:").map(nt.parseCryptoLine)};nt.getIceParameters=function(i,t){let e=nt.matchPrefix(i+t,"a=ice-ufrag:")[0],n=nt.matchPrefix(i+t,"a=ice-pwd:")[0];return e&&n?{usernameFragment:e.substring(12),password:n.substring(10)}:null};nt.writeIceParameters=function(i){let t="a=ice-ufrag:"+i.usernameFragment+`\r
a=ice-pwd:`+i.password+`\r
`;return i.iceLite&&(t+=`a=ice-lite\r
`),t};nt.parseRtpParameters=function(i){let t={codecs:[],headerExtensions:[],fecMechanisms:[],rtcp:[]},n=nt.splitLines(i)[0].split(" ");t.profile=n[2];for(let r=3;r<n.length;r++){let a=n[r],o=nt.matchPrefix(i,"a=rtpmap:"+a+" ")[0];if(o){let c=nt.parseRtpMap(o),l=nt.matchPrefix(i,"a=fmtp:"+a+" ");switch(c.parameters=l.length?nt.parseFmtp(l[0]):{},c.rtcpFeedback=nt.matchPrefix(i,"a=rtcp-fb:"+a+" ").map(nt.parseRtcpFb),t.codecs.push(c),c.name.toUpperCase()){case"RED":case"ULPFEC":t.fecMechanisms.push(c.name.toUpperCase());break;default:break}}}nt.matchPrefix(i,"a=extmap:").forEach(r=>{t.headerExtensions.push(nt.parseExtmap(r))});let s=nt.matchPrefix(i,"a=rtcp-fb:* ").map(nt.parseRtcpFb);return t.codecs.forEach(r=>{s.forEach(a=>{r.rtcpFeedback.find(c=>c.type===a.type&&c.parameter===a.parameter)||r.rtcpFeedback.push(a)})}),t};nt.writeRtpDescription=function(i,t){let e="";e+="m="+i+" ",e+=t.codecs.length>0?"9":"0",e+=" "+(t.profile||"UDP/TLS/RTP/SAVPF")+" ",e+=t.codecs.map(s=>s.preferredPayloadType!==void 0?s.preferredPayloadType:s.payloadType).join(" ")+`\r
`,e+=`c=IN IP4 0.0.0.0\r
`,e+=`a=rtcp:9 IN IP4 0.0.0.0\r
`,t.codecs.forEach(s=>{e+=nt.writeRtpMap(s),e+=nt.writeFmtp(s),e+=nt.writeRtcpFb(s)});let n=0;return t.codecs.forEach(s=>{s.maxptime>n&&(n=s.maxptime)}),n>0&&(e+="a=maxptime:"+n+`\r
`),t.headerExtensions&&t.headerExtensions.forEach(s=>{e+=nt.writeExtmap(s)}),e};nt.parseRtpEncodingParameters=function(i){let t=[],e=nt.parseRtpParameters(i),n=e.fecMechanisms.indexOf("RED")!==-1,s=e.fecMechanisms.indexOf("ULPFEC")!==-1,r=nt.matchPrefix(i,"a=ssrc:").map(h=>nt.parseSsrcMedia(h)).filter(h=>h.attribute==="cname"),a=r.length>0&&r[0].ssrc,o,c=nt.matchPrefix(i,"a=ssrc-group:FID").map(h=>h.substring(17).split(" ").map(d=>parseInt(d,10)));c.length>0&&c[0].length>1&&c[0][0]===a&&(o=c[0][1]),e.codecs.forEach(h=>{if(h.name.toUpperCase()==="RTX"&&h.parameters.apt){let u={ssrc:a,codecPayloadType:parseInt(h.parameters.apt,10)};a&&o&&(u.rtx={ssrc:o}),t.push(u),n&&(u=JSON.parse(JSON.stringify(u)),u.fec={ssrc:a,mechanism:s?"red+ulpfec":"red"},t.push(u))}}),t.length===0&&a&&t.push({ssrc:a});let l=nt.matchPrefix(i,"b=");return l.length&&(l[0].indexOf("b=TIAS:")===0?l=parseInt(l[0].substring(7),10):l[0].indexOf("b=AS:")===0?l=parseInt(l[0].substring(5),10)*1e3*.95-2e3*8:l=void 0,t.forEach(h=>{h.maxBitrate=l})),t};nt.parseRtcpParameters=function(i){let t={},e=nt.matchPrefix(i,"a=ssrc:").map(r=>nt.parseSsrcMedia(r)).filter(r=>r.attribute==="cname")[0];e&&(t.cname=e.value,t.ssrc=e.ssrc);let n=nt.matchPrefix(i,"a=rtcp-rsize");t.reducedSize=n.length>0,t.compound=n.length===0;let s=nt.matchPrefix(i,"a=rtcp-mux");return t.mux=s.length>0,t};nt.writeRtcpParameters=function(i){let t="";return i.reducedSize&&(t+=`a=rtcp-rsize\r
`),i.mux&&(t+=`a=rtcp-mux\r
`),i.ssrc!==void 0&&i.cname&&(t+="a=ssrc:"+i.ssrc+" cname:"+i.cname+`\r
`),t};nt.parseMsid=function(i){let t,e=nt.matchPrefix(i,"a=msid:");if(e.length===1)return t=e[0].substring(7).split(" "),{stream:t[0],track:t[1]};let n=nt.matchPrefix(i,"a=ssrc:").map(s=>nt.parseSsrcMedia(s)).filter(s=>s.attribute==="msid");if(n.length>0)return t=n[0].value.split(" "),{stream:t[0],track:t[1]}};nt.parseSctpDescription=function(i){let t=nt.parseMLine(i),e=nt.matchPrefix(i,"a=max-message-size:"),n;e.length>0&&(n=parseInt(e[0].substring(19),10)),isNaN(n)&&(n=65536);let s=nt.matchPrefix(i,"a=sctp-port:");if(s.length>0)return{port:parseInt(s[0].substring(12),10),protocol:t.fmt,maxMessageSize:n};let r=nt.matchPrefix(i,"a=sctpmap:");if(r.length>0){let a=r[0].substring(10).split(" ");return{port:parseInt(a[0],10),protocol:a[1],maxMessageSize:n}}};nt.writeSctpDescription=function(i,t){let e=[];return i.protocol!=="DTLS/SCTP"?e=["m="+i.kind+" 9 "+i.protocol+" "+t.protocol+`\r
`,`c=IN IP4 0.0.0.0\r
`,"a=sctp-port:"+t.port+`\r
`]:e=["m="+i.kind+" 9 "+i.protocol+" "+t.port+`\r
`,`c=IN IP4 0.0.0.0\r
`,"a=sctpmap:"+t.port+" "+t.protocol+` 65535\r
`],t.maxMessageSize!==void 0&&e.push("a=max-message-size:"+t.maxMessageSize+`\r
`),e.join("")};nt.generateSessionId=function(){return Math.random().toString().substr(2,22)};nt.writeSessionBoilerplate=function(i,t,e){let n,s=t!==void 0?t:2;return i?n=i:n=nt.generateSessionId(),`v=0\r
o=`+(e||"thisisadapterortc")+" "+n+" "+s+` IN IP4 127.0.0.1\r
s=-\r
t=0 0\r
`};nt.getDirection=function(i,t){let e=nt.splitLines(i);for(let n=0;n<e.length;n++)switch(e[n]){case"a=sendrecv":case"a=sendonly":case"a=recvonly":case"a=inactive":return e[n].substring(2);default:}return t?nt.getDirection(t):"sendrecv"};nt.getKind=function(i){return nt.splitLines(i)[0].split(" ")[0].substring(2)};nt.isRejected=function(i){return i.split(" ",2)[1]==="0"};nt.parseMLine=function(i){let e=nt.splitLines(i)[0].substring(2).split(" ");return{kind:e[0],port:parseInt(e[1],10),protocol:e[2],fmt:e.slice(3).join(" ")}};nt.parseOLine=function(i){let e=nt.matchPrefix(i,"o=")[0].substring(2).split(" ");return{username:e[0],sessionId:e[1],sessionVersion:parseInt(e[2],10),netType:e[3],addressType:e[4],address:e[5]}};nt.isValidSDP=function(i){if(typeof i!="string"||i.length===0)return!1;let t=nt.splitLines(i);for(let e=0;e<t.length;e++)if(t[e].length<2||t[e].charAt(1)!=="=")return!1;return!0};typeof fd=="object"&&(fd.exports=nt)});var Yf=0,Ph=1,qf=2;var oa=1,$f=2,sr=3,ts=0,qe=1,gn=2,ys=0,rr=1,Ih=2,kh=3,Dh=4,Jf=5;var vs=100,Zf=101,Kf=102,jf=103,Qf=104,tp=200,ep=201,np=202,ip=203,Nh=204,Uh=205,sp=206,rp=207,ap=208,op=209,cp=210,lp=211,hp=212,up=213,dp=214,wo=0,Ao=1,Co=2,qs=3,Lo=4,Po=5,Io=6,ko=7,oc=0,fp=1,pp=2,ui=0,Oh=1,Fh=2,zh=3,Bh=4,Hh=5,Gh=6,Vh=7;var Wh=300,Ss=301,ar=302,cc=303,lc=304,$s=1e3,si=1001,Do=1002,Ge=1003,mp=1004;var ca=1005;var hn=1006,hc=1007;var Li=1008;var xn=1009,Xh=1010,Yh=1011,or=1012,uc=1013,Jn=1014,Zn=1015,Kn=1016,dc=1017,fc=1018,bs=1020,qh=35902,$h=35899,Jh=1021,Zh=1022,jn=1023,wi=1026,Pi=1027,Kh=1028,pc=1029,es=1030,mc=1031;var gc=1033,la=33776,ha=33777,ua=33778,da=33779,xc=35840,_c=35841,yc=35842,vc=35843,Sc=36196,bc=37492,Mc=37496,Tc=37488,Ec=37489,fa=37490,Rc=37491,wc=37808,Ac=37809,Cc=37810,Lc=37811,Pc=37812,Ic=37813,kc=37814,Dc=37815,Nc=37816,Uc=37817,Oc=37818,Fc=37819,zc=37820,Bc=37821,Hc=36492,Gc=36494,Vc=36495,Wc=36283,Xc=36284,pa=36285,Yc=36286;var Or=2300,No=2301,To=2302,Th=2303,Eh=2400,Rh=2401,wh=2402;var gp=3200;var ma=0,xp=1,Ii="",cn="srgb",Fr="srgb-linear",zr="linear",le="srgb";var Eo=7680;var _p=519,yp=512,vp=513,Sp=514,jh=515,bp=516,Mp=517,Qh=518,tu=519,Tp=35044;var eu="300 es",Nn=2e3,Js=2001;function q0(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function $0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Br(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ep(){let i=Br("canvas");return i.style.display="block",i}var yf={},Zs=null;function nu(...i){let t="THREE."+i.shift();Zs?Zs("log",t,...i):console.log(t,...i)}function Rp(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ot(...i){i=Rp(i);let t="THREE."+i.shift();if(Zs)Zs("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Ht(...i){i=Rp(i);let t="THREE."+i.shift();if(Zs)Zs("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Ur(...i){let t=i.join(" ");t in yf||(yf[t]=!0,Ot(...i))}function wp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Ap={[wo]:wo,[Co]:Io,[Lo]:Lo,[qs]:Po,[Ao]:Ao,[Io]:Co,[ko]:ko,[Po]:qs},ri=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Ze=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ro=Math.PI/180,Uo=180/Math.PI;function ga(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ze[i&255]+Ze[i>>8&255]+Ze[i>>16&255]+Ze[i>>24&255]+"-"+Ze[t&255]+Ze[t>>8&255]+"-"+Ze[t>>16&15|64]+Ze[t>>24&255]+"-"+Ze[e&63|128]+Ze[e>>8&255]+"-"+Ze[e>>16&255]+Ze[e>>24&255]+Ze[n&255]+Ze[n>>8&255]+Ze[n>>16&255]+Ze[n>>24&255]).toLowerCase()}function re(i,t,e){return Math.max(t,Math.min(e,i))}function J0(i,t){return(i%t+t)%t}function eh(i,t,e){return(1-e)*i+e*t}function Cp(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function iu(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Z0(i,t){if(t.constructor===Float32Array)return i;let e=iu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function K0(i,t){if(t.constructor===Float32Array)return i;let e=iu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var cu=class cu{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(re(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};cu.prototype.isVector2=!0;var qt=cu,ai=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],f=r[a+1],g=r[a+2],y=r[a+3];if(u!==y||c!==d||l!==f||h!==g){let m=c*d+l*f+h*g+u*y;m<0&&(d=-d,f=-f,g=-g,y=-y,m=-m);let p=1-o;if(m<.9995){let _=Math.acos(m),T=Math.sin(_);p=Math.sin(p*_)/T,o=Math.sin(o*_)/T,c=c*p+d*o,l=l*p+f*o,h=h*p+g*o,u=u*p+y*o}else{c=c*p+d*o,l=l*p+f*o,h=h*p+g*o,u=u*p+y*o;let _=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=_,l*=_,h*=_,u*=_}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[a],d=r[a+1],f=r[a+2],g=r[a+3];return t[e]=o*g+h*u+c*f-l*d,t[e+1]=c*g+h*d+l*u-o*f,t[e+2]=l*g+h*f+o*d-c*u,t[e+3]=h*g-o*u-c*d-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),u=o(r/2),d=c(n/2),f=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"YZX":this._x=d*h*u+l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u-d*f*g;break;case"XZY":this._x=d*h*u-l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u+d*f*g;break;default:Ot("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(a-s)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+l)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-l)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(re(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-e;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},lu=class lu{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(vf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(vf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+c*l+a*u-o*h,this.y=n+c*h+o*l-r*u,this.z=s+c*u+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this.z=re(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this.z=re(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return nh.copy(this).projectOnVector(t),this.sub(nh)}reflect(t){return this.sub(nh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(re(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};lu.prototype.isVector3=!0;var k=lu,nh=new k,vf=new ai,hu=class hu{constructor(t,e,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l)}set(t,e,n,s,r,a,o,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],y=s[0],m=s[3],p=s[6],_=s[1],T=s[4],S=s[7],w=s[2],E=s[5],x=s[8];return r[0]=a*y+o*_+c*w,r[3]=a*m+o*T+c*E,r[6]=a*p+o*S+c*x,r[1]=l*y+h*_+u*w,r[4]=l*m+h*T+u*E,r[7]=l*p+h*S+u*x,r[2]=d*y+f*_+g*w,r[5]=d*m+f*T+g*E,r[8]=d*p+f*S+g*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=h*a-o*l,d=o*c-h*r,f=l*r-a*c,g=e*u+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return t[0]=u*y,t[1]=(s*l-h*n)*y,t[2]=(o*n-s*a)*y,t[3]=d*y,t[4]=(h*e-s*c)*y,t[5]=(s*r-o*e)*y,t[6]=f*y,t[7]=(n*c-l*e)*y,t[8]=(a*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return Ur("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ih.makeScale(t,e)),this}rotate(t){return Ur("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ih.makeRotation(-t)),this}translate(t,e){return Ur("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ih.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};hu.prototype.isMatrix3=!0;var Vt=hu,ih=new Vt,Sf=new Vt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),bf=new Vt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function j0(){let i={enabled:!0,workingColorSpace:Fr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===le&&(s.r=Ri(s.r),s.g=Ri(s.g),s.b=Ri(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===le&&(s.r=Ys(s.r),s.g=Ys(s.g),s.b=Ys(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ii?zr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Fr]:{primaries:t,whitePoint:n,transfer:zr,toXYZ:Sf,fromXYZ:bf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:cn},outputColorSpaceConfig:{drawingBufferColorSpace:cn}},[cn]:{primaries:t,whitePoint:n,transfer:le,toXYZ:Sf,fromXYZ:bf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:cn}}}),i}var ne=j0();function Ri(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ys(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ks,Oo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ks===void 0&&(ks=Br("canvas")),ks.width=t.width,ks.height=t.height;let s=ks.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=ks}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Br("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ri(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ri(e[n]/255)*255):e[n]=Ri(e[n]);return{data:e,width:t.width,height:t.height}}else return Ot("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Q0=0,Ks=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Q0++}),this.uuid=ga(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(sh(s[a].image)):r.push(sh(s[a]))}else r=sh(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function sh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Oo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ot("Texture: Unable to serialize Texture."),{})}var tg=0,rh=new k,un=class i extends ri{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=si,s=si,r=hn,a=Li,o=jn,c=xn,l=i.DEFAULT_ANISOTROPY,h=Ii){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:tg++}),this.uuid=ga(),this.name="",this.source=new Ks(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new qt(0,0),this.repeat=new qt(1,1),this.center=new qt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Vt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(rh).x}get height(){return this.source.getSize(rh).y}get depth(){return this.source.getSize(rh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Ot(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ot(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Wh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case $s:t.x=t.x-Math.floor(t.x);break;case si:t.x=t.x<0?0:1;break;case Do:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case $s:t.y=t.y-Math.floor(t.y);break;case si:t.y=t.y<0?0:1;break;case Do:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};un.DEFAULT_IMAGE=null;un.DEFAULT_MAPPING=Wh;un.DEFAULT_ANISOTROPY=1;var uu=class uu{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],g=c[9],y=c[2],m=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-y)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+y)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let T=(l+1)/2,S=(f+1)/2,w=(p+1)/2,E=(h+d)/4,x=(u+y)/4,M=(g+m)/4;return T>S&&T>w?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=E/n,r=x/n):S>w?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=E/s,r=M/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=x/r,s=M/r),this.set(n,s,r,e),this}let _=Math.sqrt((m-g)*(m-g)+(u-y)*(u-y)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(u-y)/_,this.z=(d-h)/_,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this.z=re(this.z,t.z,e.z),this.w=re(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this.z=re(this.z,t,e),this.w=re(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};uu.prototype.isVector4=!0;var Me=uu,Fo=class extends ri{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:hn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Me(0,0,t,e),this.scissorTest=!1,this.viewport=new Me(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new un({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:hn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ks(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},wn=class extends Fo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Hr=class extends un{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ge,this.minFilter=Ge,this.wrapR=si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var zo=class extends un{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ge,this.minFilter=Ge,this.wrapR=si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ac=class ac{constructor(t,e,n,s,r,a,o,c,l,h,u,d,f,g,y,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l,h,u,d,f,g,y,m)}set(t,e,n,s,r,a,o,c,l,h,u,d,f,g,y,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=y,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ac().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Ds.setFromMatrixColumn(t,0).length(),r=1/Ds.setFromMatrixColumn(t,1).length(),a=1/Ds.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,f=a*u,g=o*h,y=o*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=f+g*l,e[5]=d-y*l,e[9]=-o*c,e[2]=y-d*l,e[6]=g+f*l,e[10]=a*c}else if(t.order==="YXZ"){let d=c*h,f=c*u,g=l*h,y=l*u;e[0]=d+y*o,e[4]=g*o-f,e[8]=a*l,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-g,e[6]=y+d*o,e[10]=a*c}else if(t.order==="ZXY"){let d=c*h,f=c*u,g=l*h,y=l*u;e[0]=d-y*o,e[4]=-a*u,e[8]=g+f*o,e[1]=f+g*o,e[5]=a*h,e[9]=y-d*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let d=a*h,f=a*u,g=o*h,y=o*u;e[0]=c*h,e[4]=g*l-f,e[8]=d*l+y,e[1]=c*u,e[5]=y*l+d,e[9]=f*l-g,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let d=a*c,f=a*l,g=o*c,y=o*l;e[0]=c*h,e[4]=y-d*u,e[8]=g*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=f*u+g,e[10]=d-y*u}else if(t.order==="XZY"){let d=a*c,f=a*l,g=o*c,y=o*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+y,e[5]=a*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=o*h,e[10]=y*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(eg,t,ng)}lookAt(t,e,n){let s=this.elements;return Tn.subVectors(t,e),Tn.lengthSq()===0&&(Tn.z=1),Tn.normalize(),Vi.crossVectors(n,Tn),Vi.lengthSq()===0&&(Math.abs(n.z)===1?Tn.x+=1e-4:Tn.z+=1e-4,Tn.normalize(),Vi.crossVectors(n,Tn)),Vi.normalize(),ja.crossVectors(Tn,Vi),s[0]=Vi.x,s[4]=ja.x,s[8]=Tn.x,s[1]=Vi.y,s[5]=ja.y,s[9]=Tn.y,s[2]=Vi.z,s[6]=ja.z,s[10]=Tn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],y=n[6],m=n[10],p=n[14],_=n[3],T=n[7],S=n[11],w=n[15],E=s[0],x=s[4],M=s[8],P=s[12],A=s[1],D=s[5],U=s[9],G=s[13],L=s[2],V=s[6],X=s[10],B=s[14],et=s[3],W=s[7],j=s[11],tt=s[15];return r[0]=a*E+o*A+c*L+l*et,r[4]=a*x+o*D+c*V+l*W,r[8]=a*M+o*U+c*X+l*j,r[12]=a*P+o*G+c*B+l*tt,r[1]=h*E+u*A+d*L+f*et,r[5]=h*x+u*D+d*V+f*W,r[9]=h*M+u*U+d*X+f*j,r[13]=h*P+u*G+d*B+f*tt,r[2]=g*E+y*A+m*L+p*et,r[6]=g*x+y*D+m*V+p*W,r[10]=g*M+y*U+m*X+p*j,r[14]=g*P+y*G+m*B+p*tt,r[3]=_*E+T*A+S*L+w*et,r[7]=_*x+T*D+S*V+w*W,r[11]=_*M+T*U+S*X+w*j,r[15]=_*P+T*G+S*B+w*tt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],y=t[7],m=t[11],p=t[15],_=c*f-l*d,T=o*f-l*u,S=o*d-c*u,w=a*f-l*h,E=a*d-c*h,x=a*u-o*h;return e*(y*_-m*T+p*S)-n*(g*_-m*w+p*E)+s*(g*T-y*w+p*x)-r*(g*S-y*E+m*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],c=t[2],l=t[6],h=t[10];return e*(a*h-o*l)-n*(r*h-o*c)+s*(r*l-a*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],y=t[13],m=t[14],p=t[15],_=e*o-n*a,T=e*c-s*a,S=e*l-r*a,w=n*c-s*o,E=n*l-r*o,x=s*l-r*c,M=h*y-u*g,P=h*m-d*g,A=h*p-f*g,D=u*m-d*y,U=u*p-f*y,G=d*p-f*m,L=_*G-T*U+S*D+w*A-E*P+x*M;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/L;return t[0]=(o*G-c*U+l*D)*V,t[1]=(s*U-n*G-r*D)*V,t[2]=(y*x-m*E+p*w)*V,t[3]=(d*E-u*x-f*w)*V,t[4]=(c*A-a*G-l*P)*V,t[5]=(e*G-s*A+r*P)*V,t[6]=(m*S-g*x-p*T)*V,t[7]=(h*x-d*S+f*T)*V,t[8]=(a*U-o*A+l*M)*V,t[9]=(n*A-e*U-r*M)*V,t[10]=(g*E-y*S+p*_)*V,t[11]=(u*S-h*E-f*_)*V,t[12]=(o*P-a*D-c*M)*V,t[13]=(e*D-n*P+s*M)*V,t[14]=(y*T-g*w-m*_)*V,t[15]=(h*w-u*T+d*_)*V,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,u=o+o,d=r*l,f=r*h,g=r*u,y=a*h,m=a*u,p=o*u,_=c*l,T=c*h,S=c*u,w=n.x,E=n.y,x=n.z;return s[0]=(1-(y+p))*w,s[1]=(f+S)*w,s[2]=(g-T)*w,s[3]=0,s[4]=(f-S)*E,s[5]=(1-(d+p))*E,s[6]=(m+_)*E,s[7]=0,s[8]=(g+T)*x,s[9]=(m-_)*x,s[10]=(1-(d+y))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Ds.set(s[0],s[1],s[2]).length(),o=Ds.set(s[4],s[5],s[6]).length(),c=Ds.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Wn.copy(this);let l=1/a,h=1/o,u=1/c;return Wn.elements[0]*=l,Wn.elements[1]*=l,Wn.elements[2]*=l,Wn.elements[4]*=h,Wn.elements[5]*=h,Wn.elements[6]*=h,Wn.elements[8]*=u,Wn.elements[9]*=u,Wn.elements[10]*=u,e.setFromRotationMatrix(Wn),n.x=a,n.y=o,n.z=c,this}makePerspective(t,e,n,s,r,a,o=Nn,c=!1){let l=this.elements,h=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s),g,y;if(c)g=r/(a-r),y=a*r/(a-r);else if(o===Nn)g=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===Js)g=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=y,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Nn,c=!1){let l=this.elements,h=2/(e-t),u=2/(n-s),d=-(e+t)/(e-t),f=-(n+s)/(n-s),g,y;if(c)g=1/(a-r),y=a/(a-r);else if(o===Nn)g=-2/(a-r),y=-(a+r)/(a-r);else if(o===Js)g=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=y,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};ac.prototype.isMatrix4=!0;var xe=ac,Ds=new k,Wn=new xe,eg=new k(0,0,0),ng=new k(1,1,1),Vi=new k,ja=new k,Tn=new k,Mf=new xe,Tf=new ai,Ai=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(re(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-re(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(re(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-re(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(re(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-re(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Ot("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Mf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Mf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Tf.setFromEuler(this),this.setFromQuaternion(Tf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ai.DEFAULT_ORDER="XYZ";var Gr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},ig=0,Ef=new k,Ns=new ai,vi=new xe,Qa=new k,Pr=new k,sg=new k,rg=new ai,Rf=new k(1,0,0),wf=new k(0,1,0),Af=new k(0,0,1),Cf={type:"added"},ag={type:"removed"},Us={type:"childadded",child:null},ah={type:"childremoved",child:null},Ie=class i extends ri{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ig++}),this.uuid=ga(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new k,e=new Ai,n=new ai,s=new k(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new xe},normalMatrix:{value:new Vt}}),this.matrix=new xe,this.matrixWorld=new xe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Gr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ns.setFromAxisAngle(t,e),this.quaternion.multiply(Ns),this}rotateOnWorldAxis(t,e){return Ns.setFromAxisAngle(t,e),this.quaternion.premultiply(Ns),this}rotateX(t){return this.rotateOnAxis(Rf,t)}rotateY(t){return this.rotateOnAxis(wf,t)}rotateZ(t){return this.rotateOnAxis(Af,t)}translateOnAxis(t,e){return Ef.copy(t).applyQuaternion(this.quaternion),this.position.add(Ef.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Rf,t)}translateY(t){return this.translateOnAxis(wf,t)}translateZ(t){return this.translateOnAxis(Af,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(vi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Qa.copy(t):Qa.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Pr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?vi.lookAt(Pr,Qa,this.up):vi.lookAt(Qa,Pr,this.up),this.quaternion.setFromRotationMatrix(vi),s&&(vi.extractRotation(s.matrixWorld),Ns.setFromRotationMatrix(vi),this.quaternion.premultiply(Ns.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ht("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Cf),Us.child=t,this.dispatchEvent(Us),Us.child=null):Ht("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ag),ah.child=t,this.dispatchEvent(ah),ah.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),vi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),vi.multiply(t.parent.matrixWorld)),t.applyMatrix4(vi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Cf),Us.child=t,this.dispatchEvent(Us),Us.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pr,t,sg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pr,rg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ie.DEFAULT_UP=new k(0,1,0);Ie.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ie.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var je=class extends Ie{constructor(){super(),this.isGroup=!0,this.type="Group"}},og={type:"move"},js=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new je,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new je,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new je,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let y of t.hand.values()){let m=e.getJointPose(y,n),p=this._getHandJoint(l,y);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(og)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new je;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Lp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Wi={h:0,s:0,l:0},to={h:0,s:0,l:0};function oh(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Xt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=cn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ne.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ne.workingColorSpace){return this.r=t,this.g=e,this.b=n,ne.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ne.workingColorSpace){if(t=J0(t,1),e=re(e,0,1),n=re(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=oh(a,r,t+1/3),this.g=oh(a,r,t),this.b=oh(a,r,t-1/3)}return ne.colorSpaceToWorking(this,s),this}setStyle(t,e=cn){function n(r){r!==void 0&&parseFloat(r)<1&&Ot("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ot("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Ot("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=cn){let n=Lp[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Ot("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ri(t.r),this.g=Ri(t.g),this.b=Ri(t.b),this}copyLinearToSRGB(t){return this.r=Ys(t.r),this.g=Ys(t.g),this.b=Ys(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=cn){return ne.workingToColorSpace(Ke.copy(this),t),Math.round(re(Ke.r*255,0,255))*65536+Math.round(re(Ke.g*255,0,255))*256+Math.round(re(Ke.b*255,0,255))}getHexString(t=cn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ne.workingColorSpace){ne.workingToColorSpace(Ke.copy(this),e);let n=Ke.r,s=Ke.g,r=Ke.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ne.workingColorSpace){return ne.workingToColorSpace(Ke.copy(this),e),t.r=Ke.r,t.g=Ke.g,t.b=Ke.b,t}getStyle(t=cn){ne.workingToColorSpace(Ke.copy(this),t);let e=Ke.r,n=Ke.g,s=Ke.b;return t!==cn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Wi),this.setHSL(Wi.h+t,Wi.s+e,Wi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Wi),t.getHSL(to);let n=eh(Wi.h,to.h,e),s=eh(Wi.s,to.s,e),r=eh(Wi.l,to.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ke=new Xt;Xt.NAMES=Lp;var Vr=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Xt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Wr=class extends Ie{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ai,this.environmentIntensity=1,this.environmentRotation=new Ai,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Xn=new k,Si=new k,ch=new k,bi=new k,Os=new k,Fs=new k,Lf=new k,lh=new k,hh=new k,uh=new k,dh=new Me,fh=new Me,ph=new Me,Ei=class i{constructor(t=new k,e=new k,n=new k){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Xn.subVectors(t,e),s.cross(Xn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Xn.subVectors(s,e),Si.subVectors(n,e),ch.subVectors(t,e);let a=Xn.dot(Xn),o=Xn.dot(Si),c=Xn.dot(ch),l=Si.dot(Si),h=Si.dot(ch),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-o*h)*d,g=(a*h-o*c)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,bi)===null?!1:bi.x>=0&&bi.y>=0&&bi.x+bi.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,bi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,bi.x),c.addScaledVector(a,bi.y),c.addScaledVector(o,bi.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return dh.setScalar(0),fh.setScalar(0),ph.setScalar(0),dh.fromBufferAttribute(t,e),fh.fromBufferAttribute(t,n),ph.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(dh,r.x),a.addScaledVector(fh,r.y),a.addScaledVector(ph,r.z),a}static isFrontFacing(t,e,n,s){return Xn.subVectors(n,e),Si.subVectors(t,e),Xn.cross(Si).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Xn.subVectors(this.c,this.b),Si.subVectors(this.a,this.b),Xn.cross(Si).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Os.subVectors(s,n),Fs.subVectors(r,n),lh.subVectors(t,n);let c=Os.dot(lh),l=Fs.dot(lh);if(c<=0&&l<=0)return e.copy(n);hh.subVectors(t,s);let h=Os.dot(hh),u=Fs.dot(hh);if(h>=0&&u<=h)return e.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),e.copy(n).addScaledVector(Os,a);uh.subVectors(t,r);let f=Os.dot(uh),g=Fs.dot(uh);if(g>=0&&f<=g)return e.copy(r);let y=f*l-c*g;if(y<=0&&l>=0&&g<=0)return o=l/(l-g),e.copy(n).addScaledVector(Fs,o);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return Lf.subVectors(r,s),o=(u-h)/(u-h+(f-g)),e.copy(s).addScaledVector(Lf,o);let p=1/(m+y+d);return a=y*p,o=d*p,e.copy(n).addScaledVector(Os,a).addScaledVector(Fs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},$i=class{constructor(t=new k(1/0,1/0,1/0),e=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Yn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Yn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Yn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Yn):Yn.fromBufferAttribute(r,a),Yn.applyMatrix4(t.matrixWorld),this.expandByPoint(Yn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),eo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),eo.copy(n.boundingBox)),eo.applyMatrix4(t.matrixWorld),this.union(eo)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Yn),Yn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ir),no.subVectors(this.max,Ir),zs.subVectors(t.a,Ir),Bs.subVectors(t.b,Ir),Hs.subVectors(t.c,Ir),Xi.subVectors(Bs,zs),Yi.subVectors(Hs,Bs),us.subVectors(zs,Hs);let e=[0,-Xi.z,Xi.y,0,-Yi.z,Yi.y,0,-us.z,us.y,Xi.z,0,-Xi.x,Yi.z,0,-Yi.x,us.z,0,-us.x,-Xi.y,Xi.x,0,-Yi.y,Yi.x,0,-us.y,us.x,0];return!mh(e,zs,Bs,Hs,no)||(e=[1,0,0,0,1,0,0,0,1],!mh(e,zs,Bs,Hs,no))?!1:(io.crossVectors(Xi,Yi),e=[io.x,io.y,io.z],mh(e,zs,Bs,Hs,no))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Yn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Yn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Mi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Mi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Mi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Mi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Mi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Mi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Mi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Mi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Mi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Mi=[new k,new k,new k,new k,new k,new k,new k,new k],Yn=new k,eo=new $i,zs=new k,Bs=new k,Hs=new k,Xi=new k,Yi=new k,us=new k,Ir=new k,no=new k,io=new k,ds=new k;function mh(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ds.fromArray(i,r);let o=s.x*Math.abs(ds.x)+s.y*Math.abs(ds.y)+s.z*Math.abs(ds.z),c=t.dot(ds),l=e.dot(ds),h=n.dot(ds);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var Pe=new k,so=new qt,cg=0,Rn=class extends ri{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:cg++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Tp,this.updateRanges=[],this.gpuType=Zn,this.version=0,this._normalizationScale=t!==void 0?iu(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)so.fromBufferAttribute(this,e),so.applyMatrix3(t),this.setXY(e,so.x,so.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyMatrix3(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyMatrix4(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyNormalMatrix(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.transformDirection(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Z0(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):K0(t,this.array)}};var Xr=class extends Rn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Yr=class extends Rn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ie=class extends Rn{constructor(t,e,n){super(new Float32Array(t),e,n)}},lg=new $i,kr=new k,gh=new k,ms=class{constructor(t=new k,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):lg.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;kr.subVectors(t,this.center);let e=kr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(kr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(gh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(kr.copy(t.center).add(gh)),this.expandByPoint(kr.copy(t.center).sub(gh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},hg=0,Dn=new xe,xh=new Ie,Gs=new k,En=new $i,Dr=new $i,He=new k,Ee=class i extends ri{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:hg++}),this.uuid=ga(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(q0(t)?Yr:Xr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Vt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Dn.makeRotationFromQuaternion(t),this.applyMatrix4(Dn),this}rotateX(t){return Dn.makeRotationX(t),this.applyMatrix4(Dn),this}rotateY(t){return Dn.makeRotationY(t),this.applyMatrix4(Dn),this}rotateZ(t){return Dn.makeRotationZ(t),this.applyMatrix4(Dn),this}translate(t,e,n){return Dn.makeTranslation(t,e,n),this.applyMatrix4(Dn),this}scale(t,e,n){return Dn.makeScale(t,e,n),this.applyMatrix4(Dn),this}lookAt(t){return xh.lookAt(t),xh.updateMatrix(),this.applyMatrix4(xh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Gs).negate(),this.translate(Gs.x,Gs.y,Gs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ie(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Ot("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new $i);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ht("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];En.setFromBufferAttribute(r),this.morphTargetsRelative?(He.addVectors(this.boundingBox.min,En.min),this.boundingBox.expandByPoint(He),He.addVectors(this.boundingBox.max,En.max),this.boundingBox.expandByPoint(He)):(this.boundingBox.expandByPoint(En.min),this.boundingBox.expandByPoint(En.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ht('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ms);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ht("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){let n=this.boundingSphere.center;if(En.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Dr.setFromBufferAttribute(o),this.morphTargetsRelative?(He.addVectors(En.min,Dr.min),En.expandByPoint(He),He.addVectors(En.max,Dr.max),En.expandByPoint(He)):(En.expandByPoint(Dr.min),En.expandByPoint(Dr.max))}En.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)He.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(He));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)He.fromBufferAttribute(o,l),c&&(Gs.fromBufferAttribute(t,l),He.add(Gs)),s=Math.max(s,n.distanceToSquared(He))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ht('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ht("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Rn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(n.count);for(let P=0;P<n.count;P++)o[P]=new k,c[P]=new k;let h=new k,u=new k,d=new k,f=new qt,g=new qt,y=new qt,m=new k,p=new k;function _(P,A,D){l[P]=l[A]=l[D]=1,h.fromBufferAttribute(n,P),u.fromBufferAttribute(n,A),d.fromBufferAttribute(n,D),f.fromBufferAttribute(r,P),g.fromBufferAttribute(r,A),y.fromBufferAttribute(r,D),u.sub(h),d.sub(h),g.sub(f),y.sub(f);let U=1/(g.x*y.y-y.x*g.y);isFinite(U)&&(m.copy(u).multiplyScalar(y.y).addScaledVector(d,-g.y).multiplyScalar(U),p.copy(d).multiplyScalar(g.x).addScaledVector(u,-y.x).multiplyScalar(U),o[P].add(m),o[A].add(m),o[D].add(m),c[P].add(p),c[A].add(p),c[D].add(p))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let P=0,A=T.length;P<A;++P){let D=T[P],U=D.start,G=D.count;for(let L=U,V=U+G;L<V;L+=3)_(t.getX(L+0),t.getX(L+1),t.getX(L+2))}let S=new k,w=new k,E=new k,x=new k;function M(P){E.fromBufferAttribute(s,P),x.copy(E);let A=o[P];S.copy(A),S.sub(E.multiplyScalar(E.dot(A))).normalize(),w.crossVectors(x,A);let U=w.dot(c[P])<0?-1:1;a.setXYZW(P,S.x,S.y,S.z,U)}for(let P=0,A=n.count;P<A;++P)l[P]&&M(P);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Rn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new k,r=new k,a=new k,o=new k,c=new k,l=new k,h=new k,u=new k;if(t)for(let d=0,f=t.count;d<f;d+=3){let g=t.getX(d+0),y=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,y),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,y),l.fromBufferAttribute(n,m),o.add(h),c.add(h),l.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(y,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)He.fromBufferAttribute(t,e),He.normalize(),t.setXYZ(e,He.x,He.y,He.z)}toNonIndexed(){function t(o,c){let l=o.array,h=o.itemSize,u=o.normalized,d=new l.constructor(c.length*h),f=0,g=0;for(let y=0,m=c.length;y<m;y++){o.isInterleavedBufferAttribute?f=c[y]*o.data.stride+o.offset:f=c[y]*h;for(let p=0;p<h;p++)d[g++]=l[f++]}return new Rn(d,h,u)}if(this.index===null)return Ot("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,n);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=t(d,n);c.push(f)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var _h=new k,ug=new k,dg=new Vt,qn=class{constructor(t=new k(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=_h.subVectors(n,e).cross(ug.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(_h),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||dg.getNormalMatrix(t),s=this.coplanarPoint(_h).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},fg=0,oi=class extends ri{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:fg++}),this.uuid=ga(),this.name="",this.type="Material",this.blending=rr,this.side=ts,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Nh,this.blendDst=Uh,this.blendEquation=vs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xt(0,0,0),this.blendAlpha=0,this.depthFunc=qs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=_p,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Eo,this.stencilZFail=Eo,this.stencilZPass=Eo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Ot(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ot(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Xt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new qn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new qt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new qt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Ti=new k,yh=new k,ro=new k,ao=new k,qr=class{constructor(t=new k,e=new k(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ti)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ti.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ti.copy(this.origin).addScaledVector(this.direction,e),Ti.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){yh.copy(t).add(e).multiplyScalar(.5),ro.copy(e).sub(t).normalize(),ao.copy(this.origin).sub(yh);let r=t.distanceTo(e)*.5,a=-this.direction.dot(ro),o=ao.dot(this.direction),c=-ao.dot(ro),l=ao.lengthSq(),h=Math.abs(1-a*a),u,d,f,g;if(h>0)if(u=a*c-o,d=a*o-c,g=r*h,u>=0)if(d>=-g)if(d<=g){let y=1/h;u*=y,d*=y,f=u*(u+a*d+2*o)+d*(a*u+d+2*c)+l}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(yh).addScaledVector(ro,d),f}intersectSphere(t,e){if(t.radius<0)return null;Ti.subVectors(t.center,this.origin);let n=Ti.dot(this.direction),s=Ti.dot(Ti)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ti)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,u=t.x-a.x,d=t.y-a.y,f=t.z-a.z,g=e.x-a.x,y=e.y-a.y,m=e.z-a.z,p=n.x-a.x,_=n.y-a.y,T=n.z-a.z,S=Math.abs(c),w=Math.abs(l),E=Math.abs(h),x,M,P,A,D,U,G,L,V,X,B,et;if(S>=w&&S>=E?(P=c,U=u,V=g,et=p,c>=0?(x=l,M=h,A=d,D=f,G=y,L=m,X=_,B=T):(x=h,M=l,A=f,D=d,G=m,L=y,X=T,B=_)):w>=E?(P=l,U=d,V=y,et=_,l>=0?(x=h,M=c,A=f,D=u,G=m,L=g,X=T,B=p):(x=c,M=h,A=u,D=f,G=g,L=m,X=p,B=T)):(P=h,U=f,V=m,et=T,h>=0?(x=c,M=l,A=u,D=d,G=g,L=y,X=p,B=_):(x=l,M=c,A=d,D=u,G=y,L=g,X=_,B=p)),P===0)return null;let W=x/P,j=M/P,tt=1/P,bt=A-W*U,zt=D-j*U,q=G-W*V,pt=L-j*V,St=X-W*et,Pt=B-j*et,mt=St*pt-Pt*q,Gt=bt*Pt-zt*St,ve=q*zt-pt*bt;if(s){if(mt<0||Gt<0||ve<0)return null}else if((mt<0||Gt<0||ve<0)&&(mt>0||Gt>0||ve>0))return null;let Dt=mt+Gt+ve;if(Dt===0)return null;let ae=tt*(mt*U+Gt*V+ve*et);return(Dt>0?ae<0:ae>0)?null:this.at(ae/Dt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ve=class extends oi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ai,this.combine=oc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Pf=new xe,fs=new qr,oo=new ms,If=new k,co=new k,lo=new k,ho=new k,vh=new k,uo=new k,kf=new k,fo=new k,Qt=class extends Ie{constructor(t=new Ee,e=new Ve){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){uo.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],u=r[c];h!==0&&(vh.fromBufferAttribute(u,t),a?uo.addScaledVector(vh,h):uo.addScaledVector(vh.sub(e),h))}e.add(uo)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),oo.copy(n.boundingSphere),oo.applyMatrix4(r),fs.copy(t.ray).recast(t.near),!(oo.containsPoint(fs.origin)===!1&&(fs.intersectSphere(oo,If)===null||fs.origin.distanceToSquared(If)>(t.far-t.near)**2))&&(Pf.copy(r).invert(),fs.copy(t.ray).applyMatrix4(Pf),!(n.boundingBox!==null&&fs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,fs)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,y=d.length;g<y;g++){let m=d[g],p=a[m.materialIndex],_=Math.max(m.start,f.start),T=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let S=_,w=T;S<w;S+=3){let E=o.getX(S),x=o.getX(S+1),M=o.getX(S+2);s=po(this,p,t,n,l,h,u,E,x,M),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),y=Math.min(o.count,f.start+f.count);for(let m=g,p=y;m<p;m+=3){let _=o.getX(m),T=o.getX(m+1),S=o.getX(m+2);s=po(this,a,t,n,l,h,u,_,T,S),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,y=d.length;g<y;g++){let m=d[g],p=a[m.materialIndex],_=Math.max(m.start,f.start),T=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let S=_,w=T;S<w;S+=3){let E=S,x=S+1,M=S+2;s=po(this,p,t,n,l,h,u,E,x,M),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),y=Math.min(c.count,f.start+f.count);for(let m=g,p=y;m<p;m+=3){let _=m,T=m+1,S=m+2;s=po(this,a,t,n,l,h,u,_,T,S),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function pg(i,t,e,n,s,r,a,o){let c;if(t.side===qe?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===ts,o),c===null)return null;fo.copy(o),fo.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(fo);return l<e.near||l>e.far?null:{distance:l,point:fo.clone(),object:i}}function po(i,t,e,n,s,r,a,o,c,l){i.getVertexPosition(o,co),i.getVertexPosition(c,lo),i.getVertexPosition(l,ho);let h=pg(i,t,e,n,co,lo,ho,kf);if(h){let u=new k;Ei.getBarycoord(kf,co,lo,ho,u),s&&(h.uv=Ei.getInterpolatedAttribute(s,o,c,l,u,new qt)),r&&(h.uv1=Ei.getInterpolatedAttribute(r,o,c,l,u,new qt)),a&&(h.normal=Ei.getInterpolatedAttribute(a,o,c,l,u,new k),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new k,materialIndex:0};Ei.getNormal(co,lo,ho,d.normal),h.face=d,h.barycoord=u}return h}var Bo=class extends un{constructor(t=null,e=1,n=1,s,r,a,o,c,l=Ge,h=Ge,u,d){super(null,a,o,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ps=new ms,mg=new qt(.5,.5),mo=new k,Ji=class{constructor(t=new qn,e=new qn,n=new qn,s=new qn,r=new qn,a=new qn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Nn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],u=r[5],d=r[6],f=r[7],g=r[8],y=r[9],m=r[10],p=r[11],_=r[12],T=r[13],S=r[14],w=r[15];if(s[0].setComponents(l-a,f-h,p-g,w-_).normalize(),s[1].setComponents(l+a,f+h,p+g,w+_).normalize(),s[2].setComponents(l+o,f+u,p+y,w+T).normalize(),s[3].setComponents(l-o,f-u,p-y,w-T).normalize(),n)s[4].setComponents(c,d,m,S).normalize(),s[5].setComponents(l-c,f-d,p-m,w-S).normalize();else if(s[4].setComponents(l-c,f-d,p-m,w-S).normalize(),e===Nn)s[5].setComponents(l+c,f+d,p+m,w+S).normalize();else if(e===Js)s[5].setComponents(c,d,m,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ps.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ps.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ps)}intersectsSprite(t){ps.center.set(0,0,0);let e=mg.distanceTo(t.center);return ps.radius=.7071067811865476+e,ps.applyMatrix4(t.matrixWorld),this.intersectsSphere(ps)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(mo.x=s.normal.x>0?t.max.x:t.min.x,mo.y=s.normal.y>0?t.max.y:t.min.y,mo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(mo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Df=new xe,Ho=class i{constructor(){this.coordinateSystem=Nn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Df.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ji),n[s].setFromProjectionMatrix(Df,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ji),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Qs=class extends oi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Xt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Go=new k,Vo=new k,Nf=new xe,Nr=new qr,go=new ms,Sh=new k,Uf=new k,gs=class extends Ie{constructor(t=new Ee,e=new Qs){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Go.fromBufferAttribute(e,s-1),Vo.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Go.distanceTo(Vo);t.setAttribute("lineDistance",new ie(n,1))}else Ot("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),go.copy(n.boundingSphere),go.applyMatrix4(s),go.radius+=r,t.ray.intersectsSphere(go)===!1)return;Nf.copy(s).invert(),Nr.copy(t.ray).applyMatrix4(Nf);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let y=f,m=g-1;y<m;y+=l){let p=h.getX(y),_=h.getX(y+1),T=xo(this,t,Nr,c,p,_,y);T&&e.push(T)}if(this.isLineLoop){let y=h.getX(g-1),m=h.getX(f),p=xo(this,t,Nr,c,y,m,g-1);p&&e.push(p)}}else{let f=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let y=f,m=g-1;y<m;y+=l){let p=xo(this,t,Nr,c,y,y+1,y);p&&e.push(p)}if(this.isLineLoop){let y=xo(this,t,Nr,c,g-1,f,g-1);y&&e.push(y)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function xo(i,t,e,n,s,r,a){let o=i.geometry.attributes.position;if(Go.fromBufferAttribute(o,s),Vo.fromBufferAttribute(o,r),e.distanceSqToSegment(Go,Vo,Sh,Uf)>n)return;Sh.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Sh);if(!(l<t.near||l>t.far))return{distance:l,point:Uf.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Of=new k,Ff=new k,$r=class extends gs{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Of.fromBufferAttribute(e,s),Ff.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Of.distanceTo(Ff);t.setAttribute("lineDistance",new ie(n,1))}else Ot("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Jr=class extends un{constructor(t=[],e=Ss,n,s,r,a,o,c,l,h){super(t,e,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},xs=class extends un{constructor(t,e,n,s,r,a,o,c,l){super(t,e,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ci=class extends un{constructor(t,e,n=Jn,s,r,a,o=Ge,c=Ge,l,h=wi,u=1){if(h!==wi&&h!==Pi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ks(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Zr=class extends Ci{constructor(t,e=Jn,n=Ss,s,r,a=Ge,o=Ge,c,l=wi){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Kr=class extends un{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Qe=class i extends Ee{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new ie(l,3)),this.setAttribute("normal",new ie(h,3)),this.setAttribute("uv",new ie(u,2));function g(y,m,p,_,T,S,w,E,x,M,P){let A=S/x,D=w/M,U=S/2,G=w/2,L=E/2,V=x+1,X=M+1,B=0,et=0,W=new k;for(let j=0;j<X;j++){let tt=j*D-G;for(let bt=0;bt<V;bt++){let zt=bt*A-U;W[y]=zt*_,W[m]=tt*T,W[p]=L,l.push(W.x,W.y,W.z),W[y]=0,W[m]=0,W[p]=E>0?1:-1,h.push(W.x,W.y,W.z),u.push(bt/x),u.push(1-j/M),B+=1}}for(let j=0;j<M;j++)for(let tt=0;tt<x;tt++){let bt=d+tt+V*j,zt=d+tt+V*(j+1),q=d+(tt+1)+V*(j+1),pt=d+(tt+1)+V*j;c.push(bt,zt,pt),c.push(zt,q,pt),et+=6}o.addGroup(f,et,P),f+=et,d+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},ci=class i extends Ee{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],c=[],l=[],h=e/2,u=Math.PI/2*t,d=e,f=2*u+d,g=n*2+r,y=s+1,m=new k,p=new k;for(let _=0;_<=g;_++){let T=0,S=0,w=0,E=0;if(_<=n){let P=_/n,A=P*Math.PI/2;S=-h-t*Math.cos(A),w=t*Math.sin(A),E=-t*Math.cos(A),T=P*u}else if(_<=n+r){let P=(_-n)/r;S=-h+P*e,w=t,E=0,T=u+P*d}else{let P=(_-n-r)/n,A=P*Math.PI/2;S=h+t*Math.sin(A),w=t*Math.cos(A),E=t*Math.sin(A),T=u+d+P*u}let x=Math.max(0,Math.min(1,T/f)),M=0;_===0?M=.5/s:_===g&&(M=-.5/s);for(let P=0;P<=s;P++){let A=P/s,D=A*Math.PI*2,U=Math.sin(D),G=Math.cos(D);p.x=-w*G,p.y=S,p.z=w*U,o.push(p.x,p.y,p.z),m.set(-w*G,E,w*U),m.normalize(),c.push(m.x,m.y,m.z),l.push(A+M,x)}if(_>0){let P=(_-1)*y;for(let A=0;A<s;A++){let D=P+A,U=P+A+1,G=_*y+A,L=_*y+A+1;a.push(D,U,G),a.push(U,L,G)}}}this.setIndex(a),this.setAttribute("position",new ie(o,3)),this.setAttribute("normal",new ie(c,3)),this.setAttribute("uv",new ie(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},jr=class i extends Ee{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],c=[],l=new k,h=new qt;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=n+u/e*s;l.x=t*Math.cos(f),l.y=t*Math.sin(f),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ie(a,3)),this.setAttribute("normal",new ie(o,3)),this.setAttribute("uv",new ie(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Zi=class i extends Ee{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],g=0,y=[],m=n/2,p=0;_(),a===!1&&(t>0&&T(!0),e>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new ie(u,3)),this.setAttribute("normal",new ie(d,3)),this.setAttribute("uv",new ie(f,2));function _(){let S=new k,w=new k,E=0,x=(e-t)/n;for(let M=0;M<=r;M++){let P=[],A=M/r,D=A*(e-t)+t;for(let U=0;U<=s;U++){let G=U/s,L=G*c+o,V=Math.sin(L),X=Math.cos(L);w.x=D*V,w.y=-A*n+m,w.z=D*X,u.push(w.x,w.y,w.z),S.set(V,x,X).normalize(),d.push(S.x,S.y,S.z),f.push(G,1-A),P.push(g++)}y.push(P)}for(let M=0;M<s;M++)for(let P=0;P<r;P++){let A=y[P][M],D=y[P+1][M],U=y[P+1][M+1],G=y[P][M+1];(t>0||P!==0)&&(h.push(A,D,G),E+=3),(e>0||P!==r-1)&&(h.push(D,U,G),E+=3)}l.addGroup(p,E,0),p+=E}function T(S){let w=g,E=new qt,x=new k,M=0,P=S===!0?t:e,A=S===!0?1:-1;for(let U=1;U<=s;U++)u.push(0,m*A,0),d.push(0,A,0),f.push(.5,.5),g++;let D=g;for(let U=0;U<=s;U++){let L=U/s*c+o,V=Math.cos(L),X=Math.sin(L);x.x=P*X,x.y=m*A,x.z=P*V,u.push(x.x,x.y,x.z),d.push(0,A,0),E.x=V*.5+.5,E.y=X*.5*A+.5,f.push(E.x,E.y),g++}for(let U=0;U<s;U++){let G=w+U,L=D+U;S===!0?h.push(L,L+1,G):h.push(L+1,L,G),M+=3}l.addGroup(p,M,S===!0?1:2),p+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Qr=class i extends Zi{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Wo=class i extends Ee{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),l(n),h(),this.setAttribute("position",new ie(r,3)),this.setAttribute("normal",new ie(r.slice(),3)),this.setAttribute("uv",new ie(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let T=new k,S=new k,w=new k;for(let E=0;E<e.length;E+=3)f(e[E+0],T),f(e[E+1],S),f(e[E+2],w),c(T,S,w,_)}function c(_,T,S,w){let E=w+1,x=[];for(let M=0;M<=E;M++){x[M]=[];let P=_.clone().lerp(S,M/E),A=T.clone().lerp(S,M/E),D=E-M;for(let U=0;U<=D;U++)U===0&&M===E?x[M][U]=P:x[M][U]=P.clone().lerp(A,U/D)}for(let M=0;M<E;M++)for(let P=0;P<2*(E-M)-1;P++){let A=Math.floor(P/2);P%2===0?(d(x[M][A+1]),d(x[M+1][A]),d(x[M][A])):(d(x[M][A+1]),d(x[M+1][A+1]),d(x[M+1][A]))}}function l(_){let T=new k;for(let S=0;S<r.length;S+=3)T.x=r[S+0],T.y=r[S+1],T.z=r[S+2],T.normalize().multiplyScalar(_),r[S+0]=T.x,r[S+1]=T.y,r[S+2]=T.z}function h(){let _=new k;for(let T=0;T<r.length;T+=3){_.x=r[T+0],_.y=r[T+1],_.z=r[T+2];let S=m(_)/2/Math.PI+.5,w=p(_)/Math.PI+.5;a.push(S,1-w)}g(),u()}function u(){for(let _=0;_<a.length;_+=6){let T=a[_+0],S=a[_+2],w=a[_+4],E=Math.max(T,S,w),x=Math.min(T,S,w);E>.9&&x<.1&&(T<.2&&(a[_+0]+=1),S<.2&&(a[_+2]+=1),w<.2&&(a[_+4]+=1))}}function d(_){r.push(_.x,_.y,_.z)}function f(_,T){let S=_*3;T.x=t[S+0],T.y=t[S+1],T.z=t[S+2]}function g(){let _=new k,T=new k,S=new k,w=new k,E=new qt,x=new qt,M=new qt;for(let P=0,A=0;P<r.length;P+=9,A+=6){_.set(r[P+0],r[P+1],r[P+2]),T.set(r[P+3],r[P+4],r[P+5]),S.set(r[P+6],r[P+7],r[P+8]),E.set(a[A+0],a[A+1]),x.set(a[A+2],a[A+3]),M.set(a[A+4],a[A+5]),w.copy(_).add(T).add(S).divideScalar(3);let D=m(w);y(E,A+0,_,D),y(x,A+2,T,D),y(M,A+4,S,D)}}function y(_,T,S,w){w<0&&_.x===1&&(a[T]=_.x-1),S.x===0&&S.z===0&&(a[T]=w/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var _o=new k,yo=new k,bh=new k,vo=new Ei,ta=class extends Ee{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let s=Math.pow(10,4),r=Math.cos(Ro*e),a=t.getIndex(),o=t.getAttribute("position"),c=a?a.count:o.count,l=[0,0,0],h=["a","b","c"],u=new Array(3),d=new Map,f=[];for(let g=0;g<c;g+=3){a?(l[0]=a.getX(g),l[1]=a.getX(g+1),l[2]=a.getX(g+2)):(l[0]=g,l[1]=g+1,l[2]=g+2);let{a:y,b:m,c:p}=vo;if(y.fromBufferAttribute(o,l[0]),m.fromBufferAttribute(o,l[1]),p.fromBufferAttribute(o,l[2]),vo.getNormal(bh),u[0]=`${Math.round(y.x*s)},${Math.round(y.y*s)},${Math.round(y.z*s)}`,u[1]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,u[2]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let _=0;_<3;_++){let T=(_+1)%3,S=u[_],w=u[T],E=vo[h[_]],x=vo[h[T]],M=`${S}_${w}`,P=`${w}_${S}`,A=d.get(P);A?(bh.dot(A.normal)<=r&&(f.push(E.x,E.y,E.z),f.push(x.x,x.y,x.z)),d.set(P,null)):d.has(M)||d.set(M,{index0:l[_],index1:l[T],normal:bh.clone()})}}for(let g of d.values())if(g){let{index0:y,index1:m}=g;_o.fromBufferAttribute(o,y),yo.fromBufferAttribute(o,m),f.push(_o.x,_o.y,_o.z),f.push(yo.x,yo.y,yo.z)}this.setAttribute("position",new ie(f,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};var tr=class i extends Wo{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var li=class i extends Ee{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,u=t/o,d=e/c,f=[],g=[],y=[],m=[];for(let p=0;p<h;p++){let _=p*d-a;for(let T=0;T<l;T++){let S=T*u-r;g.push(S,-_,0),y.push(0,0,1),m.push(T/o),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let _=0;_<o;_++){let T=_+l*p,S=_+l*(p+1),w=_+1+l*(p+1),E=_+1+l*p;f.push(T,S,E),f.push(S,w,E)}this.setIndex(f),this.setAttribute("position",new ie(g,3)),this.setAttribute("normal",new ie(y,3)),this.setAttribute("uv",new ie(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},er=class i extends Ee{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],c=[],l=[],h=[],u=t,d=(e-t)/s,f=new k,g=new qt;for(let y=0;y<=s;y++){for(let m=0;m<=n;m++){let p=r+m/n*a;f.x=u*Math.cos(p),f.y=u*Math.sin(p),c.push(f.x,f.y,f.z),l.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,h.push(g.x,g.y)}u+=d}for(let y=0;y<s;y++){let m=y*(n+1);for(let p=0;p<n;p++){let _=p+m,T=_,S=_+n+1,w=_+n+2,E=_+1;o.push(T,S,E),o.push(S,w,E)}}this.setIndex(o),this.setAttribute("position",new ie(c,3)),this.setAttribute("normal",new ie(l,3)),this.setAttribute("uv",new ie(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var $n=class i extends Ee{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],u=new k,d=new k,f=[],g=[],y=[],m=[];for(let p=0;p<=n;p++){let _=[],T=p/n,S=a+T*o,w=t*Math.cos(S),E=Math.sqrt(t*t-w*w),x=0;p===0&&a===0?x=.5/e:p===n&&c===Math.PI&&(x=-.5/e);for(let M=0;M<=e;M++){let P=M/e,A=s+P*r;u.x=-E*Math.cos(A),u.y=w,u.z=E*Math.sin(A),g.push(u.x,u.y,u.z),d.copy(u).normalize(),y.push(d.x,d.y,d.z),m.push(P+x,1-T),_.push(l++)}h.push(_)}for(let p=0;p<n;p++)for(let _=0;_<e;_++){let T=h[p][_+1],S=h[p][_],w=h[p+1][_],E=h[p+1][_+1];(p!==0||a>0)&&f.push(T,S,E),(p!==n-1||c<Math.PI)&&f.push(S,w,E)}this.setIndex(f),this.setAttribute("position",new ie(g,3)),this.setAttribute("normal",new ie(y,3)),this.setAttribute("uv",new ie(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var _s=class i extends Ee{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let c=[],l=[],h=[],u=[],d=new k,f=new k,g=new k;for(let y=0;y<=n;y++){let m=a+y/n*o;for(let p=0;p<=s;p++){let _=p/s*r;f.x=(t+e*Math.cos(m))*Math.cos(_),f.y=(t+e*Math.cos(m))*Math.sin(_),f.z=e*Math.sin(m),l.push(f.x,f.y,f.z),d.x=t*Math.cos(_),d.y=t*Math.sin(_),g.subVectors(f,d).normalize(),h.push(g.x,g.y,g.z),u.push(p/s),u.push(y/n)}}for(let y=1;y<=n;y++)for(let m=1;m<=s;m++){let p=(s+1)*y+m-1,_=(s+1)*(y-1)+m-1,T=(s+1)*(y-1)+m,S=(s+1)*y+m;c.push(p,_,S),c.push(_,T,S)}this.setIndex(c),this.setAttribute("position",new ie(l,3)),this.setAttribute("normal",new ie(h,3)),this.setAttribute("uv",new ie(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Ms(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(zf(s))s.isRenderTargetTexture?(Ot("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(zf(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function tn(i){let t={};for(let e=0;e<i.length;e++){let n=Ms(i[e]);for(let s in n)t[s]=n[s]}return t}function zf(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function gg(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function su(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ne.workingColorSpace}var Pp={clone:Ms,merge:tn},xg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,_g=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,hi=class extends oi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=xg,this.fragmentShader=_g,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ms(t.uniforms),this.uniformsGroups=gg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Xt().setHex(s.value);break;case"v2":this.uniforms[n].value=new qt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new k().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Me().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Vt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new xe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Xo=class extends hi{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Un=class extends oi{constructor(t){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Xt(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ma,this.normalScale=new qt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.gradientMap=t.gradientMap,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var nr=class extends oi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ma,this.normalScale=new qt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ai,this.combine=oc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Yo=class extends oi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=gp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},qo=class extends oi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Vs(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function So(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ki=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},$o=class extends Ki{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Eh,endingEnd:Eh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Rh:r=t,o=2*e-n;break;case wh:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Rh:a=t,c=2*n-e;break;case wh:a=1,c=n+s[1]-s[0];break;default:a=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-e)/(s-e),y=g*g,m=y*g,p=-d*m+2*d*y-d*g,_=(1+d)*m+(-1.5-2*d)*y+(-.5+d)*g+1,T=(-1-f)*m+(1.5+f)*y+.5*g,S=f*m-f*y;for(let w=0;w!==o;++w)r[w]=p*a[h+w]+_*a[l+w]+T*a[c+w]+S*a[u+w];return r}},Jo=class extends Ki{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[l+d]*u+a[c+d]*h;return r}},Zo=class extends Ki{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ko=class extends Ki{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let g=(n-e)/(s-e),y=1-g;for(let m=0;m!==o;++m)r[m]=a[l+m]*y+a[c+m]*g;return r}let d=o*2,f=t-1;for(let g=0;g!==o;++g){let y=a[l+g],m=a[c+g],p=f*d+g*2,_=u[p],T=u[p+1],S=t*d+g*2,w=h[S],E=h[S+1],x=vg(n,e,_,w,s);r[g]=Ip(x,y,T,E,m)}return r}};function Ip(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function yg(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function vg(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Ip(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let c=yg(r,t,e,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var An=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Vs(e,this.TimeBufferType),this.values=Vs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Vs(t.times,Array),values:Vs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),So(t.settings)&&(n.settings={inTangents:Vs(t.settings.inTangents,Array),outTangents:Vs(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Zo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Jo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new $o(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ko(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Or:e=this.InterpolantFactoryMethodDiscrete;break;case No:e=this.InterpolantFactoryMethodLinear;break;case To:e=this.InterpolantFactoryMethodSmooth;break;case Th:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ot("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Or;case this.InterpolantFactoryMethodLinear:return No;case this.InterpolantFactoryMethodSmooth:return To;case this.InterpolantFactoryMethodBezier:return Th}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;So(this.settings)&&(Bf(this.settings.inTangents,t),Bf(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;So(this.settings)&&(Hf(this.settings.inTangents,t),Hf(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ht("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ht("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){Ht("KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){Ht("KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&$0(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){Ht("KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===To,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],h=t[o+1];if(l!==h&&(o!==1||l!==t[0]))if(s)c=!0;else{let u=o*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){let y=e[u+g];if(y!==e[d+g]||y!==e[f+g]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,So(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Bf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Hf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}An.prototype.ValueTypeName="";An.prototype.TimeBufferType=Float32Array;An.prototype.ValueBufferType=Float32Array;An.prototype.DefaultInterpolation=No;var ji=class extends An{constructor(t,e,n){super(t,e,n)}};ji.prototype.ValueTypeName="bool";ji.prototype.ValueBufferType=Array;ji.prototype.DefaultInterpolation=Or;ji.prototype.InterpolantFactoryMethodLinear=void 0;ji.prototype.InterpolantFactoryMethodSmooth=void 0;var jo=class extends An{constructor(t,e,n,s){super(t,e,n,s)}};jo.prototype.ValueTypeName="color";var Qo=class extends An{constructor(t,e,n,s){super(t,e,n,s)}};Qo.prototype.ValueTypeName="number";var tc=class extends Ki{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(s-e),l=t*o;for(let h=l+o;l!==h;l+=4)ai.slerpFlat(r,0,a,l-o,a,l,c);return r}},ea=class extends An{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new tc(this.times,this.values,this.getValueSize(),t)}};ea.prototype.ValueTypeName="quaternion";ea.prototype.InterpolantFactoryMethodSmooth=void 0;var Qi=class extends An{constructor(t,e,n){super(t,e,n)}};Qi.prototype.ValueTypeName="string";Qi.prototype.ValueBufferType=Array;Qi.prototype.DefaultInterpolation=Or;Qi.prototype.InterpolantFactoryMethodLinear=void 0;Qi.prototype.InterpolantFactoryMethodSmooth=void 0;var ec=class extends An{constructor(t,e,n,s){super(t,e,n,s)}};ec.prototype.ValueTypeName="vector";var nc=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],g=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},kp=new nc,ic=class{constructor(t){this.manager=t!==void 0?t:kp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};ic.DEFAULT_MATERIAL_NAME="__DEFAULT";var na=class extends Ie{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Xt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},ia=class extends na{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ie.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Xt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Mh=new xe,Gf=new k,Vf=new k,sc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new qt(512,512),this.mapType=xn,this.map=null,this.mapPass=null,this.matrix=new xe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ji,this._frameExtents=new qt(1,1),this._viewportCount=1,this._viewports=[new Me(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Gf.setFromMatrixPosition(t.matrixWorld),e.position.copy(Gf),Vf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Vf),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Mh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Mh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===Js||t.reversedDepth?e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),e.multiply(Mh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},bo=new k,Mo=new ai,ii=new k,sa=class extends Ie{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new xe,this.projectionMatrix=new xe,this.projectionMatrixInverse=new xe,this.coordinateSystem=Nn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(bo,Mo,ii),ii.x===1&&ii.y===1&&ii.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(bo,Mo,ii.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(bo,Mo,ii),ii.x===1&&ii.y===1&&ii.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(bo,Mo,ii.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},qi=new k,Wf=new qt,Xf=new qt,ln=class extends sa{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Uo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ro*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Uo*2*Math.atan(Math.tan(Ro*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){qi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(qi.x,qi.y).multiplyScalar(-t/qi.z),qi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(qi.x,qi.y).multiplyScalar(-t/qi.z)}getViewSize(t,e){return this.getViewBounds(t,Wf,Xf),e.subVectors(Xf,Wf)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ro*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var ra=class extends sa{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ah=class extends sc{constructor(){super(new ra(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},aa=class extends na{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ie.DEFAULT_UP),this.updateMatrix(),this.target=new Ie,this.shadow=new Ah}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Ws=-90,Xs=1,ir=class extends Ie{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ln(Ws,Xs,t,e);s.layers=this.layers,this.add(s);let r=new ln(Ws,Xs,t,e);r.layers=this.layers,this.add(r);let a=new ln(Ws,Xs,t,e);a.layers=this.layers,this.add(a);let o=new ln(Ws,Xs,t,e);o.layers=this.layers,this.add(o);let c=new ln(Ws,Xs,t,e);c.layers=this.layers,this.add(c);let l=new ln(Ws,Xs,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===Nn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Js)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.mipmapsAutoUpdate=y,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},rc=class extends ln{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var ru="\\[\\]\\.:\\/",Sg=new RegExp("["+ru+"]","g"),au="[^"+ru+"]",bg="[^"+ru.replace("\\.","")+"]",Mg=/((?:WC+[\/:])*)/.source.replace("WC",au),Tg=/(WCOD+)?/.source.replace("WCOD",bg),Eg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",au),Rg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",au),wg=new RegExp("^"+Mg+Tg+Eg+Rg+"$"),Ag=["material","materials","bones","map"],Ch=class{constructor(t,e,n){let s=n||ge.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ge=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Sg,"")}static parseTrackName(t){let e=wg.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Ag.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ot("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){Ht("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ht("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ht("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ht("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ht("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Ht("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){Ht("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;Ht("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Ht("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ht("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ge.Composite=Ch;ge.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ge.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ge.prototype.GetterByBindingType=[ge.prototype._getValue_direct,ge.prototype._getValue_array,ge.prototype._getValue_arrayElement,ge.prototype._getValue_toArray];ge.prototype.SetterByBindingTypeAndVersioning=[[ge.prototype._setValue_direct,ge.prototype._setValue_direct_setNeedsUpdate,ge.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ge.prototype._setValue_array,ge.prototype._setValue_array_setNeedsUpdate,ge.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ge.prototype._setValue_arrayElement,ge.prototype._setValue_arrayElement_setNeedsUpdate,ge.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ge.prototype._setValue_fromArray,ge.prototype._setValue_fromArray_setNeedsUpdate,ge.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Cb=new Float32Array(1);var du=class du{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};du.prototype.isMatrix2=!0;var Lh=du;function ou(i,t,e,n){let s=Cg(n);switch(e){case Jh:return i*t;case Kh:return i*t/s.components*s.byteLength;case pc:return i*t/s.components*s.byteLength;case es:return i*t*2/s.components*s.byteLength;case mc:return i*t*2/s.components*s.byteLength;case Zh:return i*t*3/s.components*s.byteLength;case jn:return i*t*4/s.components*s.byteLength;case gc:return i*t*4/s.components*s.byteLength;case la:case ha:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ua:case da:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case _c:case vc:return Math.max(i,16)*Math.max(t,8)/4;case xc:case yc:return Math.max(i,8)*Math.max(t,8)/2;case Sc:case bc:case Tc:case Ec:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Mc:case fa:case Rc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case wc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ac:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Cc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Lc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Pc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ic:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case kc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Dc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Nc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Uc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Oc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Fc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case zc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Bc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Hc:case Gc:case Vc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Wc:case Xc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case pa:case Yc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Cg(i){switch(i){case xn:case Xh:return{byteLength:1,components:1};case or:case Yh:case Kn:return{byteLength:2,components:1};case dc:case fc:return{byteLength:2,components:4};case Jn:case uc:case Zn:return{byteLength:4,components:1};case qh:case $h:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ot("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function em(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Pg(i){let t=new WeakMap;function e(o,c){let l=o.array,h=o.usage,u=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),o.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,o),u.length===0)i.bufferSubData(l,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],y=u[f];y.start<=g.start+g.count+1?g.count=Math.max(g.count,y.start+y.count-g.start):(++d,u[d]=y)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let y=u[f];i.bufferSubData(l,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(i.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var Ig=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,kg=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Dg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ng=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ug=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Og=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Fg=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,zg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Bg=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Hg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Gg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Vg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Wg=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Xg=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Yg=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,qg=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,$g=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Jg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Zg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Kg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,jg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Qg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,tx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,ex=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,nx=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,ix=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,sx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,rx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ax=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ox="gl_FragColor = linearToOutputTexel( gl_FragColor );",cx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,lx=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,hx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,ux=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,dx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,fx=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,px=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,mx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,gx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,xx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,_x=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,yx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,vx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Sx=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,bx=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,Mx=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Tx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ex=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Rx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,wx=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ax=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Cx=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Lx=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Px=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Ix=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,kx=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Dx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Nx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ux=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ox=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Fx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,zx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Bx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Hx=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Gx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Vx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Wx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Xx=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Yx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qx=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,$x=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Zx=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Kx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,t_=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,e_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,n_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,i_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,s_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,r_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,a_=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,o_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,c_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,l_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,h_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,u_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,d_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,f_=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,p_=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,m_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,g_=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,x_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,__=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,y_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,v_=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,S_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,b_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,M_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,T_=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,E_=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,R_=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,w_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,A_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,C_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,L_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,P_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,I_=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,k_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,D_=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,N_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,U_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,O_=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,F_=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,z_=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,B_=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,H_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,G_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,V_=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,W_=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,X_=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Y_=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,q_=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,$_=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,J_=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Z_=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,K_=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,j_=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Q_=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ty=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ey=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,ny=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,iy=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,sy=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ry=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,ay=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,oy=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,cy=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,ly=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,hy=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Zt={alphahash_fragment:Ig,alphahash_pars_fragment:kg,alphamap_fragment:Dg,alphamap_pars_fragment:Ng,alphatest_fragment:Ug,alphatest_pars_fragment:Og,aomap_fragment:Fg,aomap_pars_fragment:zg,batching_pars_vertex:Bg,batching_vertex:Hg,begin_vertex:Gg,beginnormal_vertex:Vg,bsdfs:Wg,iridescence_fragment:Xg,bumpmap_pars_fragment:Yg,clipping_planes_fragment:qg,clipping_planes_pars_fragment:$g,clipping_planes_pars_vertex:Jg,clipping_planes_vertex:Zg,color_fragment:Kg,color_pars_fragment:jg,color_pars_vertex:Qg,color_vertex:tx,common:ex,defaultnormal_vertex:nx,displacementmap_pars_vertex:ix,displacementmap_vertex:sx,emissivemap_fragment:rx,emissivemap_pars_fragment:ax,colorspace_fragment:ox,colorspace_pars_fragment:cx,envmap_fragment:lx,envmap_common_pars_fragment:hx,envmap_pars_fragment:ux,envmap_pars_vertex:dx,envmap_physical_pars_fragment:Mx,envmap_vertex:fx,fog_vertex:px,fog_pars_vertex:mx,fog_fragment:gx,fog_pars_fragment:xx,gradientmap_pars_fragment:_x,lightmap_pars_fragment:yx,lights_lambert_fragment:vx,lights_lambert_pars_fragment:Sx,lights_pars_begin:bx,lights_toon_fragment:Tx,lights_toon_pars_fragment:Ex,lights_phong_fragment:Rx,lights_phong_pars_fragment:wx,lights_physical_fragment:Ax,lights_physical_pars_fragment:Cx,lights_fragment_begin:Lx,lights_fragment_maps:Px,lights_fragment_end:Ix,lightprobes_pars_fragment:kx,logdepthbuf_fragment:Dx,logdepthbuf_pars_fragment:Nx,logdepthbuf_pars_vertex:Ux,logdepthbuf_vertex:Ox,map_fragment:Fx,map_pars_fragment:zx,map_particle_fragment:Bx,map_particle_pars_fragment:Hx,metalnessmap_fragment:Gx,metalnessmap_pars_fragment:Vx,morphinstance_vertex:Wx,morphcolor_vertex:Xx,morphnormal_vertex:Yx,morphtarget_pars_vertex:qx,morphtarget_vertex:$x,normal_fragment_begin:Jx,normal_fragment_maps:Zx,normal_pars_fragment:Kx,normal_pars_vertex:jx,normal_vertex:Qx,normalmap_pars_fragment:t_,clearcoat_normal_fragment_begin:e_,clearcoat_normal_fragment_maps:n_,clearcoat_pars_fragment:i_,iridescence_pars_fragment:s_,opaque_fragment:r_,packing:a_,premultiplied_alpha_fragment:o_,project_vertex:c_,dithering_fragment:l_,dithering_pars_fragment:h_,roughnessmap_fragment:u_,roughnessmap_pars_fragment:d_,shadowmap_pars_fragment:f_,shadowmap_pars_vertex:p_,shadowmap_vertex:m_,shadowmask_pars_fragment:g_,skinbase_vertex:x_,skinning_pars_vertex:__,skinning_vertex:y_,skinnormal_vertex:v_,specularmap_fragment:S_,specularmap_pars_fragment:b_,tonemapping_fragment:M_,tonemapping_pars_fragment:T_,transmission_fragment:E_,transmission_pars_fragment:R_,uv_pars_fragment:w_,uv_pars_vertex:A_,uv_vertex:C_,worldpos_vertex:L_,background_vert:P_,background_frag:I_,backgroundCube_vert:k_,backgroundCube_frag:D_,cube_vert:N_,cube_frag:U_,depth_vert:O_,depth_frag:F_,distance_vert:z_,distance_frag:B_,equirect_vert:H_,equirect_frag:G_,linedashed_vert:V_,linedashed_frag:W_,meshbasic_vert:X_,meshbasic_frag:Y_,meshlambert_vert:q_,meshlambert_frag:$_,meshmatcap_vert:J_,meshmatcap_frag:Z_,meshnormal_vert:K_,meshnormal_frag:j_,meshphong_vert:Q_,meshphong_frag:ty,meshphysical_vert:ey,meshphysical_frag:ny,meshtoon_vert:iy,meshtoon_frag:sy,points_vert:ry,points_frag:ay,shadow_vert:oy,shadow_frag:cy,sprite_vert:ly,sprite_frag:hy},_t={common:{diffuse:{value:new Xt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Vt}},envmap:{envMap:{value:null},envMapRotation:{value:new Vt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Vt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Vt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Vt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Vt},normalScale:{value:new qt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Vt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Vt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Vt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Vt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Xt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0},uvTransform:{value:new Vt}},sprite:{diffuse:{value:new Xt(16777215)},opacity:{value:1},center:{value:new qt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}}},fi={basic:{uniforms:tn([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.fog]),vertexShader:Zt.meshbasic_vert,fragmentShader:Zt.meshbasic_frag},lambert:{uniforms:tn([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new Xt(0)},envMapIntensity:{value:1}}]),vertexShader:Zt.meshlambert_vert,fragmentShader:Zt.meshlambert_frag},phong:{uniforms:tn([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new Xt(0)},specular:{value:new Xt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Zt.meshphong_vert,fragmentShader:Zt.meshphong_frag},standard:{uniforms:tn([_t.common,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.roughnessmap,_t.metalnessmap,_t.fog,_t.lights,{emissive:{value:new Xt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag},toon:{uniforms:tn([_t.common,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.gradientmap,_t.fog,_t.lights,{emissive:{value:new Xt(0)}}]),vertexShader:Zt.meshtoon_vert,fragmentShader:Zt.meshtoon_frag},matcap:{uniforms:tn([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,{matcap:{value:null}}]),vertexShader:Zt.meshmatcap_vert,fragmentShader:Zt.meshmatcap_frag},points:{uniforms:tn([_t.points,_t.fog]),vertexShader:Zt.points_vert,fragmentShader:Zt.points_frag},dashed:{uniforms:tn([_t.common,_t.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Zt.linedashed_vert,fragmentShader:Zt.linedashed_frag},depth:{uniforms:tn([_t.common,_t.displacementmap]),vertexShader:Zt.depth_vert,fragmentShader:Zt.depth_frag},normal:{uniforms:tn([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,{opacity:{value:1}}]),vertexShader:Zt.meshnormal_vert,fragmentShader:Zt.meshnormal_frag},sprite:{uniforms:tn([_t.sprite,_t.fog]),vertexShader:Zt.sprite_vert,fragmentShader:Zt.sprite_frag},background:{uniforms:{uvTransform:{value:new Vt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Zt.background_vert,fragmentShader:Zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Vt}},vertexShader:Zt.backgroundCube_vert,fragmentShader:Zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Zt.cube_vert,fragmentShader:Zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Zt.equirect_vert,fragmentShader:Zt.equirect_frag},distance:{uniforms:tn([_t.common,_t.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Zt.distance_vert,fragmentShader:Zt.distance_frag},shadow:{uniforms:tn([_t.lights,_t.fog,{color:{value:new Xt(0)},opacity:{value:1}}]),vertexShader:Zt.shadow_vert,fragmentShader:Zt.shadow_frag}};fi.physical={uniforms:tn([fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Vt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Vt},clearcoatNormalScale:{value:new qt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Vt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Vt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Vt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Vt},sheen:{value:0},sheenColor:{value:new Xt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Vt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Vt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Vt},transmissionSamplerSize:{value:new qt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Vt},attenuationDistance:{value:0},attenuationColor:{value:new Xt(0)},specularColor:{value:new Xt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Vt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Vt},anisotropyVector:{value:new qt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Vt}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag};var qc={r:0,b:0,g:0},uy=new xe,nm=new Vt;nm.set(-1,0,0,0,1,0,0,0,1);function dy(i,t,e,n,s,r){let a=new Xt(0),o=s===!0?0:1,c,l,h=null,u=0,d=null;function f(_){let T=_.isScene===!0?_.background:null;if(T&&T.isTexture){let S=_.backgroundBlurriness>0;T=t.get(T,S)}return T}function g(_){let T=!1,S=f(_);S===null?m(a,o):S&&S.isColor&&(m(S,1),T=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||T)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(_,T){let S=f(T);S&&S.isCubeTexture?(l===void 0&&(l=new Qt(new Qe(1,1,1),new hi({name:"BackgroundCubeMaterial",uniforms:Ms(fi.backgroundCube.uniforms),vertexShader:fi.backgroundCube.vertexShader,fragmentShader:fi.backgroundCube.fragmentShader,side:qe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(w,E,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=S,l.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(uy.makeRotationFromEuler(T.backgroundRotation)).transpose(),S.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(nm),l.material.toneMapped=ne.getTransfer(S.colorSpace)!==le,(h!==S||u!==S.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=S,u=S.version,d=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null)):S&&S.isTexture&&(c===void 0&&(c=new Qt(new li(2,2),new hi({name:"BackgroundMaterial",uniforms:Ms(fi.background.uniforms),vertexShader:fi.background.vertexShader,fragmentShader:fi.background.fragmentShader,side:ts,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=S,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.toneMapped=ne.getTransfer(S.colorSpace)!==le,S.matrixAutoUpdate===!0&&S.updateMatrix(),c.material.uniforms.uvTransform.value.copy(S.matrix),(h!==S||u!==S.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=S,u=S.version,d=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function m(_,T){_.getRGB(qc,su(i)),e.buffers.color.setClear(qc.r,qc.g,qc.b,T,r)}function p(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,T=1){a.set(_),o=T,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(_){o=_,m(a,o)},render:g,addToRenderList:y,dispose:p}}function fy(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(D,U,G,L,V){let X=!1,B=u(D,L,G,U);r!==B&&(r=B,l(r.object)),X=f(D,L,G,V),X&&g(D,L,G,V),V!==null&&t.update(V,i.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,S(D,U,G,L),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function c(){return i.createVertexArray()}function l(D){return i.bindVertexArray(D)}function h(D){return i.deleteVertexArray(D)}function u(D,U,G,L){let V=L.wireframe===!0,X=n[U.id];X===void 0&&(X={},n[U.id]=X);let B=D.isInstancedMesh===!0?D.id:0,et=X[B];et===void 0&&(et={},X[B]=et);let W=et[G.id];W===void 0&&(W={},et[G.id]=W);let j=W[V];return j===void 0&&(j=d(c()),W[V]=j),j}function d(D){let U=[],G=[],L=[];for(let V=0;V<e;V++)U[V]=0,G[V]=0,L[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:G,attributeDivisors:L,object:D,attributes:{},index:null}}function f(D,U,G,L){let V=r.attributes,X=U.attributes,B=0,et=G.getAttributes();for(let W in et)if(et[W].location>=0){let tt=V[W],bt=X[W];if(bt===void 0&&(W==="instanceMatrix"&&D.instanceMatrix&&(bt=D.instanceMatrix),W==="instanceColor"&&D.instanceColor&&(bt=D.instanceColor)),tt===void 0||tt.attribute!==bt||bt&&tt.data!==bt.data)return!0;B++}return r.attributesNum!==B||r.index!==L}function g(D,U,G,L){let V={},X=U.attributes,B=0,et=G.getAttributes();for(let W in et)if(et[W].location>=0){let tt=X[W];tt===void 0&&(W==="instanceMatrix"&&D.instanceMatrix&&(tt=D.instanceMatrix),W==="instanceColor"&&D.instanceColor&&(tt=D.instanceColor));let bt={};bt.attribute=tt,tt&&tt.data&&(bt.data=tt.data),V[W]=bt,B++}r.attributes=V,r.attributesNum=B,r.index=L}function y(){let D=r.newAttributes;for(let U=0,G=D.length;U<G;U++)D[U]=0}function m(D){p(D,0)}function p(D,U){let G=r.newAttributes,L=r.enabledAttributes,V=r.attributeDivisors;G[D]=1,L[D]===0&&(i.enableVertexAttribArray(D),L[D]=1),V[D]!==U&&(i.vertexAttribDivisor(D,U),V[D]=U)}function _(){let D=r.newAttributes,U=r.enabledAttributes;for(let G=0,L=U.length;G<L;G++)U[G]!==D[G]&&(i.disableVertexAttribArray(G),U[G]=0)}function T(D,U,G,L,V,X,B){B===!0?i.vertexAttribIPointer(D,U,G,V,X):i.vertexAttribPointer(D,U,G,L,V,X)}function S(D,U,G,L){y();let V=L.attributes,X=G.getAttributes(),B=U.defaultAttributeValues;for(let et in X){let W=X[et];if(W.location>=0){let j=V[et];if(j===void 0&&(et==="instanceMatrix"&&D.instanceMatrix&&(j=D.instanceMatrix),et==="instanceColor"&&D.instanceColor&&(j=D.instanceColor)),j!==void 0){let tt=j.normalized,bt=j.itemSize,zt=t.get(j);if(zt===void 0)continue;let q=zt.buffer,pt=zt.type,St=zt.bytesPerElement,Pt=pt===i.INT||pt===i.UNSIGNED_INT||j.gpuType===uc;if(j.isInterleavedBufferAttribute){let mt=j.data,Gt=mt.isInterleavedBuffer===!0?mt.stride:mt.itemSize,ve=j.offset;if(mt.isInstancedInterleavedBuffer||mt.isInstancedBufferAttribute){for(let Dt=0;Dt<W.locationSize;Dt++)p(W.location+Dt,mt.meshPerAttribute);D.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=mt.meshPerAttribute*mt.count)}else for(let Dt=0;Dt<W.locationSize;Dt++)m(W.location+Dt);i.bindBuffer(i.ARRAY_BUFFER,q);for(let Dt=0;Dt<W.locationSize;Dt++)T(W.location+Dt,bt/W.locationSize,pt,tt,Gt*St,(ve+bt/W.locationSize*Dt)*St,Pt)}else{if(j.isInstancedBufferAttribute){for(let mt=0;mt<W.locationSize;mt++)p(W.location+mt,j.meshPerAttribute);D.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let mt=0;mt<W.locationSize;mt++)m(W.location+mt);i.bindBuffer(i.ARRAY_BUFFER,q);for(let mt=0;mt<W.locationSize;mt++)T(W.location+mt,bt/W.locationSize,pt,tt,bt*St,bt/W.locationSize*mt*St,Pt)}}else if(B!==void 0){let tt=B[et];if(tt!==void 0)switch(tt.length){case 2:i.vertexAttrib2fv(W.location,tt);break;case 3:i.vertexAttrib3fv(W.location,tt);break;case 4:i.vertexAttrib4fv(W.location,tt);break;default:i.vertexAttrib1fv(W.location,tt)}}}}_()}function w(){P();for(let D in n){let U=n[D];for(let G in U){let L=U[G];for(let V in L){let X=L[V];for(let B in X)h(X[B].object),delete X[B];delete L[V]}}delete n[D]}}function E(D){if(n[D.id]===void 0)return;let U=n[D.id];for(let G in U){let L=U[G];for(let V in L){let X=L[V];for(let B in X)h(X[B].object),delete X[B];delete L[V]}}delete n[D.id]}function x(D){for(let U in n){let G=n[U];for(let L in G){let V=G[L];if(V[D.id]===void 0)continue;let X=V[D.id];for(let B in X)h(X[B].object),delete X[B];delete V[D.id]}}}function M(D){for(let U in n){let G=n[U],L=D.isInstancedMesh===!0?D.id:0,V=G[L];if(V!==void 0){for(let X in V){let B=V[X];for(let et in B)h(B[et].object),delete B[et];delete V[X]}delete G[L],Object.keys(G).length===0&&delete n[U]}}}function P(){A(),a=!0,r!==s&&(r=s,l(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:A,dispose:w,releaseStatesOfGeometry:E,releaseStatesOfObject:M,releaseStatesOfProgram:x,initAttributes:y,enableAttribute:m,disableUnusedAttributes:_}}function py(i,t,e){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),e.update(l,n,1)}function a(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),e.update(l,n,h))}function o(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let d=0;for(let f=0;f<h;f++)d+=l[f];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function my(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==jn&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let M=x===Kn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==xn&&x!==Zn&&!M&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(Ot("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Ot("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Ot("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:_,maxVaryings:T,maxFragmentUniforms:S,maxSamples:w,samples:E}}function gy(i){let t=this,e=null,n=0,s=!1,r=!1,a=new qn,o=new Vt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,y=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let _=r?0:n,T=_*4,S=p.clippingState||null;c.value=S,S=h(g,d,T,f);for(let w=0;w!==T;++w)S[w]=e[w];p.clippingState=S,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,g){let y=u!==null?u.length:0,m=null;if(y!==0){if(m=c.value,g!==!0||m===null){let p=f+y*4,_=d.matrixWorldInverse;o.getNormalMatrix(_),(m===null||m.length<p)&&(m=new Float32Array(p));for(let T=0,S=f;T!==y;++T,S+=4)a.copy(u[T]).applyMatrix4(_,o),a.normal.toArray(m,S),m[S+3]=a.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,m}}var ya=class extends wn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Jr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Qe(5,5,5),r=new hi({name:"CubemapFromEquirect",uniforms:Ms(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:qe,blending:ys});r.uniforms.tEquirect.value=e;let a=new Qt(s,r),o=e.minFilter;return e.minFilter===Li&&(e.minFilter=hn),new ir(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Dp=256,xy=3,_y=20,im=256,sm=16,yy=3,vy=new k,Sy=new Xt,Jc=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ir(1,10,null),this._boxMesh=new Qt(new Qe(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=vy}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=c.autoClear,d=c.autoClearColor,f=c.autoClearDepth,g=c.autoClearStencil,y=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,y===null&&(t.background=c.getClearColor(Sy));let m=new ir(n,s,h);return m.position.copy(o),m.update(c,t),c.autoClear=u,c.autoClearColor=d,c.autoClearDepth=f,c.autoClearStencil=g,t.background=y,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Op(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Up(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Dp,Cp(t))}_fromTexture(t,e){t.mapping===Ss||t.mapping===ar?this._setSize(t.image.length===0?Dp:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Np(t,!1,!1),n=Math.log2(t)-xy;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Np(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Ss||t.mapping===ar?(this._cubemapMaterial===null&&(this._cubemapMaterial=Op()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Up()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=by(),this._integrationMaterial=My());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/sm);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-yy)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let c=o>0?Math.log2(e)+.5*Math.log2(6/(im*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Ty());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function Np(i,t,e){return new ya(i,{minFilter:Li,generateMipmaps:t,type:Kn,colorSpace:Fr,depthBuffer:e})}function va(i,t,e){return new hi({name:i,uniforms:t,vertexShader:Zt.cube_vert,fragmentShader:e,side:qe,blending:ys,depthTest:!1,depthWrite:!1})}function by(){return va("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${im}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function My(){return va("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:sm}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Ty(){return va("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${_y}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Up(){return va("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Op(){return va("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Ey(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===cc||f===lc)if(t.has(d)){let g=t.get(d).texture;return o(g,d.mapping)}else{let g=d.image;if(g&&g.height>0){let y=new ya(g.height);return y.fromEquirectangularTexture(i,d),t.set(d,y),d.addEventListener("dispose",l),o(y.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,g=f===cc||f===lc,y=f===Ss||f===ar;if(g||y){let m=e.get(d),p=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==p)return n===null&&(n=new Jc(i)),m=g?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{let _=d.image;return g&&_&&_.height>0||y&&_&&c(_)?(n===null&&(n=new Jc(i)),m=g?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function o(d,f){return f===cc?d.mapping=Ss:f===lc&&(d.mapping=ar),d}function c(d){let f=0,g=6;for(let y=0;y<g;y++)d[y]!==void 0&&f++;return f===g}function l(d){let f=d.target;f.removeEventListener("dispose",l);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function Ry(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Ur("WebGLRenderer: "+n+" extension not supported."),s}}}function wy(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){c(g.target)}function c(g){g.index!==null&&t.remove(g.index);for(let m in g.attributes)t.remove(g.attributes[m]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let y=r.get(g);y&&(t.remove(y),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function l(g,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),e.memory.geometries++),y}function h(g){let y=g.attributes;for(let m in y)t.update(y[m],i.ARRAY_BUFFER)}function u(g){let y=g.index,m=g.attributes.position,p=0;if(m===void 0)return;let _=y!==null?y.array.length:m.array.length/3-1,T=m.count>=65535?Yr:Xr,S=new T(Math.ceil(_/3)*6,1),w=S.array;if(y!==null){let x=y.array;p=y.version;for(let M=0,P=0;M<_;M+=3){let A=x[M+0],D=x[M+1],U=x[M+2];w[P++]=A,w[P++]=D,w[P++]=D,w[P++]=U,w[P++]=U,w[P++]=A}}else{p=m.version;for(let x=0,M=0;x<_;x+=3){let P=x+0,A=x+1,D=x+2;w[M++]=P,w[M++]=A,w[M++]=A,w[M++]=D,w[M++]=D,w[M++]=P}}S.version=p;let E=r.get(g);E&&t.remove(E),r.set(g,S)}function d(g){let y=r.get(g);if(y){let m=g.index;m!==null&&y.version<m.version&&u(g)}else u(g);return r.get(g)}function f(){for(let g in s){let y=s[g].deref();y!==void 0&&c(y)}}return{get:l,update:h,getWireframeAttribute:d,dispose:f}}function Ay(i,t,e){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function c(u,d){i.drawElements(n,d,r,u*a),e.update(d,n,1)}function l(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,u*a,f),e.update(d,n,f))}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let y=0;for(let m=0;m<f;m++)y+=d[m];e.update(y,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function Cy(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Ht("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Ly(i,t,e){let n=new WeakMap,s=new Me;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let P=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",P)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],T=0;f===!0&&(T=1),g===!0&&(T=2),y===!0&&(T=3);let S=o.attributes.position.count*T,w=1;S>t.maxTextureSize&&(w=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let E=new Float32Array(S*w*4*u),x=new Hr(E,S,w,u);x.type=Zn,x.needsUpdate=!0;let M=T*4;for(let A=0;A<u;A++){let D=m[A],U=p[A],G=_[A],L=S*w*4*A;for(let V=0;V<D.count;V++){let X=V*M;f===!0&&(s.fromBufferAttribute(D,V),E[L+X+0]=s.x,E[L+X+1]=s.y,E[L+X+2]=s.z,E[L+X+3]=0),g===!0&&(s.fromBufferAttribute(U,V),E[L+X+4]=s.x,E[L+X+5]=s.y,E[L+X+6]=s.z,E[L+X+7]=0),y===!0&&(s.fromBufferAttribute(G,V),E[L+X+8]=s.x,E[L+X+9]=s.y,E[L+X+10]=s.z,E[L+X+11]=G.itemSize===4?s.w:1)}}d={count:u,texture:x,size:new qt(S,w)},n.set(o,d),o.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let y=0;y<l.length;y++)f+=l[y];let g=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Py(i,t,e,n,s){let r=new WeakMap;function a(l){let h=s.render.frame,u=l.geometry,d=t.get(l,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var Iy={[Oh]:"LINEAR_TONE_MAPPING",[Fh]:"REINHARD_TONE_MAPPING",[zh]:"CINEON_TONE_MAPPING",[Bh]:"ACES_FILMIC_TONE_MAPPING",[Gh]:"AGX_TONE_MAPPING",[Vh]:"NEUTRAL_TONE_MAPPING",[Hh]:"CUSTOM_TONE_MAPPING"};function ky(i,t,e,n,s,r){let a=new wn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,h=new Ee;h.setAttribute("position",new ie([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ie([0,2,0,0,2,0],2));let u=new Xo({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new Qt(h,u),f=new ra(-1,1,1,-1,0,1),g=null,y=null,m=!1,p,_=null,T=[],S=!1;this.setSize=function(w,E){a.setSize(w,E),o!==null&&o.setSize(w,E),c!==null&&c.setSize(w,E);for(let x=0;x<T.length;x++){let M=T[x];M.setSize&&M.setSize(w,E)}},this.setEffects=function(w){T=w,S=T.length>0&&T[0].isRenderPass===!0;let E=a.width,x=a.height;T.length>0&&o===null&&(o=new wn(E,x,{type:Kn,depthBuffer:!1,stencilBuffer:!1}),c=new wn(E,x,{type:Kn,depthBuffer:!1,stencilBuffer:!1}));let M=s===!0&&T.some(P=>P.needsDepthTexture===!0);M!==(a.depthTexture!==null)&&(M===!0&&l===null&&(l=new Ci(E,x),r===!0&&(l.format=Pi,l.type=bs)),a.dispose(),a.depthTexture=M?l:null,a.resolveDepthBuffer=M,a.storeMultisampledDepthBuffer=M);for(let P=0;P<T.length;P++){let A=T[P];A.setSize&&A.setSize(E,x),M&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(l)}},this.begin=function(w,E){if(m||w.toneMapping===ui&&T.length===0)return!1;if(_=E,E!==null){let x=E.width,M=E.height;(a.width!==x||a.height!==M)&&this.setSize(x,M)}return S===!1&&w.setRenderTarget(a),p=w.toneMapping,w.toneMapping=ui,!0},this.hasRenderPass=function(){return S},this.end=function(w,E){w.toneMapping=p,m=!0;let x=a,M=o;for(let P=0;P<T.length;P++){let A=T[P];A.enabled!==!1&&(A.render(w,M,x,E),A.needsSwap!==!1&&(x=M,M=M===o?c:o))}if(g!==w.outputColorSpace||y!==w.toneMapping){g=w.outputColorSpace,y=w.toneMapping,u.defines={},ne.getTransfer(g)===le&&(u.defines.SRGB_TRANSFER="");let P=Iy[y];P&&(u.defines[P]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=x.texture,w.setRenderTarget(_),w.render(d,f),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var rm=new un,am=new Ci(1,1),om=new Zr(1),cm=new Hr,lm=new zo,hm=new Jr,Fp=[],zp=[],Bp=new Float32Array(16),Hp=new Float32Array(9),Gp=new Float32Array(4);function lr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Fp[s];if(r===void 0&&(r=new Float32Array(s),Fp[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Oe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Fe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Kc(i,t){let e=zp[t];e===void 0&&(e=new Int32Array(t),zp[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Dy(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Ny(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;i.uniform2fv(this.addr,t),Fe(e,t)}}function Uy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Oe(e,t))return;i.uniform3fv(this.addr,t),Fe(e,t)}}function Oy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;i.uniform4fv(this.addr,t),Fe(e,t)}}function Fy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Fe(e,t)}else{if(Oe(e,n))return;Gp.set(n),i.uniformMatrix2fv(this.addr,!1,Gp),Fe(e,n)}}function zy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Fe(e,t)}else{if(Oe(e,n))return;Hp.set(n),i.uniformMatrix3fv(this.addr,!1,Hp),Fe(e,n)}}function By(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Fe(e,t)}else{if(Oe(e,n))return;Bp.set(n),i.uniformMatrix4fv(this.addr,!1,Bp),Fe(e,n)}}function Hy(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Gy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;i.uniform2iv(this.addr,t),Fe(e,t)}}function Vy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Oe(e,t))return;i.uniform3iv(this.addr,t),Fe(e,t)}}function Wy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;i.uniform4iv(this.addr,t),Fe(e,t)}}function Xy(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Yy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;i.uniform2uiv(this.addr,t),Fe(e,t)}}function qy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Oe(e,t))return;i.uniform3uiv(this.addr,t),Fe(e,t)}}function $y(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;i.uniform4uiv(this.addr,t),Fe(e,t)}}function jc(i){return i.version===0&&(i.compareFunction=tu,i.needsUpdate=!0),i}function Jy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=jc(am):r=rm,e.setTexture2D(t||r,s)}function Zy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||lm,s)}function Ky(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=jc(om):r=hm,e.setTextureCube(t||r,s)}function jy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||cm,s)}function Qy(i){switch(i){case 5126:return Dy;case 35664:return Ny;case 35665:return Uy;case 35666:return Oy;case 35674:return Fy;case 35675:return zy;case 35676:return By;case 5124:case 35670:return Hy;case 35667:case 35671:return Gy;case 35668:case 35672:return Vy;case 35669:case 35673:return Wy;case 5125:return Xy;case 36294:return Yy;case 36295:return qy;case 36296:return $y;case 35678:case 36198:case 36298:case 36306:case 35682:return Jy;case 35679:case 36299:case 36307:return Zy;case 35680:case 36300:case 36308:case 36293:return Ky;case 36289:case 36303:case 36311:case 36292:return jy}}function tv(i,t){i.uniform1fv(this.addr,t)}function ev(i,t){let e=lr(t,this.size,2);i.uniform2fv(this.addr,e)}function nv(i,t){let e=lr(t,this.size,3);i.uniform3fv(this.addr,e)}function iv(i,t){let e=lr(t,this.size,4);i.uniform4fv(this.addr,e)}function sv(i,t){let e=lr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function rv(i,t){let e=lr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function av(i,t){let e=lr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function ov(i,t){i.uniform1iv(this.addr,t)}function cv(i,t){i.uniform2iv(this.addr,t)}function lv(i,t){i.uniform3iv(this.addr,t)}function hv(i,t){i.uniform4iv(this.addr,t)}function uv(i,t){i.uniform1uiv(this.addr,t)}function dv(i,t){i.uniform2uiv(this.addr,t)}function fv(i,t){i.uniform3uiv(this.addr,t)}function pv(i,t){i.uniform4uiv(this.addr,t)}function mv(i,t,e){let n=this.cache,s=t.length,r=Kc(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),Fe(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=jc(am):a=rm;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function gv(i,t,e){let n=this.cache,s=t.length,r=Kc(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),Fe(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||lm,r[a])}function xv(i,t,e){let n=this.cache,s=t.length,r=Kc(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),Fe(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=jc(om):a=hm;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function _v(i,t,e){let n=this.cache,s=t.length,r=Kc(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),Fe(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||cm,r[a])}function yv(i){switch(i){case 5126:return tv;case 35664:return ev;case 35665:return nv;case 35666:return iv;case 35674:return sv;case 35675:return rv;case 35676:return av;case 5124:case 35670:return ov;case 35667:case 35671:return cv;case 35668:case 35672:return lv;case 35669:case 35673:return hv;case 5125:return uv;case 36294:return dv;case 36295:return fv;case 36296:return pv;case 35678:case 36198:case 36298:case 36306:case 35682:return mv;case 35679:case 36299:case 36307:return gv;case 35680:case 36300:case 36308:case 36293:return xv;case 36289:case 36303:case 36311:case 36292:return _v}}var mu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Qy(e.type)}},gu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=yv(e.type)}},xu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},fu=/(\w+)(\])?(\[|\.)?/g;function Vp(i,t){i.seq.push(t),i.map[t.id]=t}function vv(i,t,e){let n=i.name,s=n.length;for(fu.lastIndex=0;;){let r=fu.exec(n),a=fu.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Vp(e,l===void 0?new mu(o,i,t):new gu(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new xu(o),Vp(e,u)),e=u}}}var cr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),c=t.getUniformLocation(e,o.name);vv(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Wp(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Sv=37297,bv=0;function Mv(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Xp=new Vt;function Tv(i){ne._getMatrix(Xp,ne.workingColorSpace,i);let t=`mat3( ${Xp.elements.map(e=>e.toFixed(4))} )`;switch(ne.getTransfer(i)){case zr:return[t,"LinearTransferOETF"];case le:return[t,"sRGBTransferOETF"];default:return Ot("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Yp(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Mv(i.getShaderSource(t),o)}else return r}function Ev(i,t){let e=Tv(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Rv={[Oh]:"Linear",[Fh]:"Reinhard",[zh]:"Cineon",[Bh]:"ACESFilmic",[Gh]:"AgX",[Vh]:"Neutral",[Hh]:"Custom"};function wv(i,t){let e=Rv[t];return e===void 0?(Ot("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var $c=new k;function Av(){ne.getLuminanceCoefficients($c);let i=$c.x.toFixed(4),t=$c.y.toFixed(4),e=$c.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Cv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(_a).join(`
`)}function Lv(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Pv(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function _a(i){return i!==""}function qp(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function $p(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Iv=/^[ \t]*#include +<([\w\d./]+)>/gm;function _u(i){return i.replace(Iv,kv)}function kv(i,t){let e=Zt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return _u(e)}var Dv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Jp(i){return i.replace(Dv,Nv)}function Nv(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Zp(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var Uv={[oa]:"SHADOWMAP_TYPE_PCF",[sr]:"SHADOWMAP_TYPE_VSM"};function Ov(i){return Uv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Fv={[ar]:"ENVMAP_MODE_REFRACTION"};function zv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Fv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Bv={[oc]:"ENVMAP_BLENDING_MULTIPLY",[fp]:"ENVMAP_BLENDING_MIX",[pp]:"ENVMAP_BLENDING_ADD"};function Hv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Bv[i.combine]||"ENVMAP_BLENDING_NONE"}function Gv(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=Ov(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=zv(e),u=Hv(e),d=Cv(e),f=Lv(r),g=s.createProgram(),y,m,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(_a).join(`
`),y.length>0&&(y+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(_a).join(`
`),m.length>0&&(m+=`
`)):(y=[Zp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_a).join(`
`),m=[Zp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ui?"#define TONE_MAPPING":"",e.toneMapping!==ui?Zt.tonemapping_pars_fragment:"",e.toneMapping!==ui?wv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Zt.colorspace_pars_fragment,Ev("linearToOutputTexel",e.outputColorSpace),Av(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(_a).join(`
`)),a=_u(a),a=qp(a,e),a=$p(a,e),o=_u(o),o=qp(o,e),o=$p(o,e),a=Jp(a),o=Jp(o),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,y=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,m=["#define varying in",e.glslVersion===eu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===eu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=p+y+a,T=p+m+o,S=Wp(s,s.VERTEX_SHADER,_),w=Wp(s,s.FRAGMENT_SHADER,T);s.attachShader(g,S),s.attachShader(g,w),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function E(A){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(g)||"",U=s.getShaderInfoLog(S)||"",G=s.getShaderInfoLog(w)||"",L=D.trim(),V=U.trim(),X=G.trim(),B=!0,et=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,S,w);else{let W=Yp(s,S,"vertex"),j=Yp(s,w,"fragment");Ht("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+L+`
`+W+`
`+j)}else L!==""?Ot("WebGLProgram: Program Info Log:",L):(V===""||X==="")&&(et=!1);et&&(A.diagnostics={runnable:B,programLog:L,vertexShader:{log:V,prefix:y},fragmentShader:{log:X,prefix:m}})}s.deleteShader(S),s.deleteShader(w),x=new cr(s,g),M=Pv(s,g)}let x;this.getUniforms=function(){return x===void 0&&E(this),x};let M;this.getAttributes=function(){return M===void 0&&E(this),M};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(g,Sv)),P},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=bv++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=S,this.fragmentShader=w,this}var Vv=0,yu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new vu(t),e.set(t,n)),n}},vu=class{constructor(t){this.id=Vv++,this.code=t,this.usedTimes=0}};function Wv(i){return i===es||i===fa||i===pa}function Xv(i,t,e,n,s,r){let a=new Gr,o=new yu,c=new Set,l=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return c.add(x),x===0?"uv":`uv${x}`}function g(x,M,P,A,D,U){let G=A.fog,L=D.geometry,V=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?A.environment:null,X=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,B=t.get(x.envMap||V,X),et=d[x.type],W=n.precision;x.precision!==null&&(W=n.getMaxPrecision(x.precision),W!==x.precision&&Ot("WebGLProgram.getParameters:",x.precision,"not supported, using",W,"instead."));let j=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,tt=j!==void 0?j.length:0,bt=0;L.morphAttributes.position!==void 0&&(bt=1),L.morphAttributes.normal!==void 0&&(bt=2),L.morphAttributes.color!==void 0&&(bt=3);let zt,q,pt,St;if(et){let xt=fi[et];zt=xt.vertexShader,q=xt.fragmentShader}else{zt=x.vertexShader,q=x.fragmentShader;let xt=o.getVertexShaderStage(x),he=o.getFragmentShaderStage(x);o.update(x,xt,he),pt=xt.id,St=he.id}let Pt=i.getRenderTarget(),mt=i.state.buffers.depth.getReversed(),Gt=D.isInstancedMesh===!0,ve=D.isBatchedMesh===!0,Dt=!!x.map,ae=!!x.matcap,se=!!B,jt=se&&B.isPMREMTexture===!0,Ne=!!x.aoMap,Ae=!!x.lightMap,Xe=!!x.bumpMap&&x.wireframe===!1,de=!!x.normalMap,Mn=!!x.displacementMap,Ce=!!x.emissiveMap,pn=!!x.metalnessMap,mn=!!x.roughnessMap,an=x.anisotropy>0,N=x.clearcoat>0,kn=x.diffuseRoughness>0,Se=x.dispersion>0,be=x.retroreflectivity>0,gt=x.iridescence>0,Ue=x.sheen>0,Ut=x.transmission>0,Wt=an&&!!x.anisotropyMap,R=N&&!!x.clearcoatMap,v=N&&!!x.clearcoatNormalMap,F=N&&!!x.clearcoatRoughnessMap,st=kn&&!!x.diffuseRoughnessMap,K=gt&&!!x.iridescenceMap,ot=gt&&!!x.iridescenceThicknessMap,dt=Ue&&!!x.sheenColorMap,$=Ue&&!!x.sheenRoughnessMap,J=!!x.specularMap,lt=!!x.specularColorMap,C=!!x.specularIntensityMap,Z=Ut&&!!x.transmissionMap,Y=Ut&&!!x.thicknessMap,ht=!!x.gradientMap,at=!!x.alphaMap,ct=x.alphaTest>0,Ct=!!x.alphaHash,Jt=!!x.extensions,rt=ui;x.toneMapped&&(Pt===null||Pt.isXRRenderTarget===!0)&&(rt=i.toneMapping);let It=jt?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,$t={shaderID:et,shaderType:x.type,shaderName:x.name,vertexShader:zt,fragmentShader:q,defines:x.defines,customVertexShaderID:pt,customFragmentShaderID:St,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:W,batching:ve,batchingColor:ve&&D._colorsTexture!==null,instancing:Gt,instancingColor:Gt&&D.instanceColor!==null,instancingMorph:Gt&&D.morphTexture!==null,outputColorSpace:Pt===null?i.outputColorSpace:Pt.isXRRenderTarget===!0?Pt.texture.colorSpace:ne.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Dt,matcap:ae,envMap:se,envMapMode:se&&B.mapping,envMapPMREM:jt,envMapMaxLod:jt?It.length-1:null,envMapSize:jt?It[0].width:null,aoMap:Ne,lightMap:Ae,bumpMap:Xe,normalMap:de,displacementMap:Mn,emissiveMap:Ce,normalMapObjectSpace:de&&x.normalMapType===xp,normalMapTangentSpace:de&&x.normalMapType===ma,packedNormalMap:de&&x.normalMapType===ma&&Wv(x.normalMap.format),metalnessMap:pn,roughnessMap:mn,anisotropy:an,anisotropyMap:Wt,clearcoat:N,clearcoatMap:R,clearcoatNormalMap:v,clearcoatRoughnessMap:F,diffuseRoughness:kn,diffuseRoughnessMap:st,dispersion:Se,retroreflection:be,iridescence:gt,iridescenceMap:K,iridescenceThicknessMap:ot,sheen:Ue,sheenColorMap:dt,sheenRoughnessMap:$,specularMap:J,specularColorMap:lt,specularIntensityMap:C,transmission:Ut,transmissionMap:Z,thicknessMap:Y,gradientMap:ht,opaque:x.transparent===!1&&x.blending===rr&&x.alphaToCoverage===!1,alphaMap:at,alphaTest:ct,alphaHash:Ct,combine:x.combine,mapUv:Dt&&f(x.map.channel),aoMapUv:Ne&&f(x.aoMap.channel),lightMapUv:Ae&&f(x.lightMap.channel),bumpMapUv:Xe&&f(x.bumpMap.channel),normalMapUv:de&&f(x.normalMap.channel),displacementMapUv:Mn&&f(x.displacementMap.channel),emissiveMapUv:Ce&&f(x.emissiveMap.channel),metalnessMapUv:pn&&f(x.metalnessMap.channel),roughnessMapUv:mn&&f(x.roughnessMap.channel),anisotropyMapUv:Wt&&f(x.anisotropyMap.channel),clearcoatMapUv:R&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:v&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:F&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:st&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:K&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:ot&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:dt&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:$&&f(x.sheenRoughnessMap.channel),specularMapUv:J&&f(x.specularMap.channel),specularColorMapUv:lt&&f(x.specularColorMap.channel),specularIntensityMapUv:C&&f(x.specularIntensityMap.channel),transmissionMapUv:Z&&f(x.transmissionMap.channel),thicknessMapUv:Y&&f(x.thicknessMap.channel),alphaMapUv:at&&f(x.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(de||an),vertexNormals:!!L.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!L.attributes.uv&&(Dt||at),fog:!!G,useFog:x.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||L.attributes.normal===void 0&&de===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:mt,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:tt,morphTextureStride:bt,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:U.filter(xt=>xt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:rt,decodeVideoTexture:Dt&&x.map.isVideoTexture===!0&&ne.getTransfer(x.map.colorSpace)===le,decodeVideoTextureEmissive:Ce&&x.emissiveMap.isVideoTexture===!0&&ne.getTransfer(x.emissiveMap.colorSpace)===le,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===gn,flipSided:x.side===qe,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Jt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Jt&&x.extensions.multiDraw===!0||ve)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return $t.vertexUv1s=c.has(1),$t.vertexUv2s=c.has(2),$t.vertexUv3s=c.has(3),c.clear(),$t}function y(x){let M=[];if(x.shaderID?M.push(x.shaderID):(M.push(x.customVertexShaderID),M.push(x.customFragmentShaderID)),x.defines!==void 0)for(let P in x.defines)M.push(P),M.push(x.defines[P]);return x.isRawShaderMaterial===!1&&(m(M,x),p(M,x),M.push(i.outputColorSpace)),M.push(x.customProgramCacheKey),M.join()}function m(x,M){x.push(M.precision),x.push(M.outputColorSpace),x.push(M.envMapMode),x.push(M.envMapPMREM),x.push(M.envMapMaxLod),x.push(M.envMapSize),x.push(M.mapUv),x.push(M.alphaMapUv),x.push(M.lightMapUv),x.push(M.aoMapUv),x.push(M.bumpMapUv),x.push(M.normalMapUv),x.push(M.displacementMapUv),x.push(M.emissiveMapUv),x.push(M.metalnessMapUv),x.push(M.roughnessMapUv),x.push(M.anisotropyMapUv),x.push(M.clearcoatMapUv),x.push(M.clearcoatNormalMapUv),x.push(M.clearcoatRoughnessMapUv),x.push(M.diffuseRoughnessMapUv),x.push(M.iridescenceMapUv),x.push(M.iridescenceThicknessMapUv),x.push(M.sheenColorMapUv),x.push(M.sheenRoughnessMapUv),x.push(M.specularMapUv),x.push(M.specularColorMapUv),x.push(M.specularIntensityMapUv),x.push(M.transmissionMapUv),x.push(M.thicknessMapUv),x.push(M.combine),x.push(M.fogExp2),x.push(M.sizeAttenuation),x.push(M.morphTargetsCount),x.push(M.numSunLights),x.push(M.numDirLights),x.push(M.numPointLights),x.push(M.numSpotLights),x.push(M.numSpotLightMaps),x.push(M.numHemiLights),x.push(M.numRectAreaLights),x.push(M.numSunLightShadows),x.push(M.numDirLightShadows),x.push(M.numPointLightShadows),x.push(M.numSpotLightShadows),x.push(M.numSpotLightShadowsWithMaps),x.push(M.numLightProbes),x.push(M.numLightProbeGrids),x.push(M.shadowMapType),x.push(M.toneMapping),x.push(M.numClippingPlanes),x.push(M.numClipIntersection),x.push(M.depthPacking)}function p(x,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function _(x){let M=d[x.type],P;if(M){let A=fi[M];P=Pp.clone(A.uniforms)}else P=x.uniforms;return P}function T(x,M){let P=h.get(M);return P!==void 0?++P.usedTimes:(P=new Gv(i,M,x,s),l.push(P),h.set(M,P)),P}function S(x){if(--x.usedTimes===0){let M=l.indexOf(x);l[M]=l[l.length-1],l.pop(),h.delete(x.cacheKey),x.destroy()}}function w(x){o.remove(x)}function E(){o.dispose()}return{getParameters:g,getProgramCacheKey:y,getUniforms:_,acquireProgram:T,releaseProgram:S,releaseShaderCache:w,programs:l,dispose:E}}function Yv(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function qv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Kp(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function jp(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,g,y,m,p){let _=i[t];return _===void 0?(_={id:d.id,object:d,geometry:f,material:g,materialVariant:a(d),groupOrder:y,renderOrder:d.renderOrder,z:m,group:p},i[t]=_):(_.id=d.id,_.object=d,_.geometry=f,_.material=g,_.materialVariant=a(d),_.groupOrder=y,_.renderOrder=d.renderOrder,_.z=m,_.group=p),t++,_}function c(d,f,g,y,m,p,_){_.reversedDepth===!0&&(m=-m);let T=o(d,f,g,y,m,p);g.transmission>0?n.push(T):g.transparent===!0?s.push(T):e.push(T)}function l(d,f,g,y,m,p){let _=o(d,f,g,y,m,p);g.transmission>0?n.unshift(_):g.transparent===!0?s.unshift(_):e.unshift(_)}function h(d,f){e.length>1&&e.sort(d||qv),n.length>1&&n.sort(f||Kp),s.length>1&&s.sort(f||Kp)}function u(){for(let d=t,f=i.length;d<f;d++){let g=i[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:u,sort:h}}function $v(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new jp,i.set(n,[a])):s>=r.length?(a=new jp,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Jv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new k,color:new Xt};break;case"SpotLight":e={position:new k,direction:new k,color:new Xt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new k,color:new Xt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new k,skyColor:new Xt,groundColor:new Xt};break;case"RectAreaLight":e={color:new Xt,position:new k,halfWidth:new k,halfHeight:new k};break}return i[t.id]=e,e}}}function Zv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Kv=0;function jv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Qv(i){let t=new Jv,e=Zv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new k);let s=new k,r=new xe,a=new xe;function o(l){let h=0,u=0,d=0;for(let U=0;U<9;U++)n.probe[U].set(0,0,0);let f=0,g=0,y=0,m=0,p=0,_=0,T=0,S=0,w=0,E=0,x=0,M=0,P=0,A=0;l.sort(jv);for(let U=0,G=l.length;U<G;U++){let L=l[U],V=L.color,X=L.intensity,B=L.distance,et=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===es?et=L.shadow.map.texture:et=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=V.r*X,u+=V.g*X,d+=V.b*X;else if(L.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(L.sh.coefficients[W],X);A++}else if(L.isSunLight){let W=t.get(L);if(W.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let j=L.shadow,tt=e.get(L);tt.shadowIntensity=j.intensity,tt.shadowBias=j.bias,tt.shadowNormalBias=j.normalBias,tt.shadowRadius=j.radius,tt.shadowMapSize.copy(j.mapSize).multiply(j.getFrameExtents()),n.sunShadow[g]=tt,n.sunShadowMap[g]=et;let bt=j.getViewportCount();for(let zt=0;zt<bt;zt++)n.sunShadowMatrix[y+zt]=j.getMatrix(zt),n.sunShadowCascade[y+zt]=j._cascadeData[zt];y+=bt,g++}n.sun[f]=W,f++}else if(L.isDirectionalLight){let W=t.get(L);if(W.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let j=L.shadow,tt=e.get(L);tt.shadowIntensity=j.intensity,tt.shadowBias=j.bias,tt.shadowNormalBias=j.normalBias,tt.shadowRadius=j.radius,tt.shadowMapSize=j.mapSize,n.directionalShadow[m]=tt,n.directionalShadowMap[m]=et,n.directionalShadowMatrix[m]=L.shadow.matrix,w++}n.directional[m]=W,m++}else if(L.isSpotLight){let W=t.get(L);W.position.setFromMatrixPosition(L.matrixWorld),W.color.copy(V).multiplyScalar(X),W.distance=B,W.coneCos=Math.cos(L.angle),W.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),W.decay=L.decay,n.spot[_]=W;let j=L.shadow;if(L.map&&(n.spotLightMap[M]=L.map,M++,j.updateMatrices(L),L.castShadow&&P++),n.spotLightMatrix[_]=j.matrix,L.castShadow){let tt=e.get(L);tt.shadowIntensity=j.intensity,tt.shadowBias=j.bias,tt.shadowNormalBias=j.normalBias,tt.shadowRadius=j.radius,tt.shadowMapSize=j.mapSize,n.spotShadow[_]=tt,n.spotShadowMap[_]=et,x++}_++}else if(L.isRectAreaLight){let W=t.get(L);W.color.copy(V).multiplyScalar(X),W.halfWidth.set(L.width*.5,0,0),W.halfHeight.set(0,L.height*.5,0),n.rectArea[T]=W,T++}else if(L.isPointLight){let W=t.get(L);if(W.color.copy(L.color).multiplyScalar(L.intensity),W.distance=L.distance,W.decay=L.decay,L.castShadow){let j=L.shadow,tt=e.get(L);tt.shadowIntensity=j.intensity,tt.shadowBias=j.bias,tt.shadowNormalBias=j.normalBias,tt.shadowRadius=j.radius,tt.shadowMapSize=j.mapSize,tt.shadowCameraNear=j.camera.near,tt.shadowCameraFar=j.camera.far,n.pointShadow[p]=tt,n.pointShadowMap[p]=et,n.pointShadowMatrix[p]=L.shadow.matrix,E++}n.point[p]=W,p++}else if(L.isHemisphereLight){let W=t.get(L);W.skyColor.copy(L.color).multiplyScalar(X),W.groundColor.copy(L.groundColor).multiplyScalar(X),n.hemi[S]=W,S++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=_t.LTC_FLOAT_1,n.rectAreaLTC2=_t.LTC_FLOAT_2):(n.rectAreaLTC1=_t.LTC_HALF_1,n.rectAreaLTC2=_t.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let D=n.hash;(D.sunLength!==f||D.directionalLength!==m||D.pointLength!==p||D.spotLength!==_||D.rectAreaLength!==T||D.hemiLength!==S||D.numSunShadows!==g||D.numDirectionalShadows!==w||D.numPointShadows!==E||D.numSpotShadows!==x||D.numSpotMaps!==M||D.numLightProbes!==A)&&(n.sun.length=f,n.directional.length=m,n.spot.length=_,n.rectArea.length=T,n.point.length=p,n.hemi.length=S,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+M-P,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=P,n.numLightProbes=A,D.sunLength=f,D.directionalLength=m,D.pointLength=p,D.spotLength=_,D.rectAreaLength=T,D.hemiLength=S,D.numSunShadows=g,D.numDirectionalShadows=w,D.numPointShadows=E,D.numSpotShadows=x,D.numSpotMaps=M,D.numLightProbes=A,n.version=Kv++)}function c(l,h){let u=0,d=0,f=0,g=0,y=0,m=0,p=h.matrixWorldInverse;for(let _=0,T=l.length;_<T;_++){let S=l[_];if(S.isSunLight){let w=n.sun[u];w.direction.setFromMatrixPosition(S.matrixWorld),w.direction.transformDirection(p),u++}else if(S.isDirectionalLight){let w=n.directional[d];w.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(p),d++}else if(S.isSpotLight){let w=n.spot[g];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(p),w.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(p),g++}else if(S.isRectAreaLight){let w=n.rectArea[y];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(p),a.identity(),r.copy(S.matrixWorld),r.premultiply(p),a.extractRotation(r),w.halfWidth.set(S.width*.5,0,0),w.halfHeight.set(0,S.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),y++}else if(S.isPointLight){let w=n.point[f];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(p),f++}else if(S.isHemisphereLight){let w=n.hemi[m];w.direction.setFromMatrixPosition(S.matrixWorld),w.direction.transformDirection(p),m++}}}return{setup:o,setupView:c,state:n}}function Qp(i){let t=new Qv(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){n.push(u)}function c(){t.setup(e),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function l(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function tS(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Qp(i),t.set(s,[o])):r>=a.length?(o=new Qp(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var eS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,nS=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,iS=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],sS=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],tm=new xe,xa=new k,pu=new k;function rS(i,t,e){let n=new Ji,s=new qt,r=new qt,a=new Me,o=new Yo,c=new qo,l={},h=e.maxTextureSize,u={[ts]:qe,[qe]:ts,[gn]:gn},d=new hi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new qt},radius:{value:4}},vertexShader:eS,fragmentShader:nS}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new Ee;g.setAttribute("position",new Rn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Qt(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=oa;let p=this.type;this.render=function(E,x,M){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;this.type===$f&&(Ot("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=oa);let P=i.getRenderTarget(),A=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),U=i.state;U.setBlending(ys),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let G=p!==this.type;G&&x.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(V=>V.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,V=E.length;L<V;L++){let X=E[L],B=X.shadow;if(B===void 0){Ot("WebGLShadowMap:",X,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let et=B.getFrameExtents();s.multiply(et),r.copy(B.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/et.x),s.x=r.x*et.x,B.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/et.y),s.y=r.y*et.y,B.mapSize.y=r.y));let W=i.state.buffers.depth.getReversed();if(B.camera._reversedDepth=W,B.map===null||G===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===sr){if(X.isPointLight){Ot("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new wn(s.x,s.y,{format:es,type:Kn,minFilter:hn,magFilter:hn,generateMipmaps:!1}),B.map.texture.name=X.name+".shadowMap",B.map.depthTexture=new Ci(s.x,s.y,Zn),B.map.depthTexture.name=X.name+".shadowMapDepth",B.map.depthTexture.format=wi,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Ge,B.map.depthTexture.magFilter=Ge}else X.isPointLight?(B.map=new ya(s.x),B.map.depthTexture=new Zr(s.x,Jn)):(B.map=new wn(s.x,s.y),B.map.depthTexture=new Ci(s.x,s.y,Jn)),B.map.depthTexture.name=X.name+".shadowMap",B.map.depthTexture.format=wi,this.type===oa?(B.map.depthTexture.compareFunction=W?Qh:jh,B.map.depthTexture.minFilter=hn,B.map.depthTexture.magFilter=hn):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Ge,B.map.depthTexture.magFilter=Ge);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y)&&B.map.setSize(s.x,s.y);let j=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();X.isPointLight!==!0&&B.updateMatrices(X,M);let tt=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:M.layers;for(let bt=0;bt<j;bt++){let zt=B.getCamera(bt);if(X.isPointLight){let q=B.camera,pt=B.matrix,St=X.distance||q.far;St!==q.far&&(q.far=St,q.updateProjectionMatrix()),xa.setFromMatrixPosition(X.matrixWorld),q.position.copy(xa),pu.copy(q.position),pu.add(iS[bt]),q.up.copy(sS[bt]),q.lookAt(pu),q.updateMatrixWorld(),pt.makeTranslation(-xa.x,-xa.y,-xa.z),tm.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),B._frustum.setFromProjectionMatrix(tm,q.coordinateSystem,q.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)i.setRenderTarget(B.map,bt),i.clear();else{bt===0&&(i.setRenderTarget(B.map),i.clear());let q=B.getViewport(bt);a.set(r.x*q.x,r.y*q.y,r.x*q.z,r.y*q.w),U.viewport(a)}n=B.getFrustum(bt),S(x,M,zt,X,tt,this.type)}B.isPointLightShadow!==!0&&this.type===sr&&_(B,M),B.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(P,A,D)};function _(E,x){let M=t.update(y);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null?E.mapPass=new wn(s.x,s.y,{format:es,type:Kn}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),d.uniforms.shadow_pass.value=E.map.depthTexture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(x,null,M,d,y,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(x,null,M,f,y,null)}function T(E,x,M,P){let A=null,D=M.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(D!==void 0)A=D;else if(A=M.isPointLight===!0?c:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let U=A.uuid,G=x.uuid,L=l[U];L===void 0&&(L={},l[U]=L);let V=L[G];V===void 0&&(V=A.clone(),L[G]=V,x.addEventListener("dispose",w)),A=V}if(A.visible=x.visible,A.wireframe=x.wireframe,P===sr?A.side=x.shadowSide!==null?x.shadowSide:x.side:A.side=x.shadowSide!==null?x.shadowSide:u[x.side],A.alphaMap=x.alphaMap,A.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,A.map=x.map,A.clipShadows=x.clipShadows,A.clippingPlanes=x.clippingPlanes,A.clipIntersection=x.clipIntersection,A.displacementMap=x.displacementMap,A.displacementScale=x.displacementScale,A.displacementBias=x.displacementBias,A.wireframeLinewidth=x.wireframeLinewidth,A.linewidth=x.linewidth,M.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let U=i.properties.get(A);U.light=M}return A}function S(E,x,M,P,A,D){if(E.visible===!1)return;if(E.layers.test(A)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&D===sr)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,E.matrixWorld);let L=t.update(E),V=E.material;if(Array.isArray(V)){let X=L.groups;for(let B=0,et=X.length;B<et;B++){let W=X[B],j=V[W.materialIndex];if(j&&j.visible){let tt=T(E,j,P,D);E.onBeforeShadow(i,E,x,M,L,tt,W),i.renderBufferDirect(M,null,L,tt,E,W),E.onAfterShadow(i,E,x,M,L,tt,W)}}}else if(V.visible){let X=T(E,V,P,D);E.onBeforeShadow(i,E,x,M,L,X,null),i.renderBufferDirect(M,null,L,X,E,null),E.onAfterShadow(i,E,x,M,L,X,null)}}let G=E.children;for(let L=0,V=G.length;L<V;L++)S(G[L],x,M,P,A,D)}function w(E){E.target.removeEventListener("dispose",w);for(let M in l){let P=l[M],A=E.target.uuid;A in P&&(P[A].dispose(),delete P[A])}}}function aS(i,t){function e(){let C=!1,Z=new Me,Y=null,ht=new Me(0,0,0,0);return{setMask:function(at){Y!==at&&!C&&(i.colorMask(at,at,at,at),Y=at)},setLocked:function(at){C=at},setClear:function(at,ct,Ct,Jt,rt){rt===!0&&(at*=Jt,ct*=Jt,Ct*=Jt),Z.set(at,ct,Ct,Jt),ht.equals(Z)===!1&&(i.clearColor(at,ct,Ct,Jt),ht.copy(Z))},reset:function(){C=!1,Y=null,ht.set(-1,0,0,0)}}}function n(){let C=!1,Z=!1,Y=null,ht=null,at=null;return{setReversed:function(ct){if(Z!==ct){let Ct=t.get("EXT_clip_control");ct?Ct.clipControlEXT(Ct.LOWER_LEFT_EXT,Ct.ZERO_TO_ONE_EXT):Ct.clipControlEXT(Ct.LOWER_LEFT_EXT,Ct.NEGATIVE_ONE_TO_ONE_EXT),Z=ct;let Jt=at;at=null,this.setClear(Jt)}},getReversed:function(){return Z},setTest:function(ct){ct?mt(i.DEPTH_TEST):Gt(i.DEPTH_TEST)},setMask:function(ct){Y!==ct&&!C&&(i.depthMask(ct),Y=ct)},setFunc:function(ct){if(Z&&(ct=Ap[ct]),ht!==ct){switch(ct){case wo:i.depthFunc(i.NEVER);break;case Ao:i.depthFunc(i.ALWAYS);break;case Co:i.depthFunc(i.LESS);break;case qs:i.depthFunc(i.LEQUAL);break;case Lo:i.depthFunc(i.EQUAL);break;case Po:i.depthFunc(i.GEQUAL);break;case Io:i.depthFunc(i.GREATER);break;case ko:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ht=ct}},setLocked:function(ct){C=ct},setClear:function(ct){at!==ct&&(at=ct,Z&&(ct=1-ct),i.clearDepth(ct))},reset:function(){C=!1,Y=null,ht=null,at=null,Z=!1}}}function s(){let C=!1,Z=null,Y=null,ht=null,at=null,ct=null,Ct=null,Jt=null,rt=null;return{setTest:function(It){C||(It?mt(i.STENCIL_TEST):Gt(i.STENCIL_TEST))},setMask:function(It){Z!==It&&!C&&(i.stencilMask(It),Z=It)},setFunc:function(It,$t,xt){(Y!==It||ht!==$t||at!==xt)&&(i.stencilFunc(It,$t,xt),Y=It,ht=$t,at=xt)},setOp:function(It,$t,xt){(ct!==It||Ct!==$t||Jt!==xt)&&(i.stencilOp(It,$t,xt),ct=It,Ct=$t,Jt=xt)},setLocked:function(It){C=It},setClear:function(It){rt!==It&&(i.clearStencil(It),rt=It)},reset:function(){C=!1,Z=null,Y=null,ht=null,at=null,ct=null,Ct=null,Jt=null,rt=null}}}let r=new e,a=new n,o=new s,c={},l=new WeakMap,h={},u={},d={},f=new WeakMap,g=[],y=null,m=!1,p=null,_=null,T=null,S=null,w=null,E=null,x=null,M=new Xt(0,0,0),P=0,A=!1,D=null,U=null,G=null,L=null,V=null,X=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,et=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(et=parseFloat(/^WebGL (\d)/.exec(W)[1]),B=et>=1):W.indexOf("OpenGL ES")!==-1&&(et=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),B=et>=2);let j=null,tt={},bt=i.getParameter(i.SCISSOR_BOX),zt=i.getParameter(i.VIEWPORT),q=new Me().fromArray(bt),pt=new Me().fromArray(zt);function St(C,Z,Y,ht){let at=new Uint8Array(4),ct=i.createTexture();i.bindTexture(C,ct),i.texParameteri(C,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(C,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ct=0;Ct<Y;Ct++)C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY?i.texImage3D(Z,0,i.RGBA,1,1,ht,0,i.RGBA,i.UNSIGNED_BYTE,at):i.texImage2D(Z+Ct,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,at);return ct}let Pt={};Pt[i.TEXTURE_2D]=St(i.TEXTURE_2D,i.TEXTURE_2D,1),Pt[i.TEXTURE_CUBE_MAP]=St(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Pt[i.TEXTURE_2D_ARRAY]=St(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Pt[i.TEXTURE_3D]=St(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),mt(i.DEPTH_TEST),a.setFunc(qs),Xe(!1),de(Ph),mt(i.CULL_FACE),Ne(ys);function mt(C){h[C]!==!0&&(i.enable(C),h[C]=!0)}function Gt(C){h[C]!==!1&&(i.disable(C),h[C]=!1)}function ve(C,Z){return d[C]!==Z?(i.bindFramebuffer(C,Z),d[C]=Z,C===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=Z),C===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=Z),!0):!1}function Dt(C,Z){let Y=g,ht=!1;if(C){Y=f.get(Z),Y===void 0&&(Y=[],f.set(Z,Y));let at=C.textures;if(Y.length!==at.length||Y[0]!==i.COLOR_ATTACHMENT0){for(let ct=0,Ct=at.length;ct<Ct;ct++)Y[ct]=i.COLOR_ATTACHMENT0+ct;Y.length=at.length,ht=!0}}else Y[0]!==i.BACK&&(Y[0]=i.BACK,ht=!0);ht&&i.drawBuffers(Y)}function ae(C){return y!==C?(i.useProgram(C),y=C,!0):!1}let se={[vs]:i.FUNC_ADD,[Zf]:i.FUNC_SUBTRACT,[Kf]:i.FUNC_REVERSE_SUBTRACT};se[jf]=i.MIN,se[Qf]=i.MAX;let jt={[tp]:i.ZERO,[ep]:i.ONE,[np]:i.SRC_COLOR,[Nh]:i.SRC_ALPHA,[cp]:i.SRC_ALPHA_SATURATE,[ap]:i.DST_COLOR,[sp]:i.DST_ALPHA,[ip]:i.ONE_MINUS_SRC_COLOR,[Uh]:i.ONE_MINUS_SRC_ALPHA,[op]:i.ONE_MINUS_DST_COLOR,[rp]:i.ONE_MINUS_DST_ALPHA,[lp]:i.CONSTANT_COLOR,[hp]:i.ONE_MINUS_CONSTANT_COLOR,[up]:i.CONSTANT_ALPHA,[dp]:i.ONE_MINUS_CONSTANT_ALPHA};function Ne(C,Z,Y,ht,at,ct,Ct,Jt,rt,It){if(C===ys){m===!0&&(Gt(i.BLEND),m=!1);return}if(m===!1&&(mt(i.BLEND),m=!0),C!==Jf){if(C!==p||It!==A){if((_!==vs||w!==vs)&&(i.blendEquation(i.FUNC_ADD),_=vs,w=vs),It)switch(C){case rr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ih:i.blendFunc(i.ONE,i.ONE);break;case kh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Dh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ht("WebGLState: Invalid blending: ",C);break}else switch(C){case rr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ih:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case kh:Ht("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Dh:Ht("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ht("WebGLState: Invalid blending: ",C);break}T=null,S=null,E=null,x=null,M.set(0,0,0),P=0,p=C,A=It}return}at=at||Z,ct=ct||Y,Ct=Ct||ht,(Z!==_||at!==w)&&(i.blendEquationSeparate(se[Z],se[at]),_=Z,w=at),(Y!==T||ht!==S||ct!==E||Ct!==x)&&(i.blendFuncSeparate(jt[Y],jt[ht],jt[ct],jt[Ct]),T=Y,S=ht,E=ct,x=Ct),(Jt.equals(M)===!1||rt!==P)&&(i.blendColor(Jt.r,Jt.g,Jt.b,rt),M.copy(Jt),P=rt),p=C,A=!1}function Ae(C,Z){C.side===gn?Gt(i.CULL_FACE):mt(i.CULL_FACE);let Y=C.side===qe;Z&&(Y=!Y),Xe(Y),C.blending===rr&&C.transparent===!1?Ne(ys):Ne(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),a.setFunc(C.depthFunc),a.setTest(C.depthTest),a.setMask(C.depthWrite),r.setMask(C.colorWrite);let ht=C.stencilWrite;o.setTest(ht),ht&&(o.setMask(C.stencilWriteMask),o.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),o.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),Ce(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?mt(i.SAMPLE_ALPHA_TO_COVERAGE):Gt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Xe(C){D!==C&&(C?i.frontFace(i.CW):i.frontFace(i.CCW),D=C)}function de(C){C!==Yf?(mt(i.CULL_FACE),C!==U&&(C===Ph?i.cullFace(i.BACK):C===qf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Gt(i.CULL_FACE),U=C}function Mn(C){C!==G&&(B&&i.lineWidth(C),G=C)}function Ce(C,Z,Y){C?(mt(i.POLYGON_OFFSET_FILL),(L!==Z||V!==Y)&&(L=Z,V=Y,a.getReversed()&&(Z=-Z,Y=-Y),i.polygonOffset(Z,Y))):Gt(i.POLYGON_OFFSET_FILL)}function pn(C){C?mt(i.SCISSOR_TEST):Gt(i.SCISSOR_TEST)}function mn(C){C===void 0&&(C=i.TEXTURE0+X-1),j!==C&&(i.activeTexture(C),j=C)}function an(C,Z,Y){Y===void 0&&(j===null?Y=i.TEXTURE0+X-1:Y=j);let ht=tt[Y];ht===void 0&&(ht={type:void 0,texture:void 0},tt[Y]=ht),(ht.type!==C||ht.texture!==Z)&&(j!==Y&&(i.activeTexture(Y),j=Y),i.bindTexture(C,Z||Pt[C]),ht.type=C,ht.texture=Z)}function N(){let C=tt[j];C!==void 0&&C.type!==void 0&&(i.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function kn(){try{i.compressedTexImage2D(...arguments)}catch(C){Ht("WebGLState:",C)}}function Se(){try{i.compressedTexImage3D(...arguments)}catch(C){Ht("WebGLState:",C)}}function be(){try{i.texSubImage2D(...arguments)}catch(C){Ht("WebGLState:",C)}}function gt(){try{i.texSubImage3D(...arguments)}catch(C){Ht("WebGLState:",C)}}function Ue(){try{i.compressedTexSubImage2D(...arguments)}catch(C){Ht("WebGLState:",C)}}function Ut(){try{i.compressedTexSubImage3D(...arguments)}catch(C){Ht("WebGLState:",C)}}function Wt(){try{i.texStorage2D(...arguments)}catch(C){Ht("WebGLState:",C)}}function R(){try{i.texStorage3D(...arguments)}catch(C){Ht("WebGLState:",C)}}function v(){try{i.texImage2D(...arguments)}catch(C){Ht("WebGLState:",C)}}function F(){try{i.texImage3D(...arguments)}catch(C){Ht("WebGLState:",C)}}function st(C){return u[C]!==void 0?u[C]:i.getParameter(C)}function K(C,Z){u[C]!==Z&&(i.pixelStorei(C,Z),u[C]=Z)}function ot(C){q.equals(C)===!1&&(i.scissor(C.x,C.y,C.z,C.w),q.copy(C))}function dt(C){pt.equals(C)===!1&&(i.viewport(C.x,C.y,C.z,C.w),pt.copy(C))}function $(C,Z){let Y=l.get(Z);Y===void 0&&(Y=new WeakMap,l.set(Z,Y));let ht=Y.get(C);ht===void 0&&(ht=i.getUniformBlockIndex(Z,C.name),i.uniformBlockBinding(Z,ht,ht),Y.set(C,ht))}function J(C,Z,Y){let at=l.get(Z).get(C);c[at]!==Y&&(i.bindBufferBase(i.UNIFORM_BUFFER,at,Y),c[at]=Y)}function lt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},j=null,tt={},d={},c={},f=new WeakMap,g=[],y=null,m=!1,p=null,_=null,T=null,S=null,w=null,E=null,x=null,M=new Xt(0,0,0),P=0,A=!1,D=null,U=null,G=null,L=null,V=null,q.set(0,0,i.canvas.width,i.canvas.height),pt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:mt,disable:Gt,bindFramebuffer:ve,drawBuffers:Dt,useProgram:ae,setBlending:Ne,setMaterial:Ae,setFlipSided:Xe,setCullFace:de,setLineWidth:Mn,setPolygonOffset:Ce,setScissorTest:pn,activeTexture:mn,bindTexture:an,unbindTexture:N,compressedTexImage2D:kn,compressedTexImage3D:Se,texImage2D:v,texImage3D:F,pixelStorei:K,getParameter:st,updateUBOMapping:$,uniformBlockBinding:J,texStorage2D:Wt,texStorage3D:R,texSubImage2D:be,texSubImage3D:gt,compressedTexSubImage2D:Ue,compressedTexSubImage3D:Ut,scissor:ot,viewport:dt,reset:lt}}function oS(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new qt,h=new WeakMap,u=new Set,d,f=new WeakMap,g=new Set,y=new FinalizationRegistry(R=>g.delete(R)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(R,v){return m?new OffscreenCanvas(R,v):Br("canvas")}function _(R,v,F){let st=1,K=Wt(R);if((K.width>F||K.height>F)&&(st=F/Math.max(K.width,K.height)),st<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let ot=Math.floor(st*K.width),dt=Math.floor(st*K.height);d===void 0&&(d=p(ot,dt));let $=v?p(ot,dt):d;return $.width=ot,$.height=dt,$.getContext("2d").drawImage(R,0,0,ot,dt),Ot("WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+ot+"x"+dt+")."),$}else return"data"in R&&Ot("WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),R;return R}function T(R){return R.generateMipmaps}function S(R){i.generateMipmap(R)}function w(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(R,v,F,st,K,ot=!1){if(R!==null){if(i[R]!==void 0)return i[R];Ot("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let dt;st&&(dt=t.get("EXT_texture_norm16"),dt||Ot("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=v;if(v===i.RED&&(F===i.FLOAT&&($=i.R32F),F===i.HALF_FLOAT&&($=i.R16F),F===i.UNSIGNED_BYTE&&($=i.R8),F===i.UNSIGNED_SHORT&&dt&&($=dt.R16_EXT),F===i.SHORT&&dt&&($=dt.R16_SNORM_EXT)),v===i.RED_INTEGER&&(F===i.UNSIGNED_BYTE&&($=i.R8UI),F===i.UNSIGNED_SHORT&&($=i.R16UI),F===i.UNSIGNED_INT&&($=i.R32UI),F===i.BYTE&&($=i.R8I),F===i.SHORT&&($=i.R16I),F===i.INT&&($=i.R32I)),v===i.RG&&(F===i.FLOAT&&($=i.RG32F),F===i.HALF_FLOAT&&($=i.RG16F),F===i.UNSIGNED_BYTE&&($=i.RG8),F===i.UNSIGNED_SHORT&&dt&&($=dt.RG16_EXT),F===i.SHORT&&dt&&($=dt.RG16_SNORM_EXT)),v===i.RG_INTEGER&&(F===i.UNSIGNED_BYTE&&($=i.RG8UI),F===i.UNSIGNED_SHORT&&($=i.RG16UI),F===i.UNSIGNED_INT&&($=i.RG32UI),F===i.BYTE&&($=i.RG8I),F===i.SHORT&&($=i.RG16I),F===i.INT&&($=i.RG32I)),v===i.RGB_INTEGER&&(F===i.UNSIGNED_BYTE&&($=i.RGB8UI),F===i.UNSIGNED_SHORT&&($=i.RGB16UI),F===i.UNSIGNED_INT&&($=i.RGB32UI),F===i.BYTE&&($=i.RGB8I),F===i.SHORT&&($=i.RGB16I),F===i.INT&&($=i.RGB32I)),v===i.RGBA_INTEGER&&(F===i.UNSIGNED_BYTE&&($=i.RGBA8UI),F===i.UNSIGNED_SHORT&&($=i.RGBA16UI),F===i.UNSIGNED_INT&&($=i.RGBA32UI),F===i.BYTE&&($=i.RGBA8I),F===i.SHORT&&($=i.RGBA16I),F===i.INT&&($=i.RGBA32I)),v===i.RGB&&(F===i.UNSIGNED_SHORT&&dt&&($=dt.RGB16_EXT),F===i.SHORT&&dt&&($=dt.RGB16_SNORM_EXT),F===i.UNSIGNED_INT_5_9_9_9_REV&&($=i.RGB9_E5),F===i.UNSIGNED_INT_10F_11F_11F_REV&&($=i.R11F_G11F_B10F)),v===i.RGBA){let J=ot?zr:ne.getTransfer(K);F===i.FLOAT&&($=i.RGBA32F),F===i.HALF_FLOAT&&($=i.RGBA16F),F===i.UNSIGNED_BYTE&&($=J===le?i.SRGB8_ALPHA8:i.RGBA8),F===i.UNSIGNED_SHORT&&dt&&($=dt.RGBA16_EXT),F===i.SHORT&&dt&&($=dt.RGBA16_SNORM_EXT),F===i.UNSIGNED_SHORT_4_4_4_4&&($=i.RGBA4),F===i.UNSIGNED_SHORT_5_5_5_1&&($=i.RGB5_A1)}return($===i.R16F||$===i.R32F||$===i.RG16F||$===i.RG32F||$===i.RGBA16F||$===i.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function x(R,v){let F;return R?v===null||v===Jn||v===bs?F=i.DEPTH24_STENCIL8:v===Zn?F=i.DEPTH32F_STENCIL8:v===or&&(F=i.DEPTH24_STENCIL8,Ot("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Jn||v===bs?F=i.DEPTH_COMPONENT24:v===Zn?F=i.DEPTH_COMPONENT32F:v===or&&(F=i.DEPTH_COMPONENT16),F}function M(R,v){return T(R)===!0||R.isFramebufferTexture&&R.minFilter!==Ge&&R.minFilter!==hn?Math.log2(Math.max(v.width,v.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?v.mipmaps.length:1}function P(R){let v=new WeakRef(R);n.get(R).__ref=v,g.add(v),y.register(R,v,v)}function A(R){let v=n.get(R).__ref;v!==void 0&&(g.delete(v),y.unregister(v))}function D(R){G(R.target)}function U(R){L(R.target)}function G(R){R.removeEventListener("dispose",D),A(R),X(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&u.delete(R)}function L(R){R.removeEventListener("dispose",U),A(R),et(R)}function V(){for(let R of g){let v=R.deref();v!==void 0&&(v.isRenderTarget===!0?L(v):G(v))}g.clear(),u.clear()}function X(R){let v=n.get(R);if(v.__webglInit===void 0)return;let F=R.source,st=f.get(F);if(st){let K=st[v.__cacheKey];K.usedTimes--,K.usedTimes===0&&B(R),Object.keys(st).length===0&&f.delete(F)}n.remove(R)}function B(R){let v=n.get(R);i.deleteTexture(v.__webglTexture);let F=R.source,st=f.get(F);delete st[v.__cacheKey],a.memory.textures--}function et(R){let v=n.get(R);v.__depthDisposeCallback&&v.__depthDisposeCallback();let F=R.depthTexture;if(F&&F.renderTarget===R&&G(F),R.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(v.__webglFramebuffer[K]))for(let ot=0;ot<v.__webglFramebuffer[K].length;ot++)i.deleteFramebuffer(v.__webglFramebuffer[K][ot]);else i.deleteFramebuffer(v.__webglFramebuffer[K]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[K])}else{if(Array.isArray(v.__webglFramebuffer))for(let K=0;K<v.__webglFramebuffer.length;K++)i.deleteFramebuffer(v.__webglFramebuffer[K]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let K=0;K<v.__webglColorRenderbuffer.length;K++)v.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[K]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let st=R.textures;for(let K=0,ot=st.length;K<ot;K++){let dt=n.get(st[K]);dt.__webglTexture&&(i.deleteTexture(dt.__webglTexture),a.memory.textures--),n.remove(st[K])}n.remove(R)}let W=0;function j(){W=0}function tt(){return W}function bt(R){W=R}function zt(){let R=W;return R>=s.maxTextures&&Ot("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,R}function q(R){let v=[];return v.push(R.wrapS),v.push(R.wrapT),v.push(R.wrapR||0),v.push(R.magFilter),v.push(R.minFilter),v.push(R.anisotropy),v.push(R.internalFormat),v.push(R.format),v.push(R.type),v.push(R.generateMipmaps),v.push(R.mipmapsAutoUpdate),v.push(R.premultiplyAlpha),v.push(R.flipY),v.push(R.unpackAlignment),v.push(R.colorSpace),v.join()}function pt(R,v){let F=n.get(R);if(R.isVideoTexture&&Ue(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&F.__version!==R.version){let st=R.image;if(st===null)Ot("WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)Ot("WebGLRenderer: Texture marked for update but image is incomplete");else{Ae(F,R,v);return}}else R.isExternalTexture&&(F.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,F.__webglTexture,i.TEXTURE0+v)}function St(R,v){let F=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&F.__version!==R.version){Ae(F,R,v);return}else R.isExternalTexture&&(F.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,F.__webglTexture,i.TEXTURE0+v)}function Pt(R,v){let F=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&F.__version!==R.version){Ae(F,R,v);return}e.bindTexture(i.TEXTURE_3D,F.__webglTexture,i.TEXTURE0+v)}function mt(R,v){let F=n.get(R);if(R.version>0&&F.__version!==R.version){Xe(F,R,v);return}e.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+v)}let Gt={[$s]:i.REPEAT,[si]:i.CLAMP_TO_EDGE,[Do]:i.MIRRORED_REPEAT},ve={[Ge]:i.NEAREST,[mp]:i.NEAREST_MIPMAP_NEAREST,[ca]:i.NEAREST_MIPMAP_LINEAR,[hn]:i.LINEAR,[hc]:i.LINEAR_MIPMAP_NEAREST,[Li]:i.LINEAR_MIPMAP_LINEAR},Dt={[yp]:i.NEVER,[tu]:i.ALWAYS,[vp]:i.LESS,[jh]:i.LEQUAL,[Sp]:i.EQUAL,[Qh]:i.GEQUAL,[bp]:i.GREATER,[Mp]:i.NOTEQUAL};function ae(R,v){if(v.type===Zn&&t.has("OES_texture_float_linear")===!1&&(v.magFilter===hn||v.magFilter===hc||v.magFilter===ca||v.magFilter===Li||v.minFilter===hn||v.minFilter===hc||v.minFilter===ca||v.minFilter===Li)&&Ot("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,Gt[v.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,Gt[v.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,Gt[v.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,ve[v.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,ve[v.minFilter]),v.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,Dt[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Ge||v.minFilter!==ca&&v.minFilter!==Li||v.type===Zn&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let F=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function se(R,v){let F=!1;R.__webglInit===void 0&&(R.__webglInit=!0,v.addEventListener("dispose",D),P(v));let st=v.source,K=f.get(st);K===void 0&&(K={},f.set(st,K));let ot=q(v);if(ot!==R.__cacheKey){K[ot]===void 0&&(K[ot]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,F=!0),K[ot].usedTimes++;let dt=K[R.__cacheKey];dt!==void 0&&(K[R.__cacheKey].usedTimes--,dt.usedTimes===0&&B(v)),R.__cacheKey=ot,R.__webglTexture=K[ot].texture}return F}function jt(R,v,F){return Math.floor(Math.floor(R/F)/v)}function Ne(R,v,F,st){let ot=R.updateRanges;if(ot.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,F,st,v.data);else{ot.sort((C,Z)=>C.start-Z.start);let dt=0;for(let C=1;C<ot.length;C++){let Z=ot[dt],Y=ot[C],ht=Z.start+Z.count,at=jt(Y.start,v.width,4),ct=jt(Z.start,v.width,4);Y.start<=ht+1&&at===ct&&jt(Y.start+Y.count-1,v.width,4)===at?Z.count=Math.max(Z.count,Y.start+Y.count-Z.start):(++dt,ot[dt]=Y)}ot.length=dt+1;let $=e.getParameter(i.UNPACK_ROW_LENGTH),J=e.getParameter(i.UNPACK_SKIP_PIXELS),lt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let C=0,Z=ot.length;C<Z;C++){let Y=ot[C],ht=Math.floor(Y.start/4),at=Math.ceil(Y.count/4),ct=ht%v.width,Ct=Math.floor(ht/v.width),Jt=at,rt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,ct),e.pixelStorei(i.UNPACK_SKIP_ROWS,Ct),e.texSubImage2D(i.TEXTURE_2D,0,ct,Ct,Jt,rt,F,st,v.data)}R.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,$),e.pixelStorei(i.UNPACK_SKIP_PIXELS,J),e.pixelStorei(i.UNPACK_SKIP_ROWS,lt)}}function Ae(R,v,F){let st=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(st=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(st=i.TEXTURE_3D);let K=se(R,v),ot=v.source;e.bindTexture(st,R.__webglTexture,i.TEXTURE0+F);let dt=n.get(ot);if(ot.version!==dt.__version||K===!0){if(e.activeTexture(i.TEXTURE0+F),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let rt=ne.getPrimaries(ne.workingColorSpace),It=v.colorSpace===Ii?null:ne.getPrimaries(v.colorSpace),$t=v.colorSpace===Ii||rt===It?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$t)}e.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment);let J=_(v.image,!1,s.maxTextureSize);J=Ut(v,J);let lt=r.convert(v.format,v.colorSpace),C=r.convert(v.type),Z=E(v.internalFormat,lt,C,v.normalized,v.colorSpace,v.isVideoTexture);ae(st,v);let Y,ht=v.mipmaps,at=v.isVideoTexture!==!0,ct=dt.__version===void 0||K===!0,Ct=ot.dataReady,Jt=M(v,J);if(v.isDepthTexture)Z=x(v.format===Pi,v.type),ct&&(at?e.texStorage2D(i.TEXTURE_2D,1,Z,J.width,J.height):e.texImage2D(i.TEXTURE_2D,0,Z,J.width,J.height,0,lt,C,null));else if(v.isDataTexture)if(ht.length>0){at&&ct&&e.texStorage2D(i.TEXTURE_2D,Jt,Z,ht[0].width,ht[0].height);for(let rt=0,It=ht.length;rt<It;rt++)Y=ht[rt],at?Ct&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,Y.width,Y.height,lt,C,Y.data):e.texImage2D(i.TEXTURE_2D,rt,Z,Y.width,Y.height,0,lt,C,Y.data);v.generateMipmaps=!1}else at?(ct&&e.texStorage2D(i.TEXTURE_2D,Jt,Z,J.width,J.height),Ct&&Ne(v,J,lt,C)):e.texImage2D(i.TEXTURE_2D,0,Z,J.width,J.height,0,lt,C,J.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){at&&ct&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Jt,Z,ht[0].width,ht[0].height,J.depth);for(let rt=0,It=ht.length;rt<It;rt++)if(Y=ht[rt],v.format!==jn)if(lt!==null)if(at){if(Ct)if(v.layerUpdates.size>0){let $t=ou(Y.width,Y.height,v.format,v.type);for(let xt of v.layerUpdates){let he=Y.data.subarray(xt*$t/Y.data.BYTES_PER_ELEMENT,(xt+1)*$t/Y.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,xt,Y.width,Y.height,1,lt,he)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,0,Y.width,Y.height,J.depth,lt,Y.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,rt,Z,Y.width,Y.height,J.depth,0,Y.data,0,0);else Ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else at?Ct&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,0,Y.width,Y.height,J.depth,lt,C,Y.data):e.texImage3D(i.TEXTURE_2D_ARRAY,rt,Z,Y.width,Y.height,J.depth,0,lt,C,Y.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{at&&ct&&e.texStorage2D(i.TEXTURE_2D,Jt,Z,ht[0].width,ht[0].height);for(let rt=0,It=ht.length;rt<It;rt++)Y=ht[rt],v.format!==jn?lt!==null?at?Ct&&e.compressedTexSubImage2D(i.TEXTURE_2D,rt,0,0,Y.width,Y.height,lt,Y.data):e.compressedTexImage2D(i.TEXTURE_2D,rt,Z,Y.width,Y.height,0,Y.data):Ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):at?Ct&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,Y.width,Y.height,lt,C,Y.data):e.texImage2D(i.TEXTURE_2D,rt,Z,Y.width,Y.height,0,lt,C,Y.data)}else if(v.isDataArrayTexture)if(at){if(ct&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Jt,Z,J.width,J.height,J.depth),Ct)if(v.layerUpdates.size>0){let rt=ou(J.width,J.height,v.format,v.type);for(let It of v.layerUpdates){let $t=J.data.subarray(It*rt/J.data.BYTES_PER_ELEMENT,(It+1)*rt/J.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,It,J.width,J.height,1,lt,C,$t)}v.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,lt,C,J.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Z,J.width,J.height,J.depth,0,lt,C,J.data);else if(v.isData3DTexture)at?(ct&&e.texStorage3D(i.TEXTURE_3D,Jt,Z,J.width,J.height,J.depth),Ct&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,lt,C,J.data)):e.texImage3D(i.TEXTURE_3D,0,Z,J.width,J.height,J.depth,0,lt,C,J.data);else if(v.isFramebufferTexture){if(ct)if(at)e.texStorage2D(i.TEXTURE_2D,Jt,Z,J.width,J.height);else{let rt=J.width,It=J.height;for(let $t=0;$t<Jt;$t++)e.texImage2D(i.TEXTURE_2D,$t,Z,rt,It,0,lt,C,null),rt>>=1,It>>=1}}else if(v.isHTMLTexture){if("texElementImage2D"in i){let rt=i.canvas;if(rt.hasAttribute("layoutsubtree")||rt.setAttribute("layoutsubtree","true"),J.parentNode!==rt){rt.appendChild(J),u.add(v),rt.onpaint=It=>{let $t=It.changedElements;for(let xt of u)$t.includes(xt.image)&&(xt.needsUpdate=!0)},rt.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,J);else{let $t=i.RGBA,xt=i.RGBA,he=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,$t,xt,he,J)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ht.length>0){if(at&&ct){let rt=Wt(ht[0]);e.texStorage2D(i.TEXTURE_2D,Jt,Z,rt.width,rt.height)}for(let rt=0,It=ht.length;rt<It;rt++)Y=ht[rt],at?Ct&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,lt,C,Y):e.texImage2D(i.TEXTURE_2D,rt,Z,lt,C,Y);v.generateMipmaps=!1}else if(at){if(ct){let rt=Wt(J);e.texStorage2D(i.TEXTURE_2D,Jt,Z,rt.width,rt.height)}Ct&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,lt,C,J)}else e.texImage2D(i.TEXTURE_2D,0,Z,lt,C,J);T(v)&&v.mipmapsAutoUpdate===!0&&S(st),dt.__version=ot.version,v.onUpdate&&v.onUpdate(v)}R.__version=v.version}function Xe(R,v,F){if(v.image.length!==6)return;let st=se(R,v),K=v.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+F);let ot=n.get(K);if(K.version!==ot.__version||st===!0){e.activeTexture(i.TEXTURE0+F);let dt=ne.getPrimaries(ne.workingColorSpace),$=v.colorSpace===Ii?null:ne.getPrimaries(v.colorSpace),J=v.colorSpace===Ii||dt===$?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let lt=v.isCompressedTexture||v.image[0].isCompressedTexture,C=v.image[0]&&v.image[0].isDataTexture,Z=[];for(let xt=0;xt<6;xt++)!lt&&!C?Z[xt]=_(v.image[xt],!0,s.maxCubemapSize):Z[xt]=C?v.image[xt].image:v.image[xt],Z[xt]=Ut(v,Z[xt]);let Y=Z[0],ht=r.convert(v.format,v.colorSpace),at=r.convert(v.type),ct=E(v.internalFormat,ht,at,v.normalized,v.colorSpace),Ct=v.isVideoTexture!==!0,Jt=ot.__version===void 0||st===!0,rt=K.dataReady,It=M(v,Y);ae(i.TEXTURE_CUBE_MAP,v);let $t;if(v.isDepthTexture){if(ct=x(v.format===Pi,v.type),Jt)if(Ct)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,ct,Y.width,Y.height);else for(let xt=0;xt<6;xt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,ct,Y.width,Y.height,0,ht,at,null)}else if(lt){Ct&&Jt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,It,ct,Y.width,Y.height);for(let xt=0;xt<6;xt++){$t=Z[xt].mipmaps;for(let he=0;he<$t.length;he++){let ze=$t[he];v.format!==jn?ht!==null?Ct?rt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,he,0,0,ze.width,ze.height,ht,ze.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,he,ct,ze.width,ze.height,0,ze.data):Ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ct?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,he,0,0,ze.width,ze.height,ht,at,ze.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,he,ct,ze.width,ze.height,0,ht,at,ze.data)}}}else{if($t=v.mipmaps,Ct&&Jt){$t.length>0&&It++;let xt=Wt(Z[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,It,ct,xt.width,xt.height)}for(let xt=0;xt<6;xt++)if(C){Ct?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,Z[xt].width,Z[xt].height,ht,at,Z[xt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,ct,Z[xt].width,Z[xt].height,0,ht,at,Z[xt].data);for(let he=0;he<$t.length;he++){let Hi=$t[he].image[xt].image;Ct?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,he+1,0,0,Hi.width,Hi.height,ht,at,Hi.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,he+1,ct,Hi.width,Hi.height,0,ht,at,Hi.data)}}else{Ct?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,ht,at,Z[xt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,ct,ht,at,Z[xt]);for(let he=0;he<$t.length;he++){let ze=$t[he];Ct?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,he+1,0,0,ht,at,ze.image[xt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,he+1,ct,ht,at,ze.image[xt])}}}T(v)&&v.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),ot.__version=K.version,v.onUpdate&&v.onUpdate(v)}R.__version=v.version}function de(R,v,F,st,K,ot){let dt=r.convert(F.format,F.colorSpace),$=r.convert(F.type),J=E(F.internalFormat,dt,$,F.normalized,F.colorSpace),lt=n.get(v),C=n.get(F);if(C.__renderTarget=v,!lt.__hasExternalTextures){let Z=Math.max(1,v.width>>ot),Y=Math.max(1,v.height>>ot);K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?e.texImage3D(K,ot,J,Z,Y,v.depth,0,dt,$,null):e.texImage2D(K,ot,J,Z,Y,0,dt,$,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),gt(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,st,K,C.__webglTexture,0,be(v)):(K===i.TEXTURE_2D||K>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,st,K,C.__webglTexture,ot),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Mn(R,v,F){if(i.bindRenderbuffer(i.RENDERBUFFER,R),v.depthBuffer){let st=v.depthTexture,K=st&&st.isDepthTexture?st.type:null,ot=x(v.stencilBuffer,K),dt=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;gt(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,be(v),ot,v.width,v.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,be(v),ot,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,ot,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,dt,i.RENDERBUFFER,R)}else{let st=v.textures;for(let K=0;K<st.length;K++){let ot=st[K],dt=r.convert(ot.format,ot.colorSpace),$=r.convert(ot.type),J=E(ot.internalFormat,dt,$,ot.normalized,ot.colorSpace);gt(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,be(v),J,v.width,v.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,be(v),J,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,J,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ce(R,v,F){let st=v.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let K=n.get(v.depthTexture);K.__renderTarget=v;let ot=st?v.depthTexture.image[0]:v.depthTexture.image;(!K.__webglTexture||ot.width!==v.width||ot.height!==v.height)&&(ot.width=v.width,ot.height=v.height,v.depthTexture.needsUpdate=!0),st?mt(v.depthTexture,0):pt(v.depthTexture,0);let dt=K.__webglTexture,$=be(v),J=st?i.TEXTURE_CUBE_MAP_POSITIVE_X+F:i.TEXTURE_2D,lt=v.depthTexture.format===Pi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(v.depthTexture.format===wi)gt(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,lt,J,dt,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,lt,J,dt,0);else if(v.depthTexture.format===Pi)gt(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,lt,J,dt,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,lt,J,dt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function pn(R){let v=n.get(R),F=R.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==R.depthTexture){let st=R.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),st){let K=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,st.removeEventListener("dispose",K)};st.addEventListener("dispose",K),v.__depthDisposeCallback=K}v.__boundDepthTexture=st}if(R.depthTexture&&!v.__autoAllocateDepthBuffer)if(F)for(let st=0;st<6;st++)Ce(v.__webglFramebuffer[st],R,st);else R.texture.mipmaps.length>0?Ce(v.__webglFramebuffer[0],R,0):Ce(v.__webglFramebuffer,R,0);else if(F){v.__webglDepthbuffer=[];for(let st=0;st<6;st++)if(e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[st]),v.__webglDepthbuffer[st]===void 0)v.__webglDepthbuffer[st]=i.createRenderbuffer(),Mn(v.__webglDepthbuffer[st],R,!1);else{let K=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ot=v.__webglDepthbuffer[st];i.bindRenderbuffer(i.RENDERBUFFER,ot),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,ot)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),Mn(v.__webglDepthbuffer,R,!1);else{let K=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ot=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ot),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,ot)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function mn(R,v,F){let st=n.get(R);v!==void 0&&de(st.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),F!==void 0&&pn(R)}function an(R){let v=R.texture,F=n.get(R),st=n.get(v);R.addEventListener("dispose",U),P(R);let K=R.textures,ot=R.isWebGLCubeRenderTarget===!0,dt=K.length>1;if(dt||(st.__webglTexture===void 0&&(st.__webglTexture=i.createTexture()),st.__version=v.version,a.memory.textures++),ot){F.__webglFramebuffer=[];for(let $=0;$<6;$++)if(v.mipmaps.length>0){F.__webglFramebuffer[$]=[];for(let J=0;J<v.mipmaps.length;J++)F.__webglFramebuffer[$][J]=i.createFramebuffer()}else F.__webglFramebuffer[$]=i.createFramebuffer()}else{if(v.mipmaps.length>0){F.__webglFramebuffer=[];for(let $=0;$<v.mipmaps.length;$++)F.__webglFramebuffer[$]=i.createFramebuffer()}else F.__webglFramebuffer=i.createFramebuffer();if(dt)for(let $=0,J=K.length;$<J;$++){let lt=n.get(K[$]);lt.__webglTexture===void 0&&(lt.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&gt(R)===!1){F.__webglMultisampledFramebuffer=i.createFramebuffer(),F.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let $=0;$<K.length;$++){let J=K[$];F.__webglColorRenderbuffer[$]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,F.__webglColorRenderbuffer[$]);let lt=r.convert(J.format,J.colorSpace),C=r.convert(J.type),Z=E(J.internalFormat,lt,C,J.normalized,J.colorSpace,R.isXRRenderTarget===!0),Y=be(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,Y,Z,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+$,i.RENDERBUFFER,F.__webglColorRenderbuffer[$])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(F.__webglDepthRenderbuffer=i.createRenderbuffer(),Mn(F.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ot){e.bindTexture(i.TEXTURE_CUBE_MAP,st.__webglTexture),ae(i.TEXTURE_CUBE_MAP,v);for(let $=0;$<6;$++)if(v.mipmaps.length>0)for(let J=0;J<v.mipmaps.length;J++)de(F.__webglFramebuffer[$][J],R,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+$,J);else de(F.__webglFramebuffer[$],R,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);T(v)?S(i.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}else if(dt){for(let $=0,J=K.length;$<J;$++){let lt=K[$],C=n.get(lt),Z=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Z=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Z,C.__webglTexture),ae(Z,lt),de(F.__webglFramebuffer,R,lt,i.COLOR_ATTACHMENT0+$,Z,0),T(lt)&&S(Z)}e.unbindTexture()}else{let $=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&($=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture($,st.__webglTexture),ae($,v),v.mipmaps.length>0)for(let J=0;J<v.mipmaps.length;J++)de(F.__webglFramebuffer[J],R,v,i.COLOR_ATTACHMENT0,$,J);else de(F.__webglFramebuffer,R,v,i.COLOR_ATTACHMENT0,$,0);T(v)?S($):v.mipmaps.length>0&&i.texParameteri($,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&pn(R)}function N(R){let v=R.textures;for(let F=0,st=v.length;F<st;F++){let K=v[F];if(T(K)&&K.mipmapsAutoUpdate===!0){let ot=w(R),dt=n.get(K).__webglTexture;e.bindTexture(ot,dt),S(ot),e.unbindTexture()}}}let kn=[];function Se(R){if(R.samples>0){if(gt(R)===!1){let v=R.textures,F=R.width,st=R.height,K=i.COLOR_BUFFER_BIT,ot=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=n.get(R),$=v.length>1;if($)for(let lt=0;lt<v.length;lt++)e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,dt.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,dt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,dt.__webglFramebuffer);for(let lt=0;lt<v.length;lt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(K|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(K|=i.STENCIL_BUFFER_BIT)),$){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,dt.__webglColorRenderbuffer[lt]);let C=n.get(v[lt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,C,0)}i.blitFramebuffer(0,0,F,st,0,0,F,st,K,i.NEAREST),c===!0&&(kn.length=0,kn.push(i.COLOR_ATTACHMENT0+lt),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&kn.push(ot),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,kn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),$)for(let lt=0;lt<v.length;lt++){e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.RENDERBUFFER,dt.__webglColorRenderbuffer[lt]);let C=n.get(v[lt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.TEXTURE_2D,C,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,dt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&c){let v=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function be(R){return Math.min(s.maxSamples,R.samples)}function gt(R){let v=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Ue(R){let v=a.render.frame;h.get(R)!==v&&(h.set(R,v),R.update())}function Ut(R,v){let F=R.colorSpace,st=R.format,K=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||F!==Fr&&F!==Ii&&(ne.getTransfer(F)===le?(st!==jn||K!==xn)&&Ot("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ht("WebGLTextures: Unsupported texture color space:",F)),v}function Wt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=zt,this.resetTextureUnits=j,this.getTextureUnits=tt,this.setTextureUnits=bt,this.setTexture2D=pt,this.setTexture2DArray=St,this.setTexture3D=Pt,this.setTextureCube=mt,this.rebindTextures=mn,this.setupRenderTarget=an,this.updateRenderTargetMipmap=N,this.updateMultisampleRenderTarget=Se,this.setupDepthRenderbuffer=pn,this.setupFrameBufferTexture=de,this.useMultisampledRTT=gt,this.dispose=V}function cS(i,t){function e(n,s=Ii){let r,a=ne.getTransfer(s);if(n===xn)return i.UNSIGNED_BYTE;if(n===dc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===fc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===qh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===$h)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Xh)return i.BYTE;if(n===Yh)return i.SHORT;if(n===or)return i.UNSIGNED_SHORT;if(n===uc)return i.INT;if(n===Jn)return i.UNSIGNED_INT;if(n===Zn)return i.FLOAT;if(n===Kn)return i.HALF_FLOAT;if(n===Jh)return i.ALPHA;if(n===Zh)return i.RGB;if(n===jn)return i.RGBA;if(n===wi)return i.DEPTH_COMPONENT;if(n===Pi)return i.DEPTH_STENCIL;if(n===Kh)return i.RED;if(n===pc)return i.RED_INTEGER;if(n===es)return i.RG;if(n===mc)return i.RG_INTEGER;if(n===gc)return i.RGBA_INTEGER;if(n===la||n===ha||n===ua||n===da)if(a===le)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===la)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===la)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ha)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ua)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===da)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===xc||n===_c||n===yc||n===vc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===xc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===_c)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===yc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===vc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Sc||n===bc||n===Mc||n===Tc||n===Ec||n===fa||n===Rc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Sc||n===bc)return a===le?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Mc)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Tc)return r.COMPRESSED_R11_EAC;if(n===Ec)return r.COMPRESSED_SIGNED_R11_EAC;if(n===fa)return r.COMPRESSED_RG11_EAC;if(n===Rc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===wc||n===Ac||n===Cc||n===Lc||n===Pc||n===Ic||n===kc||n===Dc||n===Nc||n===Uc||n===Oc||n===Fc||n===zc||n===Bc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===wc)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ac)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Cc)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Lc)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Pc)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ic)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===kc)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Dc)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Nc)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Uc)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Oc)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Fc)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===zc)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Bc)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Hc||n===Gc||n===Vc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Hc)return a===le?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Gc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Vc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Wc||n===Xc||n===pa||n===Yc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Wc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Xc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===pa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Yc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===bs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var lS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,hS=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Su=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Kr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new hi({vertexShader:lS,fragmentShader:hS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Qt(new li(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},bu=class extends ri{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,g=null,y=typeof XRWebGLBinding<"u",m=new Su,p={},_=e.getContextAttributes(),T=null,S=null,w=[],E=[],x=new qt,M=null,P=null,A=new ln;A.viewport=new Me;let D=new ln;D.viewport=new Me;let U=[A,D],G=new rc,L=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let pt=w[q];return pt===void 0&&(pt=new js,w[q]=pt),pt.getTargetRaySpace()},this.getControllerGrip=function(q){let pt=w[q];return pt===void 0&&(pt=new js,w[q]=pt),pt.getGripSpace()},this.getHand=function(q){let pt=w[q];return pt===void 0&&(pt=new js,w[q]=pt),pt.getHandSpace()};function X(q){let pt=E.indexOf(q.inputSource);if(pt===-1)return;let St=w[pt];St!==void 0&&(St.update(q.inputSource,q.frame,l||a),St.dispatchEvent({type:q.type,data:q.inputSource}))}function B(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",et);for(let q=0;q<w.length;q++){let pt=E[q];pt!==null&&(E[q]=null,w[q].disconnect(pt))}L=null,V=null,m.reset();for(let q in p)delete p[q];if(t.setRenderTarget(T),f=null,d=null,u=null,s=null,S=null,zt.stop(),n.isPresenting=!1,t.setPixelRatio(M),t.setSize(x.width,x.height,!1),P!==null){let q=P.camera;q.fov=P.fov,q.zoom=P.zoom,q.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&Ot("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,n.isPresenting===!0&&Ot("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(q){l=q},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&y&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(T=t.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",B),s.addEventListener("inputsourceschange",et),_.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(x),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let St=null,Pt=null,mt=null;_.depth&&(mt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,St=_.stencil?Pi:wi,Pt=_.stencil?bs:Jn);let Gt={colorFormat:e.RGBA8,depthFormat:mt,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Gt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),S=new wn(d.textureWidth,d.textureHeight,{format:jn,type:xn,depthTexture:new Ci(d.textureWidth,d.textureHeight,Pt,void 0,void 0,void 0,void 0,void 0,void 0,St),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let St={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,St),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new wn(f.framebufferWidth,f.framebufferHeight,{format:jn,type:xn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),zt.setContext(s),zt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function et(q){for(let pt=0;pt<q.removed.length;pt++){let St=q.removed[pt],Pt=E.indexOf(St);Pt>=0&&(E[Pt]=null,w[Pt].disconnect(St))}for(let pt=0;pt<q.added.length;pt++){let St=q.added[pt],Pt=E.indexOf(St);if(Pt===-1){for(let Gt=0;Gt<w.length;Gt++)if(Gt>=E.length){E.push(St),Pt=Gt;break}else if(E[Gt]===null){E[Gt]=St,Pt=Gt;break}if(Pt===-1)break}let mt=w[Pt];mt&&mt.connect(St)}}function W(q,pt){pt===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(pt.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let pt=q.near,St=q.far;m.texture!==null&&(m.depthNear>0&&(pt=m.depthNear),m.depthFar>0&&(St=m.depthFar)),G.near=D.near=A.near=pt,G.far=D.far=A.far=St,(L!==G.near||V!==G.far)&&(s.updateRenderState({depthNear:G.near,depthFar:G.far}),L=G.near,V=G.far),G.layers.mask=q.layers.mask|6,A.layers.mask=G.layers.mask&-5,D.layers.mask=G.layers.mask&-3;let Pt=q.parent,mt=G.cameras;W(G,Pt);for(let Gt=0;Gt<mt.length;Gt++)W(mt[Gt],Pt);G.projectionMatrix.copy(A.projectionMatrix),G.projectionMatrixInverse.copy(A.projectionMatrixInverse),P===null&&q.isPerspectiveCamera&&(P={camera:q,fov:q.fov,zoom:q.zoom}),j(q,G,Pt)};function j(q,pt,St){St===null?q.matrix.copy(pt.matrixWorld):(q.matrix.copy(St.matrixWorld),q.matrix.invert(),q.matrix.multiply(pt.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(pt.projectionMatrix),q.projectionMatrixInverse.copy(pt.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Uo*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return G},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(q){c=q,d!==null&&(d.fixedFoveation=q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=q)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(G)},this.getCameraTexture=function(q){return p[q]};let tt=null;function bt(q,pt){if(h=pt.getViewerPose(l||a),g=pt,h!==null){let St=h.views;f!==null&&(t.setRenderTargetFramebuffer(S,f.framebuffer),t.setRenderTarget(S));let Pt=!1;St.length!==G.cameras.length&&(G.cameras.length=0,Pt=!0);for(let Dt=0;Dt<St.length;Dt++){let ae=St[Dt],se=null;if(f!==null)se=f.getViewport(ae);else{let Ne=u.getViewSubImage(d,ae);se=Ne.viewport,Dt===0&&(t.setRenderTargetTextures(S,Ne.colorTexture,Ne.depthStencilTexture),t.setRenderTarget(S))}let jt=U[Dt];jt===void 0&&(jt=new ln,jt.layers.enable(Dt),jt.viewport=new Me,U[Dt]=jt),jt.matrix.fromArray(ae.transform.matrix),jt.matrix.decompose(jt.position,jt.quaternion,jt.scale),jt.projectionMatrix.fromArray(ae.projectionMatrix),jt.projectionMatrixInverse.copy(jt.projectionMatrix).invert(),jt.viewport.set(se.x,se.y,se.width,se.height),Dt===0&&(G.matrix.copy(jt.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale)),Pt===!0&&G.cameras.push(jt)}let mt=s.enabledFeatures;if(mt&&mt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){u=n.getBinding();let Dt=u.getDepthInformation(St[0]);Dt&&Dt.isValid&&Dt.texture&&m.init(Dt,s.renderState)}if(mt&&mt.includes("camera-access")&&y){t.state.unbindTexture(),u=n.getBinding();for(let Dt=0;Dt<St.length;Dt++){let ae=St[Dt].camera;if(ae){let se=p[ae];se||(se=new Kr,p[ae]=se);let jt=u.getCameraImage(ae);se.sourceTexture=jt}}}}for(let St=0;St<w.length;St++){let Pt=E[St],mt=w[St];Pt!==null&&mt!==void 0&&mt.update(Pt,pt,l||a)}tt&&tt(q,pt),pt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:pt}),g=null}let zt=new em;zt.setAnimationLoop(bt),this.setAnimationLoop=function(q){tt=q},this.dispose=function(){}}},uS=new xe,um=new Vt;um.set(-1,0,0,0,1,0,0,0,1);function dS(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,su(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,_,T,S){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,S)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),y(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?c(m,p,_,T):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===qe&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===qe&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let _=t.get(p),T=_.envMap,S=_.envMapRotation;T&&(m.envMap.value=T,m.envMapRotation.value.setFromMatrix4(uS.makeRotationFromEuler(S)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(um),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,_,T){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*_,m.scale.value=T*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,_){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===qe&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function y(m,p){let _=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function fS(i,t,e,n){let s={},r={};function a(_,T){let S=T.program;n.uniformBlockBinding(_,S,s[_.id])}function o(_,T){let S=s[_.id];S===void 0&&(g(_),S=c(_),s[_.id]=S,_.addEventListener("dispose",m));let w=T.program;n.updateUBOMapping(_,w);let E=t.render.frame;r[_.id]!==E&&(l(_),r[_.id]=E)}function c(_){let T=i.createBuffer(),S=_.__size,w=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,S,w),i.bindBuffer(i.UNIFORM_BUFFER,null),T}function l(_){let T=s[_.id],S=_.uniforms,w=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let E=0,x=S.length;E<x;E++){let M=S[E];if(Array.isArray(M))for(let P=0,A=M.length;P<A;P++)h(M[P],E,P,w);else h(M,E,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(_,T,S,w){if(d(_,T,S,w)===!0){let E=_.__offset,x=_.value;if(Array.isArray(x)){let M=0;for(let P=0;P<x.length;P++){let A=x[P],D=y(A,!0);u(A,_.__data,M),M+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,E,_.__data)}}function u(_,T,S){typeof _=="number"||typeof _=="boolean"?T[S]=_:_.isMatrix3?(T[S]=_.elements[0],T[S+1]=_.elements[1],T[S+2]=_.elements[2],T[S+3]=0,T[S+4]=_.elements[3],T[S+5]=_.elements[4],T[S+6]=_.elements[5],T[S+7]=0,T[S+8]=_.elements[6],T[S+9]=_.elements[7],T[S+10]=_.elements[8],T[S+11]=0):ArrayBuffer.isView(_)?T.set(_.subarray(0,T.length-S),S):_.toArray(T,S)}function d(_,T,S,w){let E=_.value,x=T+"_"+S;if(Array.isArray(E)){w[x]===void 0&&(w[x]=[]);let M=w[x],P=!1;for(let A=0;A<E.length;A++)f(E[A],M,A)===!0&&(P=!0);return P}return f(E,w,x)}function f(_,T,S){if(T[S]===void 0)return typeof _=="number"||typeof _=="boolean"?T[S]=_:ArrayBuffer.isView(_)?T[S]=_.slice():T[S]=_.clone(),!0;{let w=T[S];if(typeof _=="number"||typeof _=="boolean"){if(w!==_)return T[S]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(w.equals(_)===!1)return w.copy(_),!0}}return!1}function g(_){let T=_.uniforms,S=0,w=16;for(let x=0,M=T.length;x<M;x++){let P=Array.isArray(T[x])?T[x]:[T[x]];for(let A=0,D=P.length;A<D;A++){let U=P[A],G=Array.isArray(U.value)?U.value:[U.value],L=Array.isArray(T[x])||Array.isArray(U.value),V=S;for(let B=0,et=G.length;B<et;B++){let W=G[B],j=y(W,L),tt=S%w,bt=tt%j.boundary,zt=tt+bt;S+=bt,zt!==0&&w-zt<j.storage&&(S+=w-zt),B===0&&(V=S),S+=j.storage}let X=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new X((S-V)/Float32Array.BYTES_PER_ELEMENT),U.__offset=V}}let E=S%w;return E>0&&(S+=w-E),_.__size=S,_.__cache={},this}function y(_,T){let S={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(S.boundary=4,S.storage=4):_.isVector2?(S.boundary=8,S.storage=8):_.isVector3||_.isColor?(S.boundary=16,S.storage=12):_.isVector4?(S.boundary=16,S.storage=16):_.isMatrix3?(S.boundary=16,S.storage=48):_.isMatrix4?(S.boundary=16,S.storage=64):_.isTexture?Ot("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(S.boundary=16,S.storage=_.byteLength):Ot("WebGLRenderer: Unsupported uniform value type.",_),T===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function m(_){let T=_.target;T.removeEventListener("dispose",m),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function p(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:p}}var pS=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),di=null;function mS(){return di===null&&(di=new Bo(pS,16,16,es,Kn),di.name="DFG_LUT",di.minFilter=hn,di.magFilter=hn,di.wrapS=si,di.wrapT=si,di.generateMipmaps=!1,di.needsUpdate=!0),di}var Zc=class{constructor(t={}){let{canvas:e=Ep(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=xn}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let y=f,m=new Set([gc,mc,pc]),p=new Set([xn,Jn,or,bs,dc,fc]),_=new Uint32Array(4),T=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[]},w=null,E=null,x=[],M=[],P=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ui,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,D=!1,U=null,G=null,L=null,V=null;this._outputColorSpace=cn;let X=0,B=0,et=null,W=-1,j=null,tt=new Me,bt=new Me,zt=null,q=new Xt(0),pt=0,St=e.width,Pt=e.height,mt=1,Gt=null,ve=null,Dt=new Me(0,0,St,Pt),ae=new Me(0,0,St,Pt),se=!1,jt=new Ji,Ne=new Ho,Ae=!1,Xe=!1,de=new xe,Mn=new k,Ce=new Me,pn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},mn=!1;function an(){return et===null?mt:1}let N=n;function kn(b,I){return e.getContext(b,I)}let Se,be,gt,Ue,Ut,Wt,R,v,F,st,K,ot,dt,$,J,lt,C,Z,Y,ht,at,ct,Ct;try{let b={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",It,!1),e.addEventListener("webglcontextrestored",$t,!1),e.addEventListener("webglcontextcreationerror",xt,!1),N===null){let I="webgl2";if(N=kn(I,b),N===null)throw kn(I)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Jt()}catch(b){throw e.removeEventListener("webglcontextlost",It,!1),e.removeEventListener("webglcontextrestored",$t,!1),e.removeEventListener("webglcontextcreationerror",xt,!1),Ht("WebGLRenderer: "+b.message),b}function Jt(){Se=new Ry(N),Se.init(),at=new cS(N,Se),be=new my(N,Se,t,at),gt=new aS(N,Se),be.reversedDepthBuffer&&d&&gt.buffers.depth.setReversed(!0),G=N.createFramebuffer(),L=N.createFramebuffer(),V=N.createFramebuffer(),Ue=new Cy(N),Ut=new Yv,Wt=new oS(N,Se,gt,Ut,be,at,Ue),R=new Ey(A),v=new Pg(N),ct=new fy(N,v),F=new wy(N,v,Ue,ct),st=new Py(N,F,v,ct,Ue),Z=new Ly(N,be,Wt),J=new gy(Ut),K=new Xv(A,R,Se,be,ct,J),ot=new dS(A,Ut),dt=new $v,$=new tS(Se),C=new dy(A,R,gt,st,g,c),lt=new rS(A,st,be),Ct=new fS(N,Ue,be,gt),Y=new py(N,Se,Ue),ht=new Ay(N,Se,Ue),Ue.programs=K.programs,A.capabilities=be,A.extensions=Se,A.properties=Ut,A.renderLists=dt,A.shadowMap=lt,A.state=gt,A.info=Ue}y!==xn&&(P=new ky(y,e.width,e.height,o,s,r));let rt=new bu(A,N);this.xr=rt,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let b=Se.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=Se.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return mt},this.setPixelRatio=function(b){b!==void 0&&(mt=b,this.setSize(St,Pt,!1))},this.getSize=function(b){return b.set(St,Pt)},this.setSize=function(b,I,H=!0){if(rt.isPresenting){Ot("WebGLRenderer: Can't change size while VR device is presenting.");return}St=b,Pt=I,e.width=Math.floor(b*mt),e.height=Math.floor(I*mt),H===!0&&(e.style.width=b+"px",e.style.height=I+"px"),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,b,I)},this.getDrawingBufferSize=function(b){return b.set(St*mt,Pt*mt).floor()},this.setDrawingBufferSize=function(b,I,H){St=b,Pt=I,mt=H,e.width=Math.floor(b*H),e.height=Math.floor(I*H),this.setViewport(0,0,b,I)},this.setEffects=function(b){if(y===xn){Ht("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let I=0;I<b.length;I++)if(b[I].isOutputPass===!0){Ot("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(tt)},this.getViewport=function(b){return b.copy(Dt)},this.setViewport=function(b,I,H,O){b.isVector4?Dt.set(b.x,b.y,b.z,b.w):Dt.set(b,I,H,O),gt.viewport(tt.copy(Dt).multiplyScalar(an()).round())},this.getScissor=function(b){return b.copy(ae)},this.setScissor=function(b,I,H,O){b.isVector4?ae.set(b.x,b.y,b.z,b.w):ae.set(b,I,H,O),gt.scissor(bt.copy(ae).multiplyScalar(an()).round())},this.getScissorTest=function(){return se},this.setScissorTest=function(b){gt.setScissorTest(se=b)},this.setOpaqueSort=function(b){Gt=b},this.setTransparentSort=function(b){ve=b},this.getClearColor=function(b){return b.copy(C.getClearColor())},this.setClearColor=function(){C.setClearColor(...arguments)},this.getClearAlpha=function(){return C.getClearAlpha()},this.setClearAlpha=function(){C.setClearAlpha(...arguments)},this.clear=function(b=!0,I=!0,H=!0){let O=0;if(b){let z=!1;if(et!==null){let ft=et.texture.format;z=m.has(ft)}if(z){let ft=et.texture.type,Mt=p.has(ft),ut=C.getClearColor(),yt=C.getClearAlpha(),wt=ut.r,Yt=ut.g,te=ut.b;Mt?(_[0]=wt,_[1]=Yt,_[2]=te,_[3]=yt,N.clearBufferuiv(N.COLOR,0,_)):(T[0]=wt,T[1]=Yt,T[2]=te,T[3]=yt,N.clearBufferiv(N.COLOR,0,T))}else O|=N.COLOR_BUFFER_BIT}I&&(O|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),H&&(O|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O!==0&&N.clear(O)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),U=b},this.dispose=function(){e.removeEventListener("webglcontextlost",It,!1),e.removeEventListener("webglcontextrestored",$t,!1),e.removeEventListener("webglcontextcreationerror",xt,!1),C.dispose(),dt.dispose(),$.dispose(),Wt.dispose(),Ut.dispose(),R.dispose(),st.dispose(),F.dispose(),ct.dispose(),Ct.dispose(),K.dispose(),rt.dispose(),rt.removeEventListener("sessionstart",cf),rt.removeEventListener("sessionend",lf),cs.stop()};function It(b){b.preventDefault(),nu("WebGLRenderer: Context Lost."),D=!0}function $t(){nu("WebGLRenderer: Context Restored."),D=!1;let b=Ue.autoReset,I=lt.enabled,H=lt.autoUpdate,O=lt.needsUpdate,z=lt.type;Jt(),Ue.autoReset=b,lt.enabled=I,lt.autoUpdate=H,lt.needsUpdate=O,lt.type=z}function xt(b){Ht("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function he(b){let I=b.target;I.removeEventListener("dispose",he),ze(I)}function ze(b){Hi(b),Ut.remove(b)}function Hi(b){let I=Ut.get(b).programs;I!==void 0&&(I.forEach(function(H){K.releaseProgram(H)}),b.isShaderMaterial&&K.releaseShaderCache(b))}this.renderBufferDirect=function(b,I,H,O,z,ft){I===null&&(I=pn);let Mt=z.isMesh&&z.matrixWorld.determinantAffine()<0,ut=U0(b,I,H,O,z);gt.setMaterial(O,Mt);let yt=H.index,wt=1;if(O.wireframe===!0){if(yt=F.getWireframeAttribute(H),yt===void 0)return;wt=2}let Yt=H.drawRange,te=H.attributes.position,Tt=Yt.start*wt,ee=(Yt.start+Yt.count)*wt;ft!==null&&(Tt=Math.max(Tt,ft.start*wt),ee=Math.min(ee,(ft.start+ft.count)*wt)),yt!==null?(Tt=Math.max(Tt,0),ee=Math.min(ee,yt.count)):te!=null&&(Tt=Math.max(Tt,0),ee=Math.min(ee,te.count));let Le=ee-Tt;if(Le<0||Le===1/0)return;ct.setup(z,O,ut,H,yt);let me,pe=Y;if(yt!==null&&(me=v.get(yt),pe=ht,pe.setIndex(me)),z.isMesh)O.wireframe===!0?(gt.setLineWidth(O.wireframeLinewidth*an()),pe.setMode(N.LINES)):pe.setMode(N.TRIANGLES);else if(z.isLine){let $e=O.linewidth;$e===void 0&&($e=1),gt.setLineWidth($e*an()),z.isLineSegments?pe.setMode(N.LINES):z.isLineLoop?pe.setMode(N.LINE_LOOP):pe.setMode(N.LINE_STRIP)}else z.isPoints?pe.setMode(N.POINTS):z.isSprite&&pe.setMode(N.TRIANGLES);if(z.isBatchedMesh)if(Se.get("WEBGL_multi_draw"))pe.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let $e=z._multiDrawStarts,Et=z._multiDrawCounts,on=z._multiDrawCount,ce=yt?v.get(yt).bytesPerElement:1,ls=Ut.get(O).currentProgram.getUniforms();for(let Je=0;Je<on;Je++)ls.setValue(N,"_gl_DrawID",Je),pe.render($e[Je]/ce,Et[Je])}else if(z.isInstancedMesh)pe.renderInstances(Tt,Le,z.count);else if(H.isInstancedBufferGeometry){let $e=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,Et=Math.min(H.instanceCount,$e);pe.renderInstances(Tt,Le,Et)}else pe.render(Tt,Le)};function of(b,I,H,O){U!==null&&b.isNodeMaterial&&U.setObject(O,b),Ae===!0&&J.setState(b,H,!1),b.transparent===!0&&b.side===gn&&b.forceSinglePass===!1?(b.side=qe,b.needsUpdate=!0,Cr(b,I,O),b.side=ts,b.needsUpdate=!0,Cr(b,I,O),b.side=gn):Cr(b,I,O)}this.compile=function(b,I,H=null){H===null&&(H=b),U!==null&&U.renderStart(b,I,H),E=$.get(H),E.init(I),M.push(E),H.traverseVisible(function(z){z.isLight&&z.layers.test(I.layers)&&(E.pushLight(z),z.castShadow&&E.pushShadow(z))}),b!==H&&b.traverseVisible(function(z){z.isLight&&z.layers.test(I.layers)&&(E.pushLight(z),z.castShadow&&E.pushShadow(z))}),E.setupLights(),U!==null&&U.updateLights(E.state.lightsArray),Xe=this.localClippingEnabled,Ae=J.init(this.clippingPlanes,Xe),Ae===!0&&J.setGlobalState(this.clippingPlanes,I),U!==null&&lt.render(E.state.shadowsArray,H,I);let O=new Set;return b.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let ft=z.material;if(ft)if(Array.isArray(ft))for(let Mt=0;Mt<ft.length;Mt++){let ut=ft[Mt];of(ut,H,I,z),O.add(ut)}else of(ft,H,I,z),O.add(ft)}),E=M.pop(),U!==null&&U.renderEnd(),O},this.compileAsync=function(b,I,H=null){let O=this.compile(b,I,H);return new Promise(z=>{function ft(){if(O.forEach(function(Mt){let yt=Ut.get(Mt).currentProgram;(yt===void 0||yt.isReady())&&O.delete(Mt)}),O.size===0){z(b);return}setTimeout(ft,10)}Se.get("KHR_parallel_shader_compile")!==null?ft():setTimeout(ft,10)})};let jl=null;function D0(b){jl&&jl(b)}function cf(){cs.stop()}function lf(){cs.start()}let cs=new em;cs.setAnimationLoop(D0),typeof self<"u"&&cs.setContext(self),this.setAnimationLoop=function(b){jl=b,rt.setAnimationLoop(b),b===null?cs.stop():cs.start()},rt.addEventListener("sessionstart",cf),rt.addEventListener("sessionend",lf),this.render=function(b,I){if(I!==void 0&&I.isCamera!==!0){Ht("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;U!==null&&U.renderStart(b,I);let H=rt.enabled===!0&&rt.isPresenting===!0,O=P!==null&&(et===null||H)&&P.begin(A,et);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),rt.enabled===!0&&rt.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(rt.cameraAutoUpdate===!0&&rt.updateCamera(I),I=rt.getCamera()),b.isScene===!0&&b.onBeforeRender(A,b,I,et),E=$.get(b,M.length),E.init(I),E.state.textureUnits=Wt.getTextureUnits(),M.push(E),de.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),I.isArrayCamera?Ne.setFromArrayCamera(I):jt.setFromProjectionMatrix(de,Nn,I.reversedDepth),Xe=this.localClippingEnabled,Ae=J.init(this.clippingPlanes,Xe),w=dt.get(b,x.length),w.init(),x.push(w),this.info.render.frame++,rt.enabled===!0&&rt.isPresenting===!0){let Mt=A.xr.getDepthSensingMesh();Mt!==null&&Ql(Mt,I,-1/0,A.sortObjects)}Ql(b,I,0,A.sortObjects),w.finish(),U!==null&&U.updateLights(E.state.lightsArray),A.sortObjects===!0&&w.sort(Gt,ve),mn=rt.enabled===!1||rt.isPresenting===!1||rt.hasDepthSensing()===!1,mn&&C.addToRenderList(w,b),this.info.autoReset===!0&&this.info.reset(),Ae===!0&&J.beginShadows();let z=E.state.shadowsArray;if(lt.render(z,b,I),Ae===!0&&J.endShadows(),(O&&P.hasRenderPass())===!1){let Mt=w.opaque,ut=w.transmissive;if(E.setupLights(),I.isArrayCamera){let yt=I.cameras;if(ut.length>0)for(let wt=0,Yt=yt.length;wt<Yt;wt++){let te=yt[wt];uf(Mt,ut,b,te)}mn&&C.render(b);for(let wt=0,Yt=yt.length;wt<Yt;wt++){let te=yt[wt];hf(w,b,te,te.viewport)}}else ut.length>0&&uf(Mt,ut,b,I),mn&&C.render(b),hf(w,b,I)}et!==null&&B===0&&(Wt.updateMultisampleRenderTarget(et),Wt.updateRenderTargetMipmap(et)),O&&P.end(A),b.isScene===!0&&b.onAfterRender(A,b,I),ct.resetDefaultState(),W=-1,j=null,M.pop(),M.length>0?(E=M[M.length-1],Wt.setTextureUnits(E.state.textureUnits),Ae===!0&&J.setGlobalState(A.clippingPlanes,E.state.camera)):E=null,x.pop(),x.length>0?w=x[x.length-1]:w=null,U!==null&&U.renderEnd()};function Ql(b,I,H,O){if(b.visible===!1)return;if(b.layers.test(I.layers)){if(b.isGroup)H=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(I);else if(b.isLight)E.pushLight(b),b.castShadow&&E.pushShadow(b);else if(b.isSprite){let Mt=I.isArrayCamera?Ne:jt;if(!b.frustumCulled||b.intersectsFrustum(Mt)){O&&Ce.setFromMatrixPosition(b.matrixWorld).applyMatrix4(de);let ut=st.update(b),yt=b.material;yt.visible&&w.push(b,ut,yt,H,Ce.z,null,I)}}else if(b.isMesh||b.isLine||b.isPoints){let Mt=I.isArrayCamera?Ne:jt;if(!b.frustumCulled||b.intersectsFrustum(Mt)){let ut=st.update(b),yt=b.material;if(O&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Ce.copy(b.boundingSphere.center)):(ut.boundingSphere===null&&ut.computeBoundingSphere(),Ce.copy(ut.boundingSphere.center)),Ce.applyMatrix4(b.matrixWorld).applyMatrix4(de)),Array.isArray(yt)){let wt=ut.groups;for(let Yt=0,te=wt.length;Yt<te;Yt++){let Tt=wt[Yt],ee=yt[Tt.materialIndex];ee&&ee.visible&&w.push(b,ut,ee,H,Ce.z,Tt,I)}}else yt.visible&&w.push(b,ut,yt,H,Ce.z,null,I)}}}let ft=b.children;for(let Mt=0,ut=ft.length;Mt<ut;Mt++)Ql(ft[Mt],I,H,O)}function hf(b,I,H,O){let{opaque:z,transmissive:ft,transparent:Mt}=b;E.setupLightsView(H),Ae===!0&&J.setGlobalState(A.clippingPlanes,H),O&&gt.viewport(tt.copy(O)),z.length>0&&Ja(z,I,H),ft.length>0&&Ja(ft,I,H),Mt.length>0&&Ja(Mt,I,H),gt.buffers.depth.setTest(!0),gt.buffers.depth.setMask(!0),gt.buffers.color.setMask(!0),gt.setPolygonOffset(!1)}function uf(b,I,H,O){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[O.id]===void 0){let Tt=Se.has("EXT_color_buffer_half_float")||Se.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[O.id]=new wn(1,1,{generateMipmaps:!0,type:Tt?Kn:xn,minFilter:Li,samples:Math.max(4,be.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ne.workingColorSpace})}let ft=E.state.transmissionRenderTarget[O.id],Mt=O.viewport||tt;ft.setSize(Mt.z*A.transmissionResolutionScale,Mt.w*A.transmissionResolutionScale);let ut=A.getRenderTarget(),yt=A.getActiveCubeFace(),wt=A.getActiveMipmapLevel();A.setRenderTarget(ft),A.getClearColor(q),pt=A.getClearAlpha(),pt<1&&A.setClearColor(16777215,.5),A.clear(),mn&&C.render(H);let Yt=A.toneMapping;A.toneMapping=ui;let te=O.viewport;if(O.viewport!==void 0&&(O.viewport=void 0),E.setupLightsView(O),Ae===!0&&J.setGlobalState(A.clippingPlanes,O),Ja(b,H,O),Wt.updateMultisampleRenderTarget(ft),Wt.updateRenderTargetMipmap(ft),Se.has("WEBGL_multisampled_render_to_texture")===!1){let Tt=!1;for(let ee=0,Le=I.length;ee<Le;ee++){let me=I[ee],{object:pe,geometry:$e,material:Et,group:on}=me;if(Et.side===gn&&pe.layers.test(O.layers)){let ce=Et.side;Et.side=qe,Et.needsUpdate=!0,df(pe,H,O,$e,Et,on),Et.side=ce,Et.needsUpdate=!0,Tt=!0}}Tt===!0&&(Wt.updateMultisampleRenderTarget(ft),Wt.updateRenderTargetMipmap(ft))}A.setRenderTarget(ut,yt,wt),A.setClearColor(q,pt),te!==void 0&&(O.viewport=te),A.toneMapping=Yt}function Ja(b,I,H){let O=I.isScene===!0?I.overrideMaterial:null;for(let z=0,ft=b.length;z<ft;z++){let Mt=b[z],{object:ut,geometry:yt,group:wt}=Mt,Yt=Mt.material;Yt.allowOverride===!0&&O!==null&&(Yt=O),ut.layers.test(H.layers)&&df(ut,I,H,yt,Yt,wt)}}function df(b,I,H,O,z,ft){U!==null&&z.isNodeMaterial&&U.setObject(b,z),b.onBeforeRender(A,I,H,O,z,ft),b.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),z.onBeforeRender(A,I,H,O,b,ft),z.transparent===!0&&z.side===gn&&z.forceSinglePass===!1?(z.side=qe,z.needsUpdate=!0,A.renderBufferDirect(H,I,O,z,b,ft),z.side=ts,z.needsUpdate=!0,A.renderBufferDirect(H,I,O,z,b,ft),z.side=gn):A.renderBufferDirect(H,I,O,z,b,ft),b.onAfterRender(A,I,H,O,z,ft)}function ff(b){let I=0;for(let H of b)H.texture!==null&&I++;return I}function Cr(b,I,H){I.isScene!==!0&&(I=pn);let O=Ut.get(b),z=E.state.lights,ft=E.state.shadowsArray,Mt=z.state.version,ut=K.getParameters(b,z.state,ft,I,H,E.state.lightProbeGridArray),yt=K.getProgramCacheKey(ut),wt=O.programs;O.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?I.environment:null,O.fog=I.fog;let Yt=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;O.envMap=R.get(b.envMap||O.environment,Yt),O.envMapRotation=O.environment!==null&&b.envMap===null?I.environmentRotation:b.envMapRotation,wt===void 0&&(b.addEventListener("dispose",he),wt=new Map,O.programs=wt,O.programVariants=new Map);let te=wt.get(yt);if(te!==void 0){if(O.currentProgram===te&&O.lightsStateVersion===Mt)return mf(b,ut),te}else ut.uniforms=K.getUniforms(b),U!==null&&b.isNodeMaterial&&U.build(b,H,ut),b.onBeforeCompile(ut,A),te=K.acquireProgram(ut,yt),wt.set(yt,te),O.uniforms=ut.uniforms;let Tt=O.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Tt.clippingPlanes=J.uniform),mf(b,ut),O.needsLights=F0(b),O.lightsStateVersion=Mt,O.needsLights&&(Tt.ambientLightColor.value=z.state.ambient,Tt.lightProbe.value=z.state.probe,Tt.sunLights.value=z.state.sun,Tt.sunLightShadows.value=z.state.sunShadow,Tt.directionalLights.value=z.state.directional,Tt.directionalLightShadows.value=z.state.directionalShadow,Tt.spotLights.value=z.state.spot,Tt.spotLightShadows.value=z.state.spotShadow,Tt.rectAreaLights.value=z.state.rectArea,Tt.ltc_1.value=z.state.rectAreaLTC1,Tt.ltc_2.value=z.state.rectAreaLTC2,Tt.pointLights.value=z.state.point,Tt.pointLightShadows.value=z.state.pointShadow,Tt.hemisphereLights.value=z.state.hemi,Tt.sunShadowMatrix.value=z.state.sunShadowMatrix,Tt.sunShadowCascade.value=z.state.sunShadowCascade,Tt.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Tt.spotLightMatrix.value=z.state.spotLightMatrix,Tt.spotLightMap.value=z.state.spotLightMap,Tt.pointShadowMatrix.value=z.state.pointShadowMatrix),O.numLightProbeGrids=ff(E.state.lightProbeGridArray),O.currentProgram=te,O.uniformsList=null,te}function N0(b,I,H,O,z){let ft=Ut.get(b),Mt=ft.currentProgram.id+","+O+","+z,ut=ft.programVariants.get(Mt);return ut===void 0?(ut=Cr(b,I,H),ft.programVariants.set(Mt,ut)):(ft.currentProgram=ut,ft.uniformsList=null,ft.outputColorSpace=O,ft.toneMapping=z),ut}function pf(b){if(b.uniformsList===null){let I=b.currentProgram.getUniforms();b.uniformsList=cr.seqWithValue(I.seq,b.uniforms)}return b.uniformsList}function mf(b,I){let H=Ut.get(b);H.outputColorSpace=I.outputColorSpace,H.batching=I.batching,H.batchingColor=I.batchingColor,H.instancing=I.instancing,H.instancingColor=I.instancingColor,H.instancingMorph=I.instancingMorph,H.skinning=I.skinning,H.morphTargets=I.morphTargets,H.morphNormals=I.morphNormals,H.morphColors=I.morphColors,H.morphTargetsCount=I.morphTargetsCount,H.numClippingPlanes=I.numClippingPlanes,H.numIntersection=I.numClipIntersection,H.vertexAlphas=I.vertexAlphas,H.vertexTangents=I.vertexTangents,H.toneMapping=I.toneMapping}function U0(b,I,H,O,z){I.isScene!==!0&&(I=pn),Wt.resetTextureUnits();let ft=I.fog,Mt=O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial?I.environment:null,ut=et===null?A.outputColorSpace:et.isXRRenderTarget===!0?et.texture.colorSpace:ne.workingColorSpace,yt=O.isMeshStandardMaterial||O.isMeshLambertMaterial&&!O.envMap||O.isMeshPhongMaterial&&!O.envMap,wt=R.get(O.envMap||Mt,yt),Yt=O.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,te=!!H.attributes.tangent&&(!!O.normalMap||O.anisotropy>0),Tt=!!H.morphAttributes.position,ee=!!H.morphAttributes.normal,Le=!!H.morphAttributes.color,me=ui;O.toneMapped&&(et===null||et.isXRRenderTarget===!0)&&(me=A.toneMapping);let pe=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,$e=pe!==void 0?pe.length:0,Et=Ut.get(O),on=E.state.lights;if(Ae===!0&&(Xe===!0||b!==j)){let Te=b===j&&O.id===W;J.setState(O,b,Te)}let ce=!1,ls=!1;O.version===Et.__version?Et.needsLights&&Et.lightsStateVersion!==on.state.version||z.isBatchedMesh&&Et.batching===!1||!z.isBatchedMesh&&Et.batching===!0||z.isBatchedMesh&&Et.batchingColor===!0&&z._colorsTexture===null||z.isBatchedMesh&&Et.batchingColor===!1&&z._colorsTexture!==null||z.isInstancedMesh&&Et.instancing===!1||!z.isInstancedMesh&&Et.instancing===!0||z.isSkinnedMesh&&Et.skinning===!1||!z.isSkinnedMesh&&Et.skinning===!0||z.isInstancedMesh&&Et.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Et.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Et.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Et.instancingMorph===!1&&z.morphTexture!==null||Et.envMap!==wt||O.fog===!0&&Et.fog!==ft||Et.numClippingPlanes!==void 0&&(Et.numClippingPlanes!==J.numPlanes||Et.numIntersection!==J.numIntersection)||Et.vertexAlphas!==Yt||Et.vertexTangents!==te||Et.morphTargets!==Tt||Et.morphNormals!==ee||Et.morphColors!==Le||Et.morphTargetsCount!==$e||Et.numLightProbeGrids!==ff(E.state.lightProbeGridArray)?ce=!0:(Et.outputColorSpace!==ut||Et.toneMapping!==me)&&(ls=!0):(ce=!0,Et.__version=O.version);let Je=Et.currentProgram;(ce===!0||ls===!0)&&(Je=ls===!0?N0(O,I,z,ut,me):Cr(O,I,z),U&&O.isNodeMaterial&&U.onUpdateProgram(O,Je,Et));let Za=!1,Gi=!1,hs=!1,oe=Je.getUniforms(),Ye=Et.uniforms;if(gt.useProgram(Je.program)&&(Za=!0,Gi=!0,hs=!0),O.id!==W&&(W=O.id,Gi=!0),Za||j!==b){gt.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),oe.setValue(N,"projectionMatrix",b.projectionMatrix),oe.setValue(N,"viewMatrix",b.matrixWorldInverse);let Be=oe.map.cameraPosition;Be!==void 0&&Be.setValue(N,Mn.setFromMatrixPosition(b.matrixWorld)),be.logarithmicDepthBuffer&&oe.setValue(N,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(O.isMeshPhongMaterial||O.isMeshToonMaterial||O.isMeshLambertMaterial||O.isMeshBasicMaterial||O.isMeshStandardMaterial||O.isShaderMaterial)&&oe.setValue(N,"isOrthographic",b.isOrthographicCamera===!0),j!==b&&(j=b,Gi=!0,hs=!0)}if(Et.needsLights&&(on.state.sunShadowMap.length>0&&oe.setValue(N,"sunShadowMap",on.state.sunShadowMap,Wt),on.state.directionalShadowMap.length>0&&oe.setValue(N,"directionalShadowMap",on.state.directionalShadowMap,Wt),on.state.spotShadowMap.length>0&&oe.setValue(N,"spotShadowMap",on.state.spotShadowMap,Wt),on.state.pointShadowMap.length>0&&oe.setValue(N,"pointShadowMap",on.state.pointShadowMap,Wt)),z.isSkinnedMesh){oe.setOptional(N,z,"bindMatrix"),oe.setOptional(N,z,"bindMatrixInverse");let Te=z.skeleton;Te&&(Te.boneTexture===null&&Te.computeBoneTexture(),oe.setValue(N,"boneTexture",Te.boneTexture,Wt))}z.isBatchedMesh&&(oe.setOptional(N,z,"batchingTexture"),oe.setValue(N,"batchingTexture",z._matricesTexture,Wt),oe.setOptional(N,z,"batchingIdTexture"),oe.setValue(N,"batchingIdTexture",z._indirectTexture,Wt),oe.setOptional(N,z,"batchingColorTexture"),z._colorsTexture!==null&&oe.setValue(N,"batchingColorTexture",z._colorsTexture,Wt));let Vn=H.morphAttributes;if((Vn.position!==void 0||Vn.normal!==void 0||Vn.color!==void 0)&&Z.update(z,H,Je),(Gi||Et.receiveShadow!==z.receiveShadow)&&(Et.receiveShadow=z.receiveShadow,oe.setValue(N,"receiveShadow",z.receiveShadow)),(O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial)&&O.envMap===null&&I.environment!==null&&(Ye.envMapIntensity.value=I.environmentIntensity),Ye.dfgLUT!==void 0&&(Ye.dfgLUT.value=mS()),Gi){if(oe.setValue(N,"toneMappingExposure",A.toneMappingExposure),Et.needsLights&&O0(Ye,hs),ft&&O.fog===!0&&ot.refreshFogUniforms(Ye,ft),ot.refreshMaterialUniforms(Ye,O,mt,Pt,E.state.transmissionRenderTarget[b.id]),Et.needsLights&&Et.numLightProbeGrids>0){let Te=S,Be=0;for(let yi of E.state.lightProbeGridArray)yi.texture!==null&&(Te.textures[Be]=yi.texture,Te.min[Be]=yi.boundingBox.min,Te.max[Be]=yi.boundingBox.max,Te.resolution[Be]=yi.resolution,Be++);for(let yi in Te)Te[yi].length=Be;Ye.probesSH.value=Te.textures,Ye.probesMin.value=Te.min,Ye.probesMax.value=Te.max,Ye.probesResolution.value=Te.resolution}cr.upload(N,pf(Et),Ye,Wt)}if(O.isShaderMaterial&&O.uniformsNeedUpdate===!0&&(cr.upload(N,pf(Et),Ye,Wt),O.uniformsNeedUpdate=!1),O.isSpriteMaterial&&oe.setValue(N,"center",z.center),oe.setValue(N,"modelViewMatrix",z.modelViewMatrix),oe.setValue(N,"normalMatrix",z.normalMatrix),oe.setValue(N,"modelMatrix",z.matrixWorld),O.uniformsGroups!==void 0){let Te=O.uniformsGroups;for(let Be=0,yi=Te.length;Be<yi;Be++){let xf=Te[Be];Ct.update(xf,Je),Ct.bind(xf,Je)}}return Je}function O0(b,I){b.ambientLightColor.needsUpdate=I,b.lightProbe.needsUpdate=I,b.sunLights.needsUpdate=I,b.sunLightShadows.needsUpdate=I,b.directionalLights.needsUpdate=I,b.directionalLightShadows.needsUpdate=I,b.pointLights.needsUpdate=I,b.pointLightShadows.needsUpdate=I,b.spotLights.needsUpdate=I,b.spotLightShadows.needsUpdate=I,b.rectAreaLights.needsUpdate=I,b.hemisphereLights.needsUpdate=I}function F0(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return et},this.setRenderTargetTextures=function(b,I,H){let O=Ut.get(b);O.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,O.__autoAllocateDepthBuffer===!1&&(O.__useRenderToTexture=!1),Ut.get(b.texture).__webglTexture=I,Ut.get(b.depthTexture).__webglTexture=O.__autoAllocateDepthBuffer?void 0:H,O.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,I){let H=Ut.get(b);H.__webglFramebuffer=I,H.__useDefaultFramebuffer=I===void 0},this.setRenderTarget=function(b,I=0,H=0){et=b,X=I,B=H;let O=null,z=!1,ft=!1;if(b){let ut=Ut.get(b);if(ut.__useDefaultFramebuffer!==void 0){gt.bindFramebuffer(N.FRAMEBUFFER,ut.__webglFramebuffer),tt.copy(b.viewport),bt.copy(b.scissor),zt=b.scissorTest,gt.viewport(tt),gt.scissor(bt),gt.setScissorTest(zt),W=-1;return}else if(ut.__webglFramebuffer===void 0)Wt.setupRenderTarget(b);else if(ut.__hasExternalTextures)Wt.rebindTextures(b,Ut.get(b.texture).__webglTexture,Ut.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let Yt=b.depthTexture;if(ut.__boundDepthTexture!==Yt){if(Yt!==null&&Ut.has(Yt)&&(b.width!==Yt.image.width||b.height!==Yt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Wt.setupDepthRenderbuffer(b)}}let yt=b.texture;(yt.isData3DTexture||yt.isDataArrayTexture||yt.isCompressedArrayTexture)&&(ft=!0);let wt=Ut.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(wt[I])?O=wt[I][H]:O=wt[I],z=!0):b.samples>0&&Wt.useMultisampledRTT(b)===!1?O=Ut.get(b).__webglMultisampledFramebuffer:Array.isArray(wt)?O=wt[H]:O=wt,tt.copy(b.viewport),bt.copy(b.scissor),zt=b.scissorTest}else tt.copy(Dt).multiplyScalar(mt).floor(),bt.copy(ae).multiplyScalar(mt).floor(),zt=se;if(H!==0&&(O=G),gt.bindFramebuffer(N.FRAMEBUFFER,O)&&gt.drawBuffers(b,O),gt.viewport(tt),gt.scissor(bt),gt.setScissorTest(zt),z){let ut=Ut.get(b.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+I,ut.__webglTexture,H)}else if(ft){let ut=I;for(let yt=0;yt<b.textures.length;yt++){let wt=Ut.get(b.textures[yt]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+yt,wt.__webglTexture,H,ut)}}else if(b!==null&&H!==0){let ut=Ut.get(b.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,ut.__webglTexture,H)}W=-1};function gf(b){let I=Ut.get(b);return(I.__readFormat!==b.format||I.__readType!==b.type)&&(I.__readFormat=b.format,I.__readType=b.type,I.__formatReadable=be.textureFormatReadable(b.format),I.__typeReadable=be.textureTypeReadable(b.type)),I}this.readRenderTargetPixels=function(b,I,H,O,z,ft,Mt,ut=0){if(!(b&&b.isWebGLRenderTarget)){Ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let yt=Ut.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Mt!==void 0&&(yt=yt[Mt],Array.isArray(yt)&&(yt=yt[0])),yt){gt.bindFramebuffer(N.FRAMEBUFFER,yt);try{let wt=b.textures[ut],Yt=wt.format,te=wt.type;b.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+ut);let Tt=gf(wt);if(Tt.__formatReadable===!1){Ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Tt.__typeReadable===!1){Ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=b.width-O&&H>=0&&H<=b.height-z&&N.readPixels(I,H,O,z,at.convert(Yt),at.convert(te),ft)}finally{let wt=et!==null?Ut.get(et).__webglFramebuffer:null;gt.bindFramebuffer(N.FRAMEBUFFER,wt)}}},this.readRenderTargetPixelsAsync=async function(b,I,H,O,z,ft,Mt,ut=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let yt=Ut.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Mt!==void 0&&(yt=yt[Mt],Array.isArray(yt)&&(yt=yt[0])),yt)if(I>=0&&I<=b.width-O&&H>=0&&H<=b.height-z){gt.bindFramebuffer(N.FRAMEBUFFER,yt);let wt=b.textures[ut],Yt=wt.format,te=wt.type;b.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+ut);let Tt=gf(wt);if(Tt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Tt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ee=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,ee),N.bufferData(N.PIXEL_PACK_BUFFER,ft.byteLength,N.STREAM_READ),N.readPixels(I,H,O,z,at.convert(Yt),at.convert(te),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null);let Le=et!==null?Ut.get(et).__webglFramebuffer:null;gt.bindFramebuffer(N.FRAMEBUFFER,Le);let me=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await wp(N,me,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,ee),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,ft),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(ee),N.deleteSync(me),ft}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,I=null,H=0){let O=Math.pow(2,-H),z=Math.floor(b.image.width*O),ft=Math.floor(b.image.height*O),Mt=I!==null?I.x:0,ut=I!==null?I.y:0;Wt.setTexture2D(b,0),N.copyTexSubImage2D(N.TEXTURE_2D,H,0,0,Mt,ut,z,ft),gt.unbindTexture()},this.copyTextureToTexture=function(b,I,H=null,O=null,z=0,ft=0){let Mt,ut,yt,wt,Yt,te,Tt,ee,Le,me=b.isCompressedTexture?b.mipmaps[ft]:b.image;if(H!==null)Mt=H.max.x-H.min.x,ut=H.max.y-H.min.y,yt=H.isBox3?H.max.z-H.min.z:1,wt=H.min.x,Yt=H.min.y,te=H.isBox3?H.min.z:0;else{let oe=Math.pow(2,-z);Mt=Math.floor(me.width*oe),ut=Math.floor(me.height*oe),b.isDataArrayTexture?yt=me.depth:b.isData3DTexture?yt=Math.floor(me.depth*oe):yt=1,wt=0,Yt=0,te=0}O!==null?(Tt=O.x,ee=O.y,Le=O.z):(Tt=0,ee=0,Le=0);let pe=at.convert(I.format),$e=at.convert(I.type),Et;I.isData3DTexture?(Wt.setTexture3D(I,0),Et=N.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(Wt.setTexture2DArray(I,0),Et=N.TEXTURE_2D_ARRAY):(Wt.setTexture2D(I,0),Et=N.TEXTURE_2D),gt.activeTexture(N.TEXTURE0),gt.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,I.flipY),gt.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),gt.pixelStorei(N.UNPACK_ALIGNMENT,I.unpackAlignment);let on=gt.getParameter(N.UNPACK_ROW_LENGTH),ce=gt.getParameter(N.UNPACK_IMAGE_HEIGHT),ls=gt.getParameter(N.UNPACK_SKIP_PIXELS),Je=gt.getParameter(N.UNPACK_SKIP_ROWS),Za=gt.getParameter(N.UNPACK_SKIP_IMAGES);gt.pixelStorei(N.UNPACK_ROW_LENGTH,me.width),gt.pixelStorei(N.UNPACK_IMAGE_HEIGHT,me.height),gt.pixelStorei(N.UNPACK_SKIP_PIXELS,wt),gt.pixelStorei(N.UNPACK_SKIP_ROWS,Yt),gt.pixelStorei(N.UNPACK_SKIP_IMAGES,te);let Gi=b.isDataArrayTexture||b.isData3DTexture,hs=I.isDataArrayTexture||I.isData3DTexture;if(b.isDepthTexture){let oe=Ut.get(b),Ye=Ut.get(I),Vn=Ut.get(oe.__renderTarget),Te=Ut.get(Ye.__renderTarget);gt.bindFramebuffer(N.READ_FRAMEBUFFER,Vn.__webglFramebuffer),gt.bindFramebuffer(N.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let Be=0;Be<yt;Be++)Gi&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ut.get(b).__webglTexture,z,te+Be),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ut.get(I).__webglTexture,ft,Le+Be)),N.blitFramebuffer(wt,Yt,wt+Mt,Yt+ut,Tt,ee,Tt+Mt,ee+ut,N.DEPTH_BUFFER_BIT,N.NEAREST);gt.bindFramebuffer(N.READ_FRAMEBUFFER,null),gt.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(z!==0||b.isRenderTargetTexture||Ut.has(b)){let oe=Ut.get(b),Ye=Ut.get(I);gt.bindFramebuffer(N.READ_FRAMEBUFFER,L),gt.bindFramebuffer(N.DRAW_FRAMEBUFFER,V);for(let Vn=0;Vn<yt;Vn++)Gi?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,oe.__webglTexture,z,te+Vn):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,oe.__webglTexture,z),hs?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ye.__webglTexture,ft,Le+Vn):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Ye.__webglTexture,ft),z!==0?N.blitFramebuffer(wt,Yt,wt+Mt,Yt+ut,Tt,ee,Tt+Mt,ee+ut,N.COLOR_BUFFER_BIT,N.NEAREST):hs?N.copyTexSubImage3D(Et,ft,Tt,ee,Le+Vn,wt,Yt,Mt,ut):N.copyTexSubImage2D(Et,ft,Tt,ee,wt,Yt,Mt,ut);gt.bindFramebuffer(N.READ_FRAMEBUFFER,null),gt.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else hs?b.isDataTexture||b.isData3DTexture?N.texSubImage3D(Et,ft,Tt,ee,Le,Mt,ut,yt,pe,$e,me.data):I.isCompressedArrayTexture?N.compressedTexSubImage3D(Et,ft,Tt,ee,Le,Mt,ut,yt,pe,me.data):N.texSubImage3D(Et,ft,Tt,ee,Le,Mt,ut,yt,pe,$e,me):b.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,ft,Tt,ee,Mt,ut,pe,$e,me.data):b.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,ft,Tt,ee,me.width,me.height,pe,me.data):N.texSubImage2D(N.TEXTURE_2D,ft,Tt,ee,Mt,ut,pe,$e,me);gt.pixelStorei(N.UNPACK_ROW_LENGTH,on),gt.pixelStorei(N.UNPACK_IMAGE_HEIGHT,ce),gt.pixelStorei(N.UNPACK_SKIP_PIXELS,ls),gt.pixelStorei(N.UNPACK_SKIP_ROWS,Je),gt.pixelStorei(N.UNPACK_SKIP_IMAGES,Za),ft===0&&I.generateMipmaps===!0&&I.mipmapsAutoUpdate===!0&&N.generateMipmap(Et),gt.unbindTexture()},this.initRenderTarget=function(b){Ut.get(b).__webglFramebuffer===void 0&&Wt.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?Wt.setTextureCube(b,0):b.isData3DTexture?Wt.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?Wt.setTexture2DArray(b,0):Wt.setTexture2D(b,0),gt.unbindTexture()},this.resetState=function(){X=0,B=0,et=null,gt.reset(),ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Nn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ne._getDrawingBufferColorSpace(t),e.unpackColorSpace=ne._getUnpackColorSpace()}};var On=20,Qc=6,gS=[[-10,-6,5,5,1.6],[-13.5,-12.5,4,4,3],[-2,-17,16,6,4.4],[11,-9.6,2.4,2.4,7],[11,-4.4,2.4,2.4,7],[9,10,8,5,1.4],[10.5,11,3,2.5,2.8],[-6,9,2,2,1.2]],tl=(i,t,e)=>i<t?t:i>e?e:i,el=class{constructor(){this.half=On,this.boxes=gS.map(([t,e,n,s,r])=>({minX:t-n/2,maxX:t+n/2,minZ:e-s/2,maxZ:e+s/2,minY:0,maxY:r}))}groundAt(t,e,n,s){let r=0;for(let a of this.boxes)a.maxY<=s+.06&&a.maxY>r&&Mu(t,e,n,a)&&(r=a.maxY);return r}resolveXZ(t,e,n){let s=null;this.hitBox=null;for(let o of this.boxes){if(t.y>=o.maxY-.05||t.y+n<=o.minY)continue;let c=tl(t.x,o.minX,o.maxX),l=tl(t.z,o.minZ,o.maxZ),h=t.x-c,u=t.z-l,d=h*h+u*u;if(!(d>=e*e)){if(d>1e-8){let f=Math.sqrt(d);h/=f,u/=f,t.x=c+h*e,t.z=l+u*e,s=[h,u]}else{let f=t.x-o.minX,g=o.maxX-t.x,y=t.z-o.minZ,m=o.maxZ-t.z,p=Math.min(f,g,y,m);p===f?(t.x=o.minX-e,s=[-1,0]):p===g?(t.x=o.maxX+e,s=[1,0]):p===y?(t.z=o.minZ-e,s=[0,-1]):(t.z=o.maxZ+e,s=[0,1])}this.hitBox=o}}let r=this.half-e,a=s;return t.x<-r&&(t.x=-r,s=[1,0]),t.x>r&&(t.x=r,s=[-1,0]),t.z<-r&&(t.z=-r,s=[0,1]),t.z>r&&(t.z=r,s=[0,-1]),s!==a&&(this.hitBox=null),s}supportAt(t,e,n){if(n<=.01)return!0;for(let s of this.boxes)if(Math.abs(s.maxY-n)<.02&&Mu(t,e,.05,s))return!0;return!1}landing(t,e,n,s,r){let a=r<=0?0:-1;for(let o of this.boxes)s>=o.maxY-.001&&r<o.maxY&&Mu(t,e,n,o)&&o.maxY>a&&(a=o.maxY);return a}raycast(t,e,n){let s=n;for(let a of this.boxes){let o=xS(t,e,a);o>=0&&o<s&&(s=o)}let r=this.half-.3;return e.x>1e-6&&(s=Math.min(s,(r-t.x)/e.x)),e.x<-1e-6&&(s=Math.min(s,(-r-t.x)/e.x)),e.z>1e-6&&(s=Math.min(s,(r-t.z)/e.z)),e.z<-1e-6&&(s=Math.min(s,(-r-t.z)/e.z)),e.y<-1e-6&&(s=Math.min(s,(.35-t.y)/e.y)),Math.max(0,s)}};function Mu(i,t,e,n){let s=tl(i,n.minX,n.maxX),r=tl(t,n.minZ,n.maxZ),a=i-s,o=t-r;return a*a+o*o<e*e}function xS(i,t,e){let n=-1/0,s=1/0;for(let[r,a,o,c]of[[i.x,t.x,e.minX,e.maxX],[i.y,t.y,e.minY,e.maxY],[i.z,t.z,e.minZ,e.maxZ]]){if(Math.abs(a)<1e-8){if(r<o||r>c)return-1;continue}let l=(o-r)/a,h=(c-r)/a;if(l>h&&([l,h]=[h,l]),n=Math.max(n,l),s=Math.min(s,h),n>s)return-1}return n>=0?n:-1}function dm(i,t,e,n,s){let r=document.createElement("canvas");r.width=r.height=i;let a=r.getContext("2d");a.fillStyle=e,a.fillRect(0,0,i,i);let o=i/t;for(let l=0;l<=t;l++){let h=l%5===0;a.strokeStyle=h?s:n,a.lineWidth=h?2.2:1;let u=Math.round(l*o)+.5;a.beginPath(),a.moveTo(u,0),a.lineTo(u,i),a.stroke(),a.beginPath(),a.moveTo(0,u),a.lineTo(i,u),a.stroke()}let c=new xs(r);return c.colorSpace=cn,c.anisotropy=8,c}function fm(i,t){let n=new je,s=dm(2048,40,"#f6f2e8","rgba(70,110,170,0.22)","rgba(70,110,170,0.5)"),r=new Qt(new li(On*2,On*2),new nr({map:s}));r.rotation.x=-Math.PI/2,n.add(r);let a=new nr({color:15130576}),o=new Qs({color:1776932});for(let u=0;u<4;u++){let d=new Qt(new li(On*2,Qc),a),f=u*Math.PI/2;d.position.set(Math.sin(f)*-On,Qc/2,Math.cos(f)*-On),d.rotation.y=f,n.add(d);for(let g of[.02,Qc]){let y=new Ee().setFromPoints([new k(-On,g,0),new k(On,g,0)]),m=new gs(y,o);m.position.copy(d.position).setY(0),m.rotation.y=f,m.translateZ(.01),n.add(m)}}for(let[u,d]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let f=new Ee().setFromPoints([new k(u*On,0,d*On),new k(u*On,Qc,d*On)]);n.add(new gs(f,o))}let c=new Un({color:16513264}),l=dm(256,4,"#fbf8f0","rgba(27,29,36,0.10)","rgba(27,29,36,0.10)");l.wrapS=l.wrapT=$s;let h=new Un({color:16777215,map:l});for(let u of t.boxes){let d=u.maxX-u.minX,f=u.maxY-u.minY,g=u.maxZ-u.minZ,y=new Qe(d,f,g),m=h.clone();m.map=l.clone(),m.map.repeat.set(d/2,g/2),m.map.needsUpdate=!0;let p=new Qt(y,[c,c,m,c,c,c]);p.position.set((u.minX+u.maxX)/2,f/2,(u.minZ+u.maxZ)/2),n.add(p);let _=new $r(new ta(y),o);_.position.copy(p.position),_.scale.setScalar(1.002),n.add(_)}return i.add(n),n}var ki=Math.PI*2,Re=(i,t,e)=>i<t?t:i>e?e:i,pi=i=>(i=(i+Math.PI)%ki,i<0&&(i+=ki),i-Math.PI),nl=(i,t)=>1-Math.exp(-i*t),Sa=i=>i*i*(3-2*i),pm=["bodyY","pitch","roll","spin","torsoX","twist","headX","aLx","aLz","eL","aRx","aRz","eR","lLx","lLz","kL","lRx","lRz","kR"],Lt=Object.fromEntries(pm.map((i,t)=>[i,t])),_S={bodyY:.95,pitch:0,roll:0,spin:0,torsoX:0,twist:0,headX:0,aLx:0,aLz:.15,eL:-.3,aRx:0,aRz:.15,eR:-.3,lLx:0,lLz:.06,kL:.05,lRx:0,lRz:.06,kR:.05},Q=i=>Float32Array.from(pm,t=>t in i?i[t]:_S[t]),mm=i=>{let t=i.slice(),e=(n,s)=>{t[Lt[n]]=i[Lt[s]],t[Lt[s]]=i[Lt[n]]};return e("aLx","aRx"),e("aLz","aRz"),e("eL","eR"),e("lLx","lRx"),e("lLz","lRz"),e("kL","kR"),t[Lt.twist]=-i[Lt.twist],t[Lt.roll]=-i[Lt.roll],t[Lt.spin]=-i[Lt.spin],t},_e={guard:Q({bodyY:.9,pitch:.08,twist:-.35,torsoX:.06,headX:-.06,aLx:-1,aLz:.3,eL:-1.9,aRx:-.6,aRz:.35,eR:-2.2,lLx:-.35,lLz:.1,kL:.35,lRx:.3,lRz:.12,kR:.35}),rise:Q({bodyY:.98,pitch:.05,aLx:-2.3,aLz:.5,eL:-.5,aRx:-1.7,aRz:.6,eR:-.8,lLx:-1.1,kL:1.6,lRx:-.2,kR:.9}),fall:Q({bodyY:.95,pitch:.1,aLx:-.4,aLz:1.2,eL:-.6,aRx:-.2,aRz:1.1,eR:-.5,lLx:-.5,kL:.6,lRx:.3,kR:.8}),tuck:Q({bodyY:1.05,torsoX:.3,aLx:-1.3,aLz:.3,eL:-1.4,aRx:-1.3,aRz:.3,eR:-1.4,lLx:-1.9,kL:2.3,lRx:-1.8,kR:2.3}),wall:Q({bodyY:.95,pitch:-.15,aLx:-2,aLz:.9,eL:-.6,aRx:-.6,aRz:1,eR:-.9,lLx:-.9,kL:1.3,lRx:.1,kR:.4,headX:-.2}),dash:Q({bodyY:.85,pitch:.6,headX:-.45,aLx:1.2,aLz:.35,eL:-.2,aRx:1.1,aRz:.35,eR:-.2,lLx:-1,kL:1.1,lRx:.9,kR:.5}),land:Q({bodyY:.62,pitch:.3,aLx:-.5,aLz:.5,eL:-1.2,aRx:-.4,aRz:.5,eR:-1.2,lLx:-.9,lLz:.2,kL:1.6,lRx:-.5,lRz:.2,kR:1.4}),hit:Q({bodyY:.9,pitch:-.35,torsoX:-.25,headX:-.5,aLx:.5,aLz:.8,eL:-.6,aRx:.3,aRz:.9,eR:-.4,lLx:-.3,kL:.4,lRx:.35,kR:.3}),launched:Q({bodyY:.95,headX:-.5,aLx:-2.6,aLz:1,eL:-.3,aRx:-2.2,aRz:1.2,eR:-.6,lLx:-.6,lLz:.4,kL:.8,lRx:.3,lRz:.4,kR:1}),block:Q({bodyY:.84,pitch:.14,twist:-.2,torsoX:.1,headX:.08,aLx:-1.5,aLz:-.35,eL:-2.1,aRx:-1.35,aRz:-.25,eR:-2.2,lLx:-.45,lLz:.14,kL:.6,lRx:.35,lRz:.16,kR:.55}),mantle:Q({bodyY:.72,pitch:.55,headX:-.4,aLx:-.9,aLz:.3,eL:-.3,aRx:-.9,aRz:.3,eR:-.3,lLx:-1.4,kL:2,lRx:-.4,kR:1.5}),stagger:Q({bodyY:.88,pitch:-.55,torsoX:-.3,headX:-.6,aLx:.9,aLz:1.1,eL:-.4,aRx:.6,aRz:1.2,eR:-.3,lLx:-.5,kL:.5,lRx:.4,kR:.4}),blade:Q({bodyY:.88,pitch:.1,twist:-.3,torsoX:.06,headX:-.06,aLx:-.9,aLz:.35,eL:-1.9,aRx:-1,aRz:.35,eR:-.9,lLx:-.45,lLz:.14,kL:.45,lRx:.35,lRz:.14,kR:.4}),karate:Q({bodyY:.84,pitch:.1,twist:-.45,torsoX:.06,headX:-.06,aLx:-1.25,aLz:.3,eL:-.9,aRx:-.7,aRz:.3,eR:-2.1,lLx:-.55,lLz:.14,kL:.6,lRx:.45,lRz:.14,kR:.5}),knight:Q({bodyY:.88,pitch:.1,twist:-.25,torsoX:.06,headX:-.04,aLx:-1.2,aLz:-.1,eL:-1.6,aRx:-.7,aRz:.45,eR:-1,lLx:-.4,lLz:.14,kL:.4,lRx:.35,lRz:.14,kR:.35}),held:Q({bodyY:.95,pitch:-1.45,headX:-.4,aLx:-2.4,aLz:.9,eL:-.4,aRx:-2.6,aRz:.8,eR:-.6,lLx:-.4,lLz:.3,kL:.9,lRx:.2,lRz:.3,kR:1.1}),down:Q({bodyY:.22,pitch:-1.5,headX:.3,aLx:-2.7,aLz:.5,eL:-.2,aRx:-2.9,aRz:.7,eR:-.4,lLx:-.1,lLz:.2,kL:.2,lRx:.05,lRz:.15,kR:.5})};var Fn={lLx:-.4,lLz:.12,kL:.45,lRx:.35,lRz:.14,kR:.4},ur={lLx:-1.2,kL:1.6,lRx:-.4,kR:1.2},zn={aLx:-1.2,aLz:-.1,eL:-1.6},Bn={jab:{t:[.05,.07,.17],dmg:4,reach:1.05,h:1.4,r:.6,kb:[2.5,0],stun:.32,lunge:7,next:"cross",shake:.2,wind:Q({bodyY:.9,pitch:.08,twist:-.25,aLx:-.9,aLz:.3,eL:-2.3,aRx:-.6,aRz:.35,eR:-2.2,lLx:-.35,lLz:.1,kL:.35,lRx:.3,lRz:.12,kR:.35}),strike:Q({bodyY:.88,pitch:.15,twist:-.7,headX:-.1,aLx:-1.6,aLz:.65,eL:-.05,aRx:-.7,aRz:.4,eR:-2.2,lLx:-.5,lLz:.1,kL:.45,lRx:.4,lRz:.12,kR:.3})},cross:{t:[.06,.08,.2],dmg:5,reach:1.15,h:1.4,r:.6,kb:[3.5,0],stun:.36,lunge:7,next:"kick",shake:.25,wind:Q({bodyY:.88,pitch:.05,twist:-.6,aLx:-1,aLz:.3,eL:-1.9,aRx:-.5,aRz:.4,eR:-2.3,lLx:-.4,lLz:.1,kL:.4,lRx:.35,lRz:.12,kR:.4}),strike:Q({bodyY:.86,pitch:.2,twist:.85,headX:-.15,aLx:-1,aLz:.3,eL:-2,aRx:-1.6,aRz:.75,eR:-.05,lLx:-.55,lLz:.1,kL:.5,lRx:.5,lRz:.12,kR:.15})},kick:{t:[.13,.1,.34],dmg:9,reach:1.35,h:1.15,r:.75,kb:[5,12.5],launch:!0,lunge:6,shake:.5,spin:!0,wind:Q({bodyY:.92,pitch:-.05,aLx:-.8,aLz:.6,eL:-1.8,aRx:-.3,aRz:.8,eR:-1.6,lLx:-.1,lLz:.08,kL:.3,lRx:-.6,lRz:1,kR:2}),strike:Q({bodyY:.95,roll:-.45,spin:Math.PI/2,aLx:-.4,aLz:1.2,eL:-1,aRx:.3,aRz:.9,eR:-.8,lLx:.05,lLz:.25,kL:.2,lRx:-.15,lRz:1.5,kR:.05,headX:.1})},airKick:{t:[.05,.12,.2],dmg:6,reach:1.15,h:.8,r:.75,kb:[3,7.5],air:!0,bounce:7.5,lunge:6,shake:.25,wind:Q({bodyY:1,pitch:-.1,lLx:-1.6,kL:2,lRx:-.3,kR:1.2,aLx:-.8,aLz:.6,eL:-1.5,aRx:-.6,aRz:.6,eR:-1.5}),strike:Q({bodyY:1,pitch:-.35,headX:.2,lLx:-1.75,kL:0,lRx:.2,kR:1.6,aLx:.6,aLz:.7,eL:-.6,aRx:.8,aRz:.6,eR:-.4})},airSlam:{t:[.1,.1,.25],dmg:8,reach:1,h:.5,r:.85,kb:[5,-22],air:!0,launch:!0,slam:!0,bounce:5,lunge:5,shake:.55,wind:Q({bodyY:1,pitch:-.5,lRx:-2.6,kR:.2,lLx:.2,kL:.8,aLx:-.5,aLz:1,aRx:-.5,aRz:1}),strike:Q({bodyY:.95,pitch:.35,lRx:-.9,kR:0,lLx:.4,kL:1,aLx:.5,aLz:.9,eL:-.4,aRx:.5,aRz:.9,eR:-.4})},dashKick:{t:[.04,.14,.3],dmg:10,reach:1.3,h:1,r:.8,kb:[17,6],launch:!0,lunge:16,shake:.55,wind:_e.dash,strike:Q({bodyY:1,pitch:-.45,headX:.35,lLx:-1.55,kL:0,lRx:-.6,kR:2,aLx:1,aLz:.5,eL:-.3,aRx:-1.4,aRz:.5,eR:-1.5})},nslash1:{t:[.05,.07,.16],dmg:4,reach:1.35,h:1.25,r:.7,kb:[2.5,0],stun:.3,lunge:8,next:"nslash2",shake:.2,blade:!0,wind:Q({bodyY:.88,pitch:.1,twist:-.5,aLx:-.9,aLz:.4,eL:-1.8,aRx:-1.3,aRz:1.2,eR:-.6,...Fn}),strike:Q({bodyY:.86,pitch:.18,twist:.6,aLx:-.6,aLz:.6,eL:-1.5,aRx:-1.45,aRz:-.7,eR:-.1,...Fn})},nslash2:{t:[.05,.07,.18],dmg:4,reach:1.35,h:1.25,r:.7,kb:[3,0],stun:.32,lunge:8,next:"nslash3",shake:.22,blade:!0,wind:Q({bodyY:.86,pitch:.12,twist:.6,aLx:-.7,aLz:.5,eL:-1.6,aRx:-1.5,aRz:-.9,eR:-.5,...Fn}),strike:Q({bodyY:.86,pitch:.18,twist:-.6,aLx:-.8,aLz:.4,eL:-1.8,aRx:-1.45,aRz:1.1,eR:-.05,...Fn})},nslash3:{t:[.1,.09,.32],dmg:8,reach:1.45,h:1.2,r:.8,kb:[4,12.5],launch:!0,lunge:7,shake:.5,blade:!0,wind:Q({bodyY:.74,pitch:.35,twist:-.3,aLx:-.5,aLz:.6,eL:-1.2,aRx:.5,aRz:.5,eR:-.4,lLx:-.8,lLz:.14,kL:1.3,lRx:.4,lRz:.14,kR:.9}),strike:Q({bodyY:1,pitch:-.25,twist:.3,headX:-.3,aLx:.4,aLz:.8,eL:-.6,aRx:-2.9,aRz:.15,eR:-.05,lLx:-.3,lLz:.1,kL:.2,lRx:.3,lRz:.1,kR:.3})},nAir1:{t:[.05,.11,.18],dmg:5,reach:1.3,h:.95,r:.8,kb:[3,7.5],air:!0,bounce:7.5,lunge:6,shake:.25,blade:!0,wind:Q({bodyY:1,pitch:-.1,twist:-.4,aLx:-.8,aLz:.6,eL:-1.5,aRx:-1.2,aRz:1.2,eR:-.6,...ur}),strike:Q({bodyY:1,pitch:.1,twist:.5,aLx:-.5,aLz:.8,eL:-1.2,aRx:-1.3,aRz:-.8,eR:-.1,...ur})},nAirSlam:{t:[.09,.1,.25],dmg:7,reach:1.15,h:.6,r:.9,kb:[5,-22],air:!0,launch:!0,slam:!0,bounce:5,lunge:5,shake:.55,blade:!0,wind:Q({bodyY:1,pitch:-.35,aLx:-.6,aLz:.9,eL:-.8,aRx:-3,aRz:.2,eR:-.3,...ur}),strike:Q({bodyY:.95,pitch:.5,aLx:.4,aLz:.9,eL:-.4,aRx:-.6,aRz:.1,eR:-.05,lLx:-.6,kL:.9,lRx:.2,kR:1.2})},nDash:{t:[.04,.13,.28],dmg:9,reach:1.45,h:1.15,r:.85,kb:[14,5],launch:!0,lunge:17,shake:.5,blade:!0,wind:Q({bodyY:.85,pitch:.55,headX:-.45,aLx:1,aLz:.4,eL:-.2,aRx:.9,aRz:.6,eR:-.3,lLx:-1,kL:1.1,lRx:.9,kR:.5}),strike:Q({bodyY:.85,pitch:.5,headX:-.4,twist:.6,aLx:1,aLz:.5,eL:-.2,aRx:-1.4,aRz:-.9,eR:0,lLx:-1,kL:1,lRx:.9,kR:.4})},kar1:{t:[.04,.06,.15],dmg:3,reach:1.05,h:1.45,r:.6,kb:[2,0],stun:.32,lunge:8,next:"kar2",shake:.16,hs:.05,wind:Q({bodyY:.86,pitch:.05,twist:.2,aLx:-1,aLz:.25,eL:-2,aRx:-2.5,aRz:.9,eR:-1.9,...Fn}),strike:Q({bodyY:.84,pitch:.2,twist:.6,headX:-.1,aLx:-1,aLz:.25,eL:-2,aRx:-1.25,aRz:.55,eR:-.12,...Fn})},kar2:{t:[.04,.06,.15],dmg:3,reach:1.1,h:1.5,r:.6,kb:[2,0],stun:.32,lunge:8,next:"kar3",shake:.16,hs:.05,wind:Q({bodyY:.86,pitch:.08,twist:.45,aLx:-1.3,aLz:-.45,eL:-2.4,aRx:-.8,aRz:.3,eR:-2.1,...Fn}),strike:Q({bodyY:.85,pitch:.15,twist:-.55,aLx:-1.55,aLz:.95,eL:-.08,aRx:-.8,aRz:.3,eR:-2.1,...Fn})},kar3:{t:[.045,.07,.16],dmg:4,reach:1.25,h:.95,r:.66,kb:[3,0],stun:.34,lunge:8,next:"kar4",shake:.2,hs:.055,wind:Q({bodyY:.9,pitch:-.05,twist:-.2,aLx:-1.1,aLz:.3,eL:-1.9,aRx:-.8,aRz:.35,eR:-2,lLx:.1,lLz:.1,kL:.3,lRx:-1.5,lRz:.1,kR:2.1}),strike:Q({bodyY:.94,pitch:-.25,twist:-.1,headX:.1,aLx:-1,aLz:.45,eL:-1.8,aRx:-.4,aRz:.55,eR:-1.5,lLx:.15,lLz:.1,kL:.3,lRx:-1.45,lRz:.05,kR:.05})},kar4:{t:[.055,.08,.18],dmg:4,reach:1.3,h:1.35,r:.72,kb:[3.5,0],stun:.4,lunge:8,next:"kar5",shake:.24,spin:!0,hs:.055,wind:Q({bodyY:.9,pitch:-.05,aLx:-.8,aLz:.6,eL:-1.8,aRx:-.3,aRz:.8,eR:-1.6,lLx:-.1,lLz:.08,kL:.3,lRx:-.9,lRz:1,kR:2}),strike:Q({bodyY:.98,roll:-.55,spin:Math.PI/2,aLx:-.4,aLz:1.2,eL:-1,aRx:.3,aRz:.9,eR:-.8,lLx:.05,lLz:.25,kL:.2,lRx:-.55,lRz:1.4,kR:.65,headX:.1})},kar5:{t:[.06,.09,.3],dmg:5,reach:1.4,h:1.15,r:.78,kb:[5,12.5],launch:!0,lunge:9,shake:.5,wind:Q({bodyY:1.02,pitch:.1,spin:1,aLx:-1.2,aLz:.5,eL:-1.6,aRx:-.9,aRz:.5,eR:-1.8,lLx:-1.3,lLz:.1,kL:2,lRx:-.9,lRz:.6,kR:2.1}),strike:Q({bodyY:1.15,roll:-.45,spin:Math.PI/2,headX:.1,aLx:-.3,aLz:1.1,eL:-.9,aRx:.5,aRz:.8,eR:-.6,lLx:-1.4,lLz:.15,kL:2,lRx:-.1,lRz:1.5,kR:.02})},kaAir:{t:[.035,.08,.15],dmg:3,reach:1.1,h:.85,r:.72,kb:[2.5,7],air:!0,bounce:7,lunge:6,shake:.2,hs:.05,wind:Q({bodyY:1,pitch:-.1,lLx:-1.6,kL:2,lRx:-.3,kR:1.2,aLx:-.8,aLz:.6,eL:-1.5,aRx:-.6,aRz:.6,eR:-1.5}),strike:Q({bodyY:1,pitch:-.3,headX:.2,lLx:-1.6,kL:0,lRx:.1,kR:1.7,aLx:.5,aLz:.7,eL:-.6,aRx:.7,aRz:.6,eR:-.5})},kaAxe:{t:[.07,.1,.22],dmg:6,reach:1,h:.5,r:.85,kb:[5,-22],air:!0,launch:!0,slam:!0,bounce:5,lunge:5,shake:.5,wind:Q({bodyY:1,pitch:-.5,lRx:-2.8,kR:.05,lLx:.2,kL:.8,aLx:-.5,aLz:1,aRx:-.5,aRz:1}),strike:Q({bodyY:.95,pitch:.35,lRx:-.9,kR:0,lLx:.4,kL:1,aLx:.5,aLz:.9,eL:-.4,aRx:.5,aRz:.9,eR:-.4})},kaDash:{t:[.035,.14,.26],dmg:8,reach:1.3,h:1.1,r:.8,kb:[15,6],launch:!0,lunge:17,shake:.5,wind:_e.dash,strike:Q({bodyY:1.1,pitch:-.4,headX:.35,lLx:-1.55,kL:0,lRx:-.7,kR:2.1,aLx:1,aLz:.5,eL:-.3,aRx:-1.4,aRz:.5,eR:-1.6})},kslash1:{t:[.1,.09,.25],dmg:6,reach:1.6,h:1.25,r:.78,kb:[3,0],stun:.38,lunge:6,next:"kslash2",shake:.3,blade:!0,wind:Q({bodyY:.88,pitch:0,twist:-.3,...zn,aRx:-2.7,aRz:.6,eR:-.7,...Fn}),strike:Q({bodyY:.84,pitch:.3,twist:.4,...zn,aRx:-.9,aRz:-.4,eR:-.1,...Fn})},kslash2:{t:[.11,.1,.27],dmg:7,reach:1.65,h:1.25,r:.8,kb:[4,0],stun:.4,lunge:6,next:"kslash3",shake:.32,blade:!0,wind:Q({bodyY:.86,pitch:.1,twist:.5,...zn,aRx:-1.4,aRz:-.9,eR:-.5,...Fn}),strike:Q({bodyY:.86,pitch:.18,twist:-.6,...zn,aRx:-1.45,aRz:1.2,eR:-.05,...Fn})},kslash3:{t:[.16,.11,.4],dmg:11,reach:1.7,h:1.2,r:.85,kb:[5,12],launch:!0,lunge:6,shake:.6,blade:!0,wind:Q({bodyY:.7,pitch:.4,twist:-.35,...zn,aRx:.6,aRz:.5,eR:-.4,lLx:-.9,lLz:.16,kL:1.4,lRx:.45,lRz:.16,kR:1}),strike:Q({bodyY:1,pitch:-.25,twist:.35,headX:-.3,...zn,aRx:-2.9,aRz:.15,eR:-.05,lLx:-.35,lLz:.12,kL:.2,lRx:.3,lRz:.12,kR:.3})},kAir1:{t:[.07,.11,.22],dmg:7,reach:1.45,h:.9,r:.85,kb:[3,7],air:!0,bounce:7,lunge:5,shake:.32,blade:!0,wind:Q({bodyY:1,pitch:-.2,...zn,aRx:-2.8,aRz:.3,eR:-.6,...ur}),strike:Q({bodyY:1,pitch:.3,...zn,aRx:-.8,aRz:0,eR:-.1,...ur})},kAirSlam:{t:[.12,.1,.3],dmg:10,reach:1.25,h:.6,r:.95,kb:[5,-23],air:!0,launch:!0,slam:!0,bounce:5,lunge:4,shake:.65,blade:!0,wind:Q({bodyY:1,pitch:-.4,...zn,aRx:-3,aRz:.2,eR:-.3,...ur}),strike:Q({bodyY:.95,pitch:.55,...zn,aRx:-.5,aRz:.1,eR:-.05,lLx:-.6,kL:.9,lRx:.2,kR:1.2})},kDash:{t:[.05,.14,.34],dmg:11,reach:1.6,h:1.2,r:.8,kb:[17,6],launch:!0,lunge:15,shake:.6,blade:!0,wind:Q({bodyY:.86,pitch:.3,twist:-.6,...zn,aRx:.4,aRz:.3,eR:-1.6,lLx:-1,kL:1.1,lRx:.9,kR:.5}),strike:Q({bodyY:.86,pitch:.35,twist:.5,...zn,aRx:-1.6,aRz:.2,eR:0,lLx:-1.1,kL:.9,lRx:.9,kR:.3})},rush:{dmg:3,kb:[1.2,0],stun:.42,shake:.15,r:.7},rushEnd:{dmg:12,kb:[3,15],launch:!0,shake:.7,r:.8},pound:{dmg:8,kb:[6,11],launch:!0,shake:.55,r:2.6},throw:{dmg:10,kb:[15,7],launch:!0,unblockable:!0,grab:!0,shake:.5,r:1},kunai:{dmg:3,kb:[1.5,0],stun:.18,light:!0,shake:.08,r:.35},cut:{dmg:4,kb:[.4,0],stun:.5,shake:.2,r:1,blade:!0},cutEnd:{dmg:12,kb:[4,14],launch:!0,shake:.7,r:1.2,blade:!0},strike:{dmg:2.5,kb:[.6,0],stun:.5,shake:.12,r:1,hs:.03},strikeEnd:{dmg:11,kb:[7,13],launch:!0,shake:.7,r:1.2},bash:{dmg:7,kb:[15,4],launch:!0,guardBreak:!0,shake:.5,r:.8},whirl:{dmg:3,kb:[3,2],stun:.36,shake:.15,r:2.1,blade:!0},whirlEnd:{dmg:6,kb:[9,6],launch:!0,shake:.45,r:2.2,blade:!0},judgment:{dmg:20,kb:[6,15],launch:!0,shake:.85,r:4.5},shoulder:{dmg:9,kb:[14,6],launch:!0,shake:.5,r:.8},suplexSlam:{dmg:12,kb:[-3,-20],launch:!0,slam:!0,unblockable:!0,grab:!0,shake:.7,r:1},hookPull:{dmg:3,kb:[-13,7],launch:!0,shake:.25,r:.6},lance:{dmg:12,kb:[16,8],launch:!0,guardBreak:!0,shake:.6,r:.85,blade:!0}};Bn.riposte={...Bn.kslash2,t:[.03,.08,.2],dmg:8,kb:[9,9],launch:!0,lunge:10,shake:.45,next:null,stun:void 0};for(let i in Bn)Bn[i].name=i;var gm=(i,t)=>Math.hypot(i,t)||1e-4,yn=(i,t)=>{let e=t.pos.x-i.pos.x,n=t.pos.z-i.pos.z;return{dx:e,dz:n,d:gm(e,n),dy:t.pos.y-i.pos.y}},Qn={lLx:-.45,lLz:.14,kL:.6,lRx:.35,lRz:.16,kR:.55},ba={bodyY:.6,lLx:-1,lLz:.2,kL:1.7,lRx:-.5,lRz:.2,kR:1.5};function xm(i,t,e,n){let s=i.dir;if(n.t<.16?(i.vel.x=s.x*6,i.vel.z=s.z*6):i.friction(1/60,12),n.t>.07&&t){let r=yn(i,t),a=t.state==="attack"&&t.atk&&t.atk.ph===1;if(r.d<1.45+i.mods.grabR&&Math.abs(r.dy)<1.2&&t.hittable()&&t.iframes<=0&&!a&&e.grab(i,t))return n.ht=n.t,i.vel.set(0,0,0),e.sfx("block"),!0}return n.t>.3&&(n.phase="miss",n.ht=n.t),!1}var _n={hop:Q({bodyY:1,pitch:-.15,aLx:-2.9,aLz:.3,eL:-.5,aRx:-2.9,aRz:.3,eR:-.5,lLx:-1.5,kL:2,lRx:-1.2,kR:1.9}),dive:Q({bodyY:.95,pitch:.5,aLx:-2.2,aLz:.2,eL:-.2,aRx:-2.2,aRz:.2,eR:-.2,lLx:-.6,kL:1,lRx:-.3,kR:1.2}),slam:Q({...ba,pitch:.85,headX:-.5,aLx:-.7,aLz:.2,eL:-.1,aRx:-.7,aRz:.2,eR:-.1}),reach:Q({bodyY:.86,pitch:.35,aLx:-1.5,aLz:-.15,eL:-.25,aRx:-1.5,aRz:-.15,eR:-.25,...Qn}),lift:Q({bodyY:.92,pitch:-.25,headX:-.4,aLx:-2.95,aLz:.2,eL:-.4,aRx:-2.95,aRz:.2,eR:-.4,...Qn}),toss:Q({bodyY:.84,pitch:.45,aLx:-1.1,aLz:.3,eL:-.1,aRx:-1.1,aRz:.3,eR:-.1,lLx:-.7,kL:.7,lRx:.5,kR:.3}),punchL:Q({bodyY:.86,pitch:.2,twist:-.6,aLx:-1.6,aLz:.55,eL:-.05,aRx:-.9,aRz:.4,eR:-2.1,...Qn}),punchR:Q({bodyY:.86,pitch:.2,twist:.7,aLx:-.9,aLz:.4,eL:-2.1,aRx:-1.6,aRz:.6,eR:-.05,...Qn}),upWind:Q({...ba,bodyY:.68,pitch:.3,twist:.5,aLx:-.9,aLz:.4,eL:-2,aRx:.4,aRz:.3,eR:-1.6}),upper:Q({bodyY:1.05,pitch:-.3,twist:-.4,headX:-.4,aLx:-.6,aLz:.6,eL:-1.4,aRx:-3,aRz:.1,eR:-.2,lLx:-.3,kL:.2,lRx:.4,kR:.4}),sprint:Q({bodyY:.85,pitch:.55,headX:-.45,aLx:-1,aLz:.3,eL:-1.9,aRx:-.8,aRz:.3,eR:-2,lLx:-1,kL:1.1,lRx:.9,kR:.5})},yS={id:"pound",name:"Ground Pound",label:"Pound",cd:4,start(i,t,e,n){i.face(t,4),i.grounded?(n.phase="hop",i.vel.set(i.vel.x*.3,9.5,i.vel.z*.3),i.grounded=!1,i.pos.y+=.02):n.phase="dive",e.sfx("jump")},update(i,t,e,n){if(n.phase==="hop"&&(n.t>.24||i.vel.y<1.5)&&(n.phase="dive"),n.phase==="dive"){let s=i.dir;i.vel.set(s.x*3,-26,s.z*3),n.grav=0}return n.phase==="recover"?n.t-n.rt>.28:n.t>1.6},land(i,t,e){e.phase="recover",e.rt=e.t,e.grav=1,i.vel.set(0,0,0);let n=2.6*(1+i.mods.poundR);t.shock(i,i.pos.x,i.pos.y,i.pos.z,n);for(let s of i.foesNear?i.foesNear():[i.foeRef]){if(!s)continue;let r=yn(i,s);r.d<n&&r.dy>-.6&&r.dy<1.8&&i.hitDirect(s,t,"pound")}},pose(i,t){return t.phase==="hop"?{p:_n.hop,rate:20}:t.phase==="dive"?{p:_n.dive,rate:26}:{p:_n.slam,rate:30}},aiWhen:(i,t,e,n)=>e<2.4&&Math.abs(n)<1.2},vS={id:"grab",name:"Grab",label:"Grab",cd:7,start(i,t,e,n){i.face(t,3),n.phase="reach"},update(i,t,e,n){let s=i.dir;if(n.phase==="reach")xm(i,t,e,n)&&(n.phase="hold");else if(n.phase==="hold")i.vel.set(0,0,0),t&&t.state==="grabbed"&&t.holdAt(i.pos.x+s.x*.45,i.pos.y+1.75,i.pos.z+s.z*.45,i.yaw),n.t-n.ht>.38&&(n.phase="toss",n.ht=n.t,t&&i.hitDirect(t,e,"throw",!0));else{if(n.phase==="toss")return n.t-n.ht>.28;if(n.phase==="miss")return n.t-n.ht>.25}return!1},pose(i,t){return t.phase==="hold"?{p:_n.lift,rate:16}:t.phase==="toss"?{p:_n.toss,rate:30}:{p:_n.reach,rate:28}},aiWhen:(i,t,e)=>e<1.8&&(t.state==="guard"||t.state==="blockstun"||Math.random()<.3)},SS={id:"rage",name:"Rage Rush",label:"Rage",ult:!0,start(i,t,e,n){let s=i.face(t,10);n.phase=s>1.6&&s<10?"run":"flurry",n.n=0,n.ft=0,i.invuln=3,e.onUlt(i,this)},update(i,t,e,n,s){if(n.phase==="run"){let r=yn(i,t);return i.yaw=Math.atan2(r.dx,r.dz),i.vel.set(r.dx/r.d*22,i.vel.y,r.dz/r.d*22),(r.d<1.4||n.t>.4)&&(n.phase="flurry",n.ft=n.t,i.vel.x=i.vel.z=0),!1}if(n.phase==="flurry"){let r=i.dir;if(i.vel.x=r.x*1.6,i.vel.z=r.z*1.6,n.t-n.ft>=n.n*.075+.05){n.n++;let a=yn(i,t);a.d<2.1&&Math.abs(a.dy)<1.6?(i.yaw=Math.atan2(a.dx,a.dz),i.hitDirect(t,e,"rush")):e.sfx("swing",.5),n.n>=7&&(n.phase="upper",n.ut=n.t)}return!1}if(n.phase==="upper"){if(i.vel.x=i.vel.z=0,!n.hitDone&&n.t-n.ut>.13){n.hitDone=!0;let r=yn(i,t);r.d<2.2&&Math.abs(r.dy)<1.8&&i.hitDirect(t,e,"rushEnd")}return n.t-n.ut>.5}return!0},end(i){i.invuln=0},pose(i,t){return t.phase==="run"?{p:_n.sprint,rate:26}:t.phase==="flurry"?{p:t.n%2?_n.punchR:_n.punchL,rate:60}:{p:t.t-t.ut<.13?_n.upWind:_n.upper,rate:40}},aiWhen:(i,t,e)=>e<6},Di={throwWind:Q({bodyY:.9,pitch:.05,twist:-.5,aLx:-1.2,aLz:.4,eL:-1.4,aRx:-2.6,aRz:.5,eR:-1.4,...Qn}),throw:Q({bodyY:.88,pitch:.2,twist:.6,aLx:-.4,aLz:.7,eL:-1,aRx:-1.6,aRz:.15,eR:-.05,...Qn}),crouch:Q({...ba,bodyY:.66,pitch:.45,aLx:.5,aLz:.5,eL:-.4,aRx:-.9,aRz:.5,eR:-.8}),zip:Q({bodyY:.9,pitch:.75,headX:-.5,twist:.5,aLx:1.1,aLz:.5,eL:-.2,aRx:-1.4,aRz:-.8,eR:0,lLx:-1.1,kL:1.3,lRx:.9,kR:.6}),finWind:Q({bodyY:.8,pitch:.2,twist:-.6,aLx:-.6,aLz:.6,eL:-1.2,aRx:-1.4,aRz:1.3,eR:-.4,...Qn}),fin:Q({bodyY:.9,pitch:-.2,twist:.5,headX:-.3,aLx:.3,aLz:.8,eL:-.6,aRx:-2.9,aRz:-.2,eR:0,lLx:-.4,kL:.3,lRx:.4,kR:.3})},bS={id:"kunai",name:"Kunai",label:"Kunai",cd:4,start(i,t,e,n){i.face(t,30),i.grounded||(i.vel.y=Math.max(i.vel.y,2),n.grav=.3),i.vel.x*=.3,i.vel.z*=.3},update(i,t,e,n){if(!n.thrown&&n.t>.08){n.thrown=!0;let s=i.dir,r=i.pos.x+s.x*.5,a=i.pos.y+1.45,o=i.pos.z+s.z*.5,c=r+s.x*20,l=a,h=o+s.z*20;t&&!t.ko&&yn(i,t).d<30&&(c=t.pos.x,l=t.pos.y+1.1,h=t.pos.z);let u=c-r,d=l-a,f=h-o,g=Math.hypot(u,d,f)||1,y=3+(i.mods.kunaiN|0);for(let m=0;m<y;m++){let p=(m-(y-1)/2)*.09,_=Math.cos(p),T=Math.sin(p),S=(u*_+f*T)/g,w=(-u*T+f*_)/g;e.shoot(i,r,a,o,S*30,d/g*30,w*30)}e.sfx("swing",.8)}return n.t>.3},pose(i,t){return{p:t.t<.08?Di.throwWind:Di.throw,rate:40}},aiWhen:(i,t,e)=>e>3.5&&e<16},MS={id:"step",name:"Shadow Step",label:"Step",cd:7,cdMod:"stepCd",start(i,t,e,n){let s=i.world,r=i.pos.clone(),a=new k,o=!1;if(t&&!t.ko){let l=yn(i,t);if(Math.hypot(l.d,l.dy)<10){o=!0;let h=Math.sin(t.yaw),u=Math.cos(t.yaw);a.set(t.pos.x-h*1.3,t.pos.y,t.pos.z-u*1.3)}}if(!o){let l=i.dir;a.copy(i.pos);for(let h=0;h<12;h++)a.x+=l.x*.5,a.z+=l.z*.5,s.resolveXZ(a,i.r,i.h)}s.resolveXZ(a,i.r,i.h);let c=s.groundAt(a.x,a.z,i.r*.6,a.y+.05);a.y<c&&(a.y=c),i.pos.copy(a),i.vel.set(0,0,0),i.grounded=a.y-c<.05,i.grounded||(n.grav=.2),t&&(i.yaw=Math.atan2(t.pos.x-i.pos.x,t.pos.z-i.pos.z)),i.iframes=.25,i.mods.ambush&&(i.ambushT=1.5),e.blink(i,r)},update(i,t,e,n){return n.t>.14},pose(){return{p:Di.crouch,rate:40}},aiWhen:(i,t,e)=>e>2.5&&e<10||e<3&&(t.state==="guard"||t.state==="blockstun")},TS={id:"cuts",name:"Thousand Cuts",label:"Cuts",ult:!0,start(i,t,e,n){let s=t?yn(i,t):null;n.ok=s&&Math.hypot(s.d,s.dy)<14&&t.hittable(),n.n=0,n.zt=0,n.phase=n.ok?"zip":"done",i.invuln=3,n.grav=0,n.ghost=!0,n.trail=!0,e.onUlt(i,this),n.ok&&this.newZip(i,t,n)},newZip(i,t,e){let n=Math.random()*ki,s=t.pos.y+.2+Math.random()*.9;e.ax=t.pos.x+Math.cos(n)*2.7,e.az=t.pos.z+Math.sin(n)*2.7,e.ay=s,e.bx=t.pos.x-Math.cos(n)*2.7,e.bz=t.pos.z-Math.sin(n)*2.7,e.by=s+(Math.random()-.5)*.6,e.zt=e.t,e.hit=!1,i.pos.set(e.ax,e.ay,e.az),i.grounded=!1,i.yaw=Math.atan2(e.bx-e.ax,e.bz-e.az)},update(i,t,e,n){if(n.phase==="done")return n.t>.2;if(n.phase==="zip"){let s=Re((n.t-n.zt)/.1,0,1);if(i.pos.set(n.ax+(n.bx-n.ax)*s,n.ay+(n.by-n.ay)*s,n.az+(n.bz-n.az)*s),i.vel.set((n.bx-n.ax)/.1,0,(n.bz-n.az)/.1),!n.hit&&s>.45&&(n.hit=!0,i.hitDirect(t,e,"cut")),s>=1)if(n.n++,n.n>=5){n.phase="final",n.ft=n.t;let r=t.pos.x-i.pos.x,a=t.pos.z-i.pos.z,o=gm(r,a);i.pos.set(t.pos.x-r/o*1.2,t.pos.y,t.pos.z-a/o*1.2),i.world.resolveXZ(i.pos,i.r,i.h),i.yaw=Math.atan2(t.pos.x-i.pos.x,t.pos.z-i.pos.z),i.vel.set(0,0,0),n.ghost=!1}else this.newZip(i,t,n);return!1}return n.phase==="final"&&(i.vel.set(0,0,0),!n.fin&&n.t-n.ft>.16&&(n.fin=!0,i.hitDirect(t,e,"cutEnd")),n.t-n.ft>.5)},end(i,t){i.invuln=0,t.phase!=="done"&&i.vel.set(0,0,0)},pose(i,t){return t.phase==="zip"?{p:Di.zip,rate:50}:t.phase==="final"?{p:t.t-t.ft<.16?Di.finWind:Di.fin,rate:40}:{p:Di.crouch,rate:30}},aiWhen:(i,t,e)=>e<11},Tu={pL:Q({bodyY:.86,pitch:.2,twist:-.6,aLx:-1.6,aLz:.55,eL:-.05,aRx:-.9,aRz:.4,eR:-2.1,...Qn}),pR:Q({bodyY:.86,pitch:.2,twist:.7,aLx:-.9,aLz:.4,eL:-2.1,aRx:-1.6,aRz:.6,eR:-.05,...Qn}),kF:Q({bodyY:.94,pitch:-.25,aLx:-1,aLz:.45,eL:-1.8,aRx:-.4,aRz:.55,eR:-1.5,lLx:.15,lLz:.1,kL:.3,lRx:-1.5,lRz:.05,kR:.05}),kH:Q({bodyY:.94,pitch:-.2,roll:.3,aLx:-.5,aLz:.9,eL:-1.2,aRx:-.9,aRz:.4,eR:-1.9,lLx:-1.2,lLz:.9,kL:.3,lRx:.2,lRz:.1,kR:.4}),finWind:Q({...ba,bodyY:.7,pitch:.3,aLx:-1.1,aLz:.4,eL:-1.8,aRx:-.6,aRz:.4,eR:-2}),fin:Q({bodyY:1.15,roll:-.45,spin:Math.PI/2,headX:.1,aLx:-.3,aLz:1.1,eL:-.9,aRx:.5,aRz:.8,eR:-.6,lLx:-1.4,lLz:.15,kL:2,lRx:-.1,lRz:1.5,kR:.02})},Eu=["pL","pR","kF","pL","kH","pR","kF","kH"],ES={id:"strikes",name:"Thousand Strikes",label:"Strikes",ult:!0,start(i,t,e,n){let s=t?yn(i,t):null;if(n.ok=s&&Math.hypot(s.d,s.dy)<14&&t.hittable(),n.n=0,n.phase=n.ok?"in":"done",i.invuln=3,n.grav=0,e.onUlt(i,this),!n.ok)return;let r=i.pos.clone(),a=Math.max(.001,s.d);i.pos.set(t.pos.x-s.dx/a*1.1,t.pos.y,t.pos.z-s.dz/a*1.1),i.world.resolveXZ(i.pos,i.r,i.h),i.yaw=Math.atan2(t.pos.x-i.pos.x,t.pos.z-i.pos.z),i.vel.set(0,0,0),i.grounded=i.pos.y<.05,e.blink(i,r),n.next=.08},update(i,t,e,n){if(n.phase==="done")return n.t>.2;let s=yn(i,t);if(s.d>1.3||Math.abs(s.dy)>.3){let r=Math.max(.001,s.d);i.pos.set(t.pos.x-s.dx/r*1.1,t.pos.y,t.pos.z-s.dz/r*1.1),i.world.resolveXZ(i.pos,i.r,i.h)}return i.yaw=Math.atan2(t.pos.x-i.pos.x,t.pos.z-i.pos.z),i.vel.set(0,0,0),n.phase==="in"&&n.t>=n.next?(i.hitDirect(t,e,"strike"),n.n++,n.next=n.t+.06,n.n>=Eu.length&&(n.phase="wind",n.ft=n.t),!1):(n.phase==="wind"&&n.t-n.ft>.12&&(n.phase="fin",i.hitDirect(t,e,"strikeEnd")),n.phase==="fin"?(n.grav=1,n.t-n.ft>.42):n.t>2)},end(i){i.invuln=0},pose(i,t){return t.phase==="in"?{p:Tu[Eu[Math.max(0,t.n-1)%Eu.length]],rate:60}:t.phase==="wind"?{p:Tu.finWind,rate:40}:t.phase==="fin"?{p:Tu.fin,rate:45}:{p:Di.crouch,rate:30}},aiWhen:(i,t,e)=>e<11},dr={bash:Q({bodyY:.84,pitch:.45,headX:-.35,twist:-.4,aLx:-1.55,aLz:-.25,eL:-.35,aRx:.5,aRz:.4,eR:-.6,lLx:-1,kL:1,lRx:.8,kR:.4}),whirl:Q({bodyY:.86,pitch:.05,aLx:-1.5,aLz:1.25,eL:-.3,aRx:-1.5,aRz:1.3,eR:-.02,...Qn}),leap:Q({bodyY:1,pitch:-.25,headX:-.3,aLx:-2.9,aLz:.1,eL:-.3,aRx:-2.95,aRz:.05,eR:-.2,lLx:-1.3,kL:1.8,lRx:-.3,kR:1.2}),smash:Q({...ba,bodyY:.62,pitch:.7,headX:-.4,aLx:-.7,aLz:.3,eL:-.3,aRx:-.6,aRz:.05,eR:-.02})},RS={id:"bash",name:"Shield Bash",label:"Bash",cd:4,start(i,t,e,n){i.face(t,9),n.phase="charge",e.sfx("dash")},update(i,t,e,n){let s=i.dir;return n.phase==="charge"?(i.vel.x=s.x*18,i.vel.z=s.z*18,t&&i.strikeSphere(t,e,"bash",1,1.15,.85)&&(n.phase="recover",n.rt=n.t,i.vel.x*=.15,i.vel.z*=.15),n.phase==="charge"&&n.t>.32&&(n.phase="recover",n.rt=n.t),!1):(i.friction(1/60,10),n.t-n.rt>.28)},pose(){return{p:dr.bash,rate:30}},aiWhen:(i,t,e)=>e>2&&e<8||(t.state==="guard"||t.state==="blockstun")&&e<3},wS={id:"whirl",name:"Whirlwind",label:"Spin",cd:7,start(i,t,e,n){i.armor=!0,n.next=.1,n.hits=0,n.trail=!0,e.sfx("swing",1)},update(i,t,e,n){if(i.vel.x=i.move.x*4,i.vel.z=i.move.z*4,n.t>=n.next&&t){let r=n.t>=.86;n.next+=.18;let a=yn(i,t);a.d<(r?2.2:2.1)&&a.dy>-.8&&a.dy<1.8?i.hitDirect(t,e,r?"whirlEnd":"whirl"):e.sfx("swing",.7),r&&(n.next=99)}return n.t>1},end(i){i.armor=!1},pose(i,t){return{p:dr.whirl,rate:30,spin:t.t*17}},aiWhen:(i,t,e)=>e<2.3},AS={id:"judgment",name:"Judgment",label:"Judge",ult:!0,start(i,t,e,n){i.invuln=3;let s=i.pos.x+i.dir.x*6,r=i.pos.z+i.dir.z*6;if(t&&!t.ko){let c=yn(i,t);c.d<14&&(s=t.pos.x,r=t.pos.z,i.yaw=Math.atan2(c.dx,c.dz))}let a=15,o=.85;i.vel.set((s-i.pos.x)/o*.5,a,(r-i.pos.z)/o*.5),i.grounded=!1,i.pos.y+=.02,n.phase="leap",e.onUlt(i,this),e.sfx("jump2")},update(i,t,e,n){if(n.phase==="leap"&&i.vel.y<0&&(n.phase="hang",n.ht=n.t,n.grav=0,i.vel.set(0,0,0)),n.phase==="hang"&&(i.vel.set(0,0,0),t&&(i.yaw=Math.atan2(t.pos.x-i.pos.x,t.pos.z-i.pos.z)),n.t-n.ht>.16&&(n.phase="slam",n.trail=!0)),n.phase==="slam"){let s=0,r=0;t&&!t.ko&&(s=Re((t.pos.x-i.pos.x)*3,-10,10),r=Re((t.pos.z-i.pos.z)*3,-10,10)),i.vel.set(s,-32,r)}return n.phase==="recover"?n.t-n.rt>.45:n.t>2.5},land(i,t,e){if(e.phase==="leap")return;e.phase="recover",e.rt=e.t,e.grav=1,e.trail=!1,i.vel.set(0,0,0);let n=4.5*(1+i.mods.judgR);t.shock(i,i.pos.x,i.pos.y,i.pos.z,n,!0);for(let s of i.foesNear?i.foesNear():[i.foeRef]){if(!s)continue;let r=yn(i,s);r.d<n&&r.dy>-1&&r.dy<2.5&&i.hitDirect(s,t,"judgment")}},end(i){i.invuln=0},pose(i,t){return t.phase==="leap"||t.phase==="hang"?{p:dr.leap,rate:18}:t.phase==="slam"?{p:dr.smash,rate:26}:{p:dr.smash,rate:20}},aiWhen:(i,t,e)=>e<12},fr={shoulder:Q({bodyY:.82,pitch:.6,twist:-.7,headX:-.5,aLx:-.6,aLz:-.2,eL:-2.2,aRx:.3,aRz:.3,eR:-1.2,lLx:-1.1,kL:1.2,lRx:.9,kR:.5}),arch:Q({bodyY:.9,pitch:-1.1,headX:-.6,aLx:-2.9,aLz:.2,eL:-.3,aRx:-2.9,aRz:.2,eR:-.3,lLx:.3,kL:.9,lRx:.3,kR:.9}),hookThrow:Q({bodyY:.9,pitch:.05,twist:-.3,aLx:-.8,aLz:.4,eL:-1.5,aRx:-2.2,aRz:.1,eR:-.05,...Qn}),hookZip:Q({bodyY:.95,pitch:-.2,headX:-.2,aRx:-2.6,aRz:.1,eR:-.05,aLx:.4,aLz:.5,eL:-.6,lLx:-.9,kL:1.4,lRx:-.2,kR:.9}),lance:Q({bodyY:.84,pitch:.45,headX:-.35,twist:.5,aLx:-1.4,aLz:-.2,eL:-1.5,aRx:-1.55,aRz:.05,eR:-.02,lLx:-1,kL:1,lRx:.8,kR:.4}),cry:Q({bodyY:.9,pitch:-.2,headX:-.5,aLx:-2.6,aLz:.6,eL:-.3,aRx:-2.8,aRz:.4,eR:-.2,lLx:-.5,lLz:.2,kL:.5,lRx:.4,lRz:.2,kR:.4})};function _m(i,t,e,n,s,r,a,o){let c=i.dir;if(n.phase==="run"){if(i.vel.x=c.x*r,i.vel.z=c.z*r,n.t>.04){for(let l of i.foesNear?i.foesNear():[t])if(l&&i.strikeSphere(l,e,s,o,1.2,.85)){n.phase="recover",n.rt=n.t,i.vel.x*=.12,i.vel.z*=.12;break}}return n.phase==="run"&&n.t>a&&(n.phase="recover",n.rt=n.t),!1}return i.friction(1/60,10),n.t-n.rt>.3}var CS={id:"charge",name:"Shoulder Charge",label:"Charge",cd:6,start(i,t,e,n){i.face(t,10),n.phase="run",i.armor=!0,e.sfx("dash")},update(i,t,e,n){return _m(i,t,e,n,"shoulder",20,.45,.95)},end(i){i.armor=!1},pose(i,t){return{p:t.phase==="run"?fr.shoulder:_n.toss,rate:30}},aiWhen:(i,t,e)=>e>2.5&&e<9},LS={id:"suplex",name:"Suplex",label:"Suplex",cd:8,start(i,t,e,n){i.face(t,3),n.phase="reach"},update(i,t,e,n){let s=i.dir;if(n.phase==="reach")xm(i,t,e,n)&&(n.phase="lift");else if(n.phase==="lift")i.vel.set(0,0,0),t&&t.state==="grabbed"&&t.holdAt(i.pos.x+s.x*.15,i.pos.y+2.25,i.pos.z+s.z*.15,i.yaw),n.t-n.ht>.32&&(n.phase="slam",n.ht=n.t,t&&(t.holdAt(i.pos.x-s.x*.9,i.pos.y+1.2,i.pos.z-s.z*.9,i.yaw),i.hitDirect(t,e,"suplexSlam",!0)),e.shock(i,i.pos.x-s.x*1.1,i.pos.y,i.pos.z-s.z*1.1,1.6));else{if(n.phase==="slam")return n.t-n.ht>.4;if(n.phase==="miss")return n.t-n.ht>.25}return!1},pose(i,t){return t.phase==="lift"?{p:_n.lift,rate:16}:t.phase==="slam"?{p:fr.arch,rate:26}:{p:_n.reach,rate:28}},aiWhen:(i,t,e)=>e<1.8&&(t.state==="guard"||t.state==="blockstun"||Math.random()<.3)},PS={id:"smoke",name:"Smoke Bomb",label:"Smoke",cd:9,start(i,t,e,n){i.hidden=1.8,i.iframes=.45,i.mods.ambush&&(i.ambushT=2.2);let s=i.dir;i.vel.set(-s.x*7,i.grounded?0:Math.max(i.vel.y,2),-s.z*7),e.smoke(i)},update(i,t,e,n){return i.friction(1/60,8),n.t>.22},pose(){return{p:Di.crouch,rate:40}},aiWhen:(i,t,e)=>e<3&&(t.state==="attack"||t.state==="skill")||i.hp<i.maxHp*.35&&e<6};function IS(i){let t=i.world;if(!t)return null;let e=i.move.x,n=i.move.z,s=Math.hypot(e,n);if(s<.2){let h=i.dir;e=h.x,n=h.z,s=1}e/=s,n/=s;let r=i.pos.x,a=i.pos.y+1.2,o=i.pos.z,c=null,l=1/0;for(let h of t.boxes){if(h.maxY<i.pos.y+.4)continue;let u=Re(r+e*4,h.minX+.35,h.maxX-.35),d=Re(o+n*4,h.minZ+.35,h.maxZ-.35),f=u-r,g=d-o,y=Math.hypot(f,g)||.001,m=Math.hypot(y,h.maxY-a);if(m>17)continue;let p=(f*e+g*n)/y;if(p<.35&&y>1.5)continue;let _=m*(2-p);_<l&&(l=_,c={x:u,y:h.maxY,z:d,top:!0})}if(!c){let h=t.half-.6,u=1/0;e>.01&&(u=Math.min(u,(h-r)/e)),e<-.01&&(u=Math.min(u,(-h-r)/e)),n>.01&&(u=Math.min(u,(h-o)/n)),n<-.01&&(u=Math.min(u,(-h-o)/n)),u>1.5&&u<16&&(c={x:r+e*u,y:Math.min(5.2,i.pos.y+3.5),z:o+n*u,top:!1})}return c}var kS={id:"grapple",name:"Grappling Hook",label:"Hook",cd:5,start(i,t,e,n){n.grav=.3,i.vel.x*=.3,i.vel.z*=.3;let s=null,r=1/0;for(let o of i.foesNear?i.foesNear():[t]){if(!o||!o.hittable())continue;let c=yn(i,o),l=i.dir,h=(c.dx*l.x+c.dz*l.z)/c.d,u=Math.hypot(c.d,c.dy);u<13&&c.d>2&&(h>.3||c.d<8)&&u<r&&(r=u,s=o)}if(s){n.phase="pull",n.target=s,i.yaw=Math.atan2(s.pos.x-i.pos.x,s.pos.z-i.pos.z),i.ropeTo=s.chest(new k),e.sfx("kunai");return}let a=IS(i);if(!a){n.phase="miss";let o=i.abil.indexOf(this);o>=0&&o<2&&(i.cd[o]=Math.min(i.cd[o],.8));return}n.phase="shoot",n.a=a,n.sx=i.pos.x,n.sy=i.pos.y,n.sz=i.pos.z,n.ty=a.top?a.y+.15:a.y,n.dur=Re(Math.hypot(a.x-n.sx,n.ty-n.sy,a.z-n.sz)/26,.18,.7),i.yaw=Math.atan2(a.x-i.pos.x,a.z-i.pos.z),i.ropeTo=new k(a.x,a.y,a.z),e.sfx("kunai")},update(i,t,e,n){if(n.phase==="miss")return i.ropeTo=null,n.t>.15;if(n.phase==="pull"){let o=n.target;return o&&o.chest(i.ropeTo),!n.hit&&n.t>.1&&(n.hit=!0,o&&i.hitDirect(o,e,"hookPull")),n.t>.32?(i.ropeTo=null,!0):!1}if(n.phase==="shoot")return n.t>.08&&(n.phase="zip",n.zt=n.t,n.noPhys=!0,n.ghost=!0,i.grounded=!1,e.sfx("chase")),!1;let s=Re((n.t-n.zt)/n.dur,0,1),r=s*s*(3-2*s),a=n.a;return i.pos.set(n.sx+(a.x-n.sx)*r,n.sy+(n.ty-n.sy)*r+Math.sin(Math.PI*s)*.9,n.sz+(a.z-n.sz)*r),i.vel.set((a.x-n.sx)/n.dur,0,(a.z-n.sz)/n.dur),s>=1?(i.ropeTo=null,n.noPhys=!1,n.ghost=!1,a.top?(i.pos.set(a.x,a.y,a.z),i.vel.set(0,0,0),i.grounded=!0,i.resetAir()):(i.vel.set(0,5,0),i.wallT=.2),!0):!1},end(i){i.ropeTo=null},pose(i,t){return{p:t.phase==="zip"?fr.hookZip:fr.hookThrow,rate:32}},aiWhen:(i,t,e)=>e>4&&e<12},DS={id:"lance",name:"Lance Charge",label:"Lance",cd:8,start(i,t,e,n){i.face(t,14),n.phase="run",i.armor=!0,n.trail=!0,e.sfx("dash")},update(i,t,e,n){return _m(i,t,e,n,"lance",21,.6,1.4)},end(i){i.armor=!1},pose(i,t){return{p:t.phase==="run"?fr.lance:dr.bash,rate:30}},aiWhen:(i,t,e)=>e>3&&e<12},NS={id:"cry",name:"War Cry",label:"Cry",cd:12,start(i,t,e,n){i.buffT=5,i.vel.x*=.2,i.vel.z*=.2,e.cry(i)},update(i,t,e,n){return n.t>.45},pose(){return{p:fr.cry,rate:26}},aiWhen:(i,t,e)=>e<7&&i.buffT<=0},mi={pound:yS,grab:vS,rage:SS,kunai:bS,step:MS,cuts:TS,strikes:ES,bash:RS,whirl:wS,judgment:AS,charge:CS,suplex:LS,smoke:PS,grapple:kS,lance:DS,cry:NS},il=class{constructor(t,e){this.world=e;let n=new Qr(.055,.42,6);n.rotateX(Math.PI/2);let s=new Ve({color:1382175});this.list=Array.from({length:24},()=>{let r=new Qt(n,s);return r.visible=!1,t.add(r),{m:r,v:new k,life:0,owner:null,target:null,live:!1}}),this.i=0,this.tmp=new k}spawn(t,e,n,s,r,a,o,c,l){let h=this.list[this.i];this.i=(this.i+1)%this.list.length,h.m.position.set(n,s,r),h.v.set(a,o,c),h.life=1.2,h.owner=t,h.target=e,h.live=l,h.dodged=!1,h.m.visible=!0,h.m.lookAt(this.tmp.set(n+a,s+o,r+c))}update(t,e){if(t<=0)return;let n=this.world,s=Bn.kunai;for(let r of this.list){if(r.life<=0)continue;r.life-=t;let a=r.m.position;a.addScaledVector(r.v,t);let o=n.half-.1,c=r.life<=0||a.y<.05||Math.abs(a.x)>o||Math.abs(a.z)>o;if(!c){for(let h of n.boxes)if(a.x>h.minX&&a.x<h.maxX&&a.z>h.minZ&&a.z<h.maxZ&&a.y<h.maxY){c=!0;break}}let l=r.target;!c&&r.live&&l&&l.hittable()&&l.hurtDist(a.x,a.y,a.z)<s.r+.42&&(l.iframes>0?r.dodged||(r.dodged=!0,e.onDodge?.(l,r.owner)):(e.onHit(r.owner,l,s,a.x,a.y,a.z),c=!0)),c&&(r.life=0,r.m.visible=!1)}}clear(){for(let t of this.list)t.life=0,t.m.visible=!1}};var ke={brawler:{id:"brawler",name:"Brawler",blurb:"Fists, kicks and throws. Tough and straightforward.",hp:110,speed:1,jump:1,airDashes:1,wallClimbs:1,chip:1,parry:.16,moves:{ground:"jab",air:["airKick","airKick","airSlam"],dash:"dashKick"},abilities:["pound","grab","rage"],gear:"fists",idle:"guard",stats:{Health:.75,Speed:.65,Power:.7,Range:.4}},ninja:{id:"ninja",name:"Ninja",blurb:"Fast and fragile, with kunai and teleports.",hp:85,speed:1.15,jump:1.05,airDashes:2,wallClimbs:2,chip:1,parry:.16,weapon:"karate",weapons:{karate:{name:"Karate",level:1,blurb:"Quick chops and kicks in long 5-hit chains, kunai and teleports. Fragile.",moves:{ground:"kar1",air:["kaAir","kaAir","kaAir","kaAxe"],dash:"kaDash"},abilities:["kunai","step","strikes"],gear:"karate",idle:"karate",stats:{Health:.45,Speed:1,Power:.5,Range:.45}},katana:{name:"Katana",level:1,blurb:"Fast katana combos with extra reach, kunai and teleports. Fragile.",moves:{ground:"nslash1",air:["nAir1","nAir1","nAirSlam"],dash:"nDash"},abilities:["kunai","step","cuts"],gear:"katana",idle:"blade",stats:{Health:.45,Speed:1,Power:.55,Range:.75}}}},knight:{id:"knight",name:"Knight",blurb:"Sword and shield. Slow, heavy hits and the best guard.",hp:125,speed:.9,jump:.9,airDashes:1,wallClimbs:1,chip:0,parry:.22,moves:{ground:"kslash1",air:["kAir1","kAir1","kAirSlam"],dash:"kDash"},abilities:["bash","whirl","judgment"],gear:"sword",idle:"knight",stats:{Health:1,Speed:.45,Power:1,Range:.85}}},Hn=Object.keys(ke),pr=i=>Object.keys(ke[i]&&ke[i].weapons||{});function ti(i,t){let e=ke[i]||ke.brawler;if(!e.weapons)return{...e,weapon:null,weaponName:null,key:e.id};let n=e.weapons[t]?t:e.weapon,s=e.weapons[n];return{...e,...s,id:e.id,name:e.name,weapon:n,weaponName:s.name,key:`${e.id}:${n}`}}var ym=i=>i.abilities.map(t=>mi[t]);var sl={dmg:0,hp:0,def:0,spd:0,cdr:0,ult:0,parry:0,dodge:0,airDash:0,climbs:0,poundR:0,grabR:0,throwDmg:0,stepCd:0,kunaiN:0,judgR:0,regen:0,heavyArmor:0,counter:0,ambush:0,execute:0,momentum:0,chargeArmor:0},US={dmg:.25,hp:.25,def:.2,spd:.15,cdr:.3,ult:.5,parry:.08,dodge:.08,stepCd:.4},OS=.006,FS=.006,vn=i=>`${Math.round(i*100)}%`,Ni={brawler:[{id:"power",name:"Power",nodes:[{id:"b_heavy",name:"Heavy Hands",tier:1,max:3,kind:"stat",mods:{dmg:.04},desc:i=>`+${vn(.04*i)} damage`},{id:"b_quake",name:"Shockwave",tier:2,max:1,kind:"upg",mods:{poundR:.4},desc:()=>"Ground Pound blasts 40% wider"},{id:"b_fuel",name:"Rage Fuel",tier:3,max:3,kind:"stat",mods:{ult:.12},desc:i=>`Ultimate charges ${vn(.12*i)} faster`},{id:"b_charge",name:"Shoulder Charge",tier:4,max:1,kind:"active",ability:"charge",desc:()=>"New skill: barrel forward shoulder-first, shrugging off light hits, and launch whoever you hit"}]},{id:"iron",name:"Iron",nodes:[{id:"b_skin",name:"Thick Skin",tier:1,max:3,kind:"stat",mods:{hp:.05},desc:i=>`+${vn(.05*i)} health`},{id:"b_unstop",name:"Unstoppable",tier:2,max:1,kind:"mech",mods:{heavyArmor:1},desc:()=>"Light hits can't interrupt your launching attacks"},{id:"b_hard",name:"Hardened",tier:3,max:3,kind:"stat",mods:{def:.04},desc:i=>`Take ${vn(.04*i)} less damage`},{id:"b_wind",name:"Second Wind",tier:4,max:1,kind:"mech",mods:{regen:2.5},desc:()=>"Slowly recover health while guarding"}]},{id:"grap",name:"Grappler",nodes:[{id:"b_arms",name:"Long Arms",tier:1,max:3,kind:"stat",mods:{grabR:.15},desc:i=>`Grabs reach ${(.15*i).toFixed(2)} further`},{id:"b_slam",name:"Body Slam",tier:2,max:1,kind:"upg",mods:{throwDmg:.35},desc:()=>"Throws do 35% more damage"},{id:"b_grip",name:"Iron Grip",tier:3,max:2,kind:"stat",mods:{cdr:.06},desc:i=>`Skills recharge ${vn(.06*i)} faster`},{id:"b_suplex",name:"Suplex",tier:4,max:1,kind:"active",ability:"suplex",desc:()=>"New skill: grab them (beats guard), lift and slam them down so they bounce"}]}],ninja:[{id:"shadow",name:"Shadow",nodes:[{id:"n_quick",name:"Quick Shadows",tier:1,max:3,kind:"stat",mods:{stepCd:.1},desc:i=>`Shadow Step recharges ${vn(.1*i)} faster`},{id:"n_ghost",name:"Ghost Dodge",tier:2,max:1,kind:"mech",mods:{dodge:.06},desc:()=>"Dash dodges last longer"},{id:"n_ambush",name:"Ambush",tier:3,max:1,kind:"mech",mods:{ambush:1},desc:()=>"Your first hit after Shadow Step or Smoke Bomb does +40% damage"},{id:"n_smoke",name:"Smoke Bomb",tier:4,max:1,kind:"active",ability:"smoke",desc:()=>"New skill: vanish in smoke, dodge everything for a moment, and make Red lose track of you"}]},{id:"wind",name:"Wind",nodes:[{id:"n_feet",name:"Swift Feet",tier:1,max:3,kind:"stat",mods:{spd:.04},desc:i=>`+${vn(.04*i)} run speed`},{id:"n_dash3",name:"Third Dash",tier:2,max:1,kind:"mech",mods:{airDash:1},desc:()=>"One more air dash per jump"},{id:"n_walls",name:"Wall Runner",tier:3,max:2,kind:"stat",mods:{climbs:1},desc:i=>`+${i} wall run${i>1?"s":""} per jump`},{id:"n_hook",name:"Grappling Hook",tier:4,max:1,kind:"active",ability:"grapple",desc:()=>"New skill: zip to a ledge or wall you face, or yank a nearby enemy to you"}]},{id:"strike",name:"Strike",nodes:[{id:"n_sharp",name:"Sharp Strikes",tier:1,max:3,kind:"stat",mods:{dmg:.04},desc:i=>`+${vn(.04*i)} damage`},{id:"n_fan",name:"Kunai Fan",tier:2,max:1,kind:"upg",mods:{kunaiN:2},desc:()=>"Throw 5 kunai instead of 3"},{id:"n_focus",name:"Focus",tier:3,max:3,kind:"stat",mods:{ult:.12},desc:i=>`Ultimate charges ${vn(.12*i)} faster`},{id:"n_exec",name:"Execute",tier:4,max:1,kind:"mech",mods:{execute:1},desc:()=>"+25% damage to enemies under 30% health"}]}],knight:[{id:"bulwark",name:"Bulwark",nodes:[{id:"k_steady",name:"Steady Guard",tier:1,max:3,kind:"stat",mods:{parry:.025},desc:i=>`Parry window +${Math.round(25*i)} ms`},{id:"k_riposte",name:"Riposte",tier:2,max:1,kind:"mech",mods:{counter:1},desc:()=>"After a parry, strike back automatically"},{id:"k_plate",name:"Plate Armor",tier:3,max:3,kind:"stat",mods:{def:.04},desc:i=>`Take ${vn(.04*i)} less damage`},{id:"k_cry",name:"War Cry",tier:4,max:1,kind:"active",ability:"cry",desc:()=>"New skill: a battle shout. For 5 seconds, +25% damage and light hits can't interrupt you"}]},{id:"crusader",name:"Crusader",nodes:[{id:"k_blade",name:"Heavy Blade",tier:1,max:3,kind:"stat",mods:{dmg:.04},desc:i=>`+${vn(.04*i)} damage`},{id:"k_wrath",name:"Holy Wrath",tier:2,max:1,kind:"upg",mods:{judgR:.35},desc:()=>"Judgment's shockwave is 35% wider"},{id:"k_zeal",name:"Zeal",tier:3,max:3,kind:"stat",mods:{ult:.12},desc:i=>`Ultimate charges ${vn(.12*i)} faster`},{id:"k_moment",name:"Momentum",tier:4,max:1,kind:"mech",mods:{momentum:1},desc:()=>"Each hit in a combo does 4% more damage, up to +20%"}]},{id:"vanguard",name:"Vanguard",nodes:[{id:"k_march",name:"Forced March",tier:1,max:3,kind:"stat",mods:{spd:.04},desc:i=>`+${vn(.04*i)} run speed`},{id:"k_charger",name:"Charger",tier:2,max:1,kind:"mech",mods:{chargeArmor:1},desc:()=>"Light hits can't interrupt your dash attack, Shield Bash or Lance Charge"},{id:"k_endure",name:"Endurance",tier:3,max:3,kind:"stat",mods:{hp:.05},desc:i=>`+${vn(.05*i)} health`},{id:"k_lance",name:"Lance Charge",tier:4,max:1,kind:"active",ability:"lance",desc:()=>"New skill: a long charge, sword first, that breaks guard and launches"}]}]},Ma={};for(let[i,t]of Object.entries(Ni))for(let e of t)for(let n of e.nodes)Ma[n.id]={node:n,branch:e,cls:i};var wu=i=>Ma[i],Ru=i=>80+50*(i-1);function Au(i){let t=1,e=Math.max(0,i|0);for(;t<20&&e>=Ru(t);)e-=Ru(t),t++;return{level:t,into:e,need:t<20?Ru(t):0}}var rl=i=>Object.values(i).reduce((t,e)=>t+(e|0),0),vm=(i,t,e,n)=>Ni[i].find(r=>r.id===t).nodes.filter(r=>r.tier<e).reduce((r,a)=>r+(n[a.id]|0),0);function Ts(i,t,e,n){let s=Ma[t];if(!s||s.cls!==i)return{ok:!1,why:"Not part of this class"};let r=e[t]|0,a=s.node,o=n-rl(e),c=a.tier-1,h=vm(i,s.branch.id,a.tier,e)>=c,u=h&&r<a.max&&o>0,d="";r>=a.max?d="Maxed":h?o<=0&&(d="No points left. Level up to earn more"):d=`Needs ${c} point${c>1?"s":""} in earlier ${s.branch.name} skills`;let f=r>0;if(f){let g={...e,[t]:r-1};for(let y of s.branch.nodes)if((g[y.id]|0)>0&&y.tier>a.tier&&vm(i,s.branch.id,y.tier,g)<y.tier-1){f=!1;break}}return{ok:!0,rank:r,max:a.max,unlocked:h,canBuy:u,canRefund:f,why:d,left:o}}function Cu(i,t,e,n){let s=Ts(i,t,e,n);return s.canBuy?{...e,[t]:s.rank+1}:e}function Sm(i,t,e,n){let s=Ts(i,t,e,n);if(!s.canRefund)return e;let r={...e,[t]:s.rank-1};return r[t]||delete r[t],r}function mr(i,t,e){let n={};if(!Ni[i]||!t||typeof t!="object")return n;let s=[];for(let a of Ni[i])for(let o of a.nodes){let c=Math.min(o.max,Math.max(0,Math.floor(+t[o.id]||0)));for(let l=0;l<c;l++)s.push(o)}s.sort((a,o)=>a.tier-o.tier);let r=!0;for(;r;){r=!1;for(let a=0;a<s.length;a++){let o=s[a];if(!o)continue;Ts(i,o.id,n,e).canBuy&&(n[o.id]=(n[o.id]|0)+1,s[a]=null,r=!0)}}return n}function bm(i,t,e){let n=[i[0],i[1]];for(let s of Ni[t]||[])for(let r of s.nodes)r.kind==="active"&&(e[r.id]|0)>0&&n.push(r.ability);return n}function ns(i,t,{level:e=1,nodes:n={},eq:s=null,fair:r=!1}={}){let a={...sl},o=Math.min(20,Math.max(1,e|0)),c=mr(i,n,o);if(!r){a.dmg+=OS*(o-1),a.hp+=FS*(o-1);for(let[f,g]of Object.entries(c)){let y=Ma[f].node;if(y.mods)for(let[m,p]of Object.entries(y.mods))a[m]+=p*g}for(let[f,g]of Object.entries(US))a[f]=Math.min(g,a[f])}let l=t.abilities.slice(0,2),h=bm(l,i,c),u=l[0],d=l[1];return Array.isArray(s)&&s.length===2&&h.includes(s[0])&&h.includes(s[1])&&s[0]!==s[1]&&([u,d]=s),{level:o,nodes:c,mods:a,abilities:[u,d,t.abilities[2]],avail:h,fair:!!r}}function Mm(i,t){let e={},n=Ni[i].flatMap(r=>r.nodes),s=Ni[i][Math.random()*3|0].id;for(let r=0;r<200&&rl(e)<t;r++){let a=n.filter(l=>Ts(i,l.id,e,t).canBuy);if(!a.length)break;let o=a.filter(l=>Ma[l.id].branch.id===s),c=o.length&&Math.random()<.65?o:a;e=Cu(i,c[Math.random()*c.length|0].id,e,t)}return e}var we={maxSpeed:8.5,accelGround:70,accelAir:42,jump:12.5,doubleJump:11.5,wallJumpUp:12.5,wallJumpOut:8,wallClimb:9.5,wallSlide:3.2,gravity:34,fallMult:1.3,maxFall:30,dashSpeed:24,dashTime:.16,dashCooldown:.42,dodgeTime:.15,guardSpeed:3.2,chaseSpeed:34,chaseWindow:.75},zS=["s1","s2","ult"],Tm={},Cn=(i,t)=>Tm[i]||(Tm[i]=t()),gr=.03,Iu=new Ve({color:1382175,side:qe}),Lu=new Un({color:14672874}),Ta=new Un({color:2764086}),BS=new Un({color:15854816});function HS(){let i=document.createElement("canvas");i.width=i.height=64;let t=i.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);return e.addColorStop(0,"rgba(20,22,30,1)"),e.addColorStop(.6,"rgba(20,22,30,0.55)"),e.addColorStop(1,"rgba(20,22,30,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),new xs(i)}var Pu=null;function is(i,t,e,n,s){let r=new je;return r.add(new Qt(Cn(e,n),Iu),new Qt(Cn(i,t),s)),r}var Ra=class{constructor(t,{color:e,accent:n,cls:s}){this.pos=new k,this.vel=new k,this.yaw=0,this.r=.4,this.h=2,this.maxHp=100,this.hp=100,this.ko=!1,this.grounded=!0,this.coyote=0,this.airJumps=1,this.airDashes=1,this.airAtks=0,this.state="move",this.st=0,this.buf={jump:0,attack:0,dash:0,s1:0,s2:0,ult:0},this.jumpHeld=!1,this.jumpCut=!0,this.move={x:0,z:0},this.guardHeld=!1,this.guardT=9,this.blockstun=0,this.dashCd=0,this.jumpT=9,this.iframes=0,this.invuln=0,this.armor=!1,this.wallT=0,this.wallN=[0,0],this.wallLock=0,this.climbs=1,this.lastWallN=null,this.sameWall=0,this.climbT=0,this.slideT=0,this.flipT=-1,this.tumble=0,this.tumbleV=0,this.splatted=!1,this.bounces=0,this.atk=null,this.lunge=0,this.hitstun=0,this.parried=!1,this.chaseT=0,this.chaseTarget=null,this.mantle=null,this.skill=null,this.cd=[0,0],this.ult=0,this.grab=null,this.brokeGuard=!1,this.comboHits=0,this.lastHitT=9,this.flash=0,this.landT=0,this.runP=0,this.ghostT=0,this.time=Math.random()*10,this.trailOn=!1,this.trail=null,this.puppetMode=!1,this.foeFace=!0,this.world=null,this.foeRef=null,this.mods={...sl},this.level=1,this.cdMax=[1,1],this.hidden=0,this.buffT=0,this.ambushT=0,this.counterT=0,this.counterFoe=null,this.fadeA=1,this.local=!1,this.ropeTo=null,this.scale=1,this.cur=_e.guard.slice(),this.tgt=_e.guard.slice(),this.build(t,e,n),this.setClass(s||ke.brawler)}build(t,e,n){let s=new Un({color:e}),r=new Un({color:n});this.mat=s,this.meshes=[];let a=(p,_,T,S=!1)=>{let w=Cn(`c${_}_${T}`,()=>new ci(T,_,4,10)),E=Cn(`o${_}_${T}`,()=>new ci(T+gr,_,4,10)),x=new Qt(w,s),M=new Qt(E,Iu);return x.position.y=M.position.y=S?_/2:-_/2,p.add(M,x),this.meshes.push(x),x},o=(p,_,T,S=0)=>{let w=new je;return w.position.set(_,T,S),p.add(w),w};this.joint=o;let c=this.root=new je,l=this.body=o(c,0,.95);l.rotation.order="YXZ";let h=this.torso=o(l,0,0);a(h,.5,.085,!0);let u=this.neck=o(h,0,.58),d=Cn("head",()=>new $n(.22,18,14)),f=Cn("headO",()=>new $n(.22+gr,18,14)),g=new Qt(d,s);g.position.y=.24;let y=new Qt(f,Iu);y.position.y=.24,u.add(y,g),this.meshes.push(g),this.band=new je,u.add(this.band);let m=new Qt(Cn("band",()=>new _s(.215,.035,6,20)),r);m.position.y=.29,m.rotation.x=Math.PI/2-.12,this.band.add(m),this.tails=[];for(let p of[-1,1]){let _=o(this.band,p*.05,.3,-.2),T=new Qt(Cn("tail",()=>new ci(.03,.34,2,6)),r);T.position.y=-.17,_.add(T),_.userData.side=p,_.userData.mesh=T,this.tails.push(_)}this.armL=o(h,.17,.5),a(this.armL,.36,.07),this.elbL=o(this.armL,0,-.36),a(this.elbL,.34,.065),this.armR=o(h,-.17,.5),a(this.armR,.36,.07),this.elbR=o(this.armR,0,-.36),a(this.elbR,.34,.065),this.handL=o(this.elbL,0,-.36),this.handR=o(this.elbR,0,-.36),this.legL=o(l,.11,0),a(this.legL,.44,.08),this.kneeL=o(this.legL,0,-.44),a(this.kneeL,.44,.075),this.legR=o(l,-.11,0),a(this.legR,.44,.08),this.kneeR=o(this.legR,0,-.44),a(this.kneeR,.44,.075),this.gear=new je,this.gearParts=[],t.add(c),Pu=Pu||HS(),this.shadow=new Qt(Cn("shadow",()=>new li(1.5,1.5)),new Ve({map:Pu,transparent:!0,depthWrite:!1,opacity:.4})),this.shadow.rotation.x=-Math.PI/2,this.shadow.renderOrder=1,t.add(this.shadow),this.rope=new Qt(Cn("rope",()=>new Zi(.025,.025,1,5)),new Ve({color:1382175})),this.rope.visible=!1,t.add(this.rope)}setFade(t){this.fadeA=t,this.root.traverse(e=>{if(!e.isMesh)return;if(e.material!==this.mat&&!e.userData.own){if(t>=1)return;e.material=e.material.clone(),e.userData.own=!0}let n=e.material;n.transparent!==t<1&&(n.transparent=t<1,n.needsUpdate=!0),n.opacity=t,n.depthWrite=t>=1}),this.shadow.visible=t>=.3}setScale(t){this.scale=t,this.root.scale.setScalar(t),this.r=.4*t,this.h=2*t}buildGear(t){for(let r of this.gearParts)r.parent&&r.parent.remove(r);this.gearParts=[],this.bladeBase=this.bladeTip=null;let e=(r,a)=>(r.add(a),this.gearParts.push(a),a),n=(r,a)=>{for(let o of[this.handL,this.handR]){let c=is(`hand${r}`,()=>new $n(r,12,10),`handO${r}`,()=>new $n(r+gr,12,10),a);e(o,c)}},s=(r,a,o,c)=>{let l=new je;l.rotation.x=c;let h=is(`hdl${r}`,()=>new ci(.028,.18,2,6),`hdlO${r}`,()=>new ci(.028+gr,.18,2,6),Ta);h.position.y=0;let u=is(`crs${o}`,()=>new Qe(o,.04,.07),`crsO${o}`,()=>new Qe(o+.05,.09,.12),Ta);u.position.y=-.12;let d=is(`bld${r}_${a}`,()=>new Qe(.03,r,a),`bldO${r}_${a}`,()=>new Qe(.075,r+.05,a+.05),Lu);d.position.y=-.14-r/2,l.add(h,u,d),this.bladeBase=new Ie,this.bladeBase.position.y=-.2,l.add(this.bladeBase),this.bladeTip=new Ie,this.bladeTip.position.y=-.14-r,l.add(this.bladeTip),e(this.handR,l)};this.band.visible=!0,this.fadeA=-1;for(let r of this.tails)r.userData.mesh.scale.set(1,1,1),r.userData.mesh.position.y=-.17;if(t==="fists"&&n(.105,BS),t==="katana"){n(.07,this.mat),s(.88,.07,.14,-.35);for(let r of this.tails)r.userData.mesh.scale.set(1,1.9,1),r.userData.mesh.position.y=-.17*1.9}if(t==="karate"){n(.075,this.mat);for(let a of this.tails)a.userData.mesh.scale.set(1,1.9,1),a.userData.mesh.position.y=-.17*1.9;let r=is("belt",()=>new _s(.1,.032,6,18),"beltO",()=>new _s(.1,.032+gr,6,18),Ta);r.rotation.x=Math.PI/2,r.position.y=.05,e(this.torso,r);for(let a of[-1,1]){let o=new Qt(Cn("beltEnd",()=>new ci(.022,.16,2,6)),Ta);o.position.set(a*.045,-.04,.12),o.rotation.z=a*.25,e(this.torso,o)}}if(t==="sword"){n(.075,this.mat),s(1,.11,.3,-.3);let r=is("shield",()=>new Zi(.3,.3,.05,22),"shieldO",()=>new Zi(.33,.33,.1,22),Lu);r.rotation.x=Math.PI/2,r.position.set(0,-.18,-.09);let a=new Qt(Cn("boss",()=>new $n(.08,10,8)),this.mat);a.position.y=.04,r.add(a),e(this.elbL,r),this.band.visible=!1;let o=is("helm",()=>new $n(.245,18,10,0,ki,0,Math.PI*.56),"helmO",()=>new $n(.245+gr,18,10,0,ki,0,Math.PI*.56),Lu);o.position.y=.22;let c=new Qt(Cn("slit",()=>new Qe(.3,.035,.08)),Ta);c.position.set(0,.25,.2);let l=is("crest",()=>new Qe(.04,.12,.3),"crestO",()=>new Qe(.09,.17,.35),this.mat);l.position.set(0,.47,-.02),e(this.neck,o),e(this.neck,c),e(this.neck,l)}}setClass(t,e){let n=!this.cls||this.cls.key!==t.key;this.cls=t,this.build=e||null,this.mods=e?e.mods:{...sl},this.level=e?e.level:1,this.abil=e?e.abilities.map(r=>mi[r]):ym(t);let s=this.maxHp?this.hp/this.maxHp:1;this.maxHp=Math.round(t.hp*(1+this.mods.hp)*(this.hpMul||1)),this.hp=Math.max(1,Math.round(this.maxHp*s)),this.spdMax=we.maxSpeed*t.speed*(1+this.mods.spd)*(this.spdMul||1),this.jmp=t.jump,this.idle=_e[t.idle]||_e.guard,n&&(this.cd=[0,0],this.ult=0),this.state==="skill"&&this.setState("move"),n&&this.buildGear(t.gear)}dmgOut(t,e){let n=1+this.mods.dmg;return e.grab&&(n+=this.mods.throwDmg),this.buffT>0&&(n+=.25),this.ambushT>0&&(n+=.4,this.ambushT=0),this.mods.execute&&t&&t.hp<t.maxHp*.3&&(n+=.25),this.mods.momentum&&t&&(n+=Math.min(.2,.04*t.comboHits)),n*(this.dmgMul||1)}feed(t){t.jump&&(this.buf.jump=.14),t.attack&&(this.buf.attack=.2),t.dash&&(this.buf.dash=.14),t.s1&&(this.buf.s1=.2),t.s2&&(this.buf.s2=.2),t.ult&&(this.buf.ult=.2),this.jumpHeld=!!t.jumpHeld;let e=!!t.guard;e&&!this.guardHeld&&(this.guardT=0),this.guardHeld=e,this.move.x=t.mx||0,this.move.z=t.mz||0}hittable(){return!this.ko&&this.invuln<=0&&this.state!=="down"&&this.state!=="getup"}get dir(){return{x:Math.sin(this.yaw),z:Math.cos(this.yaw)}}chest(t){return t.set(this.pos.x,this.pos.y+1.2*this.scale,this.pos.z)}canChase(t){return this.chaseT>0&&t&&t.state==="launched"&&!t.ko&&(this.state==="attack"||this.state==="move")}skillLeft(t){return t===2?1-this.ult/100:this.abil[t]?Re(this.cd[t]/(this.cdMax[t]||this.abil[t].cd),0,1):0}gainUlt(t){(this.state!=="skill"||!this.skill||!this.skill.ab.ult)&&(this.ult=Math.min(100,this.ult+t*(1+this.mods.ult)))}face(t,e){if(!t||t.ko)return 1/0;let n=t.pos.x-this.pos.x,s=t.pos.z-this.pos.z,r=Math.hypot(n,s);return r<e&&r>.01&&(this.yaw=Math.atan2(n,s)),r}update(t,e,n,s){this.world=e,this.foeRef=n,this.time+=t;for(let r in this.buf)this.buf[r]-=t;if(this.dashCd-=t,this.wallT-=t,this.coyote-=t,this.flash-=t,this.landT-=t,this.wallLock-=t,this.st+=t,this.jumpT+=t,this.iframes-=t,this.guardT+=t,this.chaseT-=t,this.lastHitT+=t,this.climbT-=t,this.slideT-=t,this.state!=="skill"&&(this.invuln-=t),this.cd[0]=Math.max(0,this.cd[0]-t),this.cd[1]=Math.max(0,this.cd[1]-t),this.hidden-=t,this.buffT-=t,this.ambushT-=t,this.mods.regen&&this.state==="guard"&&!this.ko&&(this.hp=Math.min(this.maxHp,this.hp+this.mods.regen*t)),this.counterT>0&&(this.counterT-=t)<=0&&this.counterFoe){let r=this.counterFoe;this.counterFoe=null,(this.state==="guard"||this.state==="blockstun"||this.state==="move")&&r.hittable()&&this.startAttack("riposte",r,s)}switch(this.state){case"move":this.sMove(t,n,s);break;case"guard":this.sGuard(t,n,s);break;case"blockstun":this.friction(t,9),(this.blockstun-=t)<=0&&this.setState(this.guardHeld?"guard":"move");break;case"dash":this.sDash(t,n,s);break;case"chase":this.sChase(t,n,s);break;case"attack":this.sAttack(t,n,s);break;case"skill":this.sSkill(t,n,s);break;case"mantle":this.sMantle(t,s);break;case"grabbed":this.sGrabbed(t);break;case"hitstun":this.grounded&&this.friction(t,10),(this.hitstun-=t)<=0&&this.setState("move");break;case"launched":this.tumble+=this.tumbleV*t,!this.ko&&this.st>.35&&this.lastHitT>.3&&this.buf.jump>0&&(this.buf.jump=0,this.setState("move"),this.vel.x*=.3,this.vel.z*=.3,this.vel.y=7.5,this.flipT=0,this.airJumps=0,this.airDashes=1,this.iframes=.3,this.jumpCut=!0,s.onTech?.(this));break;case"down":this.friction(t,6),!this.ko&&this.st>.75&&this.setState("getup");break;case"getup":this.st>.35&&this.setState("move");break}this.state!=="mantle"&&this.state!=="grabbed"&&!(this.state==="skill"&&this.skill&&this.skill.noPhys)&&this.physics(t,e,s),this.animate(t)}setState(t){if(this.cur[Lt.spin]=pi(this.cur[Lt.spin]),this.cur[Lt.pitch]=pi(this.cur[Lt.pitch]),this.state==="skill"&&t!=="skill"&&this.skill){let e=this.skill;this.skill=null,e.ab.end?.(this,e),this.armor=!1}(t==="move"||t==="guard")&&this.state!=="attack"&&this.state!=="dash"&&this.state!=="skill"&&(this.comboHits=0),this.state=t,this.st=0,t!=="attack"&&(this.atk=null),t!=="hitstun"&&(this.parried=!1),t!=="grabbed"&&(this.grab=null)}friction(t,e){let n=Math.exp(-e*t);this.vel.x*=n,this.vel.z*=n}steer(t,e,n){let s=this.move.x*e,r=this.move.z*e,a=s-this.vel.x,o=r-this.vel.z,c=Math.hypot(a,o),l=n*t;c<=l?(this.vel.x=s,this.vel.z=r):c>0&&(this.vel.x+=a/c*l,this.vel.z+=o/c*l)}sMove(t,e,n){let{x:s,z:r}=this.move,a=Math.min(1,Math.hypot(s,r));if(this.guardHeld&&this.grounded){this.setState("guard");return}if(this.grounded)this.steer(t,this.spdMax,we.accelGround);else if(this.wallLock<=0&&a>.1){let o=Math.hypot(this.vel.x,this.vel.z);this.steer(t,Math.max(this.spdMax,o),we.accelAir)}if(a>.1)this.turnTo(Math.atan2(s,r),this.grounded?18:10,t);else if(this.foeFace&&e&&this.grounded){let o=e.pos.x-this.pos.x,c=e.pos.z-this.pos.z;o*o+c*c<81&&this.turnTo(Math.atan2(o,c),6,t)}if(!this.grounded&&this.wallT>0){let[o,c]=this.wallN;-(s*o+r*c)>.35&&(this.climbs>0&&this.vel.y>-4&&this.climbT<=0?(this.vel.y=Math.max(this.vel.y,we.wallClimb),this.climbs--,this.climbT=.3,this.flipT=-1,this.yaw=Math.atan2(-o,-c),n.sfx("climb")):this.vel.y<0&&(this.vel.y=Math.max(this.vel.y,-we.wallSlide),this.slideT=.08,this.yaw=Math.atan2(-o,-c)))}this.tryChase(e,n)||this.trySkill(e,n)||this.tryAttack(e,n)||this.tryDash(n)||this.tryJump(n)}sGuard(t,e,n){if(!this.guardHeld||!this.grounded){this.setState("move");return}this.steer(t,we.guardSpeed,40),e&&this.turnTo(Math.atan2(e.pos.x-this.pos.x,e.pos.z-this.pos.z),20,t),!this.tryDash(n)&&(this.trySkill(e,n)||this.tryAttack(e,n)||this.tryJump(n))}turnTo(t,e,n){this.yaw+=pi(t-this.yaw)*nl(e,n)}canWallJump(){return this.lastWallN?!(this.wallN[0]*this.lastWallN[0]+this.wallN[1]*this.lastWallN[1]>.9&&this.sameWall>=1):!0}resetAir(){this.airJumps=1,this.airDashes=this.cls.airDashes+this.mods.airDash,this.airAtks=0,this.lastWallN=null,this.sameWall=0,this.climbs=this.cls.wallClimbs+this.mods.climbs}tryJump(t){if(this.buf.jump<=0)return!1;if(this.grounded||this.coyote>0)this.vel.y=we.jump*this.jmp,this.grounded=!1,this.coyote=0,this.jumpCut=!1,this.jumpT=0,t.sfx("jump");else if(this.wallT>0&&this.canWallJump()){let[e,n]=this.wallN,s=this.move.x*-n+this.move.z*e;this.vel.x=e*we.wallJumpOut-n*s*4,this.vel.z=n*we.wallJumpOut+e*s*4,this.vel.y=we.wallJumpUp*this.jmp,this.yaw=Math.atan2(this.vel.x,this.vel.z);let r=this.lastWallN&&e*this.lastWallN[0]+n*this.lastWallN[1]>.9;this.sameWall=r?this.sameWall+1:0,this.lastWallN=[e,n],this.wallT=0,this.wallLock=.12,this.jumpCut=!0,this.flipT=0,this.airJumps=1,this.airDashes=this.cls.airDashes+this.mods.airDash,this.climbs=this.cls.wallClimbs+this.mods.climbs,t.sfx("jump2"),t.onWallJump?.(this)}else if(this.airJumps>0){this.airJumps--,this.vel.y=we.doubleJump*this.jmp,this.jumpCut=!0,this.flipT=0;let{x:e,z:n}=this.move;if(Math.hypot(e,n)>.2){let s=Math.max(this.spdMax,Math.hypot(this.vel.x,this.vel.z)*.8),r=Math.hypot(e,n);this.vel.x=e/r*s*Math.min(1,r),this.vel.z=n/r*s*Math.min(1,r)}t.sfx("jump2")}else return!1;return this.buf.jump=0,this.state!=="move"&&this.setState("move"),!0}tryDash(t){if(this.buf.dash<=0||this.dashCd>0||!this.grounded&&this.airDashes<=0)return!1;this.grounded||this.airDashes--;let{x:e,z:n}=this.move;Math.hypot(e,n)>.2&&(this.yaw=Math.atan2(e,n));let s=this.dir,r=we.dashSpeed*(.9+.1*this.cls.speed);return this.vel.set(s.x*r,0,s.z*r),this.buf.dash=0,this.dashCd=we.dashCooldown,this.flipT=-1,this.iframes=we.dodgeTime+this.mods.dodge,this.setState("dash"),t.sfx("dash"),!0}sDash(t,e,n){if(this.buf.attack>0){this.startAttack(this.cls.moves.dash,e,n);return}if(!this.trySkill(e,n)){if(this.grounded&&this.buf.jump>0){this.vel.x*=.62,this.vel.z*=.62,this.setState("move"),this.tryJump(n);return}this.st>=we.dashTime&&(this.vel.x*=.5,this.vel.z*=.5,this.setState("move"))}}tryChase(t,e){if(!this.canChase(t))return!1;if(this.buf.dash>0)return this.buf.dash=0,this.chaseT=0,this.chaseTarget=t,this.dashCd=.25,this.iframes=.25,this.flipT=-1,t.pos.y-this.pos.y>.2&&(this.grounded=!1,this.pos.y+=.02),this.setState("chase"),e.onChase?.(this,"dash"),!0;if(this.buf.jump>0){this.buf.jump=0,this.chaseT=0;let n=t.pos.x-this.pos.x,s=t.pos.z-this.pos.z,r=Math.hypot(n,s)||1,a=Math.max(.5,t.pos.y-this.pos.y+.8),o=Re(Math.sqrt(2*we.gravity*a),11,21),c=Math.min(16,Math.max(0,r-1.1)/(o/we.gravity));return this.vel.set(n/r*c,o,s/r*c),this.yaw=Math.atan2(n,s),this.grounded=!1,this.pos.y+=.02,this.jumpCut=!0,this.flipT=0,this.airJumps=1,this.airDashes=this.cls.airDashes,this.setState("move"),e.onChase?.(this,"jump"),!0}return!1}sChase(t,e,n){let s=this.chaseTarget,r=s.pos.x-this.pos.x,a=s.pos.y+.1-this.pos.y,o=s.pos.z-this.pos.z,c=Math.hypot(r,a,o)||1;if(this.yaw=Math.atan2(r,o),c<1.35||this.st>.45||s.state!=="launched"||this.buf.attack>0&&c<2.8){this.vel.set(s.vel.x*.8,0,s.vel.z*.8),s.pos.y>.3&&(this.grounded=!1,this.vel.y=Math.max(2.5,s.vel.y*.9)),this.airJumps=Math.max(this.airJumps,1),this.setState("move"),this.buf.attack>0&&this.tryAttack(e,n);return}let h=we.chaseSpeed;this.vel.set(r/c*h,a/c*h,o/c*h)}startMantle(t,e,n){let s=this.pos.x-e[0]*(this.r+.32),r=this.pos.z-e[1]*(this.r+.32),a=t.maxY-this.pos.y;this.mantle={x0:this.pos.x,y0:this.pos.y,z0:this.pos.z,x1:s,y1:t.maxY,z1:r,t:0,dur:.15+a*.07,n:e},this.vel.set(0,0,0),this.yaw=Math.atan2(-e[0],-e[1]),this.flipT=-1,this.setState("mantle"),n.sfx("climb")}sMantle(t,e){let n=this.mantle;n.t+=t;let s=Re(n.t/n.dur,0,1),r=Sa(Math.min(1,s*1.6)),a=Sa(Re((s-.35)/.65,0,1));this.pos.set(n.x0+(n.x1-n.x0)*a,n.y0+(n.y1-n.y0)*r,n.z0+(n.z1-n.z0)*a),this.shadow.position.set(this.pos.x,n.y1+.015,this.pos.z),s>=1&&(this.grounded=!0,this.vel.set(-n.n[0]*4,0,-n.n[1]*4),this.resetAir(),this.landT=.06,this.setState("move"))}trySkill(t,e){for(let n=0;n<3;n++){let s=zS[n];if(this.buf[s]<=0)continue;let r=this.abil[n];if(r&&!(n<2&&this.cd[n]>0)&&!(n===2&&this.ult<100)){if(this.buf[s]=0,n<2){let a=Math.min(.5,this.mods.cdr+(r.cdMod&&this.mods[r.cdMod]||0));this.cd[n]=this.cdMax[n]=r.cd*(1-a)}else this.ult=0;return this.startSkill(r,t,e),!0}}return!1}startSkill(t,e,n){this.flipT=-1,t.id!=="smoke"&&(this.hidden=Math.min(this.hidden,0)),this.setState("skill"),this.skill={ab:t,t:0,grav:1},t.start(this,e,n,this.skill),n.onSkill?.(this,t)}sSkill(t,e,n){let s=this.skill;if(!s){this.setState("move");return}s.t+=t,s.ab.update(this,e,n,s,t)&&this.state==="skill"&&this.skill===s&&this.setState("move")}strikeSphere(t,e,n,s,r,a){let o=Bn[n],c=this.dir;if(!t||!t.hittable())return null;let l=this.pos.x+c.x*s,h=this.pos.y+r,u=this.pos.z+c.z*s;return t.hurtDist(l,h,u)>=(a??o.r)+.42?null:t.iframes>0?(e.onDodge?.(t,this),"dodge"):e.onHit(this,t,o,l,h,u)}hitDirect(t,e,n,s=!1){let r=Bn[n];return!t||!s&&!t.hittable()?null:!s&&t.iframes>0?(e.onDodge?.(t,this),"dodge"):e.onHit(this,t,r,t.pos.x,t.pos.y+1.1,t.pos.z)}grabbedAt(t,e,n,s,r=.9){this.setState("grabbed"),this.grab={x:t,y:e,z:n,t:r},this.yaw=s+Math.PI/2,this.vel.set(0,0,0),this.grounded=!1,this.flipT=-1}holdAt(t,e,n,s){this.puppetMode||!this.grab||(this.grab.x=t,this.grab.y=e,this.grab.z=n,this.yaw=s+Math.PI/2)}sGrabbed(t){let e=this.grab;if(!e){this.setState("move");return}let n=nl(25,t);this.pos.x+=(e.x-this.pos.x)*n,this.pos.y+=(e.y-this.pos.y)*n,this.pos.z+=(e.z-this.pos.z)*n,this.shadow.position.set(this.pos.x,.015,this.pos.z),(e.t-=t)<=0&&(this.setState("move"),this.vel.set(0,-2,0))}tryAttack(t,e){if(this.buf.attack<=0)return!1;let n=this.cls.moves,s;return this.state==="dash"?s=n.dash:this.grounded?this.state==="attack"&&this.atk?s=this.atk.m.next:s=n.ground:s=n.air[Math.min(this.airAtks,n.air.length-1)],s?(this.startAttack(s,t,e),!0):!1}startAttack(t,e,n){let s=Bn[t];this.hidden=Math.min(this.hidden,0),s.air&&this.airAtks++,this.buf.attack=0,this.flipT=-1;let r=this.state==="attack"?this.atk:null;this.setState("attack"),this.atk={m:s,name:t,t:0,ph:0,hit:!1,dodged:!1,mirror:s.air&&!s.slam&&!s.blade&&this.airAtks%2===0};let a=t===this.cls.moves.dash,o=a?s.lunge*.8:s.lunge*.35;if(e&&e.hittable()){let c=e.pos.x-this.pos.x,l=e.pos.z-this.pos.z,h=e.pos.y-this.pos.y,u=Math.hypot(c,l);u<(a?7:4.5)&&Math.abs(h)<3.2&&(this.yaw=Math.atan2(c,l),o=Re((u-s.reach+.1)/(s.t[0]+s.t[1]),0,s.lunge),s.air&&!s.slam&&(this.vel.y=Re(h*4,-3,6)))}this.lunge=o,s.air&&!this.grounded&&(s.slam?this.vel.y=2:r||(this.vel.y=Math.max(this.vel.y,1.5))),n.sfx("swing",s.launch?1:.6)}sAttack(t,e,n){let s=this.atk,r=s.m;s.t+=t;let[a,o,c]=r.t,l=s.t<a?0:s.t<a+o?1:s.t<a+o+c?2:3;s.ph=l;let h=this.dir;if(l<=1?(this.vel.x=h.x*this.lunge,this.vel.z=h.z*this.lunge):this.friction(t,this.grounded?14:3),l===1&&!s.hit&&e&&e.hittable()){let u=this.pos.x+h.x*r.reach,d=this.pos.y+r.h,f=this.pos.z+h.z*r.reach;if(e.hurtDist(u,d,f)<r.r+.42)if(e.iframes>0)s.dodged||(s.dodged=!0,n.onDodge?.(e,this));else{s.hit=!0;let g=n.onHit(this,e,r,u,d,f);if(g==="hit")r.bounce&&(this.vel.y=r.bounce),(r.launch||r.kb[0]>=10)&&(this.chaseT=we.chaseWindow);else if(g==="parry")return}}if(l>=1){if(s.hit&&(this.tryChase(e,n)||this.trySkill(e,n)||this.tryJump(n)||this.tryDash(n))||l>=2&&this.trySkill(e,n))return;if((l===2||s.hit)&&this.buf.attack>0){let u=this.cls.moves.air,d=this.grounded?r.next:this.airAtks<u.length?u[this.airAtks]:null;if(d){this.startAttack(d,e,n);return}}}l===3&&this.setState("move")}hurtDist(t,e,n){let s=this.pos.y+.3*this.scale,r=this.pos.y+1.7*this.scale,a=Re(e,s,r);return Math.hypot(t-this.pos.x,e-a,n-this.pos.z)}armored(){return!!(this.armor||this.buffT>0||this.mods.heavyArmor&&this.state==="attack"&&this.atk&&this.atk.m&&this.atk.m.launch||this.mods.chargeArmor&&(this.state==="attack"&&this.atk&&this.atk.name===this.cls.moves.dash||this.state==="skill"&&this.skill&&(this.skill.ab.id==="bash"||this.skill.ab.id==="lance")))}receive(t,e,n,s,r){this.brokeGuard=!1,s*=1-this.mods.def;let a=Math.sin(this.yaw),o=Math.cos(this.yaw),c=a*-e+o*-n>.15;if((this.state==="guard"||this.state==="blockstun")&&c&&!t.unblockable){if(this.guardT<this.cls.parry+this.mods.parry)return"parry";if(!t.guardBreak){this.setState("blockstun"),this.blockstun=t.launch?.32:.2;let l=t.launch?7:3.5;return this.vel.x=e*l,this.vel.z=n*l,this.hp=Math.max(1,this.hp-s*.12*this.cls.chip),this.gainUlt(s*.25),"block"}this.brokeGuard=!0}return this.armored()&&!t.launch&&!t.grab?(this.hp=Math.max(r?0:1,this.hp-s*.5),this.flash=.06,this.hp<=0&&(this.ko=!0,this.setState("move"),this.takeHit({...t,launch:!0,kb:[10,9]},e,n)),"hit"):(this.hp-=s,this.hp<=0&&(r?(this.hp=0,this.ko=!0):this.hp=1),this.gainUlt(s*.6),this.comboHits++,this.lastHitT=0,this.takeHit(this.ko?{...t,launch:!0,slam:!1,kb:[Math.max(t.kb[0],10),Math.max(t.kb[1],9)]}:t,e,n),"hit")}stagger(t,e){this.setState("hitstun"),this.hitstun=.7,this.parried=!0,this.vel.x=t*4,this.vel.z=e*4,this.flash=.12,this.flipT=-1}takeHit(t,e,n){this.yaw=Math.atan2(-e,-n);let s=!this.grounded||this.state==="launched"||this.state==="grabbed";if(this.vel.x=e*t.kb[0],this.vel.z=n*t.kb[0],this.flash=.1,this.flipT=-1,this.chaseT=0,t.launch||s&&!t.light){let r=Math.max(.55,1-.035*Math.max(0,this.comboHits-3)),a=t.kb[1]!==0?t.kb[1]:Math.max(this.vel.y,4.5);this.vel.y=a>0?a*r:a,this.state!=="launched"&&(this.tumble=0,this.bounces=0),this.setState("launched"),this.tumbleV=t.slam?6:t.launch?-9:-3,this.splatted=!1,this.grounded&&(this.grounded=!1,this.pos.y+=.02),this.slammed=!!t.slam}else this.setState("hitstun"),this.hitstun=t.stun||.3,s&&(this.vel.y=Math.max(this.vel.y,1.5))}physics(t,e,n){let s=we.gravity;this.state==="dash"||this.state==="chase"?s=0:this.state==="skill"?s*=this.skill?this.skill.grav:1:this.state==="attack"&&!this.grounded?s*=this.atk&&this.atk.ph<=1?.2:.55:this.state==="launched"||this.state==="hitstun"?s*=.8+Math.min(.6,.035*this.comboHits):this.vel.y<0&&(s*=we.fallMult),this.state==="move"&&!this.jumpHeld&&!this.jumpCut&&this.jumpT>.12&&this.vel.y>3&&(this.vel.y*=.62,this.jumpCut=!0),this.grounded||(this.vel.y=Math.max(this.vel.y-s*t,-we.maxFall-(this.state==="skill"?10:0)));let r=this.pos.y;this.pos.x+=this.vel.x*t,this.pos.z+=this.vel.z*t;let a=e.resolveXZ(this.pos,this.r,this.h);if(a){let l=e.hitBox;if(l&&!this.grounded&&this.state==="move"&&this.vel.y<7){let u=l.maxY-this.pos.y,d=-(this.move.x*a[0]+this.move.z*a[1]);if(u>.05&&u<1.5&&d>.3){this.startMantle(l,a,n);return}}let h=this.vel.x*a[0]+this.vel.z*a[1];h<0&&(this.state==="launched"&&-h>7&&!this.splatted?(this.vel.x-=1.35*h*a[0],this.vel.z-=1.35*h*a[1],this.vel.y=Math.max(this.vel.y,4),this.splatted=!0,this.tumbleV*=-.6,n.onWallSplat(this,a,-h)):(this.vel.x-=h*a[0],this.vel.z-=h*a[1])),this.grounded||(this.wallT=.15,this.wallN=a)}if(this.grounded){let l=e.groundAt(this.pos.x,this.pos.z,this.r*.6,this.pos.y);this.pos.y-l>.05?(this.grounded=!1,this.coyote=this.state==="move"?.1:0,this.vel.y=Math.min(this.vel.y,0)):this.pos.y=l}else if(this.pos.y+=this.vel.y*t,this.vel.y<=0){let l=e.landing(this.pos.x,this.pos.z,this.r*.6,r,this.pos.y);l>=0&&(this.pos.y=l,this.land(n))}let o=e.groundAt(this.pos.x,this.pos.z,.05,this.pos.y+.01),c=Re(1-(this.pos.y-o)/8,.35,1);this.shadow.position.set(this.pos.x,o+.015,this.pos.z),this.shadow.scale.setScalar(c),this.shadow.material.opacity=.42*c}land(t){let e=this.vel.y;if(this.state==="skill"&&this.skill){this.grounded=!0,this.vel.y=0,this.resetAir(),this.flipT>=0&&(this.flipT=-1,this.cur[Lt.pitch]=pi(this.cur[Lt.pitch])),this.skill.ab.land?.(this,t,this.skill);return}if(this.state==="launched"){if(this.slammed&&e<-12&&this.bounces<1){this.bounces++,this.vel.y=8,this.tumbleV=7,this.vel.x*=.5,this.vel.z*=.5,t.onBounce(this,-e);return}this.grounded=!0,this.vel.y=0,this.vel.x*=.35,this.vel.z*=.35,this.setState("down"),t.onKnockdown?.(this,-e)}else this.grounded=!0,this.vel.y=0,this.state==="attack"&&this.atk&&this.atk.m.air&&this.setState("move"),this.state==="hitstun"&&(this.hitstun=Math.min(this.hitstun,.15)),this.landT=e<-12?.13:.08,t.sfx("land",Math.min(1,-e/25));this.flipT>=0&&(this.flipT=-1,this.cur[Lt.pitch]=pi(this.cur[Lt.pitch])),this.resetAir()}animate(t){let e=this.tgt,n=this.cur,s=14,r=null,a=null,o=this.state;if(this.trailOn=!1,o==="move")if(this.grounded){let l=Math.hypot(this.vel.x,this.vel.z),h=Re(l/this.spdMax,0,1);if(h>.06)this.runP+=t*(4+l*1.25),this.runPose(this.runP,h,e);else{e.set(this.idle);let u=Math.sin(this.time*2.4);e[Lt.bodyY]+=u*.012,e[Lt.torsoX]+=u*.02}this.landT>0&&(e.set(_e.land),s=30)}else if(this.climbT>0)this.runP+=t*16,this.runPose(this.runP,1,e),e[Lt.pitch]=-.3,e[Lt.lLx]-=.6,e[Lt.lRx]-=.6,s=24;else if(this.flipT>=0){this.flipT+=t;let l=Re(this.flipT/.42,0,1);e.set(_e.tuck),r=Sa(l)*ki,s=22,l>=1&&(this.flipT=-1,n[Lt.pitch]=0,r=null)}else this.slideT>0||this.wallT>.05&&this.vel.y<4?(e.set(_e.wall),s=16):(e.set(this.vel.y>1?_e.rise:_e.fall),s=10);else if(o==="guard")e.set(_e.block),s=24;else if(o==="blockstun")e.set(_e.block),e[Lt.pitch]-=.2,e[Lt.bodyY]-=.05,s=30;else if(o==="dash")e.set(_e.dash),s=30;else if(o==="chase")e.set(_e.dash),e[Lt.pitch]=.55-Math.atan2(this.vel.y,Math.hypot(this.vel.x,this.vel.z))*.9,s=30;else if(o==="mantle")e.set(_e.mantle),s=26;else if(o==="attack"){let l=this.atk,h=l.m,[u,d,f]=h.t;if(l.ph===0?(e.set(h.wind),s=30):l.ph===1||l.t<u+d+f*.35?(e.set(h.strike),s=48):(e.set(this.grounded?this.idle:_e.fall),s=11),l.mirror&&e.set(mm(e)),h.spin&&l.ph<=1){let g=Re(l.t/(u+d*.5),0,1);a=Sa(g)*(Math.PI/2-ki)}this.trailOn=!!h.blade&&(l.ph===1||l.ph===0&&l.t>u*.5||l.ph===2&&l.t<u+d+.04)}else if(o==="skill"&&this.skill){let l=this.skill.ab.pose(this,this.skill);e.set(l.p),s=l.rate||20,l.pitch!==void 0&&(r=l.pitch),l.spin!==void 0&&(a=l.spin),this.trailOn=!!this.skill.trail&&!!this.bladeTip}else o==="grabbed"?(e.set(_e.held),s=18):o==="hitstun"?(e.set(this.parried?_e.stagger:_e.hit),s=35):o==="launched"?(e.set(_e.launched),r=this.tumble,s=14):o==="down"?(e.set(_e.down),s=this.st<.1?20:10):o==="getup"&&(e.set(_e.land),s=12);r===null&&(n[Lt.pitch]=pi(n[Lt.pitch])),a===null&&(n[Lt.spin]=pi(n[Lt.spin]));let c=nl(s,t);for(let l=0;l<n.length;l++)n[l]+=(e[l]-n[l])*c;r!==null&&(n[Lt.pitch]=r),a!==null&&(n[Lt.spin]=a),this.applyPose(t)}runPose(t,e,n){n.set(this.idle);let s=Math.sin(t),r=Math.cos(t),a=(o,c)=>{n[Lt[o]]+=(c-n[Lt[o]])*Math.min(1,e*1.6)};a("bodyY",.93-.08*e+.08*e*Math.abs(s)),a("pitch",.3*e),a("twist",.25*s*e),a("torsoX",.05),a("headX",-.2*e),a("lLx",-s*.95*e),a("kL",.25+1.4*Math.max(0,r)*e),a("lLz",.05),a("lRx",s*.95*e),a("kR",.25+1.4*Math.max(0,-r)*e),a("lRz",.05),a("aLx",s*.85*e-.2),a("aLz",.15),a("eL",-1.5),a("aRx",-s*.85*e-.2),a("aRz",.15),a("eR",-1.5)}applyPose(t){let e=this.cur;this.root.position.copy(this.pos),this.root.rotation.y=this.yaw,this.body.position.y=e[Lt.bodyY],this.body.rotation.set(e[Lt.pitch],e[Lt.spin],e[Lt.roll]),this.torso.rotation.set(e[Lt.torsoX],e[Lt.twist],0),this.neck.rotation.x=e[Lt.headX],this.armL.rotation.set(e[Lt.aLx],0,e[Lt.aLz]),this.elbL.rotation.x=e[Lt.eL],this.armR.rotation.set(e[Lt.aRx],0,-e[Lt.aRz]),this.elbR.rotation.x=e[Lt.eR],this.legL.rotation.set(e[Lt.lLx],0,e[Lt.lLz]),this.kneeL.rotation.x=e[Lt.kL],this.legR.rotation.set(e[Lt.lRx],0,-e[Lt.lRz]),this.kneeR.rotation.x=e[Lt.kR];let n=Math.hypot(this.vel.x,this.vel.z)+Math.abs(this.vel.y)*.5;for(let o of this.tails){let c=Math.sin(this.time*(8+n)+o.userData.side)*(.08+n*.012);o.rotation.x=.5+Re(n*.09,0,1)+c,o.rotation.z=o.userData.side*.25}let s=this.flash>0?.6:0;if(s<=0&&this.buffT>0){let o=.1+.1*(.5+.5*Math.sin(this.time*9));this.mat.emissive.setRGB(o*1.2,o*.8,0)}else this.mat.emissive.setRGB(s,s,s);let r=this.hidden>0?this.local?.35:.08:1;if(r!==this.fadeA&&this.setFade(r),this.ropeTo){this.root.updateMatrixWorld(!0);let o=this.handR.getWorldPosition(Em);Ea.subVectors(this.ropeTo,o);let c=Ea.length()||.001;this.rope.position.copy(o).addScaledVector(Ea,.5),this.rope.quaternion.setFromUnitVectors(GS,Ea.divideScalar(c)),this.rope.scale.set(1,c,1),this.rope.visible=!0}else this.rope.visible=!1;(this.state==="dash"||this.state==="chase"||this.state==="skill"&&this.skill&&this.skill.ghost||this.ghostNet)&&(this.ghostT-=t)<=0&&(this.ghostT=this.state==="dash"?.035:.025,this.root.updateMatrixWorld(!0),this.onGhost?.(this)),this.trail&&this.bladeTip&&(this.trailOn?(this.root.updateMatrixWorld(!0),this.trail.push(this.bladeBase.getWorldPosition(Em),this.bladeTip.getWorldPosition(Ea))):this.trail.cut())}snapshot(t){let e=n=>Math.round(n*1e3)/1e3;return{s:t,t:performance.now(),p:[e(this.pos.x),e(this.pos.y),e(this.pos.z)],v:[e(this.vel.x),e(this.vel.y),e(this.vel.z)],y:e(this.yaw),st:this.state,g:this.grounded?1:0,c:Array.from(this.cur,e),hp:e(this.hp),ko:this.ko?1:0,i:this.iframes>0?1:0,f:this.flash>0?1:0,ch:this.comboHits,iv:this.invuln>0?1:0,tr:this.trailOn?1:0,gh:this.state==="skill"&&this.skill&&this.skill.ghost?1:0,at:this.state==="attack"&&this.atk?this.atk.ph:-1,hd:this.hidden>0?1:0,bf:this.buffT>0?1:0,rp:this.ropeTo?[e(this.ropeTo.x),e(this.ropeTo.y),e(this.ropeTo.z)]:0}}puppet(t,e,n){if(this.puppetMode=!0,this.time+=e,t){let{a:o,b:c,k:l,ex:h}=t,u=(f,g)=>f+(g-f)*l;this.pos.set(u(o.p[0],c.p[0])+c.v[0]*h,u(o.p[1],c.p[1])+c.v[1]*h,u(o.p[2],c.p[2])+c.v[2]*h),this.vel.set(u(o.v[0],c.v[0]),u(o.v[1],c.v[1]),u(o.v[2],c.v[2])),this.yaw=o.y+pi(c.y-o.y)*l;let d=l<.5?o:c;d.st!==this.state?(this.state=d.st,this.st=0):this.st+=e,this.grounded=!!d.g,this.hp=c.hp,this.ko=!!c.ko,this.iframes=d.i?1:0,this.flash=d.f?.05:0,this.comboHits=d.ch||0,this.invuln=d.iv?1:0,this.trailOn=!!d.tr,this.ghostNet=!!d.gh,this.hidden=d.hd?1:0,this.buffT=d.bf?1:0,Array.isArray(d.rp)&&d.rp.length===3?this.ropeTo=(this._rp||(this._rp=new k)).set(+d.rp[0]||0,+d.rp[1]||0,+d.rp[2]||0):this.ropeTo=null,this.atk=d.st==="attack"&&d.at>=0?{ph:d.at,puppet:!0}:null;for(let f=0;f<this.cur.length;f++)this.cur[f]=f===Lt.pitch||f===Lt.spin?o.c[f]+pi(c.c[f]-o.c[f])*l:u(o.c[f],c.c[f]);h>0&&n.resolveXZ(this.pos,this.r,this.h)}let s=n.groundAt(this.pos.x,this.pos.z,.05,this.pos.y+.01);this.pos.y<s&&(this.pos.y=s);let r=Re(1-(this.pos.y-s)/8,.35,1);this.shadow.position.set(this.pos.x,s+.015,this.pos.z),this.shadow.scale.setScalar(r),this.shadow.material.opacity=.42*r;let a=this.trailOn;this.applyPose(e),this.trailOn=a}setColor(t){this.mat.color.setHex(t)}reset(t,e,n){this.pos.set(t,0,e),this.vel.set(0,0,0),this.yaw=n,this.grounded=!0,this.setState("move"),this.hp=this.maxHp,this.ko=!1,this.comboHits=0,this.chaseT=0,this.iframes=0,this.invuln=0,this.armor=!1,this.mantle=null,this.flipT=-1,this.cd=[0,0],this.hidden=0,this.buffT=0,this.ambushT=0,this.counterT=0,this.counterFoe=null,this.ropeTo=null,this.resetAir();for(let s in this.buf)this.buf[s]=0;this.cur.set(this.idle),this.trail&&this.trail.cut()}},Em=new k,Ea=new k,GS=new k(0,1,0);var Rm=Math.PI*2,Ui=(i,t,e)=>i<t?t:i>e?e:i,wa=i=>(i=(i+Math.PI)%Rm,i<0&&(i+=Rm),i-Math.PI),en=(i,t)=>1-Math.exp(-i*t),al=(i,t,e)=>{let n=Ui((e-i)/(t-i),0,1);return n*n*(3-2*n)},cl={calm:{motion:.5,shake:.45,lock:3.2},normal:{motion:1,shake:1,lock:5},wild:{motion:1.5,shake:1.4,lock:7}},Es=new k,Ln=new k,VS=new k,ol=class{constructor(t,e){this.cam=t,this.world=e,this.baseYaw=Math.PI,this.yaw=Math.PI,this.manualYaw=0,this.manualPitch=0,this.manualIdle=9,this.dist=6,this.engage=1,this.roll=0,this.t=0,this.look=new k(0,1.2,0),this.trauma=0,this.fovKick=0,this.fov=60,this.baseFov=60,this.cine=null,this.preset=cl.normal,this.shakeOn=!0,this.vpitch=0,this.obstruct=0,this.colDist=6,this.occl=0}setAspect(t){this.portrait=t<1,this.baseFov=t>=1?60:Ui(2*Math.atan(Math.tan(72*Math.PI/360)/t)*180/Math.PI,60,92)}addTrauma(t){this.trauma=Math.min(1,this.trauma+t*this.preset.shake)}cinematic(t){this.cine={t:0,dur:1,yaw:0,dist:0,pitch:0,focus:null,...t}}snap(t,e){let n=e.pos.x-t.pos.x,s=e.pos.z-t.pos.z;this.baseYaw=this.yaw=Math.atan2(n,s),this.manualYaw=this.manualPitch=0,this.look.set(t.pos.x,t.pos.y+1.2,t.pos.z),this.cine=null,this.trauma=0}update(t,e,n,s){let r=this.preset,a=r.motion;this.t+=t;let o=e.pos,c=n.pos,l=c.x-o.x,h=c.z-o.z,u=Math.hypot(l,h),d=c.y-o.y,f=1-al(10,17,u);this.engage+=(f-this.engage)*en(2,t);let g=this.engage,y=g*al(.7,2.2,u);this.manualYaw-=s.camDX,this.manualPitch=Ui(this.manualPitch+s.camDY,-.3,.75),s.camDX||s.camDY?this.manualIdle=0:this.manualIdle+=t;let m=this.manualYaw*(1-g);this.baseYaw+=m,this.manualYaw-=m,this.manualIdle>.9&&(this.manualYaw*=1-en(1.8,t),this.manualPitch*=1-en(.8,t));let p=Math.atan2(l,h);this.baseYaw+=wa(p-this.baseYaw)*en(r.lock,t)*y;let _=Math.hypot(e.vel.x,e.vel.z);if(_>2&&y<.99){let an=wa(Math.atan2(e.vel.x,e.vel.z)-this.baseYaw);Math.abs(an)<2.3&&(this.baseYaw+=an*en(1.4*Math.min(1,_/8),t)*(1-y))}this.baseYaw=wa(this.baseYaw);let T=0,S=this.cine;S&&(S.t+=t,T=al(0,.16,S.t)*(1-al(S.dur-.5,S.dur,S.t)),S.t>=S.dur&&(this.cine=null,S=null,T=0));let w=T*a,E=this.baseYaw+this.manualYaw+(S?S.yaw*w:0);this.yaw=wa(this.yaw+wa(E-this.yaw)*en(9,t)),Es.set(o.x,o.y+1.1,o.z).project(this.cam),Ln.set(c.x,c.y+1.1,c.z).project(this.cam);let x=u<8&&Ln.z>Es.z&&Math.abs(Ln.x-Es.x)<(this.portrait?.3:.16)&&Math.abs(Ln.y-Es.y)<.5;this.occl+=((x?1:0)-this.occl)*en(x?4:1.2,t);let M=.27+this.manualPitch+(S?S.pitch*w:0);M+=this.occl*g*(this.portrait?.24:.14),M-=Ui(d*.05,-.2,.25)*g,this.portrait&&(M+=.13);let P=e.grounded?0:Ui(-e.vel.y*.014,-.1,.24);this.vpitch+=(P-this.vpitch)*en(4,t),M+=this.vpitch+this.obstruct,M=Ui(M,-.25,1.2);let A=Es.set(o.x,o.y+1.2,o.z),D=Ln.set(c.x,c.y+1.1,c.z),U=VS.copy(A).lerp(D,.42*y);U.x+=e.vel.x*.15*(1-g),U.z+=e.vel.z*.15*(1-g),!e.grounded&&e.state!=="launched"&&(U.y+=Ui(e.vel.y*.1,-1.4,.9)),S&&S.focus&&U.lerp(S.focus.chest(Ln),.55*T);let G=en(10,t),L=en(5+Math.min(8,Math.abs(U.y-this.look.y)*2),t);this.look.x+=(U.x-this.look.x)*G,this.look.z+=(U.z-this.look.z)*G,this.look.y+=(U.y-this.look.y)*L;let V=6.8+(4.9+Ui(u-2,0,9)*.45+Math.min(3,Math.abs(d)*.35)-6.8)*g+(S?S.dist*T:0);e.state==="attack"&&u<3&&(V*=1-.1*a),this.portrait&&(V+=1.3),this.dist+=(V-this.dist)*en(4,t);let X=-Math.cos(this.yaw),B=Math.sin(this.yaw),et=.85*(.35+.65*g)*(this.portrait?.75:1)*(1+.8*this.occl),W=Math.sin(this.yaw)*Math.cos(M),j=-Math.sin(M),tt=Math.cos(this.yaw)*Math.cos(M),bt=this.look.x+X*et*.45,zt=this.look.y,q=this.look.z+B*et*.45,pt=bt-W*this.dist+X*et*.55,St=zt-j*this.dist,Pt=q-tt*this.dist+B*et*.55;Es.set(bt,zt,q),Ln.set(pt-bt,St-zt,Pt-q);let mt=Ln.length();Ln.divideScalar(mt||1);let Gt=this.world.raycast(Es,Ln,mt),ve=Gt<mt-.05;this.obstruct+=((ve?.5:0)-this.obstruct)*en(ve?3:1.2,t);let Dt=ve?Math.max(.9,Gt-.3):mt;this.colDist=Dt<this.colDist?Dt:this.colDist+(Dt-this.colDist)*en(4,t),pt=bt+Ln.x*this.colDist,St=zt+Ln.y*this.colDist,Pt=q+Ln.z*this.colDist,this.trauma=Math.max(0,this.trauma-t*1.6);let ae=this.shakeOn?this.trauma*this.trauma:0,se=this.t,jt=Math.sin(se*31.7)*.6+Math.sin(se*47.3+1.3)*.4,Ne=Math.sin(se*37.1+2.1)*.6+Math.sin(se*53.9+.4)*.4,Ae=Math.sin(se*29.3+4.2),Xe=.02*a,de=jt*ae*.45+Math.sin(se*.9)*Xe,Mn=Ne*ae*.45+Math.sin(se*1.3+1)*Xe;pt+=X*de,Pt+=B*de,St+=Mn,this.cam.position.set(pt,St,Pt),this.cam.lookAt(bt+X*de*.3,zt+Mn*.3,q+B*de*.3);let Ce=e.vel.x*X+e.vel.z*B,pn=Ui(-Ce*.006*a,-.06,.06)+(S?(S.yaw>0?1:-1)*.05*w:0);this.roll+=(pn-this.roll)*en(3,t),this.cam.rotateZ(this.roll+Ae*ae*.05),this.fovKick+=(0-this.fovKick)*en(4,t);let mn=this.baseFov+(e.state==="dash"?7*a:0)+this.fovKick*a;this.fov+=(mn-this.fov)*en(6,t),Math.abs(this.cam.fov-this.fov)>.01&&(this.cam.fov=this.fov,this.cam.updateProjectionMatrix())}};var wm={Space:"jump",KeyJ:"attack",KeyK:"dash",ShiftLeft:"dash",ShiftRight:"dash",KeyU:"s1",KeyI:"s2",KeyO:"ult",Digit1:"s1",Digit2:"s2",Digit3:"ult"},Am=["jump","attack","dash","guard","s1","s2","ult"],ku=i=>Object.fromEntries(Am.map(t=>[t,i])),ll=56,hl=class{constructor(t,e){this.keys=new Set,this.held=ku(0),this.pressed=ku(!1),this.stickZone=n=>n<innerWidth*.45,this.onStickRest=null,this.stick={id:null,x:0,y:0,ox:0,oy:0},this.touchBtns=new Map,this.camPtr=null,this.camDX=0,this.camDY=0,this.mouseCam=null,this.padPrev=[],this.padHeldJump=!1,this.stickEl=t,this.knobEl=e,this.onDevice=null,this.enabled=!0,this.bind()}press(t){this.enabled&&(this.pressed[t]=!0)}bind(){addEventListener("keydown",e=>{e.target.closest&&e.target.closest(".ui")||(["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(e.code)&&e.preventDefault(),this.onDevice?.("keys"),!e.repeat&&wm[e.code]&&this.press(wm[e.code]),this.keys.add(e.code))}),addEventListener("keyup",e=>this.keys.delete(e.code)),addEventListener("blur",()=>{this.keys.clear(),this.releaseAll()});let t={passive:!1};document.addEventListener("pointerdown",e=>this.down(e),t),document.addEventListener("pointermove",e=>this.moveP(e),t),document.addEventListener("pointerup",e=>this.up(e),t),document.addEventListener("pointercancel",e=>this.up(e),t),document.addEventListener("contextmenu",e=>{e.target.closest(".ui")||e.preventDefault()}),document.addEventListener("touchstart",e=>{e.target.closest(".ui")||e.preventDefault()},t),document.addEventListener("touchmove",e=>{e.target.closest(".ui")||e.preventDefault()},t),document.addEventListener("gesturestart",e=>e.preventDefault(),t)}down(t){if(t.target.closest(".ui"))return;if(t.pointerType==="mouse"){t.button===0&&this.press("attack"),t.button===2&&(this.mouseCam={x:t.clientX,y:t.clientY}),this.onDevice?.("keys");return}this.onDevice?.("touch"),t.preventDefault();let e=t.target.closest("[data-btn]");if(e){let n=e.dataset.btn;this.touchBtns.set(t.pointerId,e),this.held[n]++,this.press(n),e.classList.add("on");return}if(this.stick.id===null&&this.stickZone(t.clientX,t.clientY)){let n=this.stick;n.id=t.pointerId,n.ox=t.clientX,n.oy=t.clientY,n.x=n.y=0,this.stickEl.style.left=`${t.clientX}px`,this.stickEl.style.top=`${t.clientY}px`,this.stickEl.classList.add("live"),this.knobEl.style.transform="translate(-50%,-50%)"}else this.camPtr===null&&(this.camPtr={id:t.pointerId,x:t.clientX,y:t.clientY})}moveP(t){if(t.pointerType==="mouse"){this.mouseCam&&(this.camDX+=(t.clientX-this.mouseCam.x)*.005,this.camDY+=(t.clientY-this.mouseCam.y)*.004,this.mouseCam={x:t.clientX,y:t.clientY});return}let e=this.stick;if(t.pointerId===e.id){let n=t.clientX-e.ox,s=t.clientY-e.oy,r=Math.hypot(n,s);if(r>ll){let a=(r-ll)/r;e.ox+=n*a,e.oy+=s*a,n=t.clientX-e.ox,s=t.clientY-e.oy,this.stickEl.style.left=`${e.ox}px`,this.stickEl.style.top=`${e.oy}px`}e.x=n/ll,e.y=s/ll,this.knobEl.style.transform=`translate(calc(-50% + ${n}px), calc(-50% + ${s}px))`}else this.camPtr&&t.pointerId===this.camPtr.id&&(this.camDX+=(t.clientX-this.camPtr.x)*.0065,this.camDY+=(t.clientY-this.camPtr.y)*.004,this.camPtr.x=t.clientX,this.camPtr.y=t.clientY)}up(t){if(t.pointerType==="mouse"){t.button===2&&(this.mouseCam=null);return}let e=this.touchBtns.get(t.pointerId);if(e){this.touchBtns.delete(t.pointerId);let n=e.dataset.btn;this.held[n]=Math.max(0,this.held[n]-1),this.held[n]||e.classList.remove("on")}t.pointerId===this.stick.id&&this.releaseStick(),this.camPtr&&t.pointerId===this.camPtr.id&&(this.camPtr=null)}releaseStick(){let t=this.stick;t.id=null,t.x=t.y=0,this.stickEl.classList.remove("live"),this.stickEl.style.left=this.stickEl.style.top="",this.knobEl.style.transform="translate(-50%,-50%)",this.onStickRest?.()}releaseAll(){this.releaseStick(),this.camPtr=null,this.mouseCam=null;for(let t of this.touchBtns.values())t.classList.remove("on");this.touchBtns.clear(),this.held=ku(0)}poll(t){let e=this.keys,n=(e.has("KeyD")||e.has("ArrowRight")?1:0)-(e.has("KeyA")||e.has("ArrowLeft")?1:0),s=(e.has("KeyW")||e.has("ArrowUp")?1:0)-(e.has("KeyS")||e.has("ArrowDown")?1:0),r=Math.hypot(n,s);r>1&&(n/=r,s/=r);let a=e.has("Space")||this.held.jump>0,o=e.has("KeyL")||this.held.guard>0;this.camDX+=((e.has("KeyE")?1:0)-(e.has("KeyQ")?1:0))*2.2*t;let c=this.stick;if(c.id!==null){let u=Math.hypot(c.x,c.y);if(u>.12){let d=Math.min(1,(u-.12)/.6);n=c.x/u*d,s=-c.y/u*d}}let l=navigator.getGamepads?navigator.getGamepads():[];for(let u of l){if(!u||!u.connected)continue;let d=S=>Math.abs(S)<.18?0:S,f=d(u.axes[0]||0),g=d(u.axes[1]||0),y=d(u.axes[2]||0),m=d(u.axes[3]||0),p=S=>!!(u.buttons[S]&&u.buttons[S].pressed),_=S=>p(S)&&!this.padPrev[S];(f||g||y||m||u.buttons.some(S=>S.pressed))&&this.onDevice?.("pad"),(f||g)&&(n=f,s=-g),this.camDX+=y*2.6*t,this.camDY+=m*1.3*t,_(0)&&this.press("jump"),_(2)&&this.press("attack"),_(1)&&this.press("dash"),_(3)&&this.press("s1"),_(5)&&this.press("s2"),_(7)&&this.press("ult"),p(0)&&(a=!0),(p(4)||p(6))&&(o=!0),this.padPrev=u.buttons.map(S=>S.pressed);break}let h={mx:n,my:s,jumpHeld:a,guard:o,jump:this.pressed.jump,attack:this.pressed.attack,dash:this.pressed.dash,s1:this.pressed.s1,s2:this.pressed.s2,ult:this.pressed.ult,camDX:this.camDX,camDY:this.camDY};for(let u of Am)this.pressed[u]=!1;return this.camDX=this.camDY=0,this.enabled||(h.mx=h.my=0,h.jumpHeld=h.guard=!1,h.camDX=h.camDY=0),h}};var _E=new k(0,1,0),WS=new k,ul=class{constructor(t,e){this.scene=t,this.world=e,this.mats={},this.decalMats={};let n=new tr(.07,1);this.drops=Array.from({length:80},()=>{let c=new Qt(n,this.ink(1382175));return c.visible=!1,t.add(c),{m:c,v:new k,life:0,color:0}});let s=new jr(1,14);this.decals=Array.from({length:140},()=>{let c=new Qt(s,this.decalMat(1382175));return c.visible=!1,c.renderOrder=1,t.add(c),c}),this.di=0;let r=new er(.7,.8,36);this.rings=Array.from({length:8},()=>{let c=new Qt(r,new Ve({color:1382175,transparent:!0,depthWrite:!1,side:gn}));return c.visible=!1,c.renderOrder=3,t.add(c),{m:c,life:0,dur:.2,s:1}}),this.ri=0;let a=new er(.86,1,48);a.rotateX(-Math.PI/2),this.shocks=Array.from({length:4},()=>{let c=new Qt(a,new Ve({color:1382175,transparent:!0,depthWrite:!1,side:gn}));return c.visible=!1,c.renderOrder=2,t.add(c),{m:c,life:0,dur:.4,r:2}}),this.si=0;let o=new tr(1,1);this.puffs=Array.from({length:14},()=>{let c=new Qt(o,new Ve({color:3816774,transparent:!0,depthWrite:!1}));return c.visible=!1,c.renderOrder=4,t.add(c),{m:c,life:0,dur:1,s:1,v:new k}}),this.pi=0,this.ghostSets=new Map,this.budget=1}puff(t,e,n,s=1,r=6,a=3816774,o=1.1){for(let c=0;c<r;c++){let l=this.puffs[this.pi];this.pi=(this.pi+1)%this.puffs.length;let h=Math.random()*Math.PI*2,u=Math.random()*.6*s;l.m.position.set(t+Math.cos(h)*u,e+Math.random()*.8*s,n+Math.sin(h)*u),l.v.set(Math.cos(h)*.8,.4+Math.random()*.6,Math.sin(h)*.8),l.m.material.color.setHex(a),l.s=s*(.55+Math.random()*.4),l.life=l.dur=o*(.75+Math.random()*.5),l.m.visible=!0}}shock(t,e,n,s,r=!1){let a=this.shocks[this.si];this.si=(this.si+1)%this.shocks.length,a.m.position.set(t,e+.04,n),a.life=a.dur=r?.55:.38,a.r=s,a.m.visible=!0;for(let o=0;o<(r?18:10);o++){let c=o/(r?18:10)*Math.PI*2;this.decal(t+Math.cos(c)*s*.55,e,n+Math.sin(c)*s*.55,0,1,0,.12+Math.random()*.15,1382175)}this.splash(t,e+.2,n,0,0,1382175,r?16:8,r?1.3:.9)}ink(t){return this.mats[t]||(this.mats[t]=new Ve({color:t}))}decalMat(t){return this.decalMats[t]||(this.decalMats[t]=new Ve({color:t,transparent:!0,opacity:.85,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}))}splash(t,e,n,s,r,a,o,c=1){o=Math.max(1,Math.round(o*this.budget));for(let l=0;l<o;l++){let h=this.drops.find(d=>d.life<=0)||this.drops[Math.random()*this.drops.length|0];h.m.position.set(t,e,n),h.m.material=this.ink(a),h.color=a;let u=(3+Math.random()*7)*c;h.v.set(s*u+(Math.random()-.5)*5,1.5+Math.random()*5*c,r*u+(Math.random()-.5)*5),h.life=1.6,h.m.scale.setScalar(.6+Math.random()*1.1),h.m.visible=!0}}decal(t,e,n,s,r,a,o,c){let l=this.decals[this.di];this.di=(this.di+1)%this.decals.length,l.material=this.decalMat(c),l.position.set(t+s*.012,e+r*.012,n+a*.012),l.lookAt(WS.set(t+s,e+r,n+a)),l.rotateZ(Math.random()*6.28),l.scale.set(o*(.8+Math.random()*.5),o*(.8+Math.random()*.5),1),l.visible=!0}ring(t,e,n,s=1,r=1382175){let a=this.rings[this.ri];this.ri=(this.ri+1)%this.rings.length,a.m.position.set(t,e,n),a.m.material.color.setHex(r),a.life=a.dur=.2+.08*s,a.s=s,a.m.visible=!0}ghost(t){let e=this.ghostSets.get(t);if(!e){e={i:0,list:[]};for(let s=0;s<7;s++){let r=new Ve({color:t.mat.color,transparent:!0,opacity:0,depthWrite:!1}),a=t.meshes.map(o=>{let c=new Qt(o.geometry,r);return c.matrixAutoUpdate=!1,c.visible=!1,this.scene.add(c),c});e.list.push({mat:r,meshes:a,life:0})}this.ghostSets.set(t,e)}let n=e.list[e.i];e.i=(e.i+1)%e.list.length,t.meshes.forEach((s,r)=>{n.meshes[r].matrix.copy(s.matrixWorld),n.meshes[r].matrixWorldNeedsUpdate=!0,n.meshes[r].visible=!0}),n.life=.22,n.mat.opacity=.4}update(t,e,n){let s=this.world;if(t>0){for(let r of this.drops){if(r.life<=0)continue;r.life-=t,r.v.y-=30*t;let a=r.m.position;a.addScaledVector(r.v,t);let o=s.groundAt(a.x,a.z,.01,a.y+.3),c=s.half-.02;if(a.y<=o)this.decal(a.x,o,a.z,0,1,0,.06+Math.random()*.12*r.m.scale.x,r.color),r.life=0;else if(Math.abs(a.x)>c||Math.abs(a.z)>c){let l=Math.abs(a.x)>c?-Math.sign(a.x):0,h=l?0:-Math.sign(a.z);this.decal(Math.max(-c,Math.min(c,a.x)),a.y,Math.max(-c,Math.min(c,a.z)),l,0,h,.1+Math.random()*.12,r.color),r.life=0}r.life<=0&&(r.m.visible=!1)}for(let r of this.ghostSets.values())for(let a of r.list)a.life<=0||(a.life-=t,a.mat.opacity=Math.max(0,a.life/.22)*.4,a.life<=0&&a.meshes.forEach(o=>o.visible=!1))}for(let r of this.shocks){if(r.life<=0)continue;r.life-=e;let a=1-Math.max(0,r.life)/r.dur;r.m.scale.setScalar(.2+r.r*Math.sqrt(a)),r.m.material.opacity=(1-a)*.85,r.life<=0&&(r.m.visible=!1)}for(let r of this.puffs){if(r.life<=0)continue;r.life-=e;let a=1-Math.max(0,r.life)/r.dur;r.m.position.addScaledVector(r.v,e),r.m.scale.setScalar(r.s*(.4+.9*Math.sqrt(a))),r.m.material.opacity=(1-a)*.55,r.life<=0&&(r.m.visible=!1)}for(let r of this.rings){if(r.life<=0)continue;r.life-=e;let a=1-Math.max(0,r.life)/r.dur;r.m.quaternion.copy(n.quaternion),r.m.scale.setScalar(r.s*(.3+1.05*Math.sqrt(a))),r.m.material.opacity=(1-a)*.75,r.life<=0&&(r.m.visible=!1)}}clearMarks(){for(let t of this.decals)t.visible=!1}},dl=class{constructor(){this.ctx=null,this.on=!0}unlock(){try{if(!this.ctx){let t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.ctx=new t,this.out=this.ctx.createGain(),this.out.gain.value=.7,this.out.connect(this.ctx.destination);let e=this.ctx.sampleRate;this.noise=this.ctx.createBuffer(1,e,this.ctx.sampleRate);let n=this.noise.getChannelData(0);for(let s=0;s<e;s++)n[s]=Math.random()*2-1}this.ctx.state==="suspended"&&this.ctx.resume()}catch{this.ctx=null}}tone(t,e,n,s,r="sine",a=0){let o=this.ctx,c=o.currentTime+a,l=o.createOscillator(),h=o.createGain();l.type=r,l.frequency.setValueAtTime(t,c),l.frequency.exponentialRampToValueAtTime(Math.max(20,e),c+n),h.gain.setValueAtTime(s,c),h.gain.exponentialRampToValueAtTime(.001,c+n),l.connect(h).connect(this.out),l.start(c),l.stop(c+n+.02)}hiss(t,e,n,s,r=1,a="bandpass"){let o=this.ctx,c=o.currentTime,l=o.createBufferSource(),h=o.createBiquadFilter(),u=o.createGain();l.buffer=this.noise,h.type=a,h.Q.value=r,h.frequency.setValueAtTime(t,c),h.frequency.exponentialRampToValueAtTime(e,c+n),u.gain.setValueAtTime(1e-4,c),u.gain.exponentialRampToValueAtTime(s,c+Math.min(.02,n*.3)),u.gain.exponentialRampToValueAtTime(.001,c+n),l.connect(h).connect(u).connect(this.out),l.start(c,Math.random()*.5),l.stop(c+n+.02)}play(t,e=1){if(!this.on||!this.ctx||this.ctx.state!=="running")return;let n=.92+Math.random()*.16;switch(t){case"hit":this.tone(170*n,50,.14+.1*e,.35+.35*e),this.hiss(2600*n,1200,.06,.25+.2*e,.9),e>.8&&this.tone(95,32,.3,.45);break;case"swing":this.hiss(700*n,2300,.12,.05*e+.02,1.4);break;case"dash":this.hiss(500*n,3200,.18,.1,1.2);break;case"jump":this.tone(240*n,380,.08,.05,"triangle");break;case"jump2":this.tone(380*n,640,.1,.05,"triangle"),this.hiss(900,2600,.14,.05,1.2);break;case"land":this.tone(110*n,45,.1,.04+.12*e);break;case"splat":this.tone(120,30,.35,.65),this.hiss(900,200,.25,.35,.7,"lowpass");break;case"bounce":this.tone(150*n,40,.25,.5),this.hiss(600,150,.18,.25,.7,"lowpass");break;case"thud":this.tone(90*n,35,.2,.25*e+.05);break;case"block":this.hiss(3200,1800,.05,.2,2),this.tone(420*n,300,.07,.1,"square");break;case"parry":this.tone(880,1320,.18,.16,"triangle"),this.tone(1320,1760,.3,.09,"sine",.05),this.hiss(4200,2e3,.08,.2,1.5);break;case"dodge":this.hiss(1200,4200,.25,.12,1.5),this.tone(600,900,.2,.04);break;case"chase":this.hiss(400,5200,.24,.16,1.2),this.tone(220,660,.2,.06,"triangle");break;case"climb":this.tone(300*n,430,.06,.05,"triangle");break;case"ko":this.tone(140,30,.9,.7),this.hiss(800,100,.6,.4,.7,"lowpass");break;case"ult":this.tone(220,880,.35,.12,"sawtooth"),this.tone(440,1320,.45,.08,"triangle",.08),this.hiss(300,6e3,.5,.12,.8);break;case"shock":this.tone(90*n,28,.45,.6),this.hiss(1200,120,.4,.35,.7,"lowpass");break;case"blink":this.hiss(6e3,800,.18,.12,2),this.tone(900,300,.15,.05,"triangle");break;case"grab":this.tone(200*n,140,.1,.25,"square");break;case"kunai":this.hiss(2500*n,6e3,.1,.08,3);break}}},Aa=class{constructor(t,e=1382175,n=14){this.n=n,this.pts=[],this.life=.18,this.p=new Float32Array(n*6),this.c=new Float32Array(n*8);let s=new Ee;s.setAttribute("position",new Rn(this.p,3)),s.setAttribute("color",new Rn(this.c,4));let r=[];for(let a=0;a<n-1;a++){let o=a*2;r.push(o,o+1,o+2,o+1,o+3,o+2)}s.setIndex(r),s.setDrawRange(0,0),this.geo=s,this.mesh=new Qt(s,new Ve({vertexColors:!0,transparent:!0,side:gn,depthWrite:!1})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=4,t.add(this.mesh),this.col=new Xt(e)}push(t,e){let n=this.pts[0];if(n&&n.t.distanceToSquared(e)<4e-4)return;let s=this.pts.length>=this.n?this.pts.pop():{b:new k,t:new k,age:0};s.b.copy(t),s.t.copy(e),s.age=0,this.pts.unshift(s)}cut(){this.cutting=!0}update(t){let e=this.pts;for(let s of e)s.age+=t;for(;e.length&&e[e.length-1].age>this.life;)e.pop();let n=e.length;for(let s=0;s<n;s++){let r=e[s],a=Math.max(0,1-r.age/this.life)*(1-s/this.n)*.95;this.p.set([r.b.x,r.b.y,r.b.z,r.t.x,r.t.y,r.t.z],s*6),this.c.set([this.col.r,this.col.g,this.col.b,a*.45,this.col.r,this.col.g,this.col.b,a],s*8)}this.geo.attributes.position.needsUpdate=!0,this.geo.attributes.color.needsUpdate=!0,this.geo.setDrawRange(0,n>=2?(n-1)*6:0)}};var xr={easy:{skill:.12,think:.42,react:.34,guardIdle:.1,block:.2,parry:0,dodge:.05,combo:.45,chase:0,tech:.15,aggro:.45,rest:[.8,1.6]},normal:{skill:.3,think:.26,react:.22,guardIdle:.22,block:.42,parry:.1,dodge:.15,combo:.75,chase:.4,tech:.4,aggro:.7,rest:[.4,1]},hard:{skill:.55,think:.15,react:.15,guardIdle:.3,block:.5,parry:.3,dodge:.3,combo:.95,chase:.85,tech:.75,aggro:.9,rest:[.15,.55]}},fl=class{constructor(t,e){this.me=t,this.foe=e,this.D=xr.normal,this.reset()}reset(){this.t=0,this.plan="approach",this.planT=.6,this.side=1,this.guardUntil=0,this.seen=null,this.reaction=null,this.reactAt=0,this.repress=!1,this.decided=null,this.cont=!1,this.doChase=!1,this.chasing=!1,this.restT=.8,this.prevState="move",this.stuckT=0,this.kickNext=!1,this.techRolled=!1,this.techGo=!1}update(t){let e=this.me,n=this.foe,s=this.D,r={mx:0,mz:0,jumpHeld:!0,guard:!1,jump:!1,attack:!1,dash:!1,s1:!1,s2:!1,ult:!1};if(this.t+=t,this.planT-=t,this.restT-=t,e.ko||n.ko)return r;if(n.hidden>0&&e.state!=="launched"){if(this.lost||(this.lost=!0,this.seenAt={x:n.pos.x,z:n.pos.z},this.reaction=null,this.guardUntil=0),e.state==="move"||e.state==="guard"){let y=this.seenAt.x+Math.cos(this.t*1.7)*3,m=this.seenAt.z+Math.sin(this.t*1.3)*3,p=y-e.pos.x,_=m-e.pos.z,T=Math.hypot(p,_)||1;T>.6&&(r.mx=p/T*.5,r.mz=_/T*.5)}return r}this.lost=!1;let a=n.pos.x-e.pos.x,o=n.pos.z-e.pos.z,c=Math.hypot(a,o)||.001,l=n.pos.y-e.pos.y,h=a/c,u=o/c,d=(y=1)=>{r.mx=h*y,r.mz=u*y};if(this.prevState==="attack"&&e.state!=="attack"&&e.state!=="chase"){let[y,m]=s.rest;this.restT=y+Math.random()*(m-y),this.planT=0}if(this.prevState=e.state,e.state==="launched")return!this.techRolled&&e.st>.35&&e.lastHitT>.3&&(this.techRolled=!0,this.techGo=Math.random()<s.tech),this.techGo&&(r.jump=!0),r;this.techRolled=!1,this.techGo=!1;let f=n.state==="attack"?n.atk:n.state==="skill"?n.skill:null;if(f&&f!==this.seen&&c<3.6){this.seen=f;let y=Math.random();this.reaction=y<s.parry?"parry":y<s.parry+s.block?"block":y<s.parry+s.block+s.dodge?"dodge":null,this.reactAt=this.t+s.react*(.75+Math.random()*.5)}if(this.reaction&&this.t>=this.reactAt&&(e.state==="move"||e.state==="guard")&&(this.reaction==="dodge"?(r.dash=!0,r.mx=-u*this.side,r.mz=h*this.side):(this.reaction==="parry"&&(this.repress=!0),this.guardUntil=this.t+.5),this.reaction=null),this.t<this.guardUntil&&(r.guard=!0),this.repress&&(r.guard=!1,this.repress=!1),e.state==="dash"&&this.kickNext)return r.attack=!0,this.kickNext=!1,r;if(e.state==="attack"&&e.atk){let y=e.atk;return y.hit&&this.decided!==y&&(this.decided=y,this.cont=Math.random()<s.combo,this.doChase=e.chaseT>0&&Math.random()<s.chase),y.hit&&(this.doChase&&e.canChase(n)?(r.dash=!0,this.doChase=!1,this.chasing=!0):this.cont&&y.ph>=1&&(r.attack=!0)),r}if(e.state==="chase")return Math.hypot(c,l)<2.6&&(r.attack=!0),r;if(e.state==="skill")return d(1),r;if(!e.grounded&&this.chasing&&n.state==="launched"&&Math.hypot(c,l)<3)return d(.6),r.attack=Math.random()<s.combo,r;if(e.grounded&&(this.chasing=!1),e.state!=="move"&&e.state!=="guard")return r;if(this.planT<=0){if(this.planT=s.think*(.8+Math.random()*.8),this.restT<=0&&n.state!=="down"&&n.state!=="getup")for(let m=2;m>=0;m--){let p=e.abil&&e.abil[m];if(!p)continue;if((m===2?e.ult>=100:e.cd[m]<=0)&&p.aiWhen(e,n,c,l)&&Math.random()<s.skill*(m===2?1.6:1))return r[["s1","s2","ult"][m]]=!0,d(.3),r}let y=Math.random();n.state==="down"||n.state==="getup"?this.plan=y<.5?"approach":"strafe":this.restT>0?this.plan=y<.55?"strafe":y<.85?"backoff":"guard":c>7?this.plan=y<.3*s.aggro&&c<11?"dashIn":"approach":c>2.3?this.plan=y<s.aggro*.65?"approach":y<s.aggro*.65+.15?"dashKick":"strafe":this.plan=y<s.aggro?"attack":y<s.aggro+s.guardIdle?"guard":"backoff",Math.random()<.3&&(this.side=-this.side)}switch(this.plan){case"approach":d(1);break;case"dashIn":d(1),c>5&&(r.dash=!0),this.plan="approach";break;case"dashKick":d(1),c<6.5&&c>2.4&&Math.abs(l)<1&&(r.dash=!0,this.kickNext=!0),this.plan="approach";break;case"strafe":r.mx=-u*this.side*.75+h*.2,r.mz=h*this.side*.75+u*.2;break;case"backoff":r.mx=-h*.8,r.mz=-u*.8;break;case"guard":r.guard=!0;break;case"attack":c<2.2&&Math.abs(l)<1.5?(r.attack=!0,this.plan="wait"):d(1);break;default:break}e.grounded&&l>1.2&&c<6&&(this.plan==="approach"||this.plan==="attack")&&(d(1),r.jump=!0),!e.grounded&&l>.6&&e.vel.y<2&&e.airJumps>0&&c<6&&(d(1),r.jump=!0),!e.grounded&&Math.hypot(c,l)<2.2&&Math.random()<s.aggro*.5&&(r.attack=!0),e.grounded&&n.grounded===!1&&l>.8&&l<3&&c<2.5&&Math.random()<s.aggro*t*3&&(r.jump=!0);let g=Math.hypot(r.mx,r.mz)>.5;return e.grounded&&g&&Math.hypot(e.vel.x,e.vel.z)<1?this.stuckT+=t:this.stuckT=0,this.stuckT>.3&&(r.jump=!0,this.stuckT=0),r.guard&&!r.dash&&!r.attack&&!r.jump&&(r.mx*=.5,r.mz*=.5),r}};var Du=[{id:"bAtk",size:94,font:18},{id:"bJump",size:70,font:15},{id:"bDash",size:70,font:15},{id:"bGuard",size:64,font:14},{id:"bS1",size:58,font:12},{id:"bS2",size:58,font:12},{id:"bUlt",size:64,font:12}],XS={bAtk:"Hit",bJump:"Jump",bDash:"Dash",bGuard:"Guard",bS1:"Skill 1",bS2:"Skill 2",bUlt:"Ultimate",stick:"Joystick"},YS={land:{bJump:[110,180],bGuard:[110,135],bDash:[110,90],bS1:[195,170],bS2:[195,132],bUlt:[195,95]},port:{bJump:[110,180],bGuard:[110,135],bDash:[110,90],bS1:[190,150],bS2:[190,120],bUlt:[190,92]}},Cm="sf-layout",pl=(i,t,e)=>i<t?t:i>e?e:i,ei=i=>document.getElementById(i),ml=class{constructor(){this.saved={};try{this.saved=JSON.parse(localStorage.getItem(Cm)||"{}")||{}}catch{this.saved={}}this.editing=!1,this.sel=null,this.drag=null,this.onDone=null,addEventListener("resize",()=>this.apply()),this.bindEditor(),this.apply()}orient(){return innerWidth>=innerHeight?"land":"port"}defaults(){let t=this.orient(),e=innerHeight,n=t==="land"?pl((e-70)/290,.72,1):1,s=t==="land"?pl(e/390,.82,1):1,r=69*s,a=73*s,o={bAtk:{x:r,y:a,s:94*s}};for(let c of Du){if(c.id==="bAtk")continue;let[l,h]=YS[t][c.id],u=h*Math.PI/180;o[c.id]={x:r-l*n*Math.cos(u),y:a+l*n*Math.sin(u),s:c.size*s}}return o.stick={x:86,y:92,s:116},o}current(){return{...this.defaults(),...this.saved[this.orient()]||{}}}apply(){let t=this.L=this.current();for(let e of Du){let n=ei(e.id),s=t[e.id];!n||!s||(n.style.width=n.style.height=`${s.s}px`,n.style.right=`calc(${(s.x-s.s/2).toFixed(1)}px + env(safe-area-inset-right))`,n.style.bottom=`calc(${(s.y-s.s/2).toFixed(1)}px + env(safe-area-inset-bottom))`,n.style.fontSize=`${Math.round(e.font*Math.min(1.3,s.s/e.size))}px`)}this.restStick()}restStick(){let t=this.L.stick,e=ei("stick"),n=ei("knob");!e||e.classList.contains("live")||(e.style.left=`calc(${t.x.toFixed(1)}px + env(safe-area-inset-left))`,e.style.top=`calc(100% - ${t.y.toFixed(1)}px - env(safe-area-inset-bottom))`,e.style.width=e.style.height=`${t.s}px`,n.style.width=n.style.height=`${Math.round(t.s*.47)}px`)}inStickZone(t,e){let n=this.L.stick,s=n.x,r=innerHeight-n.y;return Math.hypot(t-s,e-r)<n.s*1.3?!0:s<innerWidth/2&&t<innerWidth*.45}save(){try{localStorage.setItem(Cm,JSON.stringify(this.saved))}catch{}}set(t,e){let n=this.orient();this.saved[n]=this.saved[n]||{},this.saved[n][t]=e,this.apply()}enter(){this.editing=!0,document.body.classList.add("editing"),ei("editBar").hidden=!1,this.select("bAtk")}exit(){this.editing=!1,this.drag=null,document.body.classList.remove("editing"),ei("editBar").hidden=!0;for(let t of document.querySelectorAll(".lsel"))t.classList.remove("lsel");this.save(),this.onDone?.()}baseSize(t){return t==="stick"?116:Du.find(e=>e.id===t).size}select(t){this.sel=t;for(let n of document.querySelectorAll(".lsel"))n.classList.remove("lsel");ei(t).classList.add("lsel"),ei("editName").textContent=XS[t];let e=this.defaults()[t];ei("editSize").value=String(Math.round(this.L[t].s/e.s*100))}bindEditor(){let t={capture:!0,passive:!1};document.addEventListener("pointerdown",n=>{if(!this.editing||n.target.closest("#editBar"))return;n.preventDefault(),n.stopPropagation();let s=n.target.closest("[data-btn], #stick");if(!s)return;this.select(s.id);let r=this.L[s.id];this.drag={id:s.id,pid:n.pointerId,sx:n.clientX,sy:n.clientY,x0:r.x,y0:r.y}},t),document.addEventListener("pointermove",n=>{if(!this.editing)return;n.target.closest("#editBar")||n.stopPropagation();let s=this.drag;if(!s||n.pointerId!==s.pid)return;n.preventDefault();let r=this.L[s.id],a=r.s/2,o=n.clientX-s.sx,c=n.clientY-s.sy,l=s.id==="stick"?s.x0+o:s.x0-o;this.set(s.id,{x:pl(l,a,innerWidth-a),y:pl(s.y0-c,a,innerHeight-a),s:r.s})},t);let e=n=>{this.editing&&(n.target.closest("#editBar")||n.stopPropagation(),this.drag&&n.pointerId===this.drag.pid&&(this.drag=null))};document.addEventListener("pointerup",e,t),document.addEventListener("pointercancel",e,t),ei("editSize").addEventListener("input",n=>{if(!this.sel)return;let s=this.defaults()[this.sel],r=this.L[this.sel];this.set(this.sel,{x:r.x,y:r.y,s:s.s*(+n.target.value/100)})}),ei("editReset").addEventListener("click",()=>{delete this.saved[this.orient()],this.apply(),this.sel&&this.select(this.sel)}),ei("editDone").addEventListener("click",()=>this.exit())}};var Nu=class{constructor(){this.encoder=new TextEncoder,this._pieces=[],this._parts=[]}append_buffer(t){this.flush(),this._parts.push(t)}append(t){this._pieces.push(t)}flush(){if(this._pieces.length>0){let t=new Uint8Array(this._pieces);this._parts.push(t),this._pieces=[]}}toArrayBuffer(){let t=[];for(let e of this._parts)t.push(e);return qS(t).buffer}};function qS(i){let t=0;for(let s of i)t+=s.byteLength;let e=new Uint8Array(t),n=0;for(let s of i){let r=new Uint8Array(s.buffer,s.byteOffset,s.byteLength);e.set(r,n),n+=s.byteLength}return e}function Fu(i){return new Uu(i).unpack()}function zu(i){let t=new Ou,e=t.pack(i);return e instanceof Promise?e.then(()=>t.getBuffer()):t.getBuffer()}var Uu=class{constructor(t){this.index=0,this.dataBuffer=t,this.dataView=new Uint8Array(this.dataBuffer),this.length=this.dataBuffer.byteLength}unpack(){let t=this.unpack_uint8();if(t<128)return t;if((t^224)<32)return(t^224)-32;let e;if((e=t^160)<=15)return this.unpack_raw(e);if((e=t^176)<=15)return this.unpack_string(e);if((e=t^144)<=15)return this.unpack_array(e);if((e=t^128)<=15)return this.unpack_map(e);switch(t){case 192:return null;case 193:return;case 194:return!1;case 195:return!0;case 202:return this.unpack_float();case 203:return this.unpack_double();case 204:return this.unpack_uint8();case 205:return this.unpack_uint16();case 206:return this.unpack_uint32();case 207:return this.unpack_uint64();case 208:return this.unpack_int8();case 209:return this.unpack_int16();case 210:return this.unpack_int32();case 211:return this.unpack_int64();case 212:return;case 213:return;case 214:return;case 215:return;case 216:return e=this.unpack_uint16(),this.unpack_string(e);case 217:return e=this.unpack_uint32(),this.unpack_string(e);case 218:return e=this.unpack_uint16(),this.unpack_raw(e);case 219:return e=this.unpack_uint32(),this.unpack_raw(e);case 220:return e=this.unpack_uint16(),this.unpack_array(e);case 221:return e=this.unpack_uint32(),this.unpack_array(e);case 222:return e=this.unpack_uint16(),this.unpack_map(e);case 223:return e=this.unpack_uint32(),this.unpack_map(e)}}unpack_uint8(){let t=this.dataView[this.index]&255;return this.index++,t}unpack_uint16(){let t=this.read(2),e=(t[0]&255)*256+(t[1]&255);return this.index+=2,e}unpack_uint32(){let t=this.read(4),e=((t[0]*256+t[1])*256+t[2])*256+t[3];return this.index+=4,e}unpack_uint64(){let t=this.read(8),e=((((((t[0]*256+t[1])*256+t[2])*256+t[3])*256+t[4])*256+t[5])*256+t[6])*256+t[7];return this.index+=8,e}unpack_int8(){let t=this.unpack_uint8();return t<128?t:t-256}unpack_int16(){let t=this.unpack_uint16();return t<32768?t:t-65536}unpack_int32(){let t=this.unpack_uint32();return t<2**31?t:t-2**32}unpack_int64(){let t=this.unpack_uint64();return t<2**63?t:t-2**64}unpack_raw(t){if(this.length<this.index+t)throw new Error(`BinaryPackFailure: index is out of range ${this.index} ${t} ${this.length}`);let e=this.dataBuffer.slice(this.index,this.index+t);return this.index+=t,e}unpack_string(t){let e=this.read(t),n=0,s="",r,a;for(;n<t;)r=e[n],r<160?(a=r,n++):(r^192)<32?(a=(r&31)<<6|e[n+1]&63,n+=2):(r^224)<16?(a=(r&15)<<12|(e[n+1]&63)<<6|e[n+2]&63,n+=3):(a=(r&7)<<18|(e[n+1]&63)<<12|(e[n+2]&63)<<6|e[n+3]&63,n+=4),s+=String.fromCodePoint(a);return this.index+=t,s}unpack_array(t){let e=new Array(t);for(let n=0;n<t;n++)e[n]=this.unpack();return e}unpack_map(t){let e={};for(let n=0;n<t;n++){let s=this.unpack();e[s]=this.unpack()}return e}unpack_float(){let t=this.unpack_uint32(),e=t>>31,n=(t>>23&255)-127,s=t&8388607|8388608;return(e===0?1:-1)*s*2**(n-23)}unpack_double(){let t=this.unpack_uint32(),e=this.unpack_uint32(),n=t>>31,s=(t>>20&2047)-1023,a=(t&1048575|1048576)*2**(s-20)+e*2**(s-52);return(n===0?1:-1)*a}read(t){let e=this.index;if(e+t<=this.length)return this.dataView.subarray(e,e+t);throw new Error("BinaryPackFailure: read index out of range")}},Ou=class{getBuffer(){return this._bufferBuilder.toArrayBuffer()}pack(t){if(typeof t=="string")this.pack_string(t);else if(typeof t=="number")Math.floor(t)===t?this.pack_integer(t):this.pack_double(t);else if(typeof t=="boolean")t===!0?this._bufferBuilder.append(195):t===!1&&this._bufferBuilder.append(194);else if(t===void 0)this._bufferBuilder.append(192);else if(typeof t=="object")if(t===null)this._bufferBuilder.append(192);else{let e=t.constructor;if(t instanceof Array){let n=this.pack_array(t);if(n instanceof Promise)return n.then(()=>this._bufferBuilder.flush())}else if(t instanceof ArrayBuffer)this.pack_bin(new Uint8Array(t));else if("BYTES_PER_ELEMENT"in t){let n=t;this.pack_bin(new Uint8Array(n.buffer,n.byteOffset,n.byteLength))}else if(t instanceof Date)this.pack_string(t.toString());else{if(t instanceof Blob)return t.arrayBuffer().then(n=>{this.pack_bin(new Uint8Array(n)),this._bufferBuilder.flush()});if(e==Object||e.toString().startsWith("class")){let n=this.pack_object(t);if(n instanceof Promise)return n.then(()=>this._bufferBuilder.flush())}else throw new Error(`Type "${e.toString()}" not yet supported`)}}else throw new Error(`Type "${typeof t}" not yet supported`);this._bufferBuilder.flush()}pack_bin(t){let e=t.length;if(e<=15)this.pack_uint8(160+e);else if(e<=65535)this._bufferBuilder.append(218),this.pack_uint16(e);else if(e<=4294967295)this._bufferBuilder.append(219),this.pack_uint32(e);else throw new Error("Invalid length");this._bufferBuilder.append_buffer(t)}pack_string(t){let e=this._textEncoder.encode(t),n=e.length;if(n<=15)this.pack_uint8(176+n);else if(n<=65535)this._bufferBuilder.append(216),this.pack_uint16(n);else if(n<=4294967295)this._bufferBuilder.append(217),this.pack_uint32(n);else throw new Error("Invalid length");this._bufferBuilder.append_buffer(e)}pack_array(t){let e=t.length;if(e<=15)this.pack_uint8(144+e);else if(e<=65535)this._bufferBuilder.append(220),this.pack_uint16(e);else if(e<=4294967295)this._bufferBuilder.append(221),this.pack_uint32(e);else throw new Error("Invalid length");let n=s=>{if(s<e){let r=this.pack(t[s]);return r instanceof Promise?r.then(()=>n(s+1)):n(s+1)}};return n(0)}pack_integer(t){if(t>=-32&&t<=127)this._bufferBuilder.append(t&255);else if(t>=0&&t<=255)this._bufferBuilder.append(204),this.pack_uint8(t);else if(t>=-128&&t<=127)this._bufferBuilder.append(208),this.pack_int8(t);else if(t>=0&&t<=65535)this._bufferBuilder.append(205),this.pack_uint16(t);else if(t>=-32768&&t<=32767)this._bufferBuilder.append(209),this.pack_int16(t);else if(t>=0&&t<=4294967295)this._bufferBuilder.append(206),this.pack_uint32(t);else if(t>=-2147483648&&t<=2147483647)this._bufferBuilder.append(210),this.pack_int32(t);else if(t>=-9223372036854776e3&&t<=9223372036854776e3)this._bufferBuilder.append(211),this.pack_int64(t);else if(t>=0&&t<=18446744073709552e3)this._bufferBuilder.append(207),this.pack_uint64(t);else throw new Error("Invalid integer")}pack_double(t){let e=0;t<0&&(e=1,t=-t);let n=Math.floor(Math.log(t)/Math.LN2),s=t/2**n-1,r=Math.floor(s*2**52),a=2**32,o=e<<31|n+1023<<20|r/a&1048575,c=r%a;this._bufferBuilder.append(203),this.pack_int32(o),this.pack_int32(c)}pack_object(t){let e=Object.keys(t),n=e.length;if(n<=15)this.pack_uint8(128+n);else if(n<=65535)this._bufferBuilder.append(222),this.pack_uint16(n);else if(n<=4294967295)this._bufferBuilder.append(223),this.pack_uint32(n);else throw new Error("Invalid length");let s=r=>{if(r<e.length){let a=e[r];if(t.hasOwnProperty(a)){this.pack(a);let o=this.pack(t[a]);if(o instanceof Promise)return o.then(()=>s(r+1))}return s(r+1)}};return s(0)}pack_uint8(t){this._bufferBuilder.append(t)}pack_uint16(t){this._bufferBuilder.append(t>>8),this._bufferBuilder.append(t&255)}pack_uint32(t){let e=t&4294967295;this._bufferBuilder.append((e&4278190080)>>>24),this._bufferBuilder.append((e&16711680)>>>16),this._bufferBuilder.append((e&65280)>>>8),this._bufferBuilder.append(e&255)}pack_uint64(t){let e=t/4294967296,n=t%2**32;this._bufferBuilder.append((e&4278190080)>>>24),this._bufferBuilder.append((e&16711680)>>>16),this._bufferBuilder.append((e&65280)>>>8),this._bufferBuilder.append(e&255),this._bufferBuilder.append((n&4278190080)>>>24),this._bufferBuilder.append((n&16711680)>>>16),this._bufferBuilder.append((n&65280)>>>8),this._bufferBuilder.append(n&255)}pack_int8(t){this._bufferBuilder.append(t&255)}pack_int16(t){this._bufferBuilder.append((t&65280)>>8),this._bufferBuilder.append(t&255)}pack_int32(t){this._bufferBuilder.append(t>>>24&255),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255)}pack_int64(t){let e=Math.floor(t/4294967296),n=t%2**32;this._bufferBuilder.append((e&4278190080)>>>24),this._bufferBuilder.append((e&16711680)>>>16),this._bufferBuilder.append((e&65280)>>>8),this._bufferBuilder.append(e&255),this._bufferBuilder.append((n&4278190080)>>>24),this._bufferBuilder.append((n&16711680)>>>16),this._bufferBuilder.append((n&65280)>>>8),this._bufferBuilder.append(n&255)}constructor(){this._bufferBuilder=new Nu,this._textEncoder=new TextEncoder}};var Pm=!0,Im=!0;function _r(i,t,e){let n=i.match(t);return n&&n.length>=e&&parseFloat(n[e],10)}function gi(i,t,e){if(!i.RTCPeerConnection)return;if(!Object.getOwnPropertyDescriptor(EventTarget.prototype,"addEventListener").writable){Ca("Unable to polyfill events");return}let s=i.RTCPeerConnection.prototype,r=s.addEventListener;s.addEventListener=function(o,c){if(o!==t)return r.apply(this,arguments);let l=h=>{let u=e(h);u&&(c.handleEvent?c.handleEvent(u):c(u))};return this._eventMap=this._eventMap||{},this._eventMap[t]||(this._eventMap[t]=new Map),this._eventMap[t].set(c,l),r.apply(this,[o,l])};let a=s.removeEventListener;s.removeEventListener=function(o,c){if(o!==t||!this._eventMap||!this._eventMap[t])return a.apply(this,arguments);if(!this._eventMap[t].has(c))return a.apply(this,arguments);let l=this._eventMap[t].get(c);return this._eventMap[t].delete(c),this._eventMap[t].size===0&&delete this._eventMap[t],Object.keys(this._eventMap).length===0&&delete this._eventMap,a.apply(this,[o,l])},Object.defineProperty(s,"on"+t,{get(){return this["_on"+t]},set(o){this["_on"+t]&&(this.removeEventListener(t,this["_on"+t]),delete this["_on"+t]),o&&this.addEventListener(t,this["_on"+t]=o)},enumerable:!0,configurable:!0})}function km(i){return typeof i!="boolean"?new Error("Argument type: "+typeof i+". Please use a boolean."):(Pm=i,i?"adapter.js logging disabled":"adapter.js logging enabled")}function Dm(i){return typeof i!="boolean"?new Error("Argument type: "+typeof i+". Please use a boolean."):(Im=!i,"adapter.js deprecation warnings "+(i?"disabled":"enabled"))}function Ca(){if(typeof window=="object"){if(Pm)return;typeof console<"u"&&typeof console.log=="function"&&console.log.apply(console,arguments)}}function yr(i,t){Im&&console.warn(i+" is deprecated, please use "+t+" instead.")}function Nm(i){let t={browser:null,version:null};if(typeof i>"u"||!i.navigator||!i.navigator.userAgent)return t.browser="Not a browser.",t;let{navigator:e}=i;if(e.userAgentData&&e.userAgentData.brands){let n=e.userAgentData.brands.find(s=>s.brand==="Chromium");if(n){let s=parseInt(n.version,10);if(s>=90)return{browser:"chrome",version:s}}}if(e.mozGetUserMedia)t.browser="firefox",t.version=parseInt(_r(e.userAgent,/Firefox\/(\d+)\./,1));else if(e.webkitGetUserMedia||i.isSecureContext===!1&&i.webkitRTCPeerConnection)t.browser="chrome",t.version=parseInt(_r(e.userAgent,/Chrom(e|ium)\/(\d+)\./,2))||null;else if(i.RTCPeerConnection&&e.userAgent.match(/AppleWebKit\/(\d+)\./))t.browser="safari",t.version=parseInt(_r(e.userAgent,/AppleWebKit\/(\d+)\./,1)),t.supportsUnifiedPlan=i.RTCRtpTransceiver&&"currentDirection"in i.RTCRtpTransceiver.prototype,t._safariVersion=_r(e.userAgent,/Version\/(\d+(\.?\d+))/,1);else return t.browser="Not a supported browser.",t;return t}function Lm(i){return Object.prototype.toString.call(i)==="[object Object]"}function Hu(i){return Lm(i)?Object.keys(i).reduce(function(t,e){let n=Lm(i[e]),s=n?Hu(i[e]):i[e],r=n&&!Object.keys(s).length;return s===void 0||r?t:Object.assign(t,{[e]:s})},{}):i}function Bu(i,t,e){!t||e.has(t.id)||(e.set(t.id,t),Object.keys(t).forEach(n=>{n.endsWith("Id")?Bu(i,i.get(t[n]),e):n.endsWith("Ids")&&t[n].forEach(s=>{Bu(i,i.get(s),e)})}))}function Gu(i,t,e){let n=e?"outbound-rtp":"inbound-rtp",s=new Map;if(t===null)return s;let r=[];return i.forEach(a=>{a.type==="track"&&a.trackIdentifier===t.id&&r.push(a)}),r.forEach(a=>{i.forEach(o=>{o.type===n&&o.trackId===a.id&&Bu(i,o,s)})}),s}var _l={};Ka(_l,{fixNegotiationNeeded:()=>$u,shimAddTrackRemoveTrack:()=>qu,shimAddTrackRemoveTrackWithNative:()=>Om,shimGetSendersWithDtmf:()=>Xu,shimGetUserMedia:()=>gl,shimMediaStream:()=>Vu,shimOnTrack:()=>Wu,shimPeerConnection:()=>xl,shimSenderReceiverGetStats:()=>Yu});var Um=Ca;function gl(i,t){if(t.version>=64)return;let e=i&&i.navigator;if(!e.mediaDevices)return;let n=function(o){if(typeof o!="object"||o.mandatory||o.optional)return o;let c={};return Object.keys(o).forEach(l=>{if(l==="require"||l==="advanced"||l==="mediaSource")return;let h=typeof o[l]=="object"?o[l]:{ideal:o[l]};h.exact!==void 0&&typeof h.exact=="number"&&(h.min=h.max=h.exact);let u=function(d,f){return d?d+f.charAt(0).toUpperCase()+f.slice(1):f==="deviceId"?"sourceId":f};if(h.ideal!==void 0){c.optional=c.optional||[];let d={};typeof h.ideal=="number"?(d[u("min",l)]=h.ideal,c.optional.push(d),d={},d[u("max",l)]=h.ideal,c.optional.push(d)):(d[u("",l)]=h.ideal,c.optional.push(d))}h.exact!==void 0&&typeof h.exact!="number"?(c.mandatory=c.mandatory||{},c.mandatory[u("",l)]=h.exact):["min","max"].forEach(d=>{h[d]!==void 0&&(c.mandatory=c.mandatory||{},c.mandatory[u(d,l)]=h[d])})}),o.advanced&&(c.optional=(c.optional||[]).concat(o.advanced)),c},s=function(o,c){if(t.version>=61)return c(o);if(o=JSON.parse(JSON.stringify(o)),o&&typeof o.audio=="object"){let l=function(h,u,d){u in h&&!(d in h)&&(h[d]=h[u],delete h[u])};o=JSON.parse(JSON.stringify(o)),l(o.audio,"autoGainControl","googAutoGainControl"),l(o.audio,"noiseSuppression","googNoiseSuppression"),o.audio=n(o.audio)}if(o&&typeof o.video=="object"){let l=o.video.facingMode;l=l&&(typeof l=="object"?l:{ideal:l});let h=t.version<66;if(l&&(l.exact==="user"||l.exact==="environment"||l.ideal==="user"||l.ideal==="environment")&&!(e.mediaDevices.getSupportedConstraints&&e.mediaDevices.getSupportedConstraints().facingMode&&!h)){delete o.video.facingMode;let u;if(l.exact==="environment"||l.ideal==="environment"?u=["back","rear"]:(l.exact==="user"||l.ideal==="user")&&(u=["front"]),u)return e.mediaDevices.enumerateDevices().then(d=>{d=d.filter(g=>g.kind==="videoinput");let f=d.find(g=>u.some(y=>g.label.toLowerCase().includes(y)));return!f&&d.length&&u.includes("back")&&(f=d[d.length-1]),f&&(o.video.deviceId=l.exact?{exact:f.deviceId}:{ideal:f.deviceId}),o.video=n(o.video),Um("chrome: "+JSON.stringify(o)),c(o)})}o.video=n(o.video)}return Um("chrome: "+JSON.stringify(o)),c(o)},r=function(o){return t.version>=64?o:{name:{PermissionDeniedError:"NotAllowedError",PermissionDismissedError:"NotAllowedError",InvalidStateError:"NotAllowedError",DevicesNotFoundError:"NotFoundError",ConstraintNotSatisfiedError:"OverconstrainedError",TrackStartError:"NotReadableError",MediaDeviceFailedDueToShutdown:"NotAllowedError",MediaDeviceKillSwitchOn:"NotAllowedError",TabCaptureError:"AbortError",ScreenCaptureError:"AbortError",DeviceCaptureError:"AbortError"}[o.name]||o.name,message:o.message,constraint:o.constraint||o.constraintName,toString(){return this.name+(this.message&&": ")+this.message}}},a=function(o,c,l){s(o,h=>{e.webkitGetUserMedia(h,c,u=>{l&&l(r(u))})})};if(e.getUserMedia=a.bind(e),e.mediaDevices.getUserMedia){let o=e.mediaDevices.getUserMedia.bind(e.mediaDevices);e.mediaDevices.getUserMedia=function(c){return s(c,l=>o(l).then(h=>{if(l.audio&&!h.getAudioTracks().length||l.video&&!h.getVideoTracks().length)throw h.getTracks().forEach(u=>{u.stop()}),new DOMException("","NotFoundError");return h},h=>Promise.reject(r(h))))}}}function Vu(i){i.MediaStream=i.MediaStream||i.webkitMediaStream}function Wu(i,t){if(!(t.version>102))if(typeof i=="object"&&i.RTCPeerConnection&&!("ontrack"in i.RTCPeerConnection.prototype)){Object.defineProperty(i.RTCPeerConnection.prototype,"ontrack",{get(){return this._ontrack},set(n){this._ontrack&&this.removeEventListener("track",this._ontrack),this.addEventListener("track",this._ontrack=n)},enumerable:!0,configurable:!0});let e=i.RTCPeerConnection.prototype.setRemoteDescription;i.RTCPeerConnection.prototype.setRemoteDescription=function(){return this._ontrackpoly||(this._ontrackpoly=s=>{s.stream.addEventListener("addtrack",r=>{let a;i.RTCPeerConnection.prototype.getReceivers?a=this.getReceivers().find(c=>c.track&&c.track.id===r.track.id):a={track:r.track};let o=new Event("track");o.track=r.track,o.receiver=a,o.transceiver={receiver:a},o.streams=[s.stream],this.dispatchEvent(o)}),s.stream.getTracks().forEach(r=>{let a;i.RTCPeerConnection.prototype.getReceivers?a=this.getReceivers().find(c=>c.track&&c.track.id===r.id):a={track:r};let o=new Event("track");o.track=r,o.receiver=a,o.transceiver={receiver:a},o.streams=[s.stream],this.dispatchEvent(o)})},this.addEventListener("addstream",this._ontrackpoly)),e.apply(this,arguments)}}else gi(i,"track",e=>(e.transceiver||Object.defineProperty(e,"transceiver",{value:{receiver:e.receiver}}),e))}function Xu(i){if(typeof i=="object"&&i.RTCPeerConnection&&!("getSenders"in i.RTCPeerConnection.prototype)&&"createDTMFSender"in i.RTCPeerConnection.prototype){let t=function(s,r){return{track:r,get dtmf(){return this._dtmf===void 0&&(r.kind==="audio"?this._dtmf=s.createDTMFSender(r):this._dtmf=null),this._dtmf},_pc:s}};if(!i.RTCPeerConnection.prototype.getSenders){i.RTCPeerConnection.prototype.getSenders=function(){return this._senders=this._senders||[],this._senders.slice()};let s=i.RTCPeerConnection.prototype.addTrack;i.RTCPeerConnection.prototype.addTrack=function(o,c){let l=s.apply(this,arguments);return l||(l=t(this,o),this._senders.push(l)),l};let r=i.RTCPeerConnection.prototype.removeTrack;i.RTCPeerConnection.prototype.removeTrack=function(o){r.apply(this,arguments);let c=this._senders.indexOf(o);c!==-1&&this._senders.splice(c,1)}}let e=i.RTCPeerConnection.prototype.addStream;i.RTCPeerConnection.prototype.addStream=function(r){this._senders=this._senders||[],e.apply(this,[r]),r.getTracks().forEach(a=>{this._senders.push(t(this,a))})};let n=i.RTCPeerConnection.prototype.removeStream;i.RTCPeerConnection.prototype.removeStream=function(r){this._senders=this._senders||[],n.apply(this,[r]),r.getTracks().forEach(a=>{let o=this._senders.find(c=>c.track===a);o&&this._senders.splice(this._senders.indexOf(o),1)})}}else if(typeof i=="object"&&i.RTCPeerConnection&&"getSenders"in i.RTCPeerConnection.prototype&&"createDTMFSender"in i.RTCPeerConnection.prototype&&i.RTCRtpSender&&!("dtmf"in i.RTCRtpSender.prototype)){let t=i.RTCPeerConnection.prototype.getSenders;i.RTCPeerConnection.prototype.getSenders=function(){let n=t.apply(this,[]);return n.forEach(s=>s._pc=this),n},Object.defineProperty(i.RTCRtpSender.prototype,"dtmf",{get(){return this._dtmf===void 0&&(this.track.kind==="audio"?this._dtmf=this._pc.createDTMFSender(this.track):this._dtmf=null),this._dtmf}})}}function Yu(i,t){if(t.version>=67||!(typeof i=="object"&&i.RTCPeerConnection&&i.RTCRtpSender&&i.RTCRtpReceiver))return;if(!("getStats"in i.RTCRtpSender.prototype)){let n=i.RTCPeerConnection.prototype.getSenders;n&&(i.RTCPeerConnection.prototype.getSenders=function(){let a=n.apply(this,[]);return a.forEach(o=>o._pc=this),a});let s=i.RTCPeerConnection.prototype.addTrack;s&&(i.RTCPeerConnection.prototype.addTrack=function(){let a=s.apply(this,arguments);return a._pc=this,a}),i.RTCRtpSender.prototype.getStats=function(){let a=this;return this._pc.getStats().then(o=>Gu(o,a.track,!0))}}if(!("getStats"in i.RTCRtpReceiver.prototype)){let n=i.RTCPeerConnection.prototype.getReceivers;n&&(i.RTCPeerConnection.prototype.getReceivers=function(){let r=n.apply(this,[]);return r.forEach(a=>a._pc=this),r}),gi(i,"track",s=>(s.receiver._pc=s.srcElement,s)),i.RTCRtpReceiver.prototype.getStats=function(){let r=this;return this._pc.getStats().then(a=>Gu(a,r.track,!1))}}if(!("getStats"in i.RTCRtpSender.prototype&&"getStats"in i.RTCRtpReceiver.prototype))return;let e=i.RTCPeerConnection.prototype.getStats;i.RTCPeerConnection.prototype.getStats=function(){if(arguments.length>0&&arguments[0]instanceof i.MediaStreamTrack){let s=arguments[0],r,a,o;return this.getSenders().forEach(c=>{c.track===s&&(r?o=!0:r=c)}),this.getReceivers().forEach(c=>(c.track===s&&(a?o=!0:a=c),c.track===s)),o||r&&a?Promise.reject(new DOMException("There are more than one sender or receiver for the track.","InvalidAccessError")):r?r.getStats():a?a.getStats():Promise.reject(new DOMException("There is no sender or receiver for the track.","InvalidAccessError"))}return e.apply(this,arguments)}}function Om(i){i.RTCPeerConnection.prototype.getLocalStreams=function(){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},Object.keys(this._shimmedLocalStreams).map(a=>this._shimmedLocalStreams[a][0])};let t=i.RTCPeerConnection.prototype.addTrack;i.RTCPeerConnection.prototype.addTrack=function(a,o){if(!o)return t.apply(this,arguments);this._shimmedLocalStreams=this._shimmedLocalStreams||{};let c=t.apply(this,arguments);return this._shimmedLocalStreams[o.id]?this._shimmedLocalStreams[o.id].indexOf(c)===-1&&this._shimmedLocalStreams[o.id].push(c):this._shimmedLocalStreams[o.id]=[o,c],c};let e=i.RTCPeerConnection.prototype.addStream;i.RTCPeerConnection.prototype.addStream=function(a){this._shimmedLocalStreams=this._shimmedLocalStreams||{},a.getTracks().forEach(l=>{if(this.getSenders().find(u=>u.track===l))throw new DOMException("Track already exists.","InvalidAccessError")});let o=this.getSenders();e.apply(this,arguments);let c=this.getSenders().filter(l=>o.indexOf(l)===-1);this._shimmedLocalStreams[a.id]=[a].concat(c)};let n=i.RTCPeerConnection.prototype.removeStream;i.RTCPeerConnection.prototype.removeStream=function(a){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},delete this._shimmedLocalStreams[a.id],n.apply(this,arguments)};let s=i.RTCPeerConnection.prototype.removeTrack;i.RTCPeerConnection.prototype.removeTrack=function(a){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},a&&Object.keys(this._shimmedLocalStreams).forEach(o=>{let c=this._shimmedLocalStreams[o].indexOf(a);c!==-1&&this._shimmedLocalStreams[o].splice(c,1),this._shimmedLocalStreams[o].length===1&&delete this._shimmedLocalStreams[o]}),s.apply(this,arguments)}}function qu(i,t){if(!i.RTCPeerConnection)return;if(i.RTCPeerConnection.prototype.addTrack&&t.version>=65)return Om(i);let e=i.RTCPeerConnection.prototype.getLocalStreams;i.RTCPeerConnection.prototype.getLocalStreams=function(){let h=e.apply(this);return this._reverseStreams=this._reverseStreams||{},h.map(u=>this._reverseStreams[u.id])};let n=i.RTCPeerConnection.prototype.addStream;i.RTCPeerConnection.prototype.addStream=function(h){if(this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},h.getTracks().forEach(u=>{if(this.getSenders().find(f=>f.track===u))throw new DOMException("Track already exists.","InvalidAccessError")}),!this._reverseStreams[h.id]){let u=new i.MediaStream(h.getTracks());this._streams[h.id]=u,this._reverseStreams[u.id]=h,h=u}n.apply(this,[h])};let s=i.RTCPeerConnection.prototype.removeStream;i.RTCPeerConnection.prototype.removeStream=function(h){this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},s.apply(this,[this._streams[h.id]||h]),delete this._reverseStreams[this._streams[h.id]?this._streams[h.id].id:h.id],delete this._streams[h.id]},i.RTCPeerConnection.prototype.addTrack=function(h,u){if(this.signalingState==="closed")throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.","InvalidStateError");let d=[].slice.call(arguments,1);if(d.length!==1||!d[0].getTracks().find(y=>y===h))throw new DOMException("The adapter.js addTrack polyfill only supports a single  stream which is associated with the specified track.","NotSupportedError");if(this.getSenders().find(y=>y.track===h))throw new DOMException("Track already exists.","InvalidAccessError");this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{};let g=this._streams[u.id];if(g)g.addTrack(h),Promise.resolve().then(()=>{this.dispatchEvent(new Event("negotiationneeded"))});else{let y=new i.MediaStream([h]);this._streams[u.id]=y,this._reverseStreams[y.id]=u,this.addStream(y)}return this.getSenders().find(y=>y.track===h)};function r(l,h){let u=h.sdp;return Object.keys(l._reverseStreams||[]).forEach(d=>{let f=l._reverseStreams[d],g=l._streams[f.id];u=u.replace(new RegExp(g.id,"g"),f.id)}),new RTCSessionDescription({type:h.type,sdp:u})}function a(l,h){let u=h.sdp;return Object.keys(l._reverseStreams||[]).forEach(d=>{let f=l._reverseStreams[d],g=l._streams[f.id];u=u.replace(new RegExp(f.id,"g"),g.id)}),new RTCSessionDescription({type:h.type,sdp:u})}["createOffer","createAnswer"].forEach(function(l){let h=i.RTCPeerConnection.prototype[l],u={[l](){let d=arguments;return arguments.length&&typeof arguments[0]=="function"?h.apply(this,[g=>{let y=r(this,g);d[0].apply(null,[y])},g=>{d[1]&&d[1].apply(null,g)},arguments[2]]):h.apply(this,arguments).then(g=>r(this,g))}};i.RTCPeerConnection.prototype[l]=u[l]});let o=i.RTCPeerConnection.prototype.setLocalDescription;i.RTCPeerConnection.prototype.setLocalDescription=function(){return!arguments.length||!arguments[0].type?o.apply(this,arguments):(arguments[0]=a(this,arguments[0]),o.apply(this,arguments))};let c=Object.getOwnPropertyDescriptor(i.RTCPeerConnection.prototype,"localDescription");Object.defineProperty(i.RTCPeerConnection.prototype,"localDescription",{get(){let l=c.get.apply(this);return l.type===""?l:r(this,l)}}),i.RTCPeerConnection.prototype.removeTrack=function(h){if(this.signalingState==="closed")throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.","InvalidStateError");if(!h._pc)throw new DOMException("Argument 1 of RTCPeerConnection.removeTrack does not implement interface RTCRtpSender.","TypeError");if(!(h._pc===this))throw new DOMException("Sender was not created by this connection.","InvalidAccessError");this._streams=this._streams||{};let d;Object.keys(this._streams).forEach(f=>{this._streams[f].getTracks().find(y=>h.track===y)&&(d=this._streams[f])}),d&&(d.getTracks().length===1?this.removeStream(this._reverseStreams[d.id]):d.removeTrack(h.track),this.dispatchEvent(new Event("negotiationneeded")))}}function xl(i,t){!i.RTCPeerConnection&&i.webkitRTCPeerConnection&&(i.RTCPeerConnection=i.webkitRTCPeerConnection),i.RTCPeerConnection&&t.version<53&&["setLocalDescription","setRemoteDescription","addIceCandidate"].forEach(function(e){let n=i.RTCPeerConnection.prototype[e],s={[e](){return arguments[0]=new(e==="addIceCandidate"?i.RTCIceCandidate:i.RTCSessionDescription)(arguments[0]),n.apply(this,arguments)}};i.RTCPeerConnection.prototype[e]=s[e]})}function $u(i,t){t.version>102||gi(i,"negotiationneeded",e=>{let n=e.target;if(!((t.version<72||n.getConfiguration&&n.getConfiguration().sdpSemantics==="plan-b")&&n.signalingState!=="stable"))return e})}var Sl={};Ka(Sl,{shimAddTransceiver:()=>ed,shimCreateAnswer:()=>sd,shimCreateOffer:()=>id,shimGetDisplayMedia:()=>Fm,shimGetParameters:()=>nd,shimGetStats:()=>Zu,shimGetUserMedia:()=>yl,shimOnTrack:()=>Ju,shimPeerConnection:()=>vl,shimRTCDataChannel:()=>td,shimReceiverGetStats:()=>ju,shimRemoveStream:()=>Qu,shimSenderGetStats:()=>Ku});function yl(i,t){let e=i&&i.navigator;if(!e.mediaDevices)return;let n=i&&i.MediaStreamTrack;if(e.getUserMedia=function(s,r,a){yr("navigator.getUserMedia","navigator.mediaDevices.getUserMedia"),e.mediaDevices.getUserMedia(s).then(r,a)},!(t.version>55&&"autoGainControl"in e.mediaDevices.getSupportedConstraints())){let s=function(a,o,c){o in a&&!(c in a)&&(a[c]=a[o],delete a[o])},r=e.mediaDevices.getUserMedia.bind(e.mediaDevices);if(e.mediaDevices.getUserMedia=function(a){return typeof a=="object"&&typeof a.audio=="object"&&(a=JSON.parse(JSON.stringify(a)),s(a.audio,"autoGainControl","mozAutoGainControl"),s(a.audio,"noiseSuppression","mozNoiseSuppression")),r(a)},n&&n.prototype.getSettings){let a=n.prototype.getSettings;n.prototype.getSettings=function(){let o=a.apply(this,arguments);return s(o,"mozAutoGainControl","autoGainControl"),s(o,"mozNoiseSuppression","noiseSuppression"),o}}if(n&&n.prototype.applyConstraints){let a=n.prototype.applyConstraints;n.prototype.applyConstraints=function(o){return this.kind==="audio"&&typeof o=="object"&&(o=JSON.parse(JSON.stringify(o)),s(o,"autoGainControl","mozAutoGainControl"),s(o,"noiseSuppression","mozNoiseSuppression")),a.apply(this,[o])}}}}function Fm(i,t){i.navigator.mediaDevices&&(i.navigator.mediaDevices&&"getDisplayMedia"in i.navigator.mediaDevices||(i.navigator.mediaDevices.getDisplayMedia=function(n){if(!(n&&n.video)){let s=new DOMException("getDisplayMedia without video constraints is undefined");return s.name="NotFoundError",s.code=8,Promise.reject(s)}return n.video===!0?n.video={mediaSource:t}:n.video.mediaSource=t,i.navigator.mediaDevices.getUserMedia(n)}))}function Ju(i){typeof i=="object"&&i.RTCTrackEvent&&"receiver"in i.RTCTrackEvent.prototype&&!("transceiver"in i.RTCTrackEvent.prototype)&&Object.defineProperty(i.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function vl(i,t){typeof i!="object"||!(i.RTCPeerConnection||i.mozRTCPeerConnection)||(!i.RTCPeerConnection&&i.mozRTCPeerConnection&&(i.RTCPeerConnection=i.mozRTCPeerConnection),t.version<53&&["setLocalDescription","setRemoteDescription","addIceCandidate"].forEach(function(e){let n=i.RTCPeerConnection.prototype[e],s={[e](){return arguments[0]=new(e==="addIceCandidate"?i.RTCIceCandidate:i.RTCSessionDescription)(arguments[0]),n.apply(this,arguments)}};i.RTCPeerConnection.prototype[e]=s[e]}))}function Zu(i,t){if(typeof i!="object"||!(i.RTCPeerConnection||i.mozRTCPeerConnection)||t.version>=151)return;let e={inboundrtp:"inbound-rtp",outboundrtp:"outbound-rtp",candidatepair:"candidate-pair",localcandidate:"local-candidate",remotecandidate:"remote-candidate"},n=i.RTCPeerConnection.prototype.getStats;i.RTCPeerConnection.prototype.getStats=function(){let[r,a,o]=arguments;return this.signalingState==="closed"?Promise.resolve(new Map):n.apply(this,[r||null]).then(c=>{if(t.version<53&&!a)try{c.forEach(l=>{l.type=e[l.type]||l.type})}catch(l){if(l.name!=="TypeError")throw l;c.forEach((h,u)=>{c.set(u,Object.assign({},h,{type:e[h.type]||h.type}))})}return c}).then(a,o)}}function Ku(i){if(!(typeof i=="object"&&i.RTCPeerConnection&&i.RTCRtpSender)||i.RTCRtpSender&&"getStats"in i.RTCRtpSender.prototype)return;let t=i.RTCPeerConnection.prototype.getSenders;t&&(i.RTCPeerConnection.prototype.getSenders=function(){let s=t.apply(this,[]);return s.forEach(r=>r._pc=this),s});let e=i.RTCPeerConnection.prototype.addTrack;e&&(i.RTCPeerConnection.prototype.addTrack=function(){let s=e.apply(this,arguments);return s._pc=this,s}),i.RTCRtpSender.prototype.getStats=function(){return this.track?this._pc.getStats(this.track):Promise.resolve(new Map)}}function ju(i){if(!(typeof i=="object"&&i.RTCPeerConnection&&i.RTCRtpSender)||i.RTCRtpSender&&"getStats"in i.RTCRtpReceiver.prototype)return;let t=i.RTCPeerConnection.prototype.getReceivers;t&&(i.RTCPeerConnection.prototype.getReceivers=function(){let n=t.apply(this,[]);return n.forEach(s=>s._pc=this),n}),gi(i,"track",e=>(e.receiver._pc=e.srcElement,e)),i.RTCRtpReceiver.prototype.getStats=function(){return this._pc.getStats(this.track)}}function Qu(i){!i.RTCPeerConnection||"removeStream"in i.RTCPeerConnection.prototype||(i.RTCPeerConnection.prototype.removeStream=function(e){yr("removeStream","removeTrack"),this.getSenders().forEach(n=>{n.track&&e.getTracks().includes(n.track)&&this.removeTrack(n)})})}function td(i){i.DataChannel&&!i.RTCDataChannel&&(i.RTCDataChannel=i.DataChannel)}function ed(i,t){if(!(typeof i=="object"&&i.RTCPeerConnection)||t.version>=110)return;let e=i.RTCPeerConnection.prototype.addTransceiver;e&&(i.RTCPeerConnection.prototype.addTransceiver=function(){this.setParametersPromises=[];let s=arguments[1]&&arguments[1].sendEncodings;s===void 0&&(s=[]),s=[...s];let r=s.length>0;r&&s.forEach(o=>{if("rid"in o&&!/^[a-z0-9]{0,16}$/i.test(o.rid))throw new TypeError("Invalid RID value provided.");if("scaleResolutionDownBy"in o&&!(parseFloat(o.scaleResolutionDownBy)>=1))throw new RangeError("scale_resolution_down_by must be >= 1.0");if("maxFramerate"in o&&!(parseFloat(o.maxFramerate)>=0))throw new RangeError("max_framerate must be >= 0.0")});let a=e.apply(this,arguments);if(r){let{sender:o}=a,c=o.getParameters();(!("encodings"in c)||c.encodings.length===1&&Object.keys(c.encodings[0]).length===0)&&(c.encodings=s,o.sendEncodings=s,this.setParametersPromises.push(o.setParameters(c).then(()=>{delete o.sendEncodings}).catch(()=>{delete o.sendEncodings})))}return a})}function nd(i,t){if(!(typeof i=="object"&&i.RTCRtpSender)||t.version>=110)return;let e=i.RTCRtpSender.prototype.getParameters;e&&(i.RTCRtpSender.prototype.getParameters=function(){let s=e.apply(this,arguments);return"encodings"in s||(s.encodings=[].concat(this.sendEncodings||[{}])),s})}function id(i,t){if(!(typeof i=="object"&&i.RTCPeerConnection)||t.version>=110)return;let e=i.RTCPeerConnection.prototype.createOffer;i.RTCPeerConnection.prototype.createOffer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>e.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):e.apply(this,arguments)}}function sd(i,t){if(!(typeof i=="object"&&i.RTCPeerConnection)||t.version>=110)return;let e=i.RTCPeerConnection.prototype.createAnswer;i.RTCPeerConnection.prototype.createAnswer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>e.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):e.apply(this,arguments)}}var bl={};Ka(bl,{shimAudioContext:()=>dd,shimCallbacksAPI:()=>od,shimConstraints:()=>zm,shimCreateOfferLegacy:()=>ud,shimGetUserMedia:()=>cd,shimLocalStreamsAPI:()=>rd,shimRTCIceServerUrls:()=>ld,shimRemoteStreamsAPI:()=>ad,shimTrackEventTransceiver:()=>hd});function rd(i){if(!(typeof i!="object"||!i.RTCPeerConnection)){if("getLocalStreams"in i.RTCPeerConnection.prototype||(i.RTCPeerConnection.prototype.getLocalStreams=function(){return this._localStreams||(this._localStreams=[]),this._localStreams}),!("addStream"in i.RTCPeerConnection.prototype)){let t=i.RTCPeerConnection.prototype.addTrack;i.RTCPeerConnection.prototype.addStream=function(n){this._localStreams||(this._localStreams=[]),this._localStreams.includes(n)||this._localStreams.push(n),n.getAudioTracks().forEach(s=>t.call(this,s,n)),n.getVideoTracks().forEach(s=>t.call(this,s,n))},i.RTCPeerConnection.prototype.addTrack=function(n,...s){return s&&s.forEach(r=>{this._localStreams?this._localStreams.includes(r)||this._localStreams.push(r):this._localStreams=[r]}),t.apply(this,arguments)}}"removeStream"in i.RTCPeerConnection.prototype||(i.RTCPeerConnection.prototype.removeStream=function(e){this._localStreams||(this._localStreams=[]);let n=this._localStreams.indexOf(e);if(n===-1)return;this._localStreams.splice(n,1);let s=e.getTracks();this.getSenders().forEach(r=>{s.includes(r.track)&&this.removeTrack(r)})})}}function ad(i){if(!(typeof i!="object"||!i.RTCPeerConnection)&&("getRemoteStreams"in i.RTCPeerConnection.prototype||(i.RTCPeerConnection.prototype.getRemoteStreams=function(){return this._remoteStreams?this._remoteStreams:[]}),!("onaddstream"in i.RTCPeerConnection.prototype))){Object.defineProperty(i.RTCPeerConnection.prototype,"onaddstream",{get(){return this._onaddstream},set(e){this._onaddstream&&(this.removeEventListener("addstream",this._onaddstream),this.removeEventListener("track",this._onaddstreampoly)),this.addEventListener("addstream",this._onaddstream=e),this.addEventListener("track",this._onaddstreampoly=n=>{n.streams.forEach(s=>{if(this._remoteStreams||(this._remoteStreams=[]),this._remoteStreams.includes(s))return;this._remoteStreams.push(s);let r=new Event("addstream");r.stream=s,this.dispatchEvent(r)})})}});let t=i.RTCPeerConnection.prototype.setRemoteDescription;i.RTCPeerConnection.prototype.setRemoteDescription=function(){let n=this;return this._onaddstreampoly||this.addEventListener("track",this._onaddstreampoly=function(s){s.streams.forEach(r=>{if(n._remoteStreams||(n._remoteStreams=[]),n._remoteStreams.indexOf(r)>=0)return;n._remoteStreams.push(r);let a=new Event("addstream");a.stream=r,n.dispatchEvent(a)})}),t.apply(n,arguments)}}}function od(i){if(typeof i!="object"||!i.RTCPeerConnection)return;let t=i.RTCPeerConnection.prototype,e=t.createOffer,n=t.createAnswer,s=t.setLocalDescription,r=t.setRemoteDescription,a=t.addIceCandidate;t.createOffer=function(l,h){let u=arguments.length>=2?arguments[2]:arguments[0],d=e.apply(this,[u]);return h?(d.then(l,h),Promise.resolve()):d},t.createAnswer=function(l,h){let u=arguments.length>=2?arguments[2]:arguments[0],d=n.apply(this,[u]);return h?(d.then(l,h),Promise.resolve()):d};let o=function(c,l,h){let u=s.apply(this,[c]);return h?(u.then(l,h),Promise.resolve()):u};t.setLocalDescription=o,o=function(c,l,h){let u=r.apply(this,[c]);return h?(u.then(l,h),Promise.resolve()):u},t.setRemoteDescription=o,o=function(c,l,h){let u=a.apply(this,[c]);return h?(u.then(l,h),Promise.resolve()):u},t.addIceCandidate=o}function cd(i){let t=i&&i.navigator;if(t.mediaDevices&&t.mediaDevices.getUserMedia){let e=t.mediaDevices,n=e.getUserMedia.bind(e);t.mediaDevices.getUserMedia=s=>n(zm(s))}!t.getUserMedia&&t.mediaDevices&&t.mediaDevices.getUserMedia&&(t.getUserMedia=function(n,s,r){t.mediaDevices.getUserMedia(n).then(s,r)}.bind(t))}function zm(i){return i&&i.video!==void 0?Object.assign({},i,{video:Hu(i.video)}):i}function ld(i){if(!i.RTCPeerConnection)return;let t=i.RTCPeerConnection;i.RTCPeerConnection=function(n,s){if(n&&n.iceServers){let r=[];for(let a=0;a<n.iceServers.length;a++){let o=n.iceServers[a];o.urls===void 0&&o.url?(yr("RTCIceServer.url","RTCIceServer.urls"),o=JSON.parse(JSON.stringify(o)),o.urls=o.url,delete o.url,r.push(o)):r.push(n.iceServers[a])}n.iceServers=r}return new t(n,s)},i.RTCPeerConnection.prototype=t.prototype,"generateCertificate"in t&&Object.defineProperty(i.RTCPeerConnection,"generateCertificate",{get(){return t.generateCertificate}})}function hd(i){typeof i=="object"&&i.RTCTrackEvent&&"receiver"in i.RTCTrackEvent.prototype&&!("transceiver"in i.RTCTrackEvent.prototype)&&Object.defineProperty(i.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function ud(i){let t=i.RTCPeerConnection.prototype.createOffer;i.RTCPeerConnection.prototype.createOffer=function(n){if(n){typeof n.offerToReceiveAudio<"u"&&(n.offerToReceiveAudio=!!n.offerToReceiveAudio);let s=this.getTransceivers().find(a=>a.receiver.track.kind==="audio");n.offerToReceiveAudio===!1&&s?s.direction==="sendrecv"?s.setDirection?s.setDirection("sendonly"):s.direction="sendonly":s.direction==="recvonly"&&(s.setDirection?s.setDirection("inactive"):s.direction="inactive"):n.offerToReceiveAudio===!0&&!s&&this.addTransceiver("audio",{direction:"recvonly"}),typeof n.offerToReceiveVideo<"u"&&(n.offerToReceiveVideo=!!n.offerToReceiveVideo);let r=this.getTransceivers().find(a=>a.receiver.track.kind==="video");n.offerToReceiveVideo===!1&&r?r.direction==="sendrecv"?r.setDirection?r.setDirection("sendonly"):r.direction="sendonly":r.direction==="recvonly"&&(r.setDirection?r.setDirection("inactive"):r.direction="inactive"):n.offerToReceiveVideo===!0&&!r&&this.addTransceiver("video",{direction:"recvonly"})}return t.apply(this,arguments)}}function dd(i){typeof i!="object"||i.AudioContext||(i.AudioContext=i.webkitAudioContext)}var md={};Ka(md,{removeExtmapAllowMixed:()=>El,shimAddIceCandidateNullOrEmpty:()=>ka,shimConnectionState:()=>Tl,shimMaxMessageSize:()=>Pa,shimParameterlessSetLocalDescription:()=>Da,shimRTCIceCandidate:()=>La,shimRTCIceCandidateRelayProtocol:()=>Ml,shimSendThrowTypeError:()=>Ia});var vr=_f(pd());function La(i){if(!i.RTCIceCandidate||i.RTCIceCandidate&&"foundation"in i.RTCIceCandidate.prototype)return;let t=i.RTCIceCandidate;i.RTCIceCandidate=function(n){if(typeof n=="object"&&n.candidate&&n.candidate.indexOf("a=")===0&&(n=JSON.parse(JSON.stringify(n)),n.candidate=n.candidate.substring(2)),n.candidate&&n.candidate.length){let s=new t(n),r=vr.default.parseCandidate(n.candidate);for(let a in r)a in s||Object.defineProperty(s,a,{value:r[a]});return s.toJSON=function(){return{candidate:s.candidate,sdpMid:s.sdpMid,sdpMLineIndex:s.sdpMLineIndex,usernameFragment:s.usernameFragment}},s}return new t(n)},i.RTCIceCandidate.prototype=t.prototype,gi(i,"icecandidate",e=>(e.candidate&&Object.defineProperty(e,"candidate",{value:new i.RTCIceCandidate(e.candidate),writable:"false"}),e))}function Ml(i){!i.RTCIceCandidate||i.RTCIceCandidate&&"relayProtocol"in i.RTCIceCandidate.prototype||gi(i,"icecandidate",t=>{if(t.candidate){let e=vr.default.parseCandidate(t.candidate.candidate);e.type==="relay"&&(t.candidate.relayProtocol={0:"tls",1:"tcp",2:"udp"}[e.priority>>24])}return t})}function Pa(i,t){if(!i.RTCPeerConnection||t.browser==="chrome"&&t.version>102||t.browser==="firefox"&&t.version>=113)return;"sctp"in i.RTCPeerConnection.prototype||Object.defineProperty(i.RTCPeerConnection.prototype,"sctp",{get(){return typeof this._sctp>"u"?null:this._sctp}});let e=function(o){if(!o||!o.sdp)return!1;let c=vr.default.splitSections(o.sdp);return c.shift(),c.some(l=>{let h=vr.default.parseMLine(l);return h&&h.kind==="application"&&h.protocol.indexOf("SCTP")!==-1})},n=function(o){let c=o.sdp.match(/mozilla...THIS_IS_SDPARTA-(\d+)/);if(c===null||c.length<2)return-1;let l=parseInt(c[1],10);return l!==l?-1:l},s=function(o){let c=65536;return t.browser==="firefox"&&(t.version<57?o===-1?c=16384:c=2147483637:t.version<60?c=t.version===57?65535:65536:c=2147483637),c},r=function(o,c){let l=65536;t.browser==="firefox"&&t.version===57&&(l=65535);let h=vr.default.matchPrefix(o.sdp,"a=max-message-size:");return h.length>0?l=parseInt(h[0].substring(19),10):t.browser==="firefox"&&c!==-1&&(l=2147483637),l},a=i.RTCPeerConnection.prototype.setRemoteDescription;i.RTCPeerConnection.prototype.setRemoteDescription=function(){if(this._sctp=null,t.browser==="chrome"&&t.version>=76){let{sdpSemantics:c}=this.getConfiguration();c==="plan-b"&&Object.defineProperty(this,"sctp",{get(){return typeof this._sctp>"u"?null:this._sctp},enumerable:!0,configurable:!0})}if(e(arguments[0])){let c=n(arguments[0]),l=s(c),h=r(arguments[0],c),u;l===0&&h===0?u=Number.POSITIVE_INFINITY:l===0||h===0?u=Math.max(l,h):u=Math.min(l,h);let d={};Object.defineProperty(d,"maxMessageSize",{get(){return u}}),this._sctp=d}return a.apply(this,arguments)}}function Ia(i,t){if(!(i.RTCPeerConnection&&"createDataChannel"in i.RTCPeerConnection.prototype)||t.browser==="chrome"&&t.version>=149||t.browser==="firefox"&&t.version>60)return;function e(s,r){let a=s.send;s.send=function(){let c=arguments[0],l=c.length||c.size||c.byteLength;if(s.readyState==="open"&&r.sctp&&l>r.sctp.maxMessageSize)throw new TypeError("Message too large (can send a maximum of "+r.sctp.maxMessageSize+" bytes)");return a.apply(s,arguments)}}let n=i.RTCPeerConnection.prototype.createDataChannel;i.RTCPeerConnection.prototype.createDataChannel=function(){let r=n.apply(this,arguments);return e(r,this),r},gi(i,"datachannel",s=>(e(s.channel,s.target),s))}function Tl(i){if(!i.RTCPeerConnection||"connectionState"in i.RTCPeerConnection.prototype)return;let t=i.RTCPeerConnection.prototype;Object.defineProperty(t,"connectionState",{get(){return{completed:"connected",checking:"connecting"}[this.iceConnectionState]||this.iceConnectionState},enumerable:!0,configurable:!0}),Object.defineProperty(t,"onconnectionstatechange",{get(){return this._onconnectionstatechange||null},set(e){this._onconnectionstatechange&&(this.removeEventListener("connectionstatechange",this._onconnectionstatechange),delete this._onconnectionstatechange),e&&this.addEventListener("connectionstatechange",this._onconnectionstatechange=e)},enumerable:!0,configurable:!0}),["setLocalDescription","setRemoteDescription"].forEach(e=>{let n=t[e];t[e]=function(){return this._connectionstatechangepoly||(this._connectionstatechangepoly=s=>{let r=s.target;if(r._lastConnectionState!==r.connectionState){r._lastConnectionState=r.connectionState;let a=new Event("connectionstatechange",s);r.dispatchEvent(a)}return s},this.addEventListener("iceconnectionstatechange",this._connectionstatechangepoly)),n.apply(this,arguments)}})}function El(i,t){if(!i.RTCPeerConnection||t.browser==="chrome"&&t.version>=71||t.browser==="safari"&&t._safariVersion>=13.1)return;let e=i.RTCPeerConnection.prototype.setRemoteDescription;i.RTCPeerConnection.prototype.setRemoteDescription=function(s){if(s&&s.sdp&&s.sdp.indexOf(`
a=extmap-allow-mixed`)!==-1){let r=s.sdp.split(`
`).filter(a=>a.trim()!=="a=extmap-allow-mixed").join(`
`);i.RTCSessionDescription&&s instanceof i.RTCSessionDescription?arguments[0]=new i.RTCSessionDescription({type:s.type,sdp:r}):s.sdp=r}return e.apply(this,arguments)}}function ka(i,t){if(!(i.RTCPeerConnection&&i.RTCPeerConnection.prototype))return;let e=i.RTCPeerConnection.prototype.addIceCandidate;!e||e.length===0||(i.RTCPeerConnection.prototype.addIceCandidate=function(){return arguments[0]?(t.browser==="chrome"&&t.version<78||t.browser==="firefox"&&t.version<68||t.browser==="safari")&&arguments[0]&&arguments[0].candidate===""?Promise.resolve():e.apply(this,arguments):(arguments[1]&&arguments[1].apply(null),Promise.resolve())})}function Da(i,t){if(!(i.RTCPeerConnection&&i.RTCPeerConnection.prototype))return;let e=i.RTCPeerConnection.prototype.setLocalDescription;!e||e.length===0||(i.RTCPeerConnection.prototype.setLocalDescription=function(){let s=arguments[0]||{};if(typeof s!="object"||s.type&&s.sdp)return e.apply(this,arguments);if(s={type:s.type,sdp:s.sdp},!s.type)switch(this.signalingState){case"stable":case"have-local-offer":case"have-remote-pranswer":s.type="offer";break;default:s.type="answer";break}return s.sdp||s.type!=="offer"&&s.type!=="answer"?e.apply(this,[s]):(s.type==="offer"?this.createOffer:this.createAnswer).apply(this).then(a=>e.apply(this,[a]))})}var $S=_f(pd());function Bm({window:i}={},t={shimChrome:!0,shimFirefox:!0,shimSafari:!0}){let e=Ca,n=Nm(i),s={browserDetails:n,commonShim:md,extractVersion:_r,disableLog:km,disableWarnings:Dm,sdp:$S};switch(n.browser){case"chrome":if(!_l||!xl||!t.shimChrome)return e("Chrome shim is not included in this adapter release."),s;if(n.version===null)return e("Chrome shim can not determine version, not shimming."),s;e("adapter.js shimming chrome."),s.browserShim=_l,ka(i,n),Da(i,n),gl(i,n),Vu(i,n),xl(i,n),Wu(i,n),qu(i,n),Xu(i,n),Yu(i,n),$u(i,n),La(i,n),Ml(i,n),Tl(i,n),Pa(i,n),Ia(i,n),El(i,n);break;case"firefox":if(!Sl||!vl||!t.shimFirefox)return e("Firefox shim is not included in this adapter release."),s;e("adapter.js shimming firefox."),s.browserShim=Sl,ka(i,n),Da(i,n),yl(i,n),vl(i,n),Zu(i,n),Ju(i,n),Qu(i,n),Ku(i,n),ju(i,n),td(i,n),ed(i,n),nd(i,n),id(i,n),sd(i,n),La(i,n),Tl(i,n),Pa(i,n),Ia(i,n);break;case"safari":if(!bl||!t.shimSafari)return e("Safari shim is not included in this adapter release."),s;e("adapter.js shimming safari."),s.browserShim=bl,ka(i,n),Da(i,n),ld(i,n),ud(i,n),od(i,n),rd(i,n),ad(i,n),hd(i,n),cd(i,n),dd(i,n),La(i,n),Ml(i,n),Pa(i,n),Ia(i,n),El(i,n);break;default:e("Unsupported browser!");break}return s}var JS=Bm({window:typeof window>"u"?void 0:window}),gd=JS;function As(i,t,e,n){Object.defineProperty(i,t,{get:e,set:n,enumerable:!0,configurable:!0})}var wl=class{constructor(){this.chunkedMTU=16300,this._dataCount=1,this.chunk=t=>{let e=[],n=t.byteLength,s=Math.ceil(n/this.chunkedMTU),r=0,a=0;for(;a<n;){let o=Math.min(n,a+this.chunkedMTU),c=t.slice(a,o),l={__peerData:this._dataCount,n:r,data:c,total:s};e.push(l),a=o,r++}return this._dataCount++,e}}};function ZS(i){let t=0;for(let s of i)t+=s.byteLength;let e=new Uint8Array(t),n=0;for(let s of i)e.set(s,n),n+=s.byteLength;return e}var xd=gd.default||gd,Na=new class{isWebRTCSupported(){return typeof RTCPeerConnection<"u"}isBrowserSupported(){let i=this.getBrowser(),t=this.getVersion();return this.supportedBrowsers.includes(i)?i==="chrome"?t>=this.minChromeVersion:i==="firefox"?t>=this.minFirefoxVersion:i==="safari"?!this.isIOS&&t>=this.minSafariVersion:!1:!1}getBrowser(){return xd.browserDetails.browser}getVersion(){return xd.browserDetails.version||0}isUnifiedPlanSupported(){let i=this.getBrowser(),t=xd.browserDetails.version||0;if(i==="chrome"&&t<this.minChromeVersion)return!1;if(i==="firefox"&&t>=this.minFirefoxVersion)return!0;if(!window.RTCRtpTransceiver||!("currentDirection"in RTCRtpTransceiver.prototype))return!1;let e,n=!1;try{e=new RTCPeerConnection,e.addTransceiver("audio"),n=!0}catch{}finally{e&&e.close()}return n}toString(){return`Supports:
    browser:${this.getBrowser()}
    version:${this.getVersion()}
    isIOS:${this.isIOS}
    isWebRTCSupported:${this.isWebRTCSupported()}
    isBrowserSupported:${this.isBrowserSupported()}
    isUnifiedPlanSupported:${this.isUnifiedPlanSupported()}`}constructor(){this.isIOS=typeof navigator<"u"?["iPad","iPhone","iPod"].includes(navigator.platform):!1,this.supportedBrowsers=["firefox","chrome","safari"],this.minFirefoxVersion=59,this.minChromeVersion=72,this.minSafariVersion=605}},KS=i=>!i||/^[A-Za-z0-9]+(?:[ _-][A-Za-z0-9]+)*$/.test(i),Gm=()=>Math.random().toString(36).slice(2),Hm={iceServers:[{urls:"stun:stun.l.google.com:19302"},{urls:["turn:eu-0.turn.peerjs.com:3478","turn:us-0.turn.peerjs.com:3478"],username:"peerjs",credential:"peerjsp"}],sdpSemantics:"unified-plan"},_d=class extends wl{noop(){}blobToArrayBuffer(t,e){let n=new FileReader;return n.onload=function(s){s.target&&e(s.target.result)},n.readAsArrayBuffer(t),n}binaryStringToArrayBuffer(t){let e=new Uint8Array(t.length);for(let n=0;n<t.length;n++)e[n]=t.charCodeAt(n)&255;return e.buffer}isSecure(){return location.protocol==="https:"}constructor(...t){super(...t),this.CLOUD_HOST="0.peerjs.com",this.CLOUD_PORT=443,this.chunkedBrowsers={Chrome:1,chrome:1},this.defaultConfig=Hm,this.browser=Na.getBrowser(),this.browserVersion=Na.getVersion(),this.pack=zu,this.unpack=Fu,this.supports=(function(){let e={browser:Na.isBrowserSupported(),webRTC:Na.isWebRTCSupported(),audioVideo:!1,data:!1,binaryBlob:!1,reliable:!1};if(!e.webRTC)return e;let n;try{n=new RTCPeerConnection(Hm),e.audioVideo=!0;let s;try{s=n.createDataChannel("_PEERJSTEST",{ordered:!0}),e.data=!0,e.reliable=!!s.ordered;try{s.binaryType="blob",e.binaryBlob=!Na.isIOS}catch{}}catch{}finally{s&&s.close()}}catch{}finally{n&&n.close()}return e})(),this.validateId=KS,this.randomToken=Gm}},Sn=new _d,jS="PeerJS: ";var yd=class{get logLevel(){return this._logLevel}set logLevel(t){this._logLevel=t}log(...t){this._logLevel>=3&&this._print(3,...t)}warn(...t){this._logLevel>=2&&this._print(2,...t)}error(...t){this._logLevel>=1&&this._print(1,...t)}setLogFunction(t){this._print=t}_print(t,...e){let n=[jS,...e];for(let s in n)n[s]instanceof Error&&(n[s]="("+n[s].name+") "+n[s].message);t>=3?console.log(...n):t>=2?console.warn("WARNING",...n):t>=1&&console.error("ERROR",...n)}constructor(){this._logLevel=0}},Rt=new yd,Ld={},QS=Object.prototype.hasOwnProperty,dn="~";function za(){}Object.create&&(za.prototype=Object.create(null),new za().__proto__||(dn=!1));function tb(i,t,e){this.fn=i,this.context=t,this.once=e||!1}function Vm(i,t,e,n,s){if(typeof e!="function")throw new TypeError("The listener must be a function");var r=new tb(e,n||i,s),a=dn?dn+t:t;return i._events[a]?i._events[a].fn?i._events[a]=[i._events[a],r]:i._events[a].push(r):(i._events[a]=r,i._eventsCount++),i}function Rl(i,t){--i._eventsCount===0?i._events=new za:delete i._events[t]}function sn(){this._events=new za,this._eventsCount=0}sn.prototype.eventNames=function(){var t=[],e,n;if(this._eventsCount===0)return t;for(n in e=this._events)QS.call(e,n)&&t.push(dn?n.slice(1):n);return Object.getOwnPropertySymbols?t.concat(Object.getOwnPropertySymbols(e)):t};sn.prototype.listeners=function(t){var e=dn?dn+t:t,n=this._events[e];if(!n)return[];if(n.fn)return[n.fn];for(var s=0,r=n.length,a=new Array(r);s<r;s++)a[s]=n[s].fn;return a};sn.prototype.listenerCount=function(t){var e=dn?dn+t:t,n=this._events[e];return n?n.fn?1:n.length:0};sn.prototype.emit=function(t,e,n,s,r,a){var o=dn?dn+t:t;if(!this._events[o])return!1;var c=this._events[o],l=arguments.length,h,u;if(c.fn){switch(c.once&&this.removeListener(t,c.fn,void 0,!0),l){case 1:return c.fn.call(c.context),!0;case 2:return c.fn.call(c.context,e),!0;case 3:return c.fn.call(c.context,e,n),!0;case 4:return c.fn.call(c.context,e,n,s),!0;case 5:return c.fn.call(c.context,e,n,s,r),!0;case 6:return c.fn.call(c.context,e,n,s,r,a),!0}for(u=1,h=new Array(l-1);u<l;u++)h[u-1]=arguments[u];c.fn.apply(c.context,h)}else{var d=c.length,f;for(u=0;u<d;u++)switch(c[u].once&&this.removeListener(t,c[u].fn,void 0,!0),l){case 1:c[u].fn.call(c[u].context);break;case 2:c[u].fn.call(c[u].context,e);break;case 3:c[u].fn.call(c[u].context,e,n);break;case 4:c[u].fn.call(c[u].context,e,n,s);break;default:if(!h)for(f=1,h=new Array(l-1);f<l;f++)h[f-1]=arguments[f];c[u].fn.apply(c[u].context,h)}}return!0};sn.prototype.on=function(t,e,n){return Vm(this,t,e,n,!1)};sn.prototype.once=function(t,e,n){return Vm(this,t,e,n,!0)};sn.prototype.removeListener=function(t,e,n,s){var r=dn?dn+t:t;if(!this._events[r])return this;if(!e)return Rl(this,r),this;var a=this._events[r];if(a.fn)a.fn===e&&(!s||a.once)&&(!n||a.context===n)&&Rl(this,r);else{for(var o=0,c=[],l=a.length;o<l;o++)(a[o].fn!==e||s&&!a[o].once||n&&a[o].context!==n)&&c.push(a[o]);c.length?this._events[r]=c.length===1?c[0]:c:Rl(this,r)}return this};sn.prototype.removeAllListeners=function(t){var e;return t?(e=dn?dn+t:t,this._events[e]&&Rl(this,e)):(this._events=new za,this._eventsCount=0),this};sn.prototype.off=sn.prototype.removeListener;sn.prototype.addListener=sn.prototype.on;sn.prefixed=dn;sn.EventEmitter=sn;Ld=sn;var Cs={};As(Cs,"ConnectionType",()=>rs);As(Cs,"PeerErrorType",()=>De);As(Cs,"BaseConnectionErrorType",()=>vd);As(Cs,"DataConnectionErrorType",()=>Pd);As(Cs,"SerializationType",()=>kl);As(Cs,"SocketEventType",()=>ss);As(Cs,"ServerMessageType",()=>nn);var rs=(function(i){return i.Data="data",i.Media="media",i})({}),De=(function(i){return i.BrowserIncompatible="browser-incompatible",i.Disconnected="disconnected",i.InvalidID="invalid-id",i.InvalidKey="invalid-key",i.Network="network",i.PeerUnavailable="peer-unavailable",i.SslUnavailable="ssl-unavailable",i.ServerError="server-error",i.SocketError="socket-error",i.SocketClosed="socket-closed",i.UnavailableID="unavailable-id",i.WebRTC="webrtc",i})({}),vd=(function(i){return i.NegotiationFailed="negotiation-failed",i.ConnectionClosed="connection-closed",i})({}),Pd=(function(i){return i.NotOpenYet="not-open-yet",i.MessageToBig="message-too-big",i})({}),kl=(function(i){return i.Binary="binary",i.BinaryUTF8="binary-utf8",i.JSON="json",i.None="raw",i})({}),ss=(function(i){return i.Message="message",i.Disconnected="disconnected",i.Error="error",i.Close="close",i})({}),nn=(function(i){return i.Heartbeat="HEARTBEAT",i.Candidate="CANDIDATE",i.Offer="OFFER",i.Answer="ANSWER",i.Open="OPEN",i.Error="ERROR",i.IdTaken="ID-TAKEN",i.InvalidKey="INVALID-KEY",i.Leave="LEAVE",i.Expire="EXPIRE",i})({}),Wm="1.5.5",Sd=class extends Ld.EventEmitter{constructor(t,e,n,s,r,a=5e3){super(),this.pingInterval=a,this._disconnected=!0,this._messagesQueue=[];let o=t?"wss://":"ws://";this._baseUrl=o+e+":"+n+s+"peerjs?key="+r}start(t,e){this._id=t;let n=`${this._baseUrl}&id=${t}&token=${e}`;this._socket||!this._disconnected||(this._socket=new WebSocket(n+"&version="+Wm),this._disconnected=!1,this._socket.onmessage=s=>{let r;try{r=JSON.parse(s.data),Rt.log("Server message received:",r)}catch{Rt.log("Invalid server message",s.data);return}this.emit(ss.Message,r)},this._socket.onclose=s=>{this._disconnected||(Rt.log("Socket closed.",s),this._cleanup(),this._disconnected=!0,this.emit(ss.Disconnected))},this._socket.onopen=()=>{this._disconnected||(this._sendQueuedMessages(),Rt.log("Socket open"),this._scheduleHeartbeat())})}_scheduleHeartbeat(){this._wsPingTimer=setTimeout(()=>{this._sendHeartbeat()},this.pingInterval)}_sendHeartbeat(){if(!this._wsOpen()){Rt.log("Cannot send heartbeat, because socket closed");return}let t=JSON.stringify({type:nn.Heartbeat});this._socket.send(t),this._scheduleHeartbeat()}_wsOpen(){return!!this._socket&&this._socket.readyState===1}_sendQueuedMessages(){let t=[...this._messagesQueue];this._messagesQueue=[];for(let e of t)this.send(e)}send(t){if(this._disconnected)return;if(!this._id){this._messagesQueue.push(t);return}if(!t.type){this.emit(ss.Error,"Invalid message");return}if(!this._wsOpen())return;let e=JSON.stringify(t);this._socket.send(e)}close(){this._disconnected||(this._cleanup(),this._disconnected=!0)}_cleanup(){this._socket&&(this._socket.onopen=this._socket.onmessage=this._socket.onclose=null,this._socket.close(),this._socket=void 0),clearTimeout(this._wsPingTimer)}},Al=class{constructor(t){this.connection=t}startConnection(t){let e=this._startPeerConnection();if(this.connection.peerConnection=e,this.connection.type===rs.Media&&t._stream&&this._addTracksToConnection(t._stream,e),t.originator){let n=this.connection,s={ordered:!!t.reliable},r=e.createDataChannel(n.label,s);n._initializeDataChannel(r),this._makeOffer()}else this.handleSDP("OFFER",t.sdp)}_startPeerConnection(){Rt.log("Creating RTCPeerConnection.");let t=new RTCPeerConnection(this.connection.provider.options.config);return this._setupListeners(t),t}_setupListeners(t){let e=this.connection.peer,n=this.connection.connectionId,s=this.connection.type,r=this.connection.provider;Rt.log("Listening for ICE candidates."),t.onicecandidate=a=>{!a.candidate||!a.candidate.candidate||(Rt.log(`Received ICE candidates for ${e}:`,a.candidate),r.socket.send({type:nn.Candidate,payload:{candidate:a.candidate,type:s,connectionId:n},dst:e}))},t.oniceconnectionstatechange=()=>{switch(t.iceConnectionState){case"failed":Rt.log("iceConnectionState is failed, closing connections to "+e),this.connection.emitError(vd.NegotiationFailed,"Negotiation of connection to "+e+" failed."),this.connection.close();break;case"closed":Rt.log("iceConnectionState is closed, closing connections to "+e),this.connection.emitError(vd.ConnectionClosed,"Connection to "+e+" closed."),this.connection.close();break;case"disconnected":Rt.log("iceConnectionState changed to disconnected on the connection with "+e);break;case"completed":t.onicecandidate=()=>{};break}this.connection.emit("iceStateChanged",t.iceConnectionState)},Rt.log("Listening for data channel"),t.ondatachannel=a=>{Rt.log("Received data channel");let o=a.channel;r.getConnection(e,n)._initializeDataChannel(o)},Rt.log("Listening for remote stream"),t.ontrack=a=>{Rt.log("Received remote stream");let o=a.streams[0],c=r.getConnection(e,n);if(c.type===rs.Media){let l=c;this._addStreamToMediaConnection(o,l)}}}cleanup(){Rt.log("Cleaning up PeerConnection to "+this.connection.peer);let t=this.connection.peerConnection;if(!t)return;this.connection.peerConnection=null,t.onicecandidate=t.oniceconnectionstatechange=t.ondatachannel=t.ontrack=()=>{};let e=t.signalingState!=="closed",n=!1,s=this.connection.dataChannel;s&&(n=!!s.readyState&&s.readyState!=="closed"),(e||n)&&t.close()}async _makeOffer(){let t=this.connection.peerConnection,e=this.connection.provider;try{let n=await t.createOffer(this.connection.options.constraints);Rt.log("Created offer."),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform=="function"&&(n.sdp=this.connection.options.sdpTransform(n.sdp)||n.sdp);try{await t.setLocalDescription(n),Rt.log("Set localDescription:",n,`for:${this.connection.peer}`);let s={sdp:n,type:this.connection.type,connectionId:this.connection.connectionId,metadata:this.connection.metadata};if(this.connection.type===rs.Data){let r=this.connection;s={...s,label:r.label,reliable:r.reliable,serialization:r.serialization}}e.socket.send({type:nn.Offer,payload:s,dst:this.connection.peer})}catch(s){s!="OperationError: Failed to set local offer sdp: Called in wrong state: kHaveRemoteOffer"&&(e.emitError(De.WebRTC,s),Rt.log("Failed to setLocalDescription, ",s))}}catch(n){e.emitError(De.WebRTC,n),Rt.log("Failed to createOffer, ",n)}}async _makeAnswer(){let t=this.connection.peerConnection,e=this.connection.provider;try{let n=await t.createAnswer();Rt.log("Created answer."),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform=="function"&&(n.sdp=this.connection.options.sdpTransform(n.sdp)||n.sdp);try{await t.setLocalDescription(n),Rt.log("Set localDescription:",n,`for:${this.connection.peer}`),e.socket.send({type:nn.Answer,payload:{sdp:n,type:this.connection.type,connectionId:this.connection.connectionId},dst:this.connection.peer})}catch(s){e.emitError(De.WebRTC,s),Rt.log("Failed to setLocalDescription, ",s)}}catch(n){e.emitError(De.WebRTC,n),Rt.log("Failed to create answer, ",n)}}async handleSDP(t,e){e=new RTCSessionDescription(e);let n=this.connection.peerConnection,s=this.connection.provider;Rt.log("Setting remote description",e);let r=this;try{await n.setRemoteDescription(e),Rt.log(`Set remoteDescription:${t} for:${this.connection.peer}`),t==="OFFER"&&await r._makeAnswer()}catch(a){s.emitError(De.WebRTC,a),Rt.log("Failed to setRemoteDescription, ",a)}}async handleCandidate(t){Rt.log("handleCandidate:",t);try{await this.connection.peerConnection.addIceCandidate(t),Rt.log(`Added ICE candidate for:${this.connection.peer}`)}catch(e){this.connection.provider.emitError(De.WebRTC,e),Rt.log("Failed to handleCandidate, ",e)}}_addTracksToConnection(t,e){if(Rt.log(`add tracks from stream ${t.id} to peer connection`),!e.addTrack)return Rt.error("Your browser does't support RTCPeerConnection#addTrack. Ignored.");t.getTracks().forEach(n=>{e.addTrack(n,t)})}_addStreamToMediaConnection(t,e){Rt.log(`add stream ${t.id} to media connection ${e.connectionId}`),e.addStream(t)}},Cl=class extends Ld.EventEmitter{emitError(t,e){Rt.error("Error:",e),this.emit("error",new bd(`${t}`,e))}},bd=class extends Error{constructor(t,e){typeof e=="string"?super(e):(super(),Object.assign(this,e)),this.type=t}},Ll=class extends Cl{get open(){return this._open}constructor(t,e,n){super(),this.peer=t,this.provider=e,this.options=n,this._open=!1,this.metadata=n.metadata}},Rd,Oa=class Oa extends Ll{get type(){return rs.Media}get localStream(){return this._localStream}get remoteStream(){return this._remoteStream}constructor(t,e,n){super(t,e,n),this._localStream=this.options._stream,this.connectionId=this.options.connectionId||Oa.ID_PREFIX+Sn.randomToken(),this._negotiator=new Al(this),this._localStream&&this._negotiator.startConnection({_stream:this._localStream,originator:!0})}_initializeDataChannel(t){this.dataChannel=t,this.dataChannel.onopen=()=>{Rt.log(`DC#${this.connectionId} dc connection success`),this.emit("willCloseOnRemote")},this.dataChannel.onclose=()=>{Rt.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}addStream(t){Rt.log("Receiving stream",t),this._remoteStream=t,super.emit("stream",t)}handleMessage(t){let e=t.type,n=t.payload;switch(t.type){case nn.Answer:this._negotiator.handleSDP(e,n.sdp),this._open=!0;break;case nn.Candidate:this._negotiator.handleCandidate(n.candidate);break;default:Rt.warn(`Unrecognized message type:${e} from peer:${this.peer}`);break}}answer(t,e={}){if(this._localStream){Rt.warn("Local stream already exists on this MediaConnection. Are you answering a call twice?");return}this._localStream=t,e&&e.sdpTransform&&(this.options.sdpTransform=e.sdpTransform),this._negotiator.startConnection({...this.options._payload,_stream:t});let n=this.provider._getMessages(this.connectionId);for(let s of n)this.handleMessage(s);this._open=!0}close(){this._negotiator&&(this._negotiator.cleanup(),this._negotiator=null),this._localStream=null,this._remoteStream=null,this.provider&&(this.provider._removeConnection(this),this.provider=null),this.options&&this.options._stream&&(this.options._stream=null),this.open&&(this._open=!1,super.emit("close"))}};Rd=new WeakMap,Lr(Oa,Rd,Oa.ID_PREFIX="mc_");var Pl=Oa,Md=class{constructor(t){this._options=t}_buildRequest(t){let e=this._options.secure?"https":"http",{host:n,port:s,path:r,key:a}=this._options,o=new URL(`${e}://${n}:${s}${r}${a}/${t}`);return o.searchParams.set("ts",`${Date.now()}${Math.random()}`),o.searchParams.set("version",Wm),fetch(o.href,{referrerPolicy:this._options.referrerPolicy})}async retrieveId(){try{let t=await this._buildRequest("id");if(t.status!==200)throw new Error(`Error. Status:${t.status}`);return t.text()}catch(t){Rt.error("Error retrieving ID",t);let e="";throw this._options.path==="/"&&this._options.host!==Sn.CLOUD_HOST&&(e=" If you passed in a `path` to your self-hosted PeerServer, you'll also need to pass in that same path when creating a new Peer."),new Error("Could not get an ID from the server."+e)}}async listAllPeers(){try{let t=await this._buildRequest("peers");if(t.status!==200){if(t.status===401){let e="";throw this._options.host===Sn.CLOUD_HOST?e="It looks like you're using the cloud server. You can email team@peerjs.com to enable peer listing for your API key.":e="You need to enable `allow_discovery` on your self-hosted PeerServer to use this feature.",new Error("It doesn't look like you have permission to list peers IDs. "+e)}throw new Error(`Error. Status:${t.status}`)}return t.json()}catch(t){throw Rt.error("Error retrieving list peers",t),new Error("Could not get list peers from the server."+t)}}},wd,Ad,ws=class ws extends Ll{get type(){return rs.Data}constructor(t,e,n){super(t,e,n),this.connectionId=this.options.connectionId||ws.ID_PREFIX+Gm(),this.label=this.options.label||this.connectionId,this.reliable=!!this.options.reliable,this._negotiator=new Al(this),this._negotiator.startConnection(this.options._payload||{originator:!0,reliable:this.reliable})}_initializeDataChannel(t){this.dataChannel=t,this.dataChannel.onopen=()=>{Rt.log(`DC#${this.connectionId} dc connection success`),this._open=!0,this.emit("open")},this.dataChannel.onmessage=e=>{Rt.log(`DC#${this.connectionId} dc onmessage:`,e.data)},this.dataChannel.onclose=()=>{Rt.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}close(t){if(t?.flush){this.send({__peerData:{type:"close"}});return}this._negotiator&&(this._negotiator.cleanup(),this._negotiator=null),this.provider&&(this.provider._removeConnection(this),this.provider=null),this.dataChannel&&(this.dataChannel.onopen=null,this.dataChannel.onmessage=null,this.dataChannel.onclose=null,this.dataChannel=null),this.open&&(this._open=!1,super.emit("close"))}send(t,e=!1){if(!this.open){this.emitError(Pd.NotOpenYet,"Connection is not open. You should listen for the `open` event before sending messages.");return}return this._send(t,e)}async handleMessage(t){let e=t.payload;switch(t.type){case nn.Answer:await this._negotiator.handleSDP(t.type,e.sdp);break;case nn.Candidate:await this._negotiator.handleCandidate(e.candidate);break;default:Rt.warn("Unrecognized message type:",t.type,"from peer:",this.peer);break}}};wd=new WeakMap,Ad=new WeakMap,Lr(ws,wd,ws.ID_PREFIX="dc_"),Lr(ws,Ad,ws.MAX_BUFFERED_AMOUNT=8388608);var Il=ws,Ba=class extends Il{get bufferSize(){return this._bufferSize}_initializeDataChannel(t){super._initializeDataChannel(t),this.dataChannel.binaryType="arraybuffer",this.dataChannel.addEventListener("message",e=>this._handleDataMessage(e))}_bufferedSend(t){(this._buffering||!this._trySend(t))&&(this._buffer.push(t),this._bufferSize=this._buffer.length)}_trySend(t){if(!this.open)return!1;if(this.dataChannel.bufferedAmount>Il.MAX_BUFFERED_AMOUNT)return this._buffering=!0,setTimeout(()=>{this._buffering=!1,this._tryBuffer()},50),!1;try{this.dataChannel.send(t)}catch(e){return Rt.error(`DC#:${this.connectionId} Error when sending:`,e),this._buffering=!0,this.close(),!1}return!0}_tryBuffer(){if(!this.open||this._buffer.length===0)return;let t=this._buffer[0];this._trySend(t)&&(this._buffer.shift(),this._bufferSize=this._buffer.length,this._tryBuffer())}close(t){if(t?.flush){this.send({__peerData:{type:"close"}});return}this._buffer=[],this._bufferSize=0,super.close()}constructor(...t){super(...t),this._buffer=[],this._bufferSize=0,this._buffering=!1}},Ua=class extends Ba{close(t){super.close(t),this._chunkedData={}}constructor(t,e,n){super(t,e,n),this.chunker=new wl,this.serialization=kl.Binary,this._chunkedData={}}_handleDataMessage({data:t}){let e=Fu(t),n=e.__peerData;if(n){if(n.type==="close"){this.close();return}this._handleChunk(e);return}this.emit("data",e)}_handleChunk(t){let e=t.__peerData,n=this._chunkedData[e]||{data:[],count:0,total:t.total};if(n.data[t.n]=new Uint8Array(t.data),n.count++,this._chunkedData[e]=n,n.total===n.count){delete this._chunkedData[e];let s=ZS(n.data);this._handleDataMessage({data:s})}}_send(t,e){let n=zu(t);if(n instanceof Promise)return this._send_blob(n);if(!e&&n.byteLength>this.chunker.chunkedMTU){this._sendChunks(n);return}this._bufferedSend(n)}async _send_blob(t){let e=await t;if(e.byteLength>this.chunker.chunkedMTU){this._sendChunks(e);return}this._bufferedSend(e)}_sendChunks(t){let e=this.chunker.chunk(t);Rt.log(`DC#${this.connectionId} Try to send ${e.length} chunks...`);for(let n of e)this.send(n,!0)}},Td=class extends Ba{_handleDataMessage({data:t}){super.emit("data",t)}_send(t,e){this._bufferedSend(t)}constructor(...t){super(...t),this.serialization=kl.None}},Ed=class extends Ba{_handleDataMessage({data:t}){let e=this.parse(this.decoder.decode(t)),n=e.__peerData;if(n&&n.type==="close"){this.close();return}this.emit("data",e)}_send(t,e){let n=this.encoder.encode(this.stringify(t));if(n.byteLength>=Sn.chunkedMTU){this.emitError(Pd.MessageToBig,"Message too big for JSON channel");return}this._bufferedSend(n)}constructor(...t){super(...t),this.serialization=kl.JSON,this.encoder=new TextEncoder,this.decoder=new TextDecoder,this.stringify=JSON.stringify,this.parse=JSON.parse}};var Cd,Fa=class Fa extends Cl{get id(){return this._id}get options(){return this._options}get open(){return this._open}get socket(){return this._socket}get connections(){let t=Object.create(null);for(let[e,n]of this._connections)t[e]=n;return t}get destroyed(){return this._destroyed}get disconnected(){return this._disconnected}constructor(t,e){super(),this._serializers={raw:Td,json:Ed,binary:Ua,"binary-utf8":Ua,default:Ua},this._id=null,this._lastServerId=null,this._destroyed=!1,this._disconnected=!1,this._open=!1,this._connections=new Map,this._lostMessages=new Map;let n;if(t&&t.constructor==Object?e=t:t&&(n=t.toString()),e={debug:0,host:Sn.CLOUD_HOST,port:Sn.CLOUD_PORT,path:"/",key:Fa.DEFAULT_KEY,token:Sn.randomToken(),config:Sn.defaultConfig,referrerPolicy:"strict-origin-when-cross-origin",serializers:{},...e},this._options=e,this._serializers={...this._serializers,...this.options.serializers},this._options.host==="/"&&(this._options.host=window.location.hostname),this._options.path&&(this._options.path[0]!=="/"&&(this._options.path="/"+this._options.path),this._options.path[this._options.path.length-1]!=="/"&&(this._options.path+="/")),this._options.secure===void 0&&this._options.host!==Sn.CLOUD_HOST?this._options.secure=Sn.isSecure():this._options.host==Sn.CLOUD_HOST&&(this._options.secure=!0),this._options.logFunction&&Rt.setLogFunction(this._options.logFunction),Rt.logLevel=this._options.debug||0,this._api=new Md(e),this._socket=this._createServerConnection(),!Sn.supports.audioVideo&&!Sn.supports.data){this._delayedAbort(De.BrowserIncompatible,"The current browser does not support WebRTC");return}if(n&&!Sn.validateId(n)){this._delayedAbort(De.InvalidID,`ID "${n}" is invalid`);return}n?this._initialize(n):this._api.retrieveId().then(s=>this._initialize(s)).catch(s=>this._abort(De.ServerError,s))}_createServerConnection(){let t=new Sd(this._options.secure,this._options.host,this._options.port,this._options.path,this._options.key,this._options.pingInterval);return t.on(ss.Message,e=>{this._handleMessage(e)}),t.on(ss.Error,e=>{this._abort(De.SocketError,e)}),t.on(ss.Disconnected,()=>{this.disconnected||(this.emitError(De.Network,"Lost connection to server."),this.disconnect())}),t.on(ss.Close,()=>{this.disconnected||this._abort(De.SocketClosed,"Underlying socket is already closed.")}),t}_initialize(t){this._id=t,this.socket.start(t,this._options.token)}_handleMessage(t){let e=t.type,n=t.payload,s=t.src;switch(e){case nn.Open:this._lastServerId=this.id,this._open=!0,this.emit("open",this.id);break;case nn.Error:this._abort(De.ServerError,n.msg);break;case nn.IdTaken:this._abort(De.UnavailableID,`ID "${this.id}" is taken`);break;case nn.InvalidKey:this._abort(De.InvalidKey,`API KEY "${this._options.key}" is invalid`);break;case nn.Leave:Rt.log(`Received leave message from ${s}`),this._cleanupPeer(s),this._connections.delete(s);break;case nn.Expire:this.emitError(De.PeerUnavailable,`Could not connect to peer ${s}`);break;case nn.Offer:{let r=n.connectionId,a=this.getConnection(s,r);if(a&&(a.close(),Rt.warn(`Offer received for existing Connection ID:${r}`)),n.type===rs.Media){let c=new Pl(s,this,{connectionId:r,_payload:n,metadata:n.metadata});a=c,this._addConnection(s,a),this.emit("call",c)}else if(n.type===rs.Data){let c=new this._serializers[n.serialization](s,this,{connectionId:r,_payload:n,metadata:n.metadata,label:n.label,serialization:n.serialization,reliable:n.reliable});a=c,this._addConnection(s,a),this.emit("connection",c)}else{Rt.warn(`Received malformed connection type:${n.type}`);return}let o=this._getMessages(r);for(let c of o)a.handleMessage(c);break}default:{if(!n){Rt.warn(`You received a malformed message from ${s} of type ${e}`);return}let r=n.connectionId,a=this.getConnection(s,r);a&&a.peerConnection?a.handleMessage(t):r?this._storeMessage(r,t):Rt.warn("You received an unrecognized message:",t);break}}}_storeMessage(t,e){this._lostMessages.has(t)||this._lostMessages.set(t,[]),this._lostMessages.get(t).push(e)}_getMessages(t){let e=this._lostMessages.get(t);return e?(this._lostMessages.delete(t),e):[]}connect(t,e={}){if(e={serialization:"default",...e},this.disconnected){Rt.warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect, or call reconnect on this peer if you believe its ID to still be available."),this.emitError(De.Disconnected,"Cannot connect to new Peer after disconnecting from server.");return}let n=new this._serializers[e.serialization](t,this,e);return this._addConnection(t,n),n}call(t,e,n={}){if(this.disconnected){Rt.warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect."),this.emitError(De.Disconnected,"Cannot connect to new Peer after disconnecting from server.");return}if(!e){Rt.error("To call a peer, you must provide a stream from your browser's `getUserMedia`.");return}let s=new Pl(t,this,{...n,_stream:e});return this._addConnection(t,s),s}_addConnection(t,e){Rt.log(`add connection ${e.type}:${e.connectionId} to peerId:${t}`),this._connections.has(t)||this._connections.set(t,[]),this._connections.get(t).push(e)}_removeConnection(t){let e=this._connections.get(t.peer);if(e){let n=e.indexOf(t);n!==-1&&e.splice(n,1)}this._lostMessages.delete(t.connectionId)}getConnection(t,e){let n=this._connections.get(t);if(!n)return null;for(let s of n)if(s.connectionId===e)return s;return null}_delayedAbort(t,e){setTimeout(()=>{this._abort(t,e)},0)}_abort(t,e){Rt.error("Aborting!"),this.emitError(t,e),this._lastServerId?this.disconnect():this.destroy()}destroy(){this.destroyed||(Rt.log(`Destroy peer with ID:${this.id}`),this.disconnect(),this._cleanup(),this._destroyed=!0,this.emit("close"))}_cleanup(){for(let t of this._connections.keys())this._cleanupPeer(t),this._connections.delete(t);this.socket.removeAllListeners()}_cleanupPeer(t){let e=this._connections.get(t);if(e)for(let n of e)n.close()}disconnect(){if(this.disconnected)return;let t=this.id;Rt.log(`Disconnect peer with ID:${t}`),this._disconnected=!0,this._open=!1,this.socket.close(),this._lastServerId=t,this._id=null,this.emit("disconnected",t)}reconnect(){if(this.disconnected&&!this.destroyed)Rt.log(`Attempting reconnection to server with ID ${this._lastServerId}`),this._disconnected=!1,this._initialize(this._lastServerId);else{if(this.destroyed)throw new Error("This peer cannot reconnect to the server. It has already been destroyed.");if(!this.disconnected&&!this.open)Rt.error("In a hurry? We're still trying to make the initial connection!");else throw new Error(`Peer ${this.id} cannot reconnect because it is not disconnected from the server!`)}}listAllPeers(t=e=>{}){this._api.listAllPeers().then(e=>t(e)).catch(e=>this._abort(De.ServerError,e))}};Cd=new WeakMap,Lr(Fa,Cd,Fa.DEFAULT_KEY="peerjs");var Ha=Fa;var Xm="ABCDEFGHJKLMNPQRSTUVWXYZ",eb="sfight-",nb=()=>Array.from({length:4},()=>Xm[Math.random()*Xm.length|0]).join(""),Ul=i=>String(i||"").toUpperCase().replace(/[^A-Z]/g,"").slice(0,4),Ym=i=>eb+i.toLowerCase(),$m="https://theagentredstone-cell.github.io/Stick-fighting-like-animation-or-keyframe/";function Jm(){return new URLSearchParams(location.search).get("artifact")==="1"||typeof RTCPeerConnection>"u"?!0:/(^|\.)(claude\.ai|claudeusercontent\.com|anthropic\.com)$/.test(location.hostname)}function qm(){let i=new URLSearchParams(location.search),t={debug:0,config:{iceServers:[{urls:"stun:stun.l.google.com:19302"}]}};return i.get("peerhost")&&(t.host=i.get("peerhost"),t.port=+(i.get("peerport")||443),t.path=i.get("peerpath")||"/",t.secure=i.get("peersecure")!=="0"),i.get("ice")==="none"&&(t.config={iceServers:[]}),t}var ib={"peer-unavailable":"Nobody is hosting with that code. Check the letters and try again.",network:"Couldn't reach the matchmaking server. Check your internet and try again.","server-error":"Couldn't reach the matchmaking server. Try again in a moment.","socket-error":"Couldn't reach the matchmaking server. Check your internet and try again.","socket-closed":"Lost the connection to the matchmaking server.","browser-incompatible":"This browser can't do online play. Try Chrome, Safari or Edge.",webrtc:"The connection to your friend failed. Some networks block direct connections.",disconnected:"Lost the connection to the matchmaking server."},Zm=i=>ib[i&&i.type]||i&&i.message||"Something went wrong with the connection.",Dl=class{constructor(){this.peer=null,this.ctl=null,this.snap=null,this.role=null,this.code="",this.ready=!1,this.closed=!1,this.lastRecv=0,this.on={code:null,ready:null,msg:null,snap:null,close:null,error:null}}host(t=3){this.role="host",this.code=nb();let e=this.peer=new Ha(Ym(this.code),qm());e.on("open",()=>this.on.code?.(this.code)),e.on("connection",n=>{if(this.ready||n.label==="ctl"&&this.ctl||n.label==="snap"&&this.snap){n.close();return}this.attach(n)}),e.on("error",n=>{if(n.type==="unavailable-id"&&t>1&&!this.closed){e.destroy(),this.host(t-1);return}this.fail(n)}),e.on("disconnected",()=>{!this.ready&&!this.closed&&this.fail({type:"disconnected"})})}join(t){this.role="guest",this.code=Ul(t);let e=this.peer=new Ha(qm());e.on("open",()=>{let n=Ym(this.code);this.attach(e.connect(n,{label:"ctl",reliable:!0,serialization:"json"})),this.attach(e.connect(n,{label:"snap",reliable:!1,serialization:"json"}))}),e.on("error",n=>this.fail(n)),e.on("disconnected",()=>{!this.ready&&!this.closed&&this.fail({type:"disconnected"})})}attach(t){t.label==="snap"?this.snap=t:this.ctl=t,t.on("open",()=>this.checkReady()),t.on("data",e=>{this.lastRecv=performance.now(),t.label==="snap"?this.on.snap?.(e):this.on.msg?.(e)}),t.on("close",()=>this.drop()),t.on("error",e=>this.fail({type:"webrtc",message:e&&e.message})),t.open&&this.checkReady()}checkReady(){this.ready||!this.ctl||!this.snap||!this.ctl.open||!this.snap.open||(this.ready=!0,this.lastRecv=performance.now(),this.on.ready?.(this.role))}send(t){this.ctl&&this.ctl.open&&this.ctl.send(t)}sendSnap(t){this.snap&&this.snap.open&&this.snap.send(t)}drop(){if(this.closed)return;let t=this.ready;this.close(),this.on.close?.(t)}fail(t){if(this.closed)return;let e=this.ready;this.close(),e?this.on.close?.(!0):this.on.error?.(t)}close(){if(!this.closed){this.closed=!0;try{this.send({t:"bye"})}catch{}try{this.ctl&&this.ctl.close()}catch{}try{this.snap&&this.snap.close()}catch{}try{this.peer&&this.peer.destroy()}catch{}}}},Nl=class{constructor(){this.list=[],this.lastSeq=-1,this.offs=[]}push(t){if(t.s<=this.lastSeq)return;this.lastSeq=t.s;let e=performance.now()-t.t;this.offs.push(e),this.offs.length>90&&this.offs.shift(),this.list.push(t),this.list.length>40&&this.list.shift()}sample(t=70){let e=this.list;if(!e.length)return null;let n=Math.min(...this.offs),s=performance.now()-n-t;if(s<=e[0].t)return{a:e[0],b:e[0],k:0,ex:0};for(let a=e.length-1;a>0;a--)if(e[a-1].t<=s){let o=e[a-1],c=e[a];return s>=c.t?{a:c,b:c,k:0,ex:Math.min(.12,(s-c.t)/1e3)}:{a:o,b:c,k:(s-o.t)/Math.max(1,c.t-o.t),ex:0}}let r=e[e.length-1];return{a:r,b:r,k:0,ex:Math.min(.12,(s-r.t)/1e3)}}clear(){this.list=[],this.lastSeq=-1,this.offs=[]}};var Km="sf-progress-v1";function sb(){let i={};for(let t of Hn)i[t]={xp:0,nodes:{},eq:null,best:0};return{v:1,cls:i}}var Ol=class{constructor(){this.data=sb();try{let t=JSON.parse(localStorage.getItem(Km)||"null");if(t&&t.v===1&&t.cls&&typeof t.cls=="object")for(let e of Hn){let n=t.cls[e];if(!n||typeof n!="object")continue;let s=this.data.cls[e];s.xp=Math.max(0,Math.floor(+n.xp||0)),s.best=Math.max(0,Math.floor(+n.best||0)),s.nodes=mr(e,n.nodes,this.level(e)),s.eq=Array.isArray(n.eq)&&n.eq.length===2?n.eq.map(String):null}}catch{}this.listeners=[]}save(){try{localStorage.setItem(Km,JSON.stringify(this.data))}catch{}for(let t of this.listeners)t()}entry(t){return this.data.cls[t]||this.data.cls[Hn[0]]}level(t){return Au(this.entry(t).xp).level}info(t){return Au(this.entry(t).xp)}addXP(t,e){let n=this.entry(t),s=this.level(t);n.xp=Math.max(0,n.xp+Math.max(0,Math.round(e)));let r=this.level(t);return this.save(),{before:s,after:r,gained:Math.max(0,r-s),max:r>=20}}setNodes(t,e){this.entry(t).nodes=mr(t,e,this.level(t)),this.save()}setEquip(t,e){this.entry(t).eq=e,this.save()}setBest(t,e){let n=this.entry(t);return e>n.best?(n.best=e,this.save(),!0):!1}};var fn=i=>document.getElementById(i),Oi=i=>String(i).replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),jm={stat:"Stat",mech:"Passive",upg:"Skill upgrade",active:"New skill"},Fl=class{constructor({progress:t,loadoutOf:e,onChange:n,onClose:s}){this.p=t,this.loadoutOf=e,this.onChange=n,this.onClose=s,this.el=fn("skills"),this.cls=Hn[0],this.sel=null,this.el.addEventListener("click",r=>this.click(r)),fn("skDone").addEventListener("click",()=>this.close()),fn("skReset").addEventListener("click",()=>{this.p.setNodes(this.cls,{}),this.p.setEquip(this.cls,null),this.changed()})}open(t){this.cls=ke[t]?t:Hn[0],this.sel=null,this.render(),this.el.hidden=!1}close(){this.el.hidden=!0,this.onClose?.()}changed(){this.render(),this.onChange?.(this.cls)}click(t){let e=t.target.closest("[data-skc]");if(e){this.cls=e.dataset.skc,this.sel=null,this.render();return}let n=t.target.closest("[data-node]");if(n){this.sel=n.dataset.node,this.render();return}let s=t.target.closest("[data-eq]");if(s){this.equip(+s.dataset.eq,s.dataset.ab);return}t.target.closest("#skAdd")&&this.sel&&(this.p.setNodes(this.cls,Cu(this.cls,this.sel,this.p.entry(this.cls).nodes,this.p.level(this.cls))),this.changed()),t.target.closest("#skDel")&&this.sel&&(this.p.setNodes(this.cls,Sm(this.cls,this.sel,this.p.entry(this.cls).nodes,this.p.level(this.cls))),this.changed()),t.target===this.el&&this.close()}build(t=this.cls){let e=this.p.entry(t);return ns(t,this.loadoutOf(t),{level:this.p.level(t),nodes:e.nodes,eq:e.eq})}equip(t,e){let n=this.build();if(!n.avail.includes(e))return;let s=n.abilities.slice(0,2),r=1-t;s[r]===e&&(s[r]=s[t]),s[t]=e,this.p.setEquip(this.cls,s),this.changed()}render(){let t=this.cls,e=this.p.entry(t),n=this.p.info(t),s=n.level,r=e.nodes,a=s-rl(r);fn("skCls").innerHTML=Hn.map(p=>`<button data-skc="${p}" aria-pressed="${p===t}">${Oi(ke[p].name)} \xB7 ${this.p.level(p)}</button>`).join(""),fn("skLv").textContent=`${ke[t].name} level ${s}`,fn("skPts").textContent=`${a} point${a===1?"":"s"} to spend`,fn("skXp").style.width=n.need?`${Math.round(n.into/n.need*100)}%`:"100%",fn("skXpT").textContent=n.need?`${n.into} / ${n.need} XP to level ${s+1}`:"Max level";let o=this.build();for(let p of[0,1])fn(`eq${p}`).innerHTML=o.avail.map(_=>`<button data-eq="${p}" data-ab="${Oi(_)}" aria-pressed="${o.abilities[p]===_}">${Oi(mi[_].label)}</button>`).join("");fn("skUlt").textContent=mi[o.abilities[2]].name,fn("tree").innerHTML=Ni[t].map(p=>`<div class="branch"><h3>${Oi(p.name)}</h3>${p.nodes.map(_=>{let T=Ts(t,_.id,r,s),S=_.max>1?`<span class="pips">${"\u25CF".repeat(T.rank)}${"\u25CB".repeat(_.max-T.rank)}</span>`:"";return`<button class="${["node",T.rank>0?"own":"",T.rank>=_.max?"full":"",T.unlocked?"":"locked",_.kind==="active"?"active":"",this.sel===_.id?"sel":""].join(" ")}" data-node="${_.id}" aria-pressed="${this.sel===_.id}"><span>${Oi(_.name)}</span><small>${jm[_.kind]}</small>${S}</button>`}).join("")}</div>`).join("");let c=fn("nodeInfo"),l=fn("skAdd"),h=fn("skDel"),u=fn("skDone"),d=this.sel&&wu(this.sel)?wu(this.sel).node:null;if(l.hidden=h.hidden=!d,u.className=d?"ghost":"primary",!d){c.innerHTML="<p>Tap a skill to see what it does and spend points. Reset points any time; it's free.</p>";return}let f=Ts(t,d.id,r,s),g=`<b>${Oi(d.name)}</b> \xB7 ${jm[d.kind]}${d.max>1?` \xB7 rank ${f.rank}/${d.max}`:""}`,y="";f.rank>0&&(y+=` Now: ${Oi(d.desc(f.rank))}.`),f.rank<d.max&&(y+=` ${f.rank?"Next":"Gives"}: ${Oi(d.desc(f.rank+1))}.`);let m=f.why&&!f.canBuy&&f.rank<d.max?` <span class="why">${Oi(f.why)}.</span>`:"";c.innerHTML=`<p>${g}.${y}${m}</p>`,l.disabled=!f.canBuy,h.disabled=!f.canRefund}};var Nt=i=>document.getElementById(i),Dd=3103704,Nd=13777455,Fi=1382175,kt={cam:"normal",shake:"on",opp:"fight",diff:"normal",sound:"on",quality:"high",cls:"brawler",foeCls:"random",wpn:{},match:"off"};try{let i=JSON.parse(localStorage.getItem("sf-settings")||"{}");delete i.dummy,Object.assign(kt,i)}catch{}(!kt.wpn||typeof kt.wpn!="object")&&(kt.wpn={});var $d=()=>{try{localStorage.setItem("sf-settings",JSON.stringify(kt))}catch{}},wr=(i=kt.cls)=>kt.wpn[i],Xl=()=>ti(kt.cls,wr()),Hl=i=>i[Math.random()*i.length|0],zi=new Ol;function Jd(i=kt.cls){let t=zi.entry(i);return ns(i,ti(i,wr(i)),{level:zi.level(i),nodes:t.nodes,eq:t.eq,fair:it.on&&it.fair})}function rb(i){if(kt.match!=="on")return ns(i.id,i,{level:1});let t=zi.level(kt.cls),e=Mm(i.id,t),s=ns(i.id,i,{level:t,nodes:e}).avail.slice(),r=Hl(s),a=Hl(s.filter(o=>o!==r));return ns(i.id,i,{level:t,nodes:e,eq:Math.random()<.6?[r,a]:null})}var Ft=null,it={on:!1,host:!1,practice:!0,fair:!1,seq:0,sendAcc:0,hitId:0,pending:new Map},Yl=new Nl;var Mr=()=>it.on?!it.practice:kt.opp==="fight",ab=Nt("game"),Zd=new Zc({canvas:ab,antialias:!0,powerPreference:"high-performance"}),Gn=new Wr,h0=15196627;Gn.background=new Xt(h0);Gn.fog=new Vr(h0,38,85);Gn.add(new ia(16777215,14208955,1.9));var u0=new aa(16777215,1.4);u0.position.set(6,14,8);Gn.add(u0);var Tr=new ln(60,1,.1,200),xi=new el;fm(Gn,xi);var ye=new ul(Gn,xi),ue=new dl,vt=new Ra(Gn,{color:Dd,accent:Fi,cls:Xl()});vt.local=!0;var At=new Ra(Gn,{color:Nd,accent:Fi,cls:ti("brawler")});vt.onGhost=At.onGhost=i=>ye.ghost(i);vt.trail=new Aa(Gn);At.trail=new Aa(Gn);var Ar=new il(Gn,xi),fe=new ol(Tr,xi),bn=new hl(Nt("stick"),Nt("knob")),Va=new fl(At,vt),Xa=new ml;bn.stickZone=(i,t)=>Xa.inStickZone(i,t);bn.onStickRest=()=>Xa.restStick();var Sr={c:"brawler",w:null};function d0(i){vt.setColor(i?Nd:Dd),At.setColor(i?Dd:Nd);for(let t of[vt,At]){let e=ye.ghostSets.get(t);if(e)for(let n of e.list)n.mat.color.copy(t.mat.color)}document.body.classList.toggle("guest",i)}var Ps=Nt("combo"),ob=Nt("hits"),cb=Nt("dmg"),Ls=Nt("callout"),lb=Nt("hint"),hb=Nt("bJump"),ub=Nt("bDash"),db=Nt("mode"),fb=Nt("nameF"),pb=Nt("nameP"),Ga=Nt("xpToast"),Er={p:{fill:Nt("hpP"),trail:Nt("hpPt"),wins:Nt("winsP"),last:-1},f:{fill:Nt("hpF"),trail:Nt("hpFt"),wins:Nt("winsF"),last:-1}},We={hits:0,dmg:0,t:0},f0=[0,1,2].map(i=>({btn:Nt(["bS1","bS2","bUlt"][i]),bar:document.querySelectorAll("#skillbar .sk")[i],k:-1,ready:null}));function Kd(){vt.abil.forEach((i,t)=>{let e=f0[t];e.btn.querySelector(".lbl").textContent=i.label,e.bar.querySelector(".lbl").textContent=i.label,e.btn.setAttribute("aria-label",i.name),e.k=-1})}function mb(){for(let i=0;i<3;i++){let t=f0[i],e=Math.round(vt.skillLeft(i)*50)/50;if(e!==t.k){t.k=e,t.btn.style.setProperty("--k",e),t.bar.style.setProperty("--k",e);let n=e<=0;n!==t.ready&&(t.ready=n,t.btn.classList.toggle("ready",n),t.bar.classList.toggle("ready",n))}}}var Bt={over:!1,t:0,n:1,winsP:0,winsF:0};function jd(){ob.textContent=We.hits,cb.textContent=`${Math.round(We.dmg)} damage`,Ps.classList.add("show"),Ps.classList.remove("pop"),Ps.offsetWidth,Ps.classList.add("pop")}var Ud=0;function rn(i,t="#d23a2f",e=!1){Ls.textContent=i,Ls.style.color=t,Ls.classList.toggle("big",e),Ls.classList.remove("pop"),Ls.offsetWidth,Ls.classList.add("pop"),Ud=e?1.6:1.1}var In=i=>`#${i.mat.color.getHexString()}`;function Qm(i,t){let e=Math.max(0,t.hp/t.maxHp);Math.abs(e-i.last)<.001||(i.last=e,i.fill.style.transform=`scaleX(${e})`,i.trail.style.transform=`scaleX(${e})`)}function Bi(){Er.p.wins.textContent="\u25CF".repeat(Bt.winsP),Er.f.wins.textContent="\u25CF".repeat(Bt.winsF)}function ql(){db.textContent=(it.practice?"Practice: no damage":`Round ${Bt.n}`)+(it.fair?" \xB7 fair fight":""),Qd(),document.body.classList.toggle("online",it.on),document.body.classList.toggle("fight",Mr()||it.on),Nt("soloSet").hidden=it.on,Nt("onlineSet").hidden=!it.on,Nt("leave").hidden=!it.on,Nt("reset").hidden=it.on,Nt("hostOnly").hidden=!it.on||it.host;for(let i of document.querySelectorAll("[data-match]"))i.setAttribute("aria-pressed",String(i.dataset.match==="practice"===it.practice)),i.disabled=!it.host;for(let i of document.querySelectorAll("[data-fair]"))i.setAttribute("aria-pressed",String(i.dataset.fair==="on"===it.fair)),i.disabled=!it.host}function Qd(){pb.textContent=`You \xB7 Lv ${vt.level}`,fb.textContent=`${it.on?"Friend":"Red"} \xB7 Lv ${At.level}`}var Od=0;function gb(i){Ga.textContent=i,Ga.classList.remove("show"),Ga.offsetWidth,Ga.classList.add("show"),Od=2.4}var Fd=0,p0="";function xb(i,t=""){if(i<=0)return;let e=zi.addXP(kt.cls,i);gb(`+${i} XP${t?` \xB7 ${t}`:""}`),e.gained&&(p0=`Level up! ${Xl().name} ${e.after}`,Fd=1.4),Jl()}var Gl={dmg:0};function _b(i){if(!(it.on?!it.practice:kt.opp==="fight"))return;let e=it.on?1:{easy:.75,normal:1,hard:1.5}[kt.diff]||1;xb(Math.round((25+(i?35:0)+Gl.dmg*.4)*e),i?"round won":"round")}function Ya(){if(vt.setClass(Xl(),Jd()),Kd(),it.on)At.setClass(ti(Sr.c,Sr.w),I0());else{let i=kt.foeCls==="random"?Hl(Hn):kt.foeCls,t=pr(i),e=ti(i,t.length?Hl(t):null);At.setClass(e,rb(e))}if(Gl.dmg=0,it.on){let i=it.host?4:-4;vt.reset(0,i,it.host?Math.PI:0),At.reset(0,-i,it.host?0:Math.PI),Yl.clear()}else vt.reset(0,7,Math.PI),At.reset(0,1,0);Va.reset(),Va.D=xr[kt.diff]||xr.normal,Ar.clear(),fe.snap(vt,At),ye.clearMarks(),We.hits=0,We.t=0,Ps.classList.remove("show"),Bt.over=!1,Er.p.last=Er.f.last=-1}function _i(){Ya(),ql(),it.on&&it.practice?rn("Practice: no damage","#15171f",!0):Mr()&&rn(`Round ${Bt.n}: fight!`,"#15171f",!0)}function zd(i,t,e,n,s,r,a,o){if(Kt.hitstop=t.hs??(t.launch?.12:.065),fe.addTrauma(t.shake*(o?1:1.2)),ye.ring(e,n,s,t.launch?1.6:1),ye.splash(e,n,s,r,a,Fi,t.launch?12:5,t.launch?1.3:.9),ue.play("hit",t.launch?1:.55),t.launch&&!i.ko){qa(t.slam?.12:.28,.25),fe.fovKick=-6;let c=Math.random()<.5?-1:1;t.slam?fe.cinematic({dur:.8,yaw:c*.45,pitch:.35,dist:1.2,focus:i}):fe.cinematic({dur:1.05,yaw:c*1.1,pitch:.05,dist:2.4,focus:i})}}function Bd(i,t,e){Kt.hitstop=.045,fe.addTrauma(.12),ye.ring(i,t,e,.8,9080732),ue.play("block")}function Hd(i,t,e,n){Kt.hitstop=.12,qa(.3,.3),fe.addTrauma(.35),fe.fovKick=-4,ye.ring(t,e,n,1.9,16777215),ye.ring(t,e,n,1.2,Fi),ue.play("parry"),rn("Parry!",In(i))}function m0(i,t){let e=i.pos.x-t[0]*i.r,n=i.pos.y+1.1,s=i.pos.z-t[1]*i.r;Kt.hitstop=.09,fe.addTrauma(.55),fe.cinematic({dur:.7,dist:-1.2,focus:i}),ye.ring(e,n,s,2),ye.decal(e-t[0]*.38,n,s-t[1]*.38,t[0],0,t[1],.9,Fi),ye.splash(e,n,s,t[0],t[1],Fi,14,1.2),ue.play("splat"),i===At&&(We.dmg+=4,We.t=1.4,jd()),rn("Wall splat!",In(i===vt?At:vt))}function g0(i){Kt.hitstop=.06,fe.addTrauma(.45),ye.decal(i.pos.x,i.pos.y,i.pos.z,0,1,0,1.1,Fi),ye.splash(i.pos.x,i.pos.y+.2,i.pos.z,0,0,Fi,12,1),ue.play("bounce"),i===At&&(We.dmg+=3,We.t=1.4,jd()),rn("Ground bounce!",In(i===vt?At:vt))}function x0(i){ye.ring(i.pos.x,i.pos.y+1,i.pos.z,1.2,i.mat.color.getHex()),ue.play("jump2"),rn("Recover!",In(i))}function t0(i){We.t<=0&&(We.hits=0,We.dmg=0),We.hits++,We.dmg+=i,We.t=1.4,jd()}function e0(i,t){it.on&&it.practice||(i.hp=Math.max(Mr()?0:1,i.hp-t),Mr()&&i.hp<=0&&!i.ko&&(i.ko=!0,Vl(i)))}var Kt={paused:!0,paint:Fi,hitstop:0,slowT:0,slowScale:.25,timeScale:1,sfx:(i,t)=>ue.play(i,t),onHit(i,t,e,n,s,r){let a=t.pos.x-i.pos.x,o=t.pos.z-i.pos.z,c=Math.hypot(a,o);c<.01?(a=Math.sin(i.yaw),o=Math.cos(i.yaw)):(a/=c,o/=c);let l=e.dmg*Math.max(.4,1-.07*t.comboHits)*i.dmgOut(t,e);if(it.on){let u=Math.sin(t.yaw)*-a+Math.cos(t.yaw)*-o>.15,f=(t.state==="guard"||t.state==="blockstun")&&u&&!e.guardBreak&&!e.unblockable?"block":"hit",g=++it.hitId;return it.pending.set(g,{dx:a,dz:o,x:n,y:s,z:r,guess:f}),Ft.send({t:"hit",id:g,mv:e.name,dx:a,dz:o,dmg:l,x:n,y:s,z:r}),i.gainUlt(f==="block"?l*.3:l),f==="block"?Bd(n,s,r):(t0(l),Gl.dmg+=l,zd(t,e,n,s,r,a,o,!0)),f}let h=t.receive(e,a,o,l,Mr());return h==="parry"?(i.stagger(-a,-o),Hd(t,n,s,r),t.mods.counter&&(t.counterT=.12,t.counterFoe=i),h):h==="block"?(i.gainUlt(l*.3),Bd(n,s,r),h):(i.gainUlt(l),i===vt&&(t0(l),Gl.dmg+=l),zd(t,e,n,s,r,a,o,i===vt),t.brokeGuard&&rn("Guard break!",In(i)),t.ko&&Vl(t),h)},onDodge(i){if(it.on){ue.play("dodge"),Ft.send({t:"fx",k:"dodge"});return}i===vt&&(qa(.45,.3),fe.fovKick=5,rn("Dodge!",In(vt))),ue.play("dodge")},onChase(i){ue.play("chase"),i===vt&&(fe.fovKick=9),it.on&&i===vt&&Ft.send({t:"fx",k:"chase"})},onTech(i){x0(i),it.on&&i===vt&&Ft.send({t:"fx",k:"tech"})},onWallSplat(i,t){m0(i,t),it.on&&i===vt&&Ft.send({t:"fx",k:"splat",n:t}),e0(i,4)},onBounce(i){g0(i),it.on&&i===vt&&Ft.send({t:"fx",k:"bounce"}),e0(i,3)},onKnockdown(i,t){fe.addTrauma(Math.min(.3,t*.015)),ue.play("thud",Math.min(1,t/15)),it.on&&i===vt&&Ft.send({t:"fx",k:"down",v:t})},onUlt(i,t){_0(i,t),it.on&&i===vt&&Ft.send({t:"fx",k:"ult",id:t.id})},shoot(i,t,e,n,s,r,a){let o=i===vt?At:vt;Ar.spawn(i,o,t,e,n,s,r,a,!it.on||i===vt),ue.play("kunai"),it.on&&i===vt&&Ft.send({t:"fx",k:"kunai",p:[t,e,n],v:[s,r,a]})},shock(i,t,e,n,s,r){y0(t,e,n,s,r),it.on&&i===vt&&Ft.send({t:"fx",k:"shock",p:[t,e,n],r:s,big:!!r})},smoke(i){v0(i),it.on&&i===vt&&Ft.send({t:"fx",k:"smoke"})},cry(i){S0(i),it.on&&i===vt&&Ft.send({t:"fx",k:"cry"})},blink(i,t){ye.ghost(i),b0(t,i.pos),it.on&&i===vt&&Ft.send({t:"fx",k:"blink",p:[t.x,t.y,t.z]})},grab(i,t){let e=i.dir,n=i.pos.x+e.x*.45,s=i.pos.y+1.75,r=i.pos.z+e.z*.45;return ue.play("grab"),it.on?i!==vt?!1:(Ft.send({t:"grab",p:[n,s,r],y:i.yaw}),!0):(t.grabbedAt(n,s,r,i.yaw),!0)}};function _0(i,t){rn(`${t.name}!`,In(i),!0),ue.play("ult"),fe.cinematic({dur:1.3,yaw:(Math.random()<.5?-1:1)*.9,pitch:.15,dist:1.4,focus:i}),fe.fovKick=-8,fe.addTrauma(.25),ye.ring(i.pos.x,i.pos.y+1.1,i.pos.z,2.2,i.mat.color.getHex()),qa(.3,.35)}function y0(i,t,e,n,s){ye.shock(i,t,e,n,s),ye.ring(i,t+.6,e,s?3:1.8),fe.addTrauma(s?.75:.4),ue.play("shock")}function v0(i){ye.puff(i.pos.x,i.pos.y+.3,i.pos.z,1.6,9),ye.ring(i.pos.x,i.pos.y+1,i.pos.z,1.4,3816774),ue.play("blink")}function S0(i){ye.ring(i.pos.x,i.pos.y+1.2,i.pos.z,2.4,15906565),ye.shock(i.pos.x,i.pos.y,i.pos.z,3,!1),fe.addTrauma(.25),ue.play("ult"),rn("War Cry!",In(i))}function b0(i,t){ye.ring(i.x,i.y+1,i.z,1.3),ye.ring(t.x,t.y+1,t.z,1.3),ue.play("blink")}function qa(i,t){it.on||(Kt.slowT=Math.max(Kt.slowT,i),Kt.slowScale=t)}function Vl(i){Bt.over||(Bt.over=!0,Bt.t=3.2,i===At?Bt.winsP++:Bt.winsF++,Bi(),qa(.9,.2),Kt.hitstop=.15,fe.addTrauma(.7),fe.cinematic({dur:2.2,yaw:(Math.random()<.5?-1:1)*1.3,pitch:.1,dist:2.5,focus:i}),ue.play("ko"),rn(i===At?"K.O.! You win":"K.O.!",In(i===At?vt:At),!0),it.on&&i===vt&&Ft.send({t:"ko"}),_b(i!==vt))}function yb(i){if(!(!i||typeof i!="object"))switch(i.t){case"cls":a0(i.c,i.w,i.lv,i.nd,i.eq);break;case"grab":{let t=Array.isArray(i.p)?i.p.map(e=>+e||0):null;t&&vt.hittable()&&vt.iframes<=0&&!Bt.over&&vt.grabbedAt(t[0],t[1],t[2],+i.y||0,.9);break}case"hello":typeof i.c=="string"&&ke[i.c]&&a0(i.c,i.w,i.lv,i.nd,i.eq),it.host&&(Ft.send({t:"round",n:Bt.n,practice:it.practice,fair:it.fair,wins:[0,0]}),_i());break;case"round":if(!it.host){it.practice=!!i.practice,it.fair=!!i.fair,Bt.n=i.n|0||1;let t=Array.isArray(i.wins)?i.wins:[0,0];Bt.winsP=t[1]|0,Bt.winsF=t[0]|0,Bi(),_i()}break;case"hit":{let t=Bn[i.mv];if(!t)break;let e=u=>Number.isFinite(+u)?+u:0,n=e(i.dx),s=e(i.dz),r=e(i.x),a=e(i.y),o=e(i.z),c=Math.hypot(n,s)||1,l="miss";if((!t.grab||vt.state==="grabbed")&&(vt.hittable()||vt.state==="grabbed")&&!Bt.over){let u=it.practice?0:Math.min(30,Math.max(0,e(i.dmg)));l=vt.receive(t,n/c,s/c,u,!it.practice),l==="parry"?(Hd(vt,r,a,o),vt.mods.counter&&(vt.counterT=.12,vt.counterFoe=At)):l==="block"?Bd(r,a,o):(zd(vt,t,r,a,o,n/c,s/c,!1),vt.brokeGuard&&(rn("Guard break!",In(At)),Ft.send({t:"fx",k:"gbreak"})),vt.ko&&Vl(vt))}Ft.send({t:"hitres",id:i.id,res:l});break}case"hitres":{let t=it.pending.get(i.id);it.pending.delete(i.id),t&&i.res==="parry"&&(vt.stagger(-t.dx,-t.dz),Hd(At,t.x,t.y,t.z));break}case"fx":if(i.k==="splat"&&Array.isArray(i.n))m0(At,[+i.n[0]||0,+i.n[1]||0]);else if(i.k==="bounce")g0(At);else if(i.k==="tech")x0(At);else if(i.k==="chase")ue.play("chase");else if(i.k==="down")ue.play("thud",Math.min(1,(+i.v||5)/15)),fe.addTrauma(.1);else if(i.k==="dodge")ue.play("dodge"),rn("Dodge!",In(vt));else if(i.k==="ult"&&mi[i.id])_0(At,mi[i.id]);else if(i.k==="kunai"&&Array.isArray(i.p)&&Array.isArray(i.v)){let[t,e,n]=i.p.map(o=>+o||0),[s,r,a]=i.v.map(o=>+o||0);Ar.spawn(At,vt,t,e,n,s,r,a,!1),ue.play("kunai")}else if(i.k==="shock"&&Array.isArray(i.p)){let[t,e,n]=i.p.map(s=>+s||0);y0(t,e,n,Math.min(6,+i.r||2),!!i.big)}else if(i.k==="blink"&&Array.isArray(i.p)){let[t,e,n]=i.p.map(s=>+s||0);b0({x:t,y:e,z:n},At.pos)}else i.k==="gbreak"?rn("Guard break!",In(vt)):i.k==="smoke"?v0(At):i.k==="cry"&&S0(At);break;case"ko":At.ko=!0,Vl(At);break;case"bye":$l("Your friend left the match.");break;default:break}}function vb(i){!it.on||!it.host||it.practice===i||(it.practice=i,Bt.n=1,Bt.winsP=Bt.winsF=0,Bi(),Ft.send({t:"round",n:1,practice:i,fair:it.fair,wins:[0,0]}),_i())}function Sb(i){!it.on||!it.host||it.fair===i||(it.fair=i,Bt.n=1,Bt.winsP=Bt.winsF=0,Bi(),Ft.send({t:"round",n:1,practice:it.practice,fair:i,wins:[0,0]}),_i())}var ni={tx:0,tz:0,has:!1,wait:1};function bb(i){if(At.state!=="move")return{mx:0,mz:0};if(ni.wait-=i,!ni.has){if(ni.wait>0)return{mx:0,mz:0};ni.tx=(Math.random()-.5)*28,ni.tz=(Math.random()-.5)*28,ni.has=!0}let t=ni.tx-At.pos.x,e=ni.tz-At.pos.z,n=Math.hypot(t,e);return n<.8||ni.wait<-6?(ni.has=!1,ni.wait=.8+Math.random()*1.6,{mx:0,mz:0}):{mx:t/n*.55,mz:e/n*.55,jump:Math.random()<i*.35,jumpHeld:!0}}function Mb(i){return kt.opp==="fight"?Bt.over?{}:Va.update(i):kt.opp==="wander"?bb(i):{}}function n0(i,t,e){if(i.state==="down"||t.state==="down"||i.state==="chase"||t.state==="chase"||Math.abs(i.pos.y-t.pos.y)>1.7)return;let n=i.pos.x-t.pos.x,s=i.pos.z-t.pos.z,r=Math.hypot(n,s),a=.78;if(r>=a)return;r<1e-4?(n=-Math.sin(i.yaw),s=-Math.cos(i.yaw)):(n/=r,s/=r);let o=a-r,c=e?1:t.state==="launched"?.2:i.state==="launched"?.8:.5;i.pos.x+=n*o*c,i.pos.z+=s*o*c,xi.resolveXZ(i.pos,i.r,i.h),!e&&(t.pos.x-=n*o*(1-c),t.pos.z-=s*o*(1-c),xi.resolveXZ(t.pos,t.r,t.h))}function M0(){Zd.setPixelRatio(Math.min(devicePixelRatio,kt.quality==="high"?2:1))}function T0(){let i=innerWidth,t=innerHeight;Zd.setSize(i,t,!1),Tr.aspect=i/t,fe.setAspect(i/t),Tr.updateProjectionMatrix()}addEventListener("resize",T0);M0();T0();var Gd=kt.opp,Vd=kt.diff,i0=kt.foeCls,s0=kt.match;function E0(){fe.preset=cl[kt.cam]||cl.normal,fe.shakeOn=kt.shake==="on",ue.on=kt.sound==="on",Va.D=xr[kt.diff]||xr.normal,M0();for(let i of document.querySelectorAll("[data-set]"))i.setAttribute("aria-pressed",String(kt[i.dataset.set]===i.dataset.val));ql()}var os=Nt("start"),Pn=Nt("menu"),tf=Nt("go"),$a=Nt("net"),Wd=matchMedia("(pointer: coarse)").matches?"touch":"keys";function R0(i){document.body.classList.toggle("touch",i==="touch")}bn.onDevice=i=>{i!==Wd&&(Wd=i,R0(i))};R0(Wd);function w0(){it.on||(Kt.paused=!0),bn.enabled=!1,bn.releaseAll(),Pn.hidden=!1}function ef(){Pn.hidden=!0,Kt.paused=!1,bn.enabled=!0,!it.on&&(kt.opp!==Gd||kt.diff!==Vd||kt.foeCls!==i0||kt.match!==s0)&&(Gd=kt.opp,Vd=kt.diff,i0=kt.foeCls,s0=kt.match,Bt.winsP=Bt.winsF=0,Bt.n=1,Bi(),_i())}tf.addEventListener("click",()=>{ue.unlock(),os.hidden=!0,Kt.paused=!1,bn.enabled=!0,_i()});Nt("gear").addEventListener("click",()=>{ue.unlock(),w0()});Nt("resume").addEventListener("click",ef);Nt("reset").addEventListener("click",()=>{Bt.winsP=Bt.winsF=0,Bt.n=1,Bi(),Gd=kt.opp,Vd=kt.diff,Pn.hidden=!0,Kt.paused=!1,bn.enabled=!0,_i()});Nt("leave").addEventListener("click",()=>{Pn.hidden=!0,$l("")});Pn.addEventListener("click",i=>{let t=i.target.closest("[data-set]");t&&(kt[t.dataset.set]=t.dataset.val,$d(),E0(),t.dataset.set==="cls"&&Kl(t.dataset.val));let e=i.target.closest("[data-wpn]");e&&sf(e.dataset.wpn,e.dataset.val),i.target.closest("#editLayout")&&(Pn.hidden=!0,Xa.enter());let n=i.target.closest("[data-match]");n&&!n.disabled&&vb(n.dataset.match==="practice");let s=i.target.closest("[data-fair]");s&&!s.disabled&&Sb(s.dataset.fair==="on"),i.target.closest("#menuSkills")&&(Pn.hidden=!0,rf="menu",af.open(kt.cls)),i.target===Pn&&ef()});addEventListener("keydown",i=>{if(i.code==="Escape"||i.code==="KeyP"){if(!os.hidden||!$a.hidden)return;Pn.hidden?w0():ef()}});var aR=Nt("netMsg"),r0=Nt("netErr"),Xd=Nt("codeBox"),Tb=Nt("code"),as=Nt("hostBtn"),br=Nt("joinBtn"),Is=Nt("codeIn"),Yd=Nt("startMsg"),Rr=0;function Wl(i){r0.textContent=i,r0.hidden=!i}function Wa(){Wl(""),Xd.hidden=!0,as.hidden=!1,as.disabled=br.disabled=Is.disabled=!1,br.textContent="Join",as.textContent="Host a match"}function A0(){Nt("netBody").hidden=!0,Nt("netBlocked").hidden=!1}Nt("online").addEventListener("click",()=>{ue.unlock(),Yd.hidden=!0,Wa(),Jm()&&A0(),os.hidden=!0,$a.hidden=!1});Nt("netBack").addEventListener("click",()=>{Ft&&!it.on&&(Ft.close(),Ft=null),clearTimeout(Rr),$a.hidden=!0,os.hidden=!1});function C0(){return Ft&&Ft.close(),Ft=new Dl,Ft.on.msg=yb,Ft.on.snap=i=>{i&&typeof i=="object"&&Array.isArray(i.p)&&Array.isArray(i.c)&&Yl.push(i)},Ft.on.ready=i=>Eb(i==="host"),Ft.on.close=i=>$l(i?"Your friend disconnected.":""),Ft.on.error=i=>{clearTimeout(Rr),Wa();let t=i&&i.type;if((t==="network"||t==="server-error"||t==="socket-error"||t==="browser-incompatible")&&!/github\.io$/.test(location.hostname)){A0();return}Wl(Zm(i))},Ft}as.addEventListener("click",()=>{Wa(),as.disabled=!0,as.textContent="Getting a code\u2026";let i=C0();i.on.code=t=>{Tb.textContent=t,Xd.hidden=!1,as.hidden=!0,Xd.scrollIntoView({block:"nearest"})},i.host()});Is.addEventListener("input",()=>{Is.value=Ul(Is.value)});Is.addEventListener("keydown",i=>{i.key==="Enter"&&br.click()});br.addEventListener("click",()=>{let i=Ul(Is.value);if(i.length!==4){Wl("Codes are 4 letters.");return}Wa(),br.disabled=as.disabled=Is.disabled=!0,br.textContent="Joining\u2026",C0().join(i),clearTimeout(Rr),Rr=setTimeout(()=>{Ft&&!Ft.ready&&(Ft.close(),Ft=null,Wa(),Wl("Couldn't connect. Check the code, or try again. Some networks block direct connections."))},15e3)});function Eb(i){clearTimeout(Rr),it.on=!0,it.host=i,it.practice=!0,it.fair=!1,it.seq=0,it.pending.clear(),Bt.n=1,Bt.winsP=Bt.winsF=0,Bt.over=!1,Bi(),d0(!i),$a.hidden=!0,os.hidden=!0,Pn.hidden=!0,Kt.paused=!1,Kt.slowT=0,Kt.timeScale=1,bn.enabled=!0,Ya(),ql(),Ft.send(qd("cls")),i||Ft.send({...qd("hello"),v:5}),rn("Connected!","#15171f",!0)}function $l(i){clearTimeout(Rr);let t=it.on;if(Ft){let e=Ft;Ft=null,e.close()}it.on=!1,it.fair=!1,it.pending.clear(),Yl.clear(),Ar.clear(),At.puppetMode=!1,At.ghostNet=!1,At.atk=null,!(!t&&!i)&&(d0(!1),Bt.n=1,Bt.winsP=Bt.winsF=0,Bt.over=!1,Bi(),Kt.paused=!0,bn.enabled=!1,bn.releaseAll(),Pn.hidden=!0,$a.hidden=!0,Yd.textContent=i,Yd.hidden=!i,os.hidden=!1,Ya(),ql())}addEventListener("pagehide",()=>{Ft&&Ft.close()});var nf=Nt("classes");function Jl(){nf.innerHTML=Hn.map(i=>{let t=ti(i,wr(i)),e=Object.entries(t.stats).map(([r,a])=>`<span class="stat"><small>${r}</small><i><b style="width:${Math.round(a*100)}%"></b></i></span>`).join(""),n=pr(i),s=n.length?`<div class="seg wpn" role="group" aria-label="${t.name} weapon">${n.map(r=>`<button data-wpn="${i}" data-val="${r}" aria-pressed="${r===t.weapon}">${ke[i].weapons[r].name}</button>`).join("")}</div>`:"";return`<div class="clsWrap"><button class="clsCard" data-cls="${i}" aria-pressed="${i===kt.cls}"><strong>${t.name} <small class="lvl">Lv ${zi.level(i)}</small></strong><span class="blurb">${t.blurb}</span><span class="stats">${e}</span></button>${s}</div>`}).join("")}var L0=Nt("wpnRows");L0.innerHTML=Hn.filter(i=>pr(i).length).map(i=>`<div class="setting"><span>${ke[i].name} weapon</span><div class="seg">${pr(i).map(t=>`<button data-wpn="${i}" data-val="${t}">${ke[i].weapons[t].name}</button>`).join("")}</div></div>`).join("");function P0(){for(let i of L0.querySelectorAll("[data-wpn]"))i.setAttribute("aria-pressed",String(ti(i.dataset.wpn,wr(i.dataset.wpn)).weapon===i.dataset.val))}function Zl(){vt.setClass(Xl(),Jd()),Kd(),Qd(),it.on&&Ft&&Ft.send(qd("cls"))}function qd(i){let t=zi.entry(kt.cls);return{t:i,c:kt.cls,w:wr()||null,lv:zi.level(kt.cls),nd:t.nodes,eq:Jd().abilities.slice(0,2)}}function Kl(i){if(ke[i]){kt.cls=i,$d();for(let t of nf.querySelectorAll("[data-cls]"))t.setAttribute("aria-pressed",String(t.dataset.cls===i));for(let t of document.querySelectorAll('[data-set="cls"]'))t.setAttribute("aria-pressed",String(t.dataset.val===i));Zl()}}function sf(i,t){!ke[i]||!pr(i).includes(t)||(kt.wpn={...kt.wpn,[i]:t},$d(),Jl(),P0(),i===kt.cls&&Zl())}function a0(i,t,e,n,s){let r=ke[i]?i:"brawler",a=Math.min(20,Math.max(1,Math.floor(+e||1)));Sr={c:r,w:typeof t=="string"?t:null,lv:a,nd:mr(r,n,a),eq:Array.isArray(s)&&s.length===2?s.map(String):null},At.setClass(ti(Sr.c,Sr.w),I0()),Qd()}function I0(){let i=Sr;return ns(i.c,ti(i.c,i.w),{level:i.lv||1,nodes:i.nd||{},eq:i.eq,fair:it.fair})}nf.addEventListener("click",i=>{let t=i.target.closest("[data-wpn]");if(t){sf(t.dataset.wpn,t.dataset.val);return}let e=i.target.closest("[data-cls]");e&&Kl(e.dataset.cls)});Jl();P0();Kl(kt.cls);Kd();var rf="start",af=new Fl({progress:zi,loadoutOf:i=>ti(i,wr(i)),onChange:i=>{Jl(),i===kt.cls&&Zl()},onClose:()=>{rf==="menu"?Pn.hidden=!1:os.hidden=!1}});Nt("skillsBtn").addEventListener("click",()=>{ue.unlock(),os.hidden=!0,rf="start",af.open(kt.cls)});Xa.onDone=()=>{Pn.hidden=!1};Nt("ghLink").href=$m;bn.enabled=!1;E0();Ya();Bi();tf.disabled=!1;tf.textContent="Start";var o0=Nt("arrow"),zl=new k;function Rb(){At.chest(zl).project(Tr);let i=zl.z>1,t=zl.x,e=zl.y;i&&(t=-t,e=-e);let n=i||Math.abs(t)>.95||Math.abs(e)>.95;if(o0.classList.toggle("show",n),!n)return;let s=Math.atan2(e,t),r=innerWidth/2,a=innerHeight/2,o=Math.min((r-46)/Math.abs(Math.cos(s)||1e-6),(a-46)/Math.abs(Math.sin(s)||1e-6));o0.style.transform=`translate(${r+Math.cos(s)*o}px, ${a-Math.sin(s)*o}px) translate(-50%,-50%) rotate(${-s}rad)`}var wb=Nt("fps"),c0=performance.now(),Bl=0,kd=0,l0=!1;function k0(i){requestAnimationFrame(k0);let t=Math.min(.05,Math.max(0,(i-c0)/1e3));c0=i;let e=bn.poll(t),n=fe.yaw,s=-Math.cos(n)*e.mx+Math.sin(n)*e.my,r=Math.sin(n)*e.mx+Math.cos(n)*e.my;!Kt.paused&&!(Bt.over&&vt.ko)&&vt.feed({mx:s,mz:r,jump:e.jump,jumpHeld:e.jumpHeld,attack:e.attack,dash:e.dash,guard:e.guard,s1:e.s1,s2:e.s2,ult:e.ult}),it.on&&(Kt.hitstop=Math.min(Kt.hitstop,.06));let a=0;if(Kt.paused?a=0:Kt.hitstop>0?Kt.hitstop-=t:(Kt.slowT>0?(Kt.slowT-=t,Kt.timeScale=Kt.slowScale):Kt.timeScale+=(1-Kt.timeScale)*(1-Math.exp(-5*t)),a=t*Kt.timeScale),it.on){if(At.puppet(Yl.sample(),t,xi),a>0){let c=Math.ceil(a/.016666666666666666),l=a/c;for(let h=0;h<c;h++)vt.update(l,xi,At,Kt),n0(vt,At,!0)}it.sendAcc+=t,Ft&&it.sendAcc>=1/60&&(it.sendAcc=0,Ft.sendSnap(vt.snapshot(++it.seq))),Ft&&performance.now()-Ft.lastRecv>6e3&&$l("Your friend disconnected.")}else if(a>0){At.feed(Mb(a));let c=Math.ceil(a/(1/60)),l=a/c;for(let h=0;h<c;h++)vt.update(l,xi,At,Kt),At.update(l,xi,vt,Kt),n0(vt,At,!1)}a>0&&(We.t>0&&At.state!=="launched"&&At.state!=="hitstun"&&(We.t-=a),We.t<=0&&Ps.classList.contains("show")&&Ps.classList.remove("show"),!it.on&&!Mr()&&At.state==="move"&&We.t<=0&&(At.hp=At.maxHp)),Bt.over&&!Kt.paused&&(Bt.t-=t,Bt.t<=0&&(it.on?it.host?(Bt.n++,Ft.send({t:"round",n:Bt.n,practice:it.practice,fair:it.fair,wins:[Bt.winsP,Bt.winsF]}),_i()):Bt.t=.5:(Bt.n++,_i()))),Ud>0&&(Ud-=t)<=0&&Ls.classList.remove("pop"),Fd>0&&(Fd-=t)<=0&&(rn(p0,"#f2b705",!0),ue.play("ult")),Od>0&&(Od-=t)<=0&&Ga.classList.remove("show");let o=!Kt.paused&&vt.canChase(At);o!==l0&&(l0=o,hb.classList.toggle("cue",o),ub.classList.toggle("cue",o),lb.classList.toggle("show",o)),Ar.update(a,Kt),vt.trail.update(t),At.trail.update(t),mb(),Qm(Er.p,vt),Qm(Er.f,At),ye.update(a>0?a:it.on?t:0,t,Tr),fe.update(Kt.paused?0:t,vt,At,Kt.paused?{camDX:0,camDY:0}:e),Rb(),Zd.render(Gn,Tr),Bl+=t,kd++,Bl>.5&&(wb.textContent=`${Math.round(kd/Bl)} fps`,Bl=0,kd=0)}requestAnimationFrame(k0);window.__sf={player:vt,foe:At,dummy:At,cam:fe,game:Kt,input:bn,ai:Va,round:Bt,settings:kt,online:it,layout:Xa,shots:Ar,CLASSES:ke,pickWeapon:sf,pickClass:Kl,progress:zi,skillsUI:af,applyMine:Zl,resetPositions:Ya,startRound:_i,get net(){return Ft}};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
