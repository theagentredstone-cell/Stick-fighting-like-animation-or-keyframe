var nx=Object.create;var Fh=Object.defineProperty;var sx=Object.getOwnPropertyDescriptor;var rx=Object.getOwnPropertyNames;var ax=Object.getPrototypeOf,ox=Object.prototype.hasOwnProperty;var lx=n=>{throw TypeError(n)};var cx=(n,t)=>()=>(t||n((t={exports:{}}).exports,t),t.exports),Ro=(n,t)=>{for(var e in t)Fh(n,e,{get:t[e],enumerable:!0})},hx=(n,t,e,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of rx(t))!ox.call(n,s)&&s!==e&&Fh(n,s,{get:()=>t[s],enumerable:!(i=sx(t,s))||i.enumerable});return n};var hp=(n,t,e)=>(e=n!=null?nx(ax(n)):{},hx(t||!n||!n.__esModule?Fh(e,"default",{value:n,enumerable:!0}):e,n));var ra=(n,t,e)=>t.has(n)?lx("Cannot add the same private member more than once"):t instanceof WeakSet?t.add(n):t.set(n,e);var Qd=cx((yR,Kd)=>{"use strict";var st={};st.generateIdentifier=function(){return Math.random().toString(36).substring(2,12)};st.localCName=st.generateIdentifier();st.splitLines=function(n){return n.trim().split(`
`).map(t=>t.trim())};st.splitSections=function(n){return n.split(`
m=`).map((e,i)=>(i>0?"m="+e:e).trim()+`\r
`)};st.getDescription=function(n){let t=st.splitSections(n);return t&&t[0]};st.getMediaSections=function(n){let t=st.splitSections(n);return t.shift(),t};st.matchPrefix=function(n,t){return st.splitLines(n).filter(e=>e.indexOf(t)===0)};st.parseCandidate=function(n){let t;n.indexOf("a=candidate:")===0?t=n.substring(12).split(" "):t=n.substring(10).split(" ");let e={foundation:t[0],component:{1:"rtp",2:"rtcp"}[t[1]]||t[1],protocol:t[2].toLowerCase(),priority:parseInt(t[3],10),ip:t[4],address:t[4],port:parseInt(t[5],10),type:t[7]};for(let i=8;i<t.length;i+=2)switch(t[i]){case"raddr":e.relatedAddress=t[i+1];break;case"rport":e.relatedPort=parseInt(t[i+1],10);break;case"tcptype":e.tcpType=t[i+1];break;case"ufrag":e.ufrag=t[i+1],e.usernameFragment=t[i+1];break;default:e[t[i]]===void 0&&(e[t[i]]=t[i+1]);break}return e};st.writeCandidate=function(n){let t=[];t.push(n.foundation);let e=n.component;e==="rtp"?t.push(1):e==="rtcp"?t.push(2):t.push(e),t.push(n.protocol.toUpperCase()),t.push(n.priority),t.push(n.address||n.ip),t.push(n.port);let i=n.type;return t.push("typ"),t.push(i),i!=="host"&&n.relatedAddress&&n.relatedPort!==void 0&&(t.push("raddr"),t.push(n.relatedAddress),t.push("rport"),t.push(n.relatedPort)),n.tcpType&&n.protocol.toLowerCase()==="tcp"&&(t.push("tcptype"),t.push(n.tcpType)),(n.usernameFragment||n.ufrag)&&(t.push("ufrag"),t.push(n.usernameFragment||n.ufrag)),"candidate:"+t.join(" ")};st.parseIceOptions=function(n){return n.substring(14).split(" ")};st.parseRtpMap=function(n){let t=n.substring(9).split(" "),e={payloadType:parseInt(t.shift(),10)};return t=t[0].split("/"),e.name=t[0],e.clockRate=parseInt(t[1],10),e.channels=t.length===3?parseInt(t[2],10):1,e.numChannels=e.channels,e};st.writeRtpMap=function(n){let t=n.payloadType;n.preferredPayloadType!==void 0&&(t=n.preferredPayloadType);let e=n.channels||n.numChannels||1;return"a=rtpmap:"+t+" "+n.name+"/"+n.clockRate+(e!==1?"/"+e:"")+`\r
`};st.parseExtmap=function(n){let t=n.substring(9).split(" ");return{id:parseInt(t[0],10),direction:t[0].indexOf("/")>0?t[0].split("/")[1]:"sendrecv",uri:t[1],attributes:t.slice(2).join(" ")}};st.writeExtmap=function(n){return"a=extmap:"+(n.id||n.preferredId)+(n.direction&&n.direction!=="sendrecv"?"/"+n.direction:"")+" "+n.uri+(n.attributes?" "+n.attributes:"")+`\r
`};st.parseFmtp=function(n){let t={},e=n.substring(n.indexOf(" ")+1).split(";");for(let i=0;i<e.length;i++){let[s,...r]=e[i].trim().split("=");t[s.trim()]=r.length?r.join("="):void 0}return t};st.writeFmtp=function(n){let t="",e=n.payloadType;if(n.preferredPayloadType!==void 0&&(e=n.preferredPayloadType),n.parameters&&Object.keys(n.parameters).length){let i=[];Object.keys(n.parameters).forEach(s=>{n.parameters[s]!==void 0?i.push(s+"="+n.parameters[s]):i.push(s)}),t+="a=fmtp:"+e+" "+i.join(";")+`\r
`}return t};st.parseRtcpFb=function(n){let t=n.substring(n.indexOf(" ")+1).split(" ");return{type:t.shift(),parameter:t.join(" ")}};st.writeRtcpFb=function(n){let t="",e=n.payloadType;return n.preferredPayloadType!==void 0&&(e=n.preferredPayloadType),n.rtcpFeedback&&n.rtcpFeedback.length&&n.rtcpFeedback.forEach(i=>{t+="a=rtcp-fb:"+e+" "+i.type+(i.parameter&&i.parameter.length?" "+i.parameter:"")+`\r
`}),t};st.parseSsrcMedia=function(n){let t=n.indexOf(" "),e={ssrc:parseInt(n.substring(7,t),10)},i=n.indexOf(":",t);return i>-1?(e.attribute=n.substring(t+1,i),e.value=n.substring(i+1)):e.attribute=n.substring(t+1),e};st.parseSsrcGroup=function(n){let t=n.substring(13).split(" ");return{semantics:t.shift(),ssrcs:t.map(e=>parseInt(e,10))}};st.getMid=function(n){let t=st.matchPrefix(n,"a=mid:")[0];if(t)return t.substring(6)};st.parseFingerprint=function(n){let t=n.substring(14).split(" ");return{algorithm:t[0].toLowerCase(),value:t[1].toUpperCase()}};st.getDtlsParameters=function(n,t){return{role:"auto",fingerprints:st.matchPrefix(n+t,"a=fingerprint:").map(st.parseFingerprint)}};st.writeDtlsParameters=function(n,t){let e="a=setup:"+t+`\r
`;return n.fingerprints.forEach(i=>{e+="a=fingerprint:"+i.algorithm+" "+i.value+`\r
`}),e};st.parseCryptoLine=function(n){let t=n.substring(9).split(" ");return{tag:parseInt(t[0],10),cryptoSuite:t[1],keyParams:t[2],sessionParams:t.slice(3)}};st.writeCryptoLine=function(n){return"a=crypto:"+n.tag+" "+n.cryptoSuite+" "+(typeof n.keyParams=="object"?st.writeCryptoKeyParams(n.keyParams):n.keyParams)+(n.sessionParams?" "+n.sessionParams.join(" "):"")+`\r
`};st.parseCryptoKeyParams=function(n){if(n.indexOf("inline:")!==0)return null;let t=n.substring(7).split("|");return{keyMethod:"inline",keySalt:t[0],lifeTime:t[1],mkiValue:t[2]?t[2].split(":")[0]:void 0,mkiLength:t[2]?t[2].split(":")[1]:void 0}};st.writeCryptoKeyParams=function(n){return n.keyMethod+":"+n.keySalt+(n.lifeTime?"|"+n.lifeTime:"")+(n.mkiValue&&n.mkiLength?"|"+n.mkiValue+":"+n.mkiLength:"")};st.getCryptoParameters=function(n,t){return st.matchPrefix(n+t,"a=crypto:").map(st.parseCryptoLine)};st.getIceParameters=function(n,t){let e=st.matchPrefix(n+t,"a=ice-ufrag:")[0],i=st.matchPrefix(n+t,"a=ice-pwd:")[0];return e&&i?{usernameFragment:e.substring(12),password:i.substring(10)}:null};st.writeIceParameters=function(n){let t="a=ice-ufrag:"+n.usernameFragment+`\r
a=ice-pwd:`+n.password+`\r
`;return n.iceLite&&(t+=`a=ice-lite\r
`),t};st.parseRtpParameters=function(n){let t={codecs:[],headerExtensions:[],fecMechanisms:[],rtcp:[]},i=st.splitLines(n)[0].split(" ");t.profile=i[2];for(let r=3;r<i.length;r++){let a=i[r],o=st.matchPrefix(n,"a=rtpmap:"+a+" ")[0];if(o){let l=st.parseRtpMap(o),c=st.matchPrefix(n,"a=fmtp:"+a+" ");switch(l.parameters=c.length?st.parseFmtp(c[0]):{},l.rtcpFeedback=st.matchPrefix(n,"a=rtcp-fb:"+a+" ").map(st.parseRtcpFb),t.codecs.push(l),l.name.toUpperCase()){case"RED":case"ULPFEC":t.fecMechanisms.push(l.name.toUpperCase());break;default:break}}}st.matchPrefix(n,"a=extmap:").forEach(r=>{t.headerExtensions.push(st.parseExtmap(r))});let s=st.matchPrefix(n,"a=rtcp-fb:* ").map(st.parseRtcpFb);return t.codecs.forEach(r=>{s.forEach(a=>{r.rtcpFeedback.find(l=>l.type===a.type&&l.parameter===a.parameter)||r.rtcpFeedback.push(a)})}),t};st.writeRtpDescription=function(n,t){let e="";e+="m="+n+" ",e+=t.codecs.length>0?"9":"0",e+=" "+(t.profile||"UDP/TLS/RTP/SAVPF")+" ",e+=t.codecs.map(s=>s.preferredPayloadType!==void 0?s.preferredPayloadType:s.payloadType).join(" ")+`\r
`,e+=`c=IN IP4 0.0.0.0\r
`,e+=`a=rtcp:9 IN IP4 0.0.0.0\r
`,t.codecs.forEach(s=>{e+=st.writeRtpMap(s),e+=st.writeFmtp(s),e+=st.writeRtcpFb(s)});let i=0;return t.codecs.forEach(s=>{s.maxptime>i&&(i=s.maxptime)}),i>0&&(e+="a=maxptime:"+i+`\r
`),t.headerExtensions&&t.headerExtensions.forEach(s=>{e+=st.writeExtmap(s)}),e};st.parseRtpEncodingParameters=function(n){let t=[],e=st.parseRtpParameters(n),i=e.fecMechanisms.indexOf("RED")!==-1,s=e.fecMechanisms.indexOf("ULPFEC")!==-1,r=st.matchPrefix(n,"a=ssrc:").map(h=>st.parseSsrcMedia(h)).filter(h=>h.attribute==="cname"),a=r.length>0&&r[0].ssrc,o,l=st.matchPrefix(n,"a=ssrc-group:FID").map(h=>h.substring(17).split(" ").map(d=>parseInt(d,10)));l.length>0&&l[0].length>1&&l[0][0]===a&&(o=l[0][1]),e.codecs.forEach(h=>{if(h.name.toUpperCase()==="RTX"&&h.parameters.apt){let u={ssrc:a,codecPayloadType:parseInt(h.parameters.apt,10)};a&&o&&(u.rtx={ssrc:o}),t.push(u),i&&(u=JSON.parse(JSON.stringify(u)),u.fec={ssrc:a,mechanism:s?"red+ulpfec":"red"},t.push(u))}}),t.length===0&&a&&t.push({ssrc:a});let c=st.matchPrefix(n,"b=");return c.length&&(c[0].indexOf("b=TIAS:")===0?c=parseInt(c[0].substring(7),10):c[0].indexOf("b=AS:")===0?c=parseInt(c[0].substring(5),10)*1e3*.95-2e3*8:c=void 0,t.forEach(h=>{h.maxBitrate=c})),t};st.parseRtcpParameters=function(n){let t={},e=st.matchPrefix(n,"a=ssrc:").map(r=>st.parseSsrcMedia(r)).filter(r=>r.attribute==="cname")[0];e&&(t.cname=e.value,t.ssrc=e.ssrc);let i=st.matchPrefix(n,"a=rtcp-rsize");t.reducedSize=i.length>0,t.compound=i.length===0;let s=st.matchPrefix(n,"a=rtcp-mux");return t.mux=s.length>0,t};st.writeRtcpParameters=function(n){let t="";return n.reducedSize&&(t+=`a=rtcp-rsize\r
`),n.mux&&(t+=`a=rtcp-mux\r
`),n.ssrc!==void 0&&n.cname&&(t+="a=ssrc:"+n.ssrc+" cname:"+n.cname+`\r
`),t};st.parseMsid=function(n){let t,e=st.matchPrefix(n,"a=msid:");if(e.length===1)return t=e[0].substring(7).split(" "),{stream:t[0],track:t[1]};let i=st.matchPrefix(n,"a=ssrc:").map(s=>st.parseSsrcMedia(s)).filter(s=>s.attribute==="msid");if(i.length>0)return t=i[0].value.split(" "),{stream:t[0],track:t[1]}};st.parseSctpDescription=function(n){let t=st.parseMLine(n),e=st.matchPrefix(n,"a=max-message-size:"),i;e.length>0&&(i=parseInt(e[0].substring(19),10)),isNaN(i)&&(i=65536);let s=st.matchPrefix(n,"a=sctp-port:");if(s.length>0)return{port:parseInt(s[0].substring(12),10),protocol:t.fmt,maxMessageSize:i};let r=st.matchPrefix(n,"a=sctpmap:");if(r.length>0){let a=r[0].substring(10).split(" ");return{port:parseInt(a[0],10),protocol:a[1],maxMessageSize:i}}};st.writeSctpDescription=function(n,t){let e=[];return n.protocol!=="DTLS/SCTP"?e=["m="+n.kind+" 9 "+n.protocol+" "+t.protocol+`\r
`,`c=IN IP4 0.0.0.0\r
`,"a=sctp-port:"+t.port+`\r
`]:e=["m="+n.kind+" 9 "+n.protocol+" "+t.port+`\r
`,`c=IN IP4 0.0.0.0\r
`,"a=sctpmap:"+t.port+" "+t.protocol+` 65535\r
`],t.maxMessageSize!==void 0&&e.push("a=max-message-size:"+t.maxMessageSize+`\r
`),e.join("")};st.generateSessionId=function(){return Math.random().toString().substr(2,22)};st.writeSessionBoilerplate=function(n,t,e){let i,s=t!==void 0?t:2;return n?i=n:i=st.generateSessionId(),`v=0\r
o=`+(e||"thisisadapterortc")+" "+i+" "+s+` IN IP4 127.0.0.1\r
s=-\r
t=0 0\r
`};st.getDirection=function(n,t){let e=st.splitLines(n);for(let i=0;i<e.length;i++)switch(e[i]){case"a=sendrecv":case"a=sendonly":case"a=recvonly":case"a=inactive":return e[i].substring(2);default:}return t?st.getDirection(t):"sendrecv"};st.getKind=function(n){return st.splitLines(n)[0].split(" ")[0].substring(2)};st.isRejected=function(n){return n.split(" ",2)[1]==="0"};st.parseMLine=function(n){let e=st.splitLines(n)[0].substring(2).split(" ");return{kind:e[0],port:parseInt(e[1],10),protocol:e[2],fmt:e.slice(3).join(" ")}};st.parseOLine=function(n){let e=st.matchPrefix(n,"o=")[0].substring(2).split(" ");return{username:e[0],sessionId:e[1],sessionVersion:parseInt(e[2],10),netType:e[3],addressType:e[4],address:e[5]}};st.isValidSDP=function(n){if(typeof n!="string"||n.length===0)return!1;let t=st.splitLines(n);for(let e=0;e<t.length;e++)if(t[e].length<2||t[e].charAt(1)!=="=")return!1;return!0};typeof Kd=="object"&&(Kd.exports=st)});var zp=0,gu=1,Fp=2;var Da=1,Bp=2,Cr=3,xs=0,qe=1,Qe=2,Bs=0,kr=1,xu=2,yu=3,_u=4,Hp=5;var Hs=100,Gp=101,Vp=102,Wp=103,Xp=104,Yp=200,qp=201,$p=202,Zp=203,vu=204,bu=205,Jp=206,jp=207,Kp=208,Qp=209,tm=210,em=211,im=212,nm=213,sm=214,il=0,nl=1,sl=2,vr=3,rl=4,al=5,ol=6,ll=7,Ul=0,rm=1,am=2,Pn=0,Mu=1,Su=2,Tu=3,Eu=4,wu=5,Ru=6,Au=7;var Cu=300,Gs=301,Lr=302,Ol=303,zl=304,br=1e3,wn=1001,cl=1002,ai=1003,om=1004;var Na=1005;var Ai=1006,Fl=1007;var Jn=1008;var zi=1009,ku=1010,Lu=1011,Pr=1012,Bl=1013,gn=1014,xn=1015,yn=1016,Hl=1017,Gl=1018,Vs=1020,Pu=35902,Iu=35899,Du=1021,Nu=1022,_n=1023,qn=1026,jn=1027,Uu=1028,Vl=1029,ys=1030,Wl=1031;var Xl=1033,Ua=33776,Oa=33777,za=33778,Fa=33779,Yl=35840,ql=35841,$l=35842,Zl=35843,Jl=36196,jl=37492,Kl=37496,Ql=37488,tc=37489,Ba=37490,ec=37491,ic=37808,nc=37809,sc=37810,rc=37811,ac=37812,oc=37813,lc=37814,cc=37815,hc=37816,uc=37817,dc=37818,fc=37819,pc=37820,mc=37821,gc=36492,xc=36494,yc=36495,_c=36283,vc=36284,Ha=36285,bc=36286;var da=2300,hl=2301,Qo=2302,cu=2303,hu=2400,uu=2401,du=2402;var lm=3200;var Ga=0,cm=1,Kn="",wi="srgb",fa="srgb-linear",pa="linear",pe="srgb";var tl=7680;var hm=519,um=512,dm=513,fm=514,Ou=515,pm=516,mm=517,zu=518,Fu=519,gm=35044;var Bu="300 es",rn=2e3,Mr=2001;function ux(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function dx(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function ma(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function xm(){let n=ma("canvas");return n.style.display="block",n}var up={},Sr=null;function Hu(...n){let t="THREE."+n.shift();Sr?Sr("log",t,...n):console.log(t,...n)}function ym(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Vt(...n){n=ym(n);let t="THREE."+n.shift();if(Sr)Sr("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Yt(...n){n=ym(n);let t="THREE."+n.shift();if(Sr)Sr("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function ua(...n){let t=n.join(" ");t in up||(up[t]=!0,Vt(...n))}function _m(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var vm={[il]:il,[sl]:ol,[rl]:rl,[vr]:al,[nl]:nl,[ol]:sl,[ll]:ll,[al]:vr},Rn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},mi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var el=Math.PI/180,ul=180/Math.PI;function Va(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(mi[n&255]+mi[n>>8&255]+mi[n>>16&255]+mi[n>>24&255]+"-"+mi[t&255]+mi[t>>8&255]+"-"+mi[t>>16&15|64]+mi[t>>24&255]+"-"+mi[e&63|128]+mi[e>>8&255]+"-"+mi[e>>16&255]+mi[e>>24&255]+mi[i&255]+mi[i>>8&255]+mi[i>>16&255]+mi[i>>24&255]).toLowerCase()}function ce(n,t,e){return Math.max(t,Math.min(e,n))}function fx(n,t){return(n%t+t)%t}function Bh(n,t,e){return(1-e)*n+e*t}function bm(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Gu(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function px(n,t){if(t.constructor===Float32Array)return n;let e=Gu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function mx(n,t){if(t.constructor===Float32Array)return n;let e=Gu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var qu=class qu{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ce(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ce(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};qu.prototype.isVector2=!0;var jt=qu,An=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],d=r[a+0],f=r[a+1],g=r[a+2],y=r[a+3];if(u!==y||l!==d||c!==f||h!==g){let m=l*d+c*f+h*g+u*y;m<0&&(d=-d,f=-f,g=-g,y=-y,m=-m);let p=1-o;if(m<.9995){let _=Math.acos(m),T=Math.sin(_);p=Math.sin(p*_)/T,o=Math.sin(o*_)/T,l=l*p+d*o,c=c*p+f*o,h=h*p+g*o,u=u*p+y*o}else{l=l*p+d*o,c=c*p+f*o,h=h*p+g*o,u=u*p+y*o;let _=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=_,c*=_,h*=_,u*=_}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[a],d=r[a+1],f=r[a+2],g=r[a+3];return t[e]=o*g+h*u+l*f-c*d,t[e+1]=l*g+h*d+c*u-o*f,t[e+2]=c*g+h*f+o*d-l*u,t[e+3]=h*g-o*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),u=o(r/2),d=l(i/2),f=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:Vt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=i+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(i>o&&i>u){let f=2*Math.sqrt(1+i-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-i-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-i-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ce(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},$u=class $u{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(dp.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(dp.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),h=2*(o*e-r*s),u=2*(r*i-a*e);return this.x=e+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this.z=ce(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this.z=ce(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ce(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Hh.copy(this).projectOnVector(t),this.sub(Hh)}reflect(t){return this.sub(Hh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ce(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};$u.prototype.isVector3=!0;var L=$u,Hh=new L,dp=new An,Zu=class Zu{constructor(t,e,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],g=i[8],y=s[0],m=s[3],p=s[6],_=s[1],T=s[4],b=s[7],w=s[2],E=s[5],x=s[8];return r[0]=a*y+o*_+l*w,r[3]=a*m+o*T+l*E,r[6]=a*p+o*b+l*x,r[1]=c*y+h*_+u*w,r[4]=c*m+h*T+u*E,r[7]=c*p+h*b+u*x,r[2]=d*y+f*_+g*w,r[5]=d*m+f*T+g*E,r[8]=d*p+f*b+g*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,g=e*u+i*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return t[0]=u*y,t[1]=(s*c-h*i)*y,t[2]=(o*i-s*a)*y,t[3]=d*y,t[4]=(h*e-s*l)*y,t[5]=(s*r-o*e)*y,t[6]=f*y,t[7]=(i*l-c*e)*y,t[8]=(a*e-i*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return ua("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Gh.makeScale(t,e)),this}rotate(t){return ua("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Gh.makeRotation(-t)),this}translate(t,e){return ua("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Gh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Zu.prototype.isMatrix3=!0;var $t=Zu,Gh=new $t,fp=new $t().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),pp=new $t().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function gx(){let n={enabled:!0,workingColorSpace:fa,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===pe&&(s.r=Yn(s.r),s.g=Yn(s.g),s.b=Yn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===pe&&(s.r=_r(s.r),s.g=_r(s.g),s.b=_r(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Kn?pa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[fa]:{primaries:t,whitePoint:i,transfer:pa,toXYZ:fp,fromXYZ:pp,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:wi},outputColorSpaceConfig:{drawingBufferColorSpace:wi}},[wi]:{primaries:t,whitePoint:i,transfer:pe,toXYZ:fp,fromXYZ:pp,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:wi}}}),n}var ae=gx();function Yn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function _r(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var ar,dl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{ar===void 0&&(ar=ma("canvas")),ar.width=t.width,ar.height=t.height;let s=ar.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=ar}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ma("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Yn(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Yn(e[i]/255)*255):e[i]=Yn(e[i]);return{data:e,width:t.width,height:t.height}}else return Vt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},xx=0,Tr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:xx++}),this.uuid=Va(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Vh(s[a].image)):r.push(Vh(s[a]))}else r=Vh(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Vh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?dl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Vt("Texture: Unable to serialize Texture."),{})}var yx=0,Wh=new L,Ci=class n extends Rn{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=wn,s=wn,r=Ai,a=Jn,o=_n,l=zi,c=n.DEFAULT_ANISOTROPY,h=Kn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:yx++}),this.uuid=Va(),this.name="",this.source=new Tr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new jt(0,0),this.repeat=new jt(1,1),this.center=new jt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $t,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Wh).x}get height(){return this.source.getSize(Wh).y}get depth(){return this.source.getSize(Wh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Vt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Vt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Cu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case br:t.x=t.x-Math.floor(t.x);break;case wn:t.x=t.x<0?0:1;break;case cl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case br:t.y=t.y-Math.floor(t.y);break;case wn:t.y=t.y<0?0:1;break;case cl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ci.DEFAULT_IMAGE=null;Ci.DEFAULT_MAPPING=Cu;Ci.DEFAULT_ANISOTROPY=1;var Ju=class Ju{constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],y=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-y)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+y)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let T=(c+1)/2,b=(f+1)/2,w=(p+1)/2,E=(h+d)/4,x=(u+y)/4,S=(g+m)/4;return T>b&&T>w?T<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(T),s=E/i,r=x/i):b>w?b<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),i=E/s,r=S/s):w<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),i=x/r,s=S/r),this.set(i,s,r,e),this}let _=Math.sqrt((m-g)*(m-g)+(u-y)*(u-y)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(u-y)/_,this.z=(d-h)/_,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this.z=ce(this.z,t.z,e.z),this.w=ce(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this.z=ce(this.z,t,e),this.w=ce(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ce(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Ju.prototype.isVector4=!0;var Ce=Ju,fl=class extends Rn{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ai,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Ce(0,0,t,e),this.scissorTest=!1,this.viewport=new Ce(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Ci({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ai,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Tr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},qi=class extends fl{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},ga=class extends Ci{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=ai,this.minFilter=ai,this.wrapR=wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var pl=class extends Ci{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=ai,this.minFilter=ai,this.wrapR=wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Nl=class Nl{constructor(t,e,i,s,r,a,o,l,c,h,u,d,f,g,y,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,h,u,d,f,g,y,m)}set(t,e,i,s,r,a,o,l,c,h,u,d,f,g,y,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=y,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Nl().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/or.setFromMatrixColumn(t,0).length(),r=1/or.setFromMatrixColumn(t,1).length(),a=1/or.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,f=a*u,g=o*h,y=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+g*c,e[5]=d-y*c,e[9]=-o*l,e[2]=y-d*c,e[6]=g+f*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,g=c*h,y=c*u;e[0]=d+y*o,e[4]=g*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-g,e[6]=y+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,g=c*h,y=c*u;e[0]=d-y*o,e[4]=-a*u,e[8]=g+f*o,e[1]=f+g*o,e[5]=a*h,e[9]=y-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,f=a*u,g=o*h,y=o*u;e[0]=l*h,e[4]=g*c-f,e[8]=d*c+y,e[1]=l*u,e[5]=y*c+d,e[9]=f*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,f=a*c,g=o*l,y=o*c;e[0]=l*h,e[4]=y-d*u,e[8]=g*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+g,e[10]=d-y*u}else if(t.order==="XZY"){let d=a*l,f=a*c,g=o*l,y=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+y,e[5]=a*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=o*h,e[10]=y*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(_x,t,vx)}lookAt(t,e,i){let s=this.elements;return Wi.subVectors(t,e),Wi.lengthSq()===0&&(Wi.z=1),Wi.normalize(),as.crossVectors(i,Wi),as.lengthSq()===0&&(Math.abs(i.z)===1?Wi.x+=1e-4:Wi.z+=1e-4,Wi.normalize(),as.crossVectors(i,Wi)),as.normalize(),Ao.crossVectors(Wi,as),s[0]=as.x,s[4]=Ao.x,s[8]=Wi.x,s[1]=as.y,s[5]=Ao.y,s[9]=Wi.y,s[2]=as.z,s[6]=Ao.z,s[10]=Wi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],g=i[2],y=i[6],m=i[10],p=i[14],_=i[3],T=i[7],b=i[11],w=i[15],E=s[0],x=s[4],S=s[8],P=s[12],A=s[1],D=s[5],U=s[9],G=s[13],k=s[2],W=s[6],Y=s[10],B=s[14],nt=s[3],X=s[7],Q=s[11],it=s[15];return r[0]=a*E+o*A+l*k+c*nt,r[4]=a*x+o*D+l*W+c*X,r[8]=a*S+o*U+l*Y+c*Q,r[12]=a*P+o*G+l*B+c*it,r[1]=h*E+u*A+d*k+f*nt,r[5]=h*x+u*D+d*W+f*X,r[9]=h*S+u*U+d*Y+f*Q,r[13]=h*P+u*G+d*B+f*it,r[2]=g*E+y*A+m*k+p*nt,r[6]=g*x+y*D+m*W+p*X,r[10]=g*S+y*U+m*Y+p*Q,r[14]=g*P+y*G+m*B+p*it,r[3]=_*E+T*A+b*k+w*nt,r[7]=_*x+T*D+b*W+w*X,r[11]=_*S+T*U+b*Y+w*Q,r[15]=_*P+T*G+b*B+w*it,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],y=t[7],m=t[11],p=t[15],_=l*f-c*d,T=o*f-c*u,b=o*d-l*u,w=a*f-c*h,E=a*d-l*h,x=a*u-o*h;return e*(y*_-m*T+p*b)-i*(g*_-m*w+p*E)+s*(g*T-y*w+p*x)-r*(g*b-y*E+m*x)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-i*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],y=t[13],m=t[14],p=t[15],_=e*o-i*a,T=e*l-s*a,b=e*c-r*a,w=i*l-s*o,E=i*c-r*o,x=s*c-r*l,S=h*y-u*g,P=h*m-d*g,A=h*p-f*g,D=u*m-d*y,U=u*p-f*y,G=d*p-f*m,k=_*G-T*U+b*D+w*A-E*P+x*S;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let W=1/k;return t[0]=(o*G-l*U+c*D)*W,t[1]=(s*U-i*G-r*D)*W,t[2]=(y*x-m*E+p*w)*W,t[3]=(d*E-u*x-f*w)*W,t[4]=(l*A-a*G-c*P)*W,t[5]=(e*G-s*A+r*P)*W,t[6]=(m*b-g*x-p*T)*W,t[7]=(h*x-d*b+f*T)*W,t[8]=(a*U-o*A+c*S)*W,t[9]=(i*A-e*U-r*S)*W,t[10]=(g*E-y*b+p*_)*W,t[11]=(u*b-h*E-f*_)*W,t[12]=(o*P-a*D-l*S)*W,t[13]=(e*D-i*P+s*S)*W,t[14]=(y*T-g*w-m*_)*W,t[15]=(h*w-u*T+d*_)*W,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,g=r*u,y=a*h,m=a*u,p=o*u,_=l*c,T=l*h,b=l*u,w=i.x,E=i.y,x=i.z;return s[0]=(1-(y+p))*w,s[1]=(f+b)*w,s[2]=(g-T)*w,s[3]=0,s[4]=(f-b)*E,s[5]=(1-(d+p))*E,s[6]=(m+_)*E,s[7]=0,s[8]=(g+T)*x,s[9]=(m-_)*x,s[10]=(1-(d+y))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=or.set(s[0],s[1],s[2]).length(),o=or.set(s[4],s[5],s[6]).length(),l=or.set(s[8],s[9],s[10]).length();r<0&&(a=-a),dn.copy(this);let c=1/a,h=1/o,u=1/l;return dn.elements[0]*=c,dn.elements[1]*=c,dn.elements[2]*=c,dn.elements[4]*=h,dn.elements[5]*=h,dn.elements[6]*=h,dn.elements[8]*=u,dn.elements[9]*=u,dn.elements[10]*=u,e.setFromRotationMatrix(dn),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,s,r,a,o=rn,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(i-s),d=(e+t)/(e-t),f=(i+s)/(i-s),g,y;if(l)g=r/(a-r),y=a*r/(a-r);else if(o===rn)g=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===Mr)g=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=rn,l=!1){let c=this.elements,h=2/(e-t),u=2/(i-s),d=-(e+t)/(e-t),f=-(i+s)/(i-s),g,y;if(l)g=1/(a-r),y=a/(a-r);else if(o===rn)g=-2/(a-r),y=-(a+r)/(a-r);else if(o===Mr)g=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};Nl.prototype.isMatrix4=!0;var xe=Nl,or=new L,dn=new xe,_x=new L(0,0,0),vx=new L(1,1,1),as=new L,Ao=new L,Wi=new L,mp=new xe,gp=new An,$n=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(ce(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ce(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ce(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ce(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ce(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ce(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Vt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return mp.makeRotationFromQuaternion(t),this.setFromRotationMatrix(mp,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return gp.setFromEuler(this),this.setFromQuaternion(gp,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};$n.DEFAULT_ORDER="XYZ";var xa=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},bx=0,xp=new L,lr=new An,Bn=new xe,Co=new L,aa=new L,Mx=new L,Sx=new An,yp=new L(1,0,0),_p=new L(0,1,0),vp=new L(0,0,1),bp={type:"added"},Tx={type:"removed"},cr={type:"childadded",child:null},Xh={type:"childremoved",child:null},Xe=class n extends Rn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:bx++}),this.uuid=Va(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new L,e=new $n,i=new An,s=new L(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new xe},normalMatrix:{value:new $t}}),this.matrix=new xe,this.matrixWorld=new xe,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new xa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return lr.setFromAxisAngle(t,e),this.quaternion.multiply(lr),this}rotateOnWorldAxis(t,e){return lr.setFromAxisAngle(t,e),this.quaternion.premultiply(lr),this}rotateX(t){return this.rotateOnAxis(yp,t)}rotateY(t){return this.rotateOnAxis(_p,t)}rotateZ(t){return this.rotateOnAxis(vp,t)}translateOnAxis(t,e){return xp.copy(t).applyQuaternion(this.quaternion),this.position.add(xp.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(yp,t)}translateY(t){return this.translateOnAxis(_p,t)}translateZ(t){return this.translateOnAxis(vp,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Bn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Co.copy(t):Co.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),aa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Bn.lookAt(aa,Co,this.up):Bn.lookAt(Co,aa,this.up),this.quaternion.setFromRotationMatrix(Bn),s&&(Bn.extractRotation(s.matrixWorld),lr.setFromRotationMatrix(Bn),this.quaternion.premultiply(lr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Yt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(bp),cr.child=t,this.dispatchEvent(cr),cr.child=null):Yt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Tx),Xh.child=t,this.dispatchEvent(Xh),Xh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Bn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Bn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Bn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(bp),cr.child=t,this.dispatchEvent(cr),cr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(aa,t,Mx),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(aa,Sx,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),g=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Xe.DEFAULT_UP=new L(0,1,0);Xe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Xe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Se=class extends Xe{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ex={type:"move"},Er=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Se,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Se,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Se,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let y of t.hand.values()){let m=e.getJointPose(y,i),p=this._getHandJoint(c,y);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ex)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Se;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Mm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},os={h:0,s:0,l:0},ko={h:0,s:0,l:0};function Yh(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Xt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=wi){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ae.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=ae.workingColorSpace){return this.r=t,this.g=e,this.b=i,ae.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=ae.workingColorSpace){if(t=fx(t,1),e=ce(e,0,1),i=ce(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Yh(a,r,t+1/3),this.g=Yh(a,r,t),this.b=Yh(a,r,t-1/3)}return ae.colorSpaceToWorking(this,s),this}setStyle(t,e=wi){function i(r){r!==void 0&&parseFloat(r)<1&&Vt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Vt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Vt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=wi){let i=Mm[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Vt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Yn(t.r),this.g=Yn(t.g),this.b=Yn(t.b),this}copyLinearToSRGB(t){return this.r=_r(t.r),this.g=_r(t.g),this.b=_r(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=wi){return ae.workingToColorSpace(gi.copy(this),t),Math.round(ce(gi.r*255,0,255))*65536+Math.round(ce(gi.g*255,0,255))*256+Math.round(ce(gi.b*255,0,255))}getHexString(t=wi){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ae.workingColorSpace){ae.workingToColorSpace(gi.copy(this),e);let i=gi.r,s=gi.g,r=gi.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ae.workingColorSpace){return ae.workingToColorSpace(gi.copy(this),e),t.r=gi.r,t.g=gi.g,t.b=gi.b,t}getStyle(t=wi){ae.workingToColorSpace(gi.copy(this),t);let e=gi.r,i=gi.g,s=gi.b;return t!==wi?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(os),this.setHSL(os.h+t,os.s+e,os.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(os),t.getHSL(ko);let i=Bh(os.h,ko.h,e),s=Bh(os.s,ko.s,e),r=Bh(os.l,ko.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},gi=new Xt;Xt.NAMES=Mm;var ya=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new Xt(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},_a=class extends Xe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $n,this.environmentIntensity=1,this.environmentRotation=new $n,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},fn=new L,Hn=new L,qh=new L,Gn=new L,hr=new L,ur=new L,Mp=new L,$h=new L,Zh=new L,Jh=new L,jh=new Ce,Kh=new Ce,Qh=new Ce,Xn=class n{constructor(t=new L,e=new L,i=new L){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),fn.subVectors(t,e),s.cross(fn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){fn.subVectors(s,e),Hn.subVectors(i,e),qh.subVectors(t,e);let a=fn.dot(fn),o=fn.dot(Hn),l=fn.dot(qh),c=Hn.dot(Hn),h=Hn.dot(qh),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,g=(a*h-o*l)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Gn)===null?!1:Gn.x>=0&&Gn.y>=0&&Gn.x+Gn.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,Gn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Gn.x),l.addScaledVector(a,Gn.y),l.addScaledVector(o,Gn.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return jh.setScalar(0),Kh.setScalar(0),Qh.setScalar(0),jh.fromBufferAttribute(t,e),Kh.fromBufferAttribute(t,i),Qh.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(jh,r.x),a.addScaledVector(Kh,r.y),a.addScaledVector(Qh,r.z),a}static isFrontFacing(t,e,i,s){return fn.subVectors(i,e),Hn.subVectors(t,e),fn.cross(Hn).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return fn.subVectors(this.c,this.b),Hn.subVectors(this.a,this.b),fn.cross(Hn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;hr.subVectors(s,i),ur.subVectors(r,i),$h.subVectors(t,i);let l=hr.dot($h),c=ur.dot($h);if(l<=0&&c<=0)return e.copy(i);Zh.subVectors(t,s);let h=hr.dot(Zh),u=ur.dot(Zh);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(i).addScaledVector(hr,a);Jh.subVectors(t,r);let f=hr.dot(Jh),g=ur.dot(Jh);if(g>=0&&f<=g)return e.copy(r);let y=f*c-l*g;if(y<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(i).addScaledVector(ur,o);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return Mp.subVectors(r,s),o=(u-h)/(u-h+(f-g)),e.copy(s).addScaledVector(Mp,o);let p=1/(m+y+d);return a=y*p,o=d*p,e.copy(i).addScaledVector(hr,a).addScaledVector(ur,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},us=class{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(pn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(pn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=pn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,pn):pn.fromBufferAttribute(r,a),pn.applyMatrix4(t.matrixWorld),this.expandByPoint(pn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Lo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Lo.copy(i.boundingBox)),Lo.applyMatrix4(t.matrixWorld),this.union(Lo)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,pn),pn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(oa),Po.subVectors(this.max,oa),dr.subVectors(t.a,oa),fr.subVectors(t.b,oa),pr.subVectors(t.c,oa),ls.subVectors(fr,dr),cs.subVectors(pr,fr),Ps.subVectors(dr,pr);let e=[0,-ls.z,ls.y,0,-cs.z,cs.y,0,-Ps.z,Ps.y,ls.z,0,-ls.x,cs.z,0,-cs.x,Ps.z,0,-Ps.x,-ls.y,ls.x,0,-cs.y,cs.x,0,-Ps.y,Ps.x,0];return!tu(e,dr,fr,pr,Po)||(e=[1,0,0,0,1,0,0,0,1],!tu(e,dr,fr,pr,Po))?!1:(Io.crossVectors(ls,cs),e=[Io.x,Io.y,Io.z],tu(e,dr,fr,pr,Po))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,pn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(pn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Vn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Vn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Vn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Vn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Vn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Vn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Vn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Vn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Vn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Vn=[new L,new L,new L,new L,new L,new L,new L,new L],pn=new L,Lo=new us,dr=new L,fr=new L,pr=new L,ls=new L,cs=new L,Ps=new L,oa=new L,Po=new L,Io=new L,Is=new L;function tu(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Is.fromArray(n,r);let o=s.x*Math.abs(Is.x)+s.y*Math.abs(Is.y)+s.z*Math.abs(Is.z),l=t.dot(Is),c=e.dot(Is),h=i.dot(Is);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var We=new L,Do=new jt,wx=0,Yi=class extends Rn{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:wx++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=gm,this.updateRanges=[],this.gpuType=xn,this.version=0,this._normalizationScale=t!==void 0?Gu(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Do.fromBufferAttribute(this,e),Do.applyMatrix3(t),this.setXY(e,Do.x,Do.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)We.fromBufferAttribute(this,e),We.applyMatrix3(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)We.fromBufferAttribute(this,e),We.applyMatrix4(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)We.fromBufferAttribute(this,e),We.applyNormalMatrix(t),this.setXYZ(e,We.x,We.y,We.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)We.fromBufferAttribute(this,e),We.transformDirection(t),this.setXYZ(e,We.x,We.y,We.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):px(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):mx(t,this.array)}};var va=class extends Yi{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var ba=class extends Yi{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var oe=class extends Yi{constructor(t,e,i){super(new Float32Array(t),e,i)}},Rx=new us,la=new L,eu=new L,Us=class{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Rx.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;la.subVectors(t,this.center);let e=la.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(la,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(eu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(la.copy(t.center).add(eu)),this.expandByPoint(la.copy(t.center).sub(eu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Ax=0,sn=new xe,iu=new Xe,mr=new L,Xi=new us,ca=new us,ri=new L,Ne=class n extends Rn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ax++}),this.uuid=Va(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ux(t)?ba:va)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new $t().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return sn.makeRotationFromQuaternion(t),this.applyMatrix4(sn),this}rotateX(t){return sn.makeRotationX(t),this.applyMatrix4(sn),this}rotateY(t){return sn.makeRotationY(t),this.applyMatrix4(sn),this}rotateZ(t){return sn.makeRotationZ(t),this.applyMatrix4(sn),this}translate(t,e,i){return sn.makeTranslation(t,e,i),this.applyMatrix4(sn),this}scale(t,e,i){return sn.makeScale(t,e,i),this.applyMatrix4(sn),this}lookAt(t){return iu.lookAt(t),iu.updateMatrix(),this.applyMatrix4(iu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(mr).negate(),this.translate(mr.x,mr.y,mr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new oe(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Vt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new us);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Yt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Xi.setFromBufferAttribute(r),this.morphTargetsRelative?(ri.addVectors(this.boundingBox.min,Xi.min),this.boundingBox.expandByPoint(ri),ri.addVectors(this.boundingBox.max,Xi.max),this.boundingBox.expandByPoint(ri)):(this.boundingBox.expandByPoint(Xi.min),this.boundingBox.expandByPoint(Xi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Yt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Us);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Yt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){let i=this.boundingSphere.center;if(Xi.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];ca.setFromBufferAttribute(o),this.morphTargetsRelative?(ri.addVectors(Xi.min,ca.min),Xi.expandByPoint(ri),ri.addVectors(Xi.max,ca.max),Xi.expandByPoint(ri)):(Xi.expandByPoint(ca.min),Xi.expandByPoint(ca.max))}Xi.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)ri.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(ri));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)ri.fromBufferAttribute(o,c),l&&(mr.fromBufferAttribute(t,c),ri.add(mr)),s=Math.max(s,i.distanceToSquared(ri))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Yt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Yt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Yi(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let P=0;P<i.count;P++)o[P]=new L,l[P]=new L;let h=new L,u=new L,d=new L,f=new jt,g=new jt,y=new jt,m=new L,p=new L;function _(P,A,D){c[P]=c[A]=c[D]=1,h.fromBufferAttribute(i,P),u.fromBufferAttribute(i,A),d.fromBufferAttribute(i,D),f.fromBufferAttribute(r,P),g.fromBufferAttribute(r,A),y.fromBufferAttribute(r,D),u.sub(h),d.sub(h),g.sub(f),y.sub(f);let U=1/(g.x*y.y-y.x*g.y);isFinite(U)&&(m.copy(u).multiplyScalar(y.y).addScaledVector(d,-g.y).multiplyScalar(U),p.copy(d).multiplyScalar(g.x).addScaledVector(u,-y.x).multiplyScalar(U),o[P].add(m),o[A].add(m),o[D].add(m),l[P].add(p),l[A].add(p),l[D].add(p))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let P=0,A=T.length;P<A;++P){let D=T[P],U=D.start,G=D.count;for(let k=U,W=U+G;k<W;k+=3)_(t.getX(k+0),t.getX(k+1),t.getX(k+2))}let b=new L,w=new L,E=new L,x=new L;function S(P){E.fromBufferAttribute(s,P),x.copy(E);let A=o[P];b.copy(A),b.sub(E.multiplyScalar(E.dot(A))).normalize(),w.crossVectors(x,A);let U=w.dot(l[P])<0?-1:1;a.setXYZW(P,b.x,b.y,b.z,U)}for(let P=0,A=i.count;P<A;++P)c[P]&&S(P);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Yi(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new L,r=new L,a=new L,o=new L,l=new L,c=new L,h=new L,u=new L;if(t)for(let d=0,f=t.count;d<f;d+=3){let g=t.getX(d+0),y=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,y),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)ri.fromBufferAttribute(t,e),ri.normalize(),t.setXYZ(e,ri.x,ri.y,ri.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,g=0;for(let y=0,m=l.length;y<m;y++){o.isInterleavedBufferAttribute?f=l[y]*o.data.stride+o.offset:f=l[y]*h;for(let p=0;p<h;p++)d[g++]=c[f++]}return new Yi(d,h,u)}if(this.index===null)return Vt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,i);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var nu=new L,Cx=new L,kx=new $t,mn=class{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=nu.subVectors(i,e).cross(Cx.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(nu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||kx.getNormalMatrix(t),s=this.coplanarPoint(nu).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Lx=0,Cn=class extends Rn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Lx++}),this.uuid=Va(),this.name="",this.type="Material",this.blending=kr,this.side=xs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=vu,this.blendDst=bu,this.blendEquation=Hs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xt(0,0,0),this.blendAlpha=0,this.depthFunc=vr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=hm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=tl,this.stencilZFail=tl,this.stencilZPass=tl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Vt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Vt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Xt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new mn().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new jt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new jt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Wn=new L,su=new L,No=new L,Uo=new L,Ma=class{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Wn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Wn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Wn.copy(this.origin).addScaledVector(this.direction,e),Wn.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){su.copy(t).add(e).multiplyScalar(.5),No.copy(e).sub(t).normalize(),Uo.copy(this.origin).sub(su);let r=t.distanceTo(e)*.5,a=-this.direction.dot(No),o=Uo.dot(this.direction),l=-Uo.dot(No),c=Uo.lengthSq(),h=Math.abs(1-a*a),u,d,f,g;if(h>0)if(u=a*l-o,d=a*o-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let y=1/h;u*=y,d*=y,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(su).addScaledVector(No,d),f}intersectSphere(t,e){if(t.radius<0)return null;Wn.subVectors(t.center,this.origin);let i=Wn.dot(this.direction),s=Wn.dot(Wn)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Wn)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,d=t.y-a.y,f=t.z-a.z,g=e.x-a.x,y=e.y-a.y,m=e.z-a.z,p=i.x-a.x,_=i.y-a.y,T=i.z-a.z,b=Math.abs(l),w=Math.abs(c),E=Math.abs(h),x,S,P,A,D,U,G,k,W,Y,B,nt;if(b>=w&&b>=E?(P=l,U=u,W=g,nt=p,l>=0?(x=c,S=h,A=d,D=f,G=y,k=m,Y=_,B=T):(x=h,S=c,A=f,D=d,G=m,k=y,Y=T,B=_)):w>=E?(P=c,U=d,W=y,nt=_,c>=0?(x=h,S=l,A=f,D=u,G=m,k=g,Y=T,B=p):(x=l,S=h,A=u,D=f,G=g,k=m,Y=p,B=T)):(P=h,U=f,W=m,nt=T,h>=0?(x=l,S=c,A=u,D=d,G=g,k=y,Y=p,B=_):(x=c,S=l,A=d,D=u,G=y,k=g,Y=_,B=p)),P===0)return null;let X=x/P,Q=S/P,it=1/P,Et=A-X*U,Wt=D-Q*U,$=G-X*W,gt=k-Q*W,Tt=Y-X*nt,Ot=B-Q*nt,xt=Tt*gt-Ot*$,qt=Et*Ot-Wt*Tt,we=$*Wt-gt*Et;if(s){if(xt<0||qt<0||we<0)return null}else if((xt<0||qt<0||we<0)&&(xt>0||qt>0||we>0))return null;let Bt=xt+qt+we;if(Bt===0)return null;let ue=it*(xt*U+qt*W+we*nt);return(Bt>0?ue<0:ue>0)?null:this.at(ue/Bt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},be=class extends Cn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.combine=Ul,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Sp=new xe,Ds=new Ma,Oo=new Us,Tp=new L,zo=new L,Fo=new L,Bo=new L,ru=new L,Ho=new L,Ep=new L,Go=new L,Mt=class extends Xe{constructor(t=new Ne,e=new be){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Ho.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(ru.fromBufferAttribute(u,t),a?Ho.addScaledVector(ru,h):Ho.addScaledVector(ru.sub(e),h))}e.add(Ho)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Oo.copy(i.boundingSphere),Oo.applyMatrix4(r),Ds.copy(t.ray).recast(t.near),!(Oo.containsPoint(Ds.origin)===!1&&(Ds.intersectSphere(Oo,Tp)===null||Ds.origin.distanceToSquared(Tp)>(t.far-t.near)**2))&&(Sp.copy(r).invert(),Ds.copy(t.ray).applyMatrix4(Sp),!(i.boundingBox!==null&&Ds.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Ds)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,y=d.length;g<y;g++){let m=d[g],p=a[m.materialIndex],_=Math.max(m.start,f.start),T=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let b=_,w=T;b<w;b+=3){let E=o.getX(b),x=o.getX(b+1),S=o.getX(b+2);s=Vo(this,p,t,i,c,h,u,E,x,S),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),y=Math.min(o.count,f.start+f.count);for(let m=g,p=y;m<p;m+=3){let _=o.getX(m),T=o.getX(m+1),b=o.getX(m+2);s=Vo(this,a,t,i,c,h,u,_,T,b),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,y=d.length;g<y;g++){let m=d[g],p=a[m.materialIndex],_=Math.max(m.start,f.start),T=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let b=_,w=T;b<w;b+=3){let E=b,x=b+1,S=b+2;s=Vo(this,p,t,i,c,h,u,E,x,S),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),y=Math.min(l.count,f.start+f.count);for(let m=g,p=y;m<p;m+=3){let _=m,T=m+1,b=m+2;s=Vo(this,a,t,i,c,h,u,_,T,b),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Px(n,t,e,i,s,r,a,o){let l;if(t.side===qe?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===xs,o),l===null)return null;Go.copy(o),Go.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Go);return c<e.near||c>e.far?null:{distance:c,point:Go.clone(),object:n}}function Vo(n,t,e,i,s,r,a,o,l,c){n.getVertexPosition(o,zo),n.getVertexPosition(l,Fo),n.getVertexPosition(c,Bo);let h=Px(n,t,e,i,zo,Fo,Bo,Ep);if(h){let u=new L;Xn.getBarycoord(Ep,zo,Fo,Bo,u),s&&(h.uv=Xn.getInterpolatedAttribute(s,o,l,c,u,new jt)),r&&(h.uv1=Xn.getInterpolatedAttribute(r,o,l,c,u,new jt)),a&&(h.normal=Xn.getInterpolatedAttribute(a,o,l,c,u,new L),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new L,materialIndex:0};Xn.getNormal(zo,Fo,Bo,d.normal),h.face=d,h.barycoord=u}return h}var ml=class extends Ci{constructor(t=null,e=1,i=1,s,r,a,o,l,c=ai,h=ai,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ns=new Us,Ix=new jt(.5,.5),Wo=new L,ds=class{constructor(t=new mn,e=new mn,i=new mn,s=new mn,r=new mn,a=new mn){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=rn,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],g=r[8],y=r[9],m=r[10],p=r[11],_=r[12],T=r[13],b=r[14],w=r[15];if(s[0].setComponents(c-a,f-h,p-g,w-_).normalize(),s[1].setComponents(c+a,f+h,p+g,w+_).normalize(),s[2].setComponents(c+o,f+u,p+y,w+T).normalize(),s[3].setComponents(c-o,f-u,p-y,w-T).normalize(),i)s[4].setComponents(l,d,m,b).normalize(),s[5].setComponents(c-l,f-d,p-m,w-b).normalize();else if(s[4].setComponents(c-l,f-d,p-m,w-b).normalize(),e===rn)s[5].setComponents(c+l,f+d,p+m,w+b).normalize();else if(e===Mr)s[5].setComponents(l,d,m,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ns.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ns.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ns)}intersectsSprite(t){Ns.center.set(0,0,0);let e=Ix.distanceTo(t.center);return Ns.radius=.7071067811865476+e,Ns.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ns)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Wo.x=s.normal.x>0?t.max.x:t.min.x,Wo.y=s.normal.y>0?t.max.y:t.min.y,Wo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Wo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},wp=new xe,gl=class n{constructor(){this.coordinateSystem=rn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];wp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new ds),i[s].setFromProjectionMatrix(wp,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ds),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var wr=class extends Cn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Xt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},xl=new L,yl=new L,Rp=new xe,ha=new Ma,Xo=new Us,au=new L,Ap=new L,Os=class extends Xe{constructor(t=new Ne,e=new wr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)xl.fromBufferAttribute(e,s-1),yl.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=xl.distanceTo(yl);t.setAttribute("lineDistance",new oe(i,1))}else Vt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Xo.copy(i.boundingSphere),Xo.applyMatrix4(s),Xo.radius+=r,t.ray.intersectsSphere(Xo)===!1)return;Rp.copy(s).invert(),ha.copy(t.ray).applyMatrix4(Rp);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){let f=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let y=f,m=g-1;y<m;y+=c){let p=h.getX(y),_=h.getX(y+1),T=Yo(this,t,ha,l,p,_,y);T&&e.push(T)}if(this.isLineLoop){let y=h.getX(g-1),m=h.getX(f),p=Yo(this,t,ha,l,y,m,g-1);p&&e.push(p)}}else{let f=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let y=f,m=g-1;y<m;y+=c){let p=Yo(this,t,ha,l,y,y+1,y);p&&e.push(p)}if(this.isLineLoop){let y=Yo(this,t,ha,l,g-1,f,g-1);y&&e.push(y)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Yo(n,t,e,i,s,r,a){let o=n.geometry.attributes.position;if(xl.fromBufferAttribute(o,s),yl.fromBufferAttribute(o,r),e.distanceSqToSegment(xl,yl,au,Ap)>i)return;au.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(au);if(!(c<t.near||c>t.far))return{distance:c,point:Ap.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}var Cp=new L,kp=new L,Sa=class extends Os{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)Cp.fromBufferAttribute(e,s),kp.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Cp.distanceTo(kp);t.setAttribute("lineDistance",new oe(i,1))}else Vt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Ta=class extends Ci{constructor(t=[],e=Gs,i,s,r,a,o,l,c,h){super(t,e,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},zs=class extends Ci{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Zn=class extends Ci{constructor(t,e,i=gn,s,r,a,o=ai,l=ai,c,h=qn,u=1){if(h!==qn&&h!==jn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Tr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ea=class extends Zn{constructor(t,e=gn,i=Gs,s,r,a=ai,o=ai,l,c=qn){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,i,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},wa=class extends Ci{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Be=class n extends Ne{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,i,e,t,a,r,0),g("z","y","x",1,-1,i,e,-t,a,r,1),g("x","z","y",1,1,t,i,e,s,a,2),g("x","z","y",1,-1,t,i,-e,s,a,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new oe(c,3)),this.setAttribute("normal",new oe(h,3)),this.setAttribute("uv",new oe(u,2));function g(y,m,p,_,T,b,w,E,x,S,P){let A=b/x,D=w/S,U=b/2,G=w/2,k=E/2,W=x+1,Y=S+1,B=0,nt=0,X=new L;for(let Q=0;Q<Y;Q++){let it=Q*D-G;for(let Et=0;Et<W;Et++){let Wt=Et*A-U;X[y]=Wt*_,X[m]=it*T,X[p]=k,c.push(X.x,X.y,X.z),X[y]=0,X[m]=0,X[p]=E>0?1:-1,h.push(X.x,X.y,X.z),u.push(Et/x),u.push(1-Q/S),B+=1}}for(let Q=0;Q<S;Q++)for(let it=0;it<x;it++){let Et=d+it+W*Q,Wt=d+it+W*(Q+1),$=d+(it+1)+W*(Q+1),gt=d+(it+1)+W*Q;l.push(Et,Wt,gt),l.push(Wt,$,gt),nt+=6}o.addGroup(f,nt,P),f+=nt,d+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},an=class n extends Ne{constructor(t=1,e=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:i,radialSegments:s,heightSegments:r},e=Math.max(0,e),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=e/2,u=Math.PI/2*t,d=e,f=2*u+d,g=i*2+r,y=s+1,m=new L,p=new L;for(let _=0;_<=g;_++){let T=0,b=0,w=0,E=0;if(_<=i){let P=_/i,A=P*Math.PI/2;b=-h-t*Math.cos(A),w=t*Math.sin(A),E=-t*Math.cos(A),T=P*u}else if(_<=i+r){let P=(_-i)/r;b=-h+P*e,w=t,E=0,T=u+P*d}else{let P=(_-i-r)/i,A=P*Math.PI/2;b=h+t*Math.sin(A),w=t*Math.cos(A),E=t*Math.sin(A),T=u+d+P*u}let x=Math.max(0,Math.min(1,T/f)),S=0;_===0?S=.5/s:_===g&&(S=-.5/s);for(let P=0;P<=s;P++){let A=P/s,D=A*Math.PI*2,U=Math.sin(D),G=Math.cos(D);p.x=-w*G,p.y=b,p.z=w*U,o.push(p.x,p.y,p.z),m.set(-w*G,E,w*U),m.normalize(),l.push(m.x,m.y,m.z),c.push(A+S,x)}if(_>0){let P=(_-1)*y;for(let A=0;A<s;A++){let D=P+A,U=P+A+1,G=_*y+A,k=_*y+A+1;a.push(D,U,G),a.push(U,k,G)}}}this.setIndex(a),this.setAttribute("position",new oe(o,3)),this.setAttribute("normal",new oe(l,3)),this.setAttribute("uv",new oe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Fs=class n extends Ne{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new L,h=new jt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=i+u/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new oe(a,3)),this.setAttribute("normal",new oe(o,3)),this.setAttribute("uv",new oe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},xi=class n extends Ne{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],g=0,y=[],m=i/2,p=0;_(),a===!1&&(t>0&&T(!0),e>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new oe(u,3)),this.setAttribute("normal",new oe(d,3)),this.setAttribute("uv",new oe(f,2));function _(){let b=new L,w=new L,E=0,x=(e-t)/i;for(let S=0;S<=r;S++){let P=[],A=S/r,D=A*(e-t)+t;for(let U=0;U<=s;U++){let G=U/s,k=G*l+o,W=Math.sin(k),Y=Math.cos(k);w.x=D*W,w.y=-A*i+m,w.z=D*Y,u.push(w.x,w.y,w.z),b.set(W,x,Y).normalize(),d.push(b.x,b.y,b.z),f.push(G,1-A),P.push(g++)}y.push(P)}for(let S=0;S<s;S++)for(let P=0;P<r;P++){let A=y[P][S],D=y[P+1][S],U=y[P+1][S+1],G=y[P][S+1];(t>0||P!==0)&&(h.push(A,D,G),E+=3),(e>0||P!==r-1)&&(h.push(D,U,G),E+=3)}c.addGroup(p,E,0),p+=E}function T(b){let w=g,E=new jt,x=new L,S=0,P=b===!0?t:e,A=b===!0?1:-1;for(let U=1;U<=s;U++)u.push(0,m*A,0),d.push(0,A,0),f.push(.5,.5),g++;let D=g;for(let U=0;U<=s;U++){let k=U/s*l+o,W=Math.cos(k),Y=Math.sin(k);x.x=P*Y,x.y=m*A,x.z=P*W,u.push(x.x,x.y,x.z),d.push(0,A,0),E.x=W*.5+.5,E.y=Y*.5*A+.5,f.push(E.x,E.y),g++}for(let U=0;U<s;U++){let G=w+U,k=D+U;b===!0?h.push(k,k+1,G):h.push(k+1,k,G),S+=3}c.addGroup(p,S,b===!0?1:2),p+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},$i=class n extends xi{constructor(t=1,e=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},_l=class n extends Ne{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],a=[];o(s),c(i),h(),this.setAttribute("position",new oe(r,3)),this.setAttribute("normal",new oe(r.slice(),3)),this.setAttribute("uv",new oe(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let T=new L,b=new L,w=new L;for(let E=0;E<e.length;E+=3)f(e[E+0],T),f(e[E+1],b),f(e[E+2],w),l(T,b,w,_)}function l(_,T,b,w){let E=w+1,x=[];for(let S=0;S<=E;S++){x[S]=[];let P=_.clone().lerp(b,S/E),A=T.clone().lerp(b,S/E),D=E-S;for(let U=0;U<=D;U++)U===0&&S===E?x[S][U]=P:x[S][U]=P.clone().lerp(A,U/D)}for(let S=0;S<E;S++)for(let P=0;P<2*(E-S)-1;P++){let A=Math.floor(P/2);P%2===0?(d(x[S][A+1]),d(x[S+1][A]),d(x[S][A])):(d(x[S][A+1]),d(x[S+1][A+1]),d(x[S+1][A]))}}function c(_){let T=new L;for(let b=0;b<r.length;b+=3)T.x=r[b+0],T.y=r[b+1],T.z=r[b+2],T.normalize().multiplyScalar(_),r[b+0]=T.x,r[b+1]=T.y,r[b+2]=T.z}function h(){let _=new L;for(let T=0;T<r.length;T+=3){_.x=r[T+0],_.y=r[T+1],_.z=r[T+2];let b=m(_)/2/Math.PI+.5,w=p(_)/Math.PI+.5;a.push(b,1-w)}g(),u()}function u(){for(let _=0;_<a.length;_+=6){let T=a[_+0],b=a[_+2],w=a[_+4],E=Math.max(T,b,w),x=Math.min(T,b,w);E>.9&&x<.1&&(T<.2&&(a[_+0]+=1),b<.2&&(a[_+2]+=1),w<.2&&(a[_+4]+=1))}}function d(_){r.push(_.x,_.y,_.z)}function f(_,T){let b=_*3;T.x=t[b+0],T.y=t[b+1],T.z=t[b+2]}function g(){let _=new L,T=new L,b=new L,w=new L,E=new jt,x=new jt,S=new jt;for(let P=0,A=0;P<r.length;P+=9,A+=6){_.set(r[P+0],r[P+1],r[P+2]),T.set(r[P+3],r[P+4],r[P+5]),b.set(r[P+6],r[P+7],r[P+8]),E.set(a[A+0],a[A+1]),x.set(a[A+2],a[A+3]),S.set(a[A+4],a[A+5]),w.copy(_).add(T).add(b).divideScalar(3);let D=m(w);y(E,A+0,_,D),y(x,A+2,T,D),y(S,A+4,b,D)}}function y(_,T,b,w){w<0&&_.x===1&&(a[T]=_.x-1),b.x===0&&b.z===0&&(a[T]=w/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}};var qo=new L,$o=new L,ou=new L,Zo=new Xn,Ra=class extends Ne{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let s=Math.pow(10,4),r=Math.cos(el*e),a=t.getIndex(),o=t.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),d=new Map,f=[];for(let g=0;g<l;g+=3){a?(c[0]=a.getX(g),c[1]=a.getX(g+1),c[2]=a.getX(g+2)):(c[0]=g,c[1]=g+1,c[2]=g+2);let{a:y,b:m,c:p}=Zo;if(y.fromBufferAttribute(o,c[0]),m.fromBufferAttribute(o,c[1]),p.fromBufferAttribute(o,c[2]),Zo.getNormal(ou),u[0]=`${Math.round(y.x*s)},${Math.round(y.y*s)},${Math.round(y.z*s)}`,u[1]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,u[2]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let _=0;_<3;_++){let T=(_+1)%3,b=u[_],w=u[T],E=Zo[h[_]],x=Zo[h[T]],S=`${b}_${w}`,P=`${w}_${b}`,A=d.get(P);A?(ou.dot(A.normal)<=r&&(f.push(E.x,E.y,E.z),f.push(x.x,x.y,x.z)),d.set(P,null)):d.has(S)||d.set(S,{index0:c[_],index1:c[T],normal:ou.clone()})}}for(let g of d.values())if(g){let{index0:y,index1:m}=g;qo.fromBufferAttribute(o,y),$o.fromBufferAttribute(o,m),f.push(qo.x,qo.y,qo.z),f.push($o.x,$o.y,$o.z)}this.setAttribute("position",new oe(f,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};var fs=class n extends _l{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var ki=class n extends Ne{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,u=t/o,d=e/l,f=[],g=[],y=[],m=[];for(let p=0;p<h;p++){let _=p*d-a;for(let T=0;T<c;T++){let b=T*u-r;g.push(b,-_,0),y.push(0,0,1),m.push(T/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let _=0;_<o;_++){let T=_+c*p,b=_+c*(p+1),w=_+1+c*(p+1),E=_+1+c*p;f.push(T,b,E),f.push(b,w,E)}this.setIndex(f),this.setAttribute("position",new oe(g,3)),this.setAttribute("normal",new oe(y,3)),this.setAttribute("uv",new oe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},kn=class n extends Ne{constructor(t=.5,e=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],l=[],c=[],h=[],u=t,d=(e-t)/s,f=new L,g=new jt;for(let y=0;y<=s;y++){for(let m=0;m<=i;m++){let p=r+m/i*a;f.x=u*Math.cos(p),f.y=u*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,h.push(g.x,g.y)}u+=d}for(let y=0;y<s;y++){let m=y*(i+1);for(let p=0;p<i;p++){let _=p+m,T=_,b=_+i+1,w=_+i+2,E=_+1;o.push(T,b,E),o.push(b,w,E)}}this.setIndex(o),this.setAttribute("position",new oe(l,3)),this.setAttribute("normal",new oe(c,3)),this.setAttribute("uv",new oe(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Ye=class n extends Ne{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new L,d=new L,f=[],g=[],y=[],m=[];for(let p=0;p<=i;p++){let _=[],T=p/i,b=a+T*o,w=t*Math.cos(b),E=Math.sqrt(t*t-w*w),x=0;p===0&&a===0?x=.5/e:p===i&&l===Math.PI&&(x=-.5/e);for(let S=0;S<=e;S++){let P=S/e,A=s+P*r;u.x=-E*Math.cos(A),u.y=w,u.z=E*Math.sin(A),g.push(u.x,u.y,u.z),d.copy(u).normalize(),y.push(d.x,d.y,d.z),m.push(P+x,1-T),_.push(c++)}h.push(_)}for(let p=0;p<i;p++)for(let _=0;_<e;_++){let T=h[p][_+1],b=h[p][_],w=h[p+1][_],E=h[p+1][_+1];(p!==0||a>0)&&f.push(T,b,E),(p!==i-1||l<Math.PI)&&f.push(b,w,E)}this.setIndex(f),this.setAttribute("position",new oe(g,3)),this.setAttribute("normal",new oe(y,3)),this.setAttribute("uv",new oe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Zi=class n extends Ne{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],u=[],d=new L,f=new L,g=new L;for(let y=0;y<=i;y++){let m=a+y/i*o;for(let p=0;p<=s;p++){let _=p/s*r;f.x=(t+e*Math.cos(m))*Math.cos(_),f.y=(t+e*Math.cos(m))*Math.sin(_),f.z=e*Math.sin(m),c.push(f.x,f.y,f.z),d.x=t*Math.cos(_),d.y=t*Math.sin(_),g.subVectors(f,d).normalize(),h.push(g.x,g.y,g.z),u.push(p/s),u.push(y/i)}}for(let y=1;y<=i;y++)for(let m=1;m<=s;m++){let p=(s+1)*y+m-1,_=(s+1)*(y-1)+m-1,T=(s+1)*(y-1)+m,b=(s+1)*y+m;l.push(p,_,b),l.push(_,T,b)}this.setIndex(l),this.setAttribute("position",new oe(c,3)),this.setAttribute("normal",new oe(h,3)),this.setAttribute("uv",new oe(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Ws(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(Lp(s))s.isRenderTargetTexture?(Vt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(Lp(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function yi(n){let t={};for(let e=0;e<n.length;e++){let i=Ws(n[e]);for(let s in i)t[s]=i[s]}return t}function Lp(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Dx(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Vu(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ae.workingColorSpace}var Sm={clone:Ws,merge:yi},Nx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ux=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ln=class extends Cn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Nx,this.fragmentShader=Ux,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ws(t.uniforms),this.uniformsGroups=Dx(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new Xt().setHex(s.value);break;case"v2":this.uniforms[i].value=new jt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new L().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Ce().fromArray(s.value);break;case"m3":this.uniforms[i].value=new $t().fromArray(s.value);break;case"m4":this.uniforms[i].value=new xe().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},vl=class extends Ln{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Oi=class extends Cn{constructor(t){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Xt(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ga,this.normalScale=new jt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.gradientMap=t.gradientMap,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Rr=class extends Cn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ga,this.normalScale=new jt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.combine=Ul,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},bl=class extends Cn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=lm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ml=class extends Cn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function gr(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Jo(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var ps=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];i:{t:{let a;e:{n:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break i}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Sl=class extends ps{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:hu,endingEnd:hu}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case uu:r=t,o=2*e-i;break;case du:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case uu:a=t,l=2*i-e;break;case du:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(i-e)/(s-e),y=g*g,m=y*g,p=-d*m+2*d*y-d*g,_=(1+d)*m+(-1.5-2*d)*y+(-.5+d)*g+1,T=(-1-f)*m+(1.5+f)*y+.5*g,b=f*m-f*y;for(let w=0;w!==o;++w)r[w]=p*a[h+w]+_*a[c+w]+T*a[l+w]+b*a[u+w];return r}},Tl=class extends ps{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(s-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},El=class extends ps{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},wl=class extends ps{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let g=(i-e)/(s-e),y=1-g;for(let m=0;m!==o;++m)r[m]=a[c+m]*y+a[l+m]*g;return r}let d=o*2,f=t-1;for(let g=0;g!==o;++g){let y=a[c+g],m=a[l+g],p=f*d+g*2,_=u[p],T=u[p+1],b=t*d+g*2,w=h[b],E=h[b+1],x=zx(i,e,_,w,s);r[g]=Tm(x,y,T,E,m)}return r}};function Tm(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function Ox(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function zx(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let o=Tm(r,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;let l=Ox(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Ji=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=gr(e,this.TimeBufferType),this.values=gr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:gr(t.times,Array),values:gr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Jo(t.settings)&&(i.settings={inTangents:gr(t.settings.inTangents,Array),outTangents:gr(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new El(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Tl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Sl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new wl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case da:e=this.InterpolantFactoryMethodDiscrete;break;case hl:e=this.InterpolantFactoryMethodLinear;break;case Qo:e=this.InterpolantFactoryMethodSmooth;break;case cu:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Vt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return da;case this.InterpolantFactoryMethodLinear:return hl;case this.InterpolantFactoryMethodSmooth:return Qo;case this.InterpolantFactoryMethodBezier:return cu}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;Jo(this.settings)&&(Pp(this.settings.inTangents,t),Pp(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;Jo(this.settings)&&(Ip(this.settings.inTangents,t),Ip(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Yt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Yt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Yt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Yt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&dx(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Yt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Qo,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*i,d=u-i,f=u+i;for(let g=0;g!==i;++g){let y=e[u+g];if(y!==e[d+g]||y!==e[f+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*i,d=a*i;for(let f=0;f!==i;++f)e[d+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,Jo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Pp(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function Ip(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}Ji.prototype.ValueTypeName="";Ji.prototype.TimeBufferType=Float32Array;Ji.prototype.ValueBufferType=Float32Array;Ji.prototype.DefaultInterpolation=hl;var ms=class extends Ji{constructor(t,e,i){super(t,e,i)}};ms.prototype.ValueTypeName="bool";ms.prototype.ValueBufferType=Array;ms.prototype.DefaultInterpolation=da;ms.prototype.InterpolantFactoryMethodLinear=void 0;ms.prototype.InterpolantFactoryMethodSmooth=void 0;var Rl=class extends Ji{constructor(t,e,i,s){super(t,e,i,s)}};Rl.prototype.ValueTypeName="color";var Al=class extends Ji{constructor(t,e,i,s){super(t,e,i,s)}};Al.prototype.ValueTypeName="number";var Cl=class extends ps{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)An.slerpFlat(r,0,a,c-o,a,c,l);return r}},Aa=class extends Ji{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Cl(this.times,this.values,this.getValueSize(),t)}};Aa.prototype.ValueTypeName="quaternion";Aa.prototype.InterpolantFactoryMethodSmooth=void 0;var gs=class extends Ji{constructor(t,e,i){super(t,e,i)}};gs.prototype.ValueTypeName="string";gs.prototype.ValueBufferType=Array;gs.prototype.DefaultInterpolation=da;gs.prototype.InterpolantFactoryMethodLinear=void 0;gs.prototype.InterpolantFactoryMethodSmooth=void 0;var kl=class extends Ji{constructor(t,e,i,s){super(t,e,i,s)}};kl.prototype.ValueTypeName="vector";var Ll=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Em=new Ll,Pl=class{constructor(t){this.manager=t!==void 0?t:Em,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Pl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ca=class extends Xe{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Xt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},ka=class extends Ca{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Xe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Xt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},lu=new xe,Dp=new L,Np=new L,Il=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new jt(512,512),this.mapType=zi,this.map=null,this.mapPass=null,this.matrix=new xe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ds,this._frameExtents=new jt(1,1),this._viewportCount=1,this._viewports=[new Ce(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Dp.setFromMatrixPosition(t.matrixWorld),e.position.copy(Dp),Np.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Np),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){lu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(lu,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Mr||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(lu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},jo=new L,Ko=new An,En=new L,La=class extends Xe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new xe,this.projectionMatrix=new xe,this.projectionMatrixInverse=new xe,this.coordinateSystem=rn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(jo,Ko,En),En.x===1&&En.y===1&&En.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(jo,Ko,En.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(jo,Ko,En),En.x===1&&En.y===1&&En.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(jo,Ko,En.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},hs=new L,Up=new jt,Op=new jt,Ri=class extends La{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ul*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(el*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ul*2*Math.atan(Math.tan(el*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){hs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(hs.x,hs.y).multiplyScalar(-t/hs.z),hs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(hs.x,hs.y).multiplyScalar(-t/hs.z)}getViewSize(t,e){return this.getViewBounds(t,Up,Op),e.subVectors(Op,Up)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(el*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Pa=class extends La{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},fu=class extends Il{constructor(){super(new Pa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ia=class extends Ca{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Xe.DEFAULT_UP),this.updateMatrix(),this.target=new Xe,this.shadow=new fu}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var xr=-90,yr=1,Ar=class extends Xe{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ri(xr,yr,t,e);s.layers=this.layers,this.add(s);let r=new Ri(xr,yr,t,e);r.layers=this.layers,this.add(r);let a=new Ri(xr,yr,t,e);a.layers=this.layers,this.add(a);let o=new Ri(xr,yr,t,e);o.layers=this.layers,this.add(o);let l=new Ri(xr,yr,t,e);l.layers=this.layers,this.add(l);let c=new Ri(xr,yr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===rn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Mr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let y=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=y,t.setRenderTarget(i,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Dl=class extends Ri{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Wu="\\[\\]\\.:\\/",Fx=new RegExp("["+Wu+"]","g"),Xu="[^"+Wu+"]",Bx="[^"+Wu.replace("\\.","")+"]",Hx=/((?:WC+[\/:])*)/.source.replace("WC",Xu),Gx=/(WCOD+)?/.source.replace("WCOD",Bx),Vx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Xu),Wx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Xu),Xx=new RegExp("^"+Hx+Gx+Vx+Wx+"$"),Yx=["material","materials","bones","map"],pu=class{constructor(t,e,i){let s=i||Me.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Me=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Fx,"")}static parseTrackName(t){let e=Xx.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Yx.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Vt("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Yt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Yt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Yt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Yt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Yt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Yt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Yt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Yt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Yt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Yt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Me.Composite=pu;Me.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Me.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Me.prototype.GetterByBindingType=[Me.prototype._getValue_direct,Me.prototype._getValue_array,Me.prototype._getValue_arrayElement,Me.prototype._getValue_toArray];Me.prototype.SetterByBindingTypeAndVersioning=[[Me.prototype._setValue_direct,Me.prototype._setValue_direct_setNeedsUpdate,Me.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_array,Me.prototype._setValue_array_setNeedsUpdate,Me.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_arrayElement,Me.prototype._setValue_arrayElement_setNeedsUpdate,Me.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_fromArray,Me.prototype._setValue_fromArray_setNeedsUpdate,Me.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var g1=new Float32Array(1);var ju=class ju{constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};ju.prototype.isMatrix2=!0;var mu=ju;function Yu(n,t,e,i){let s=qx(i);switch(e){case Du:return n*t;case Uu:return n*t/s.components*s.byteLength;case Vl:return n*t/s.components*s.byteLength;case ys:return n*t*2/s.components*s.byteLength;case Wl:return n*t*2/s.components*s.byteLength;case Nu:return n*t*3/s.components*s.byteLength;case _n:return n*t*4/s.components*s.byteLength;case Xl:return n*t*4/s.components*s.byteLength;case Ua:case Oa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case za:case Fa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ql:case Zl:return Math.max(n,16)*Math.max(t,8)/4;case Yl:case $l:return Math.max(n,8)*Math.max(t,8)/2;case Jl:case jl:case Ql:case tc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Kl:case Ba:case ec:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ic:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case nc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case sc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case rc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case ac:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case oc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case lc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case cc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case hc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case uc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case dc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case fc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case pc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case mc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case gc:case xc:case yc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case _c:case vc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Ha:case bc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function qx(n){switch(n){case zi:case ku:return{byteLength:1,components:1};case Pr:case Lu:case yn:return{byteLength:2,components:1};case Hl:case Gl:return{byteLength:2,components:4};case gn:case Bl:case xn:return{byteLength:4,components:1};case Pu:case Iu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Vt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function qm(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Zx(n){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,u=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,o),u.length===0)n.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],y=u[f];y.start<=g.start+g.count+1?g.count=Math.max(g.count,y.start+y.count-g.start):(++d,u[d]=y)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let y=u[f];n.bufferSubData(c,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(n.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Jx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,jx=`#ifdef USE_ALPHAHASH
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
#endif`,Kx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Qx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ty=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ey=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,iy=`#ifdef USE_AOMAP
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
#endif`,ny=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,sy=`#ifdef USE_BATCHING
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
#endif`,ry=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ay=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,oy=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ly=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,cy=`#ifdef USE_IRIDESCENCE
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
#endif`,hy=`#ifdef USE_BUMPMAP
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
#endif`,uy=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,dy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,fy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,py=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,my=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,gy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,xy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,yy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,_y=`#define PI 3.141592653589793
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
} // validated`,vy=`vec3 transformedNormal = objectNormal;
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
#endif`,by=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,My=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Sy=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ty=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ey="gl_FragColor = linearToOutputTexel( gl_FragColor );",wy=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ry=`#ifdef USE_ENVMAP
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
#endif`,Ay=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Cy=`#ifdef USE_ENVMAP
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
#endif`,ky=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ly=`#ifdef USE_ENVMAP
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
#endif`,Py=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Iy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Dy=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ny=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Uy=`#ifdef USE_GRADIENTMAP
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
}`,Oy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,zy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Fy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,By=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Hy=`#ifdef USE_ENVMAP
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
#endif`,Gy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Vy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Wy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Xy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Yy=`PhysicalMaterial material;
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
#endif`,qy=`uniform sampler2D dfgLUT;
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
}`,$y=`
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
#endif`,Zy=`#if defined( RE_IndirectDiffuse )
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
#endif`,Jy=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,jy=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Ky=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Qy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,t_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,e_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,i_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,n_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,s_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,r_=`#if defined( USE_POINTS_UV )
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
#endif`,a_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,o_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,l_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,c_=`#if defined( USE_MORPHCOLORS )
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
#endif`,h_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,u_=`#ifdef USE_MORPHTARGETS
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
#endif`,d_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,f_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,p_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,m_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,g_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,x_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,y_=`#ifdef USE_NORMALMAP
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
#endif`,__=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,v_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,b_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,M_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,S_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,T_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,E_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,w_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,R_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,A_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,C_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,k_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,L_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,P_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,I_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,D_=`float getShadowMask() {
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
}`,N_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,U_=`#ifdef USE_SKINNING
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
#endif`,O_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,z_=`#ifdef USE_SKINNING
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
#endif`,F_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,B_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,H_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,G_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,V_=`#ifdef USE_TRANSMISSION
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
#endif`,W_=`#ifdef USE_TRANSMISSION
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
#endif`,X_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Y_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,q_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Z_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,J_=`uniform sampler2D t2D;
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
}`,j_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,K_=`uniform float backgroundBlurriness;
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
}`,Q_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ev=`#include <common>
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
}`,iv=`#if DEPTH_PACKING == 3200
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
}`,nv=`#define DISTANCE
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
}`,sv=`#define DISTANCE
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
}`,rv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,av=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ov=`uniform float scale;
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
}`,lv=`uniform vec3 diffuse;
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
}`,cv=`#include <common>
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
}`,hv=`uniform vec3 diffuse;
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
}`,uv=`#define LAMBERT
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
}`,dv=`#define LAMBERT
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
}`,fv=`#define MATCAP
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
}`,pv=`#define MATCAP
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
}`,mv=`#define NORMAL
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
}`,gv=`#define NORMAL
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
}`,xv=`#define PHONG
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
}`,yv=`#define PHONG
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
}`,_v=`#define STANDARD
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
}`,vv=`#define STANDARD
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
}`,bv=`#define TOON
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
}`,Mv=`#define TOON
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
}`,Sv=`uniform float size;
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
}`,Tv=`uniform vec3 diffuse;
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
}`,Ev=`#include <common>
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
}`,wv=`uniform vec3 color;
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
}`,Rv=`uniform float rotation;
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
}`,Av=`uniform vec3 diffuse;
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
}`,te={alphahash_fragment:Jx,alphahash_pars_fragment:jx,alphamap_fragment:Kx,alphamap_pars_fragment:Qx,alphatest_fragment:ty,alphatest_pars_fragment:ey,aomap_fragment:iy,aomap_pars_fragment:ny,batching_pars_vertex:sy,batching_vertex:ry,begin_vertex:ay,beginnormal_vertex:oy,bsdfs:ly,iridescence_fragment:cy,bumpmap_pars_fragment:hy,clipping_planes_fragment:uy,clipping_planes_pars_fragment:dy,clipping_planes_pars_vertex:fy,clipping_planes_vertex:py,color_fragment:my,color_pars_fragment:gy,color_pars_vertex:xy,color_vertex:yy,common:_y,defaultnormal_vertex:vy,displacementmap_pars_vertex:by,displacementmap_vertex:My,emissivemap_fragment:Sy,emissivemap_pars_fragment:Ty,colorspace_fragment:Ey,colorspace_pars_fragment:wy,envmap_fragment:Ry,envmap_common_pars_fragment:Ay,envmap_pars_fragment:Cy,envmap_pars_vertex:ky,envmap_physical_pars_fragment:Hy,envmap_vertex:Ly,fog_vertex:Py,fog_pars_vertex:Iy,fog_fragment:Dy,fog_pars_fragment:Ny,gradientmap_pars_fragment:Uy,lightmap_pars_fragment:Oy,lights_lambert_fragment:zy,lights_lambert_pars_fragment:Fy,lights_pars_begin:By,lights_toon_fragment:Gy,lights_toon_pars_fragment:Vy,lights_phong_fragment:Wy,lights_phong_pars_fragment:Xy,lights_physical_fragment:Yy,lights_physical_pars_fragment:qy,lights_fragment_begin:$y,lights_fragment_maps:Zy,lights_fragment_end:Jy,lightprobes_pars_fragment:jy,logdepthbuf_fragment:Ky,logdepthbuf_pars_fragment:Qy,logdepthbuf_pars_vertex:t_,logdepthbuf_vertex:e_,map_fragment:i_,map_pars_fragment:n_,map_particle_fragment:s_,map_particle_pars_fragment:r_,metalnessmap_fragment:a_,metalnessmap_pars_fragment:o_,morphinstance_vertex:l_,morphcolor_vertex:c_,morphnormal_vertex:h_,morphtarget_pars_vertex:u_,morphtarget_vertex:d_,normal_fragment_begin:f_,normal_fragment_maps:p_,normal_pars_fragment:m_,normal_pars_vertex:g_,normal_vertex:x_,normalmap_pars_fragment:y_,clearcoat_normal_fragment_begin:__,clearcoat_normal_fragment_maps:v_,clearcoat_pars_fragment:b_,iridescence_pars_fragment:M_,opaque_fragment:S_,packing:T_,premultiplied_alpha_fragment:E_,project_vertex:w_,dithering_fragment:R_,dithering_pars_fragment:A_,roughnessmap_fragment:C_,roughnessmap_pars_fragment:k_,shadowmap_pars_fragment:L_,shadowmap_pars_vertex:P_,shadowmap_vertex:I_,shadowmask_pars_fragment:D_,skinbase_vertex:N_,skinning_pars_vertex:U_,skinning_vertex:O_,skinnormal_vertex:z_,specularmap_fragment:F_,specularmap_pars_fragment:B_,tonemapping_fragment:H_,tonemapping_pars_fragment:G_,transmission_fragment:V_,transmission_pars_fragment:W_,uv_pars_fragment:X_,uv_pars_vertex:Y_,uv_vertex:q_,worldpos_vertex:$_,background_vert:Z_,background_frag:J_,backgroundCube_vert:j_,backgroundCube_frag:K_,cube_vert:Q_,cube_frag:tv,depth_vert:ev,depth_frag:iv,distance_vert:nv,distance_frag:sv,equirect_vert:rv,equirect_frag:av,linedashed_vert:ov,linedashed_frag:lv,meshbasic_vert:cv,meshbasic_frag:hv,meshlambert_vert:uv,meshlambert_frag:dv,meshmatcap_vert:fv,meshmatcap_frag:pv,meshnormal_vert:mv,meshnormal_frag:gv,meshphong_vert:xv,meshphong_frag:yv,meshphysical_vert:_v,meshphysical_frag:vv,meshtoon_vert:bv,meshtoon_frag:Mv,points_vert:Sv,points_frag:Tv,shadow_vert:Ev,shadow_frag:wv,sprite_vert:Rv,sprite_frag:Av},vt={common:{diffuse:{value:new Xt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $t}},envmap:{envMap:{value:null},envMapRotation:{value:new $t},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $t}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $t}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $t},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $t},normalScale:{value:new jt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $t},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $t}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $t}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $t}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Xt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0},uvTransform:{value:new $t}},sprite:{diffuse:{value:new Xt(16777215)},opacity:{value:1},center:{value:new jt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}}},Dn={basic:{uniforms:yi([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.fog]),vertexShader:te.meshbasic_vert,fragmentShader:te.meshbasic_frag},lambert:{uniforms:yi([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new Xt(0)},envMapIntensity:{value:1}}]),vertexShader:te.meshlambert_vert,fragmentShader:te.meshlambert_frag},phong:{uniforms:yi([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new Xt(0)},specular:{value:new Xt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:te.meshphong_vert,fragmentShader:te.meshphong_frag},standard:{uniforms:yi([vt.common,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.roughnessmap,vt.metalnessmap,vt.fog,vt.lights,{emissive:{value:new Xt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag},toon:{uniforms:yi([vt.common,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.gradientmap,vt.fog,vt.lights,{emissive:{value:new Xt(0)}}]),vertexShader:te.meshtoon_vert,fragmentShader:te.meshtoon_frag},matcap:{uniforms:yi([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,{matcap:{value:null}}]),vertexShader:te.meshmatcap_vert,fragmentShader:te.meshmatcap_frag},points:{uniforms:yi([vt.points,vt.fog]),vertexShader:te.points_vert,fragmentShader:te.points_frag},dashed:{uniforms:yi([vt.common,vt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:te.linedashed_vert,fragmentShader:te.linedashed_frag},depth:{uniforms:yi([vt.common,vt.displacementmap]),vertexShader:te.depth_vert,fragmentShader:te.depth_frag},normal:{uniforms:yi([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,{opacity:{value:1}}]),vertexShader:te.meshnormal_vert,fragmentShader:te.meshnormal_frag},sprite:{uniforms:yi([vt.sprite,vt.fog]),vertexShader:te.sprite_vert,fragmentShader:te.sprite_frag},background:{uniforms:{uvTransform:{value:new $t},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:te.background_vert,fragmentShader:te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $t}},vertexShader:te.backgroundCube_vert,fragmentShader:te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:te.cube_vert,fragmentShader:te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:te.equirect_vert,fragmentShader:te.equirect_frag},distance:{uniforms:yi([vt.common,vt.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:te.distance_vert,fragmentShader:te.distance_frag},shadow:{uniforms:yi([vt.lights,vt.fog,{color:{value:new Xt(0)},opacity:{value:1}}]),vertexShader:te.shadow_vert,fragmentShader:te.shadow_frag}};Dn.physical={uniforms:yi([Dn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $t},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $t},clearcoatNormalScale:{value:new jt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $t},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new $t},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $t},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $t},sheen:{value:0},sheenColor:{value:new Xt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $t},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $t},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $t},transmissionSamplerSize:{value:new jt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $t},attenuationDistance:{value:0},attenuationColor:{value:new Xt(0)},specularColor:{value:new Xt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $t},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $t},anisotropyVector:{value:new jt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $t}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag};var Mc={r:0,b:0,g:0},Cv=new xe,$m=new $t;$m.set(-1,0,0,0,1,0,0,0,1);function kv(n,t,e,i,s,r){let a=new Xt(0),o=s===!0?0:1,l,c,h=null,u=0,d=null;function f(_){let T=_.isScene===!0?_.background:null;if(T&&T.isTexture){let b=_.backgroundBlurriness>0;T=t.get(T,b)}return T}function g(_){let T=!1,b=f(_);b===null?m(a,o):b&&b.isColor&&(m(b,1),T=!0);let w=n.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||T)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function y(_,T){let b=f(T);b&&b.isCubeTexture?(c===void 0&&(c=new Mt(new Be(1,1,1),new Ln({name:"BackgroundCubeMaterial",uniforms:Ws(Dn.backgroundCube.uniforms),vertexShader:Dn.backgroundCube.vertexShader,fragmentShader:Dn.backgroundCube.fragmentShader,side:qe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,E,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=b,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Cv.makeRotationFromEuler(T.backgroundRotation)).transpose(),b.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply($m),c.material.toneMapped=ae.getTransfer(b.colorSpace)!==pe,(h!==b||u!==b.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,h=b,u=b.version,d=n.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new Mt(new ki(2,2),new Ln({name:"BackgroundMaterial",uniforms:Ws(Dn.background.uniforms),vertexShader:Dn.background.vertexShader,fragmentShader:Dn.background.fragmentShader,side:xs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=ae.getTransfer(b.colorSpace)!==pe,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(h!==b||u!==b.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,h=b,u=b.version,d=n.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function m(_,T){_.getRGB(Mc,Vu(n)),e.buffers.color.setClear(Mc.r,Mc.g,Mc.b,T,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,T=1){a.set(_),o=T,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(_){o=_,m(a,o)},render:g,addToRenderList:y,dispose:p}}function Lv(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function o(D,U,G,k,W){let Y=!1,B=u(D,k,G,U);r!==B&&(r=B,c(r.object)),Y=f(D,k,G,W),Y&&g(D,k,G,W),W!==null&&t.update(W,n.ELEMENT_ARRAY_BUFFER),(Y||a)&&(a=!1,b(D,U,G,k),W!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function l(){return n.createVertexArray()}function c(D){return n.bindVertexArray(D)}function h(D){return n.deleteVertexArray(D)}function u(D,U,G,k){let W=k.wireframe===!0,Y=i[U.id];Y===void 0&&(Y={},i[U.id]=Y);let B=D.isInstancedMesh===!0?D.id:0,nt=Y[B];nt===void 0&&(nt={},Y[B]=nt);let X=nt[G.id];X===void 0&&(X={},nt[G.id]=X);let Q=X[W];return Q===void 0&&(Q=d(l()),X[W]=Q),Q}function d(D){let U=[],G=[],k=[];for(let W=0;W<e;W++)U[W]=0,G[W]=0,k[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:G,attributeDivisors:k,object:D,attributes:{},index:null}}function f(D,U,G,k){let W=r.attributes,Y=U.attributes,B=0,nt=G.getAttributes();for(let X in nt)if(nt[X].location>=0){let it=W[X],Et=Y[X];if(Et===void 0&&(X==="instanceMatrix"&&D.instanceMatrix&&(Et=D.instanceMatrix),X==="instanceColor"&&D.instanceColor&&(Et=D.instanceColor)),it===void 0||it.attribute!==Et||Et&&it.data!==Et.data)return!0;B++}return r.attributesNum!==B||r.index!==k}function g(D,U,G,k){let W={},Y=U.attributes,B=0,nt=G.getAttributes();for(let X in nt)if(nt[X].location>=0){let it=Y[X];it===void 0&&(X==="instanceMatrix"&&D.instanceMatrix&&(it=D.instanceMatrix),X==="instanceColor"&&D.instanceColor&&(it=D.instanceColor));let Et={};Et.attribute=it,it&&it.data&&(Et.data=it.data),W[X]=Et,B++}r.attributes=W,r.attributesNum=B,r.index=k}function y(){let D=r.newAttributes;for(let U=0,G=D.length;U<G;U++)D[U]=0}function m(D){p(D,0)}function p(D,U){let G=r.newAttributes,k=r.enabledAttributes,W=r.attributeDivisors;G[D]=1,k[D]===0&&(n.enableVertexAttribArray(D),k[D]=1),W[D]!==U&&(n.vertexAttribDivisor(D,U),W[D]=U)}function _(){let D=r.newAttributes,U=r.enabledAttributes;for(let G=0,k=U.length;G<k;G++)U[G]!==D[G]&&(n.disableVertexAttribArray(G),U[G]=0)}function T(D,U,G,k,W,Y,B){B===!0?n.vertexAttribIPointer(D,U,G,W,Y):n.vertexAttribPointer(D,U,G,k,W,Y)}function b(D,U,G,k){y();let W=k.attributes,Y=G.getAttributes(),B=U.defaultAttributeValues;for(let nt in Y){let X=Y[nt];if(X.location>=0){let Q=W[nt];if(Q===void 0&&(nt==="instanceMatrix"&&D.instanceMatrix&&(Q=D.instanceMatrix),nt==="instanceColor"&&D.instanceColor&&(Q=D.instanceColor)),Q!==void 0){let it=Q.normalized,Et=Q.itemSize,Wt=t.get(Q);if(Wt===void 0)continue;let $=Wt.buffer,gt=Wt.type,Tt=Wt.bytesPerElement,Ot=gt===n.INT||gt===n.UNSIGNED_INT||Q.gpuType===Bl;if(Q.isInterleavedBufferAttribute){let xt=Q.data,qt=xt.isInterleavedBuffer===!0?xt.stride:xt.itemSize,we=Q.offset;if(xt.isInstancedInterleavedBuffer||xt.isInstancedBufferAttribute){for(let Bt=0;Bt<X.locationSize;Bt++)p(X.location+Bt,xt.meshPerAttribute);D.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=xt.meshPerAttribute*xt.count)}else for(let Bt=0;Bt<X.locationSize;Bt++)m(X.location+Bt);n.bindBuffer(n.ARRAY_BUFFER,$);for(let Bt=0;Bt<X.locationSize;Bt++)T(X.location+Bt,Et/X.locationSize,gt,it,qt*Tt,(we+Et/X.locationSize*Bt)*Tt,Ot)}else{if(Q.isInstancedBufferAttribute){for(let xt=0;xt<X.locationSize;xt++)p(X.location+xt,Q.meshPerAttribute);D.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let xt=0;xt<X.locationSize;xt++)m(X.location+xt);n.bindBuffer(n.ARRAY_BUFFER,$);for(let xt=0;xt<X.locationSize;xt++)T(X.location+xt,Et/X.locationSize,gt,it,Et*Tt,Et/X.locationSize*xt*Tt,Ot)}}else if(B!==void 0){let it=B[nt];if(it!==void 0)switch(it.length){case 2:n.vertexAttrib2fv(X.location,it);break;case 3:n.vertexAttrib3fv(X.location,it);break;case 4:n.vertexAttrib4fv(X.location,it);break;default:n.vertexAttrib1fv(X.location,it)}}}}_()}function w(){P();for(let D in i){let U=i[D];for(let G in U){let k=U[G];for(let W in k){let Y=k[W];for(let B in Y)h(Y[B].object),delete Y[B];delete k[W]}}delete i[D]}}function E(D){if(i[D.id]===void 0)return;let U=i[D.id];for(let G in U){let k=U[G];for(let W in k){let Y=k[W];for(let B in Y)h(Y[B].object),delete Y[B];delete k[W]}}delete i[D.id]}function x(D){for(let U in i){let G=i[U];for(let k in G){let W=G[k];if(W[D.id]===void 0)continue;let Y=W[D.id];for(let B in Y)h(Y[B].object),delete Y[B];delete W[D.id]}}}function S(D){for(let U in i){let G=i[U],k=D.isInstancedMesh===!0?D.id:0,W=G[k];if(W!==void 0){for(let Y in W){let B=W[Y];for(let nt in B)h(B[nt].object),delete B[nt];delete W[Y]}delete G[k],Object.keys(G).length===0&&delete i[U]}}}function P(){A(),a=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:A,dispose:w,releaseStatesOfGeometry:E,releaseStatesOfObject:S,releaseStatesOfProgram:x,initAttributes:y,enableAttribute:m,disableUnusedAttributes:_}}function Pv(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];e.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Iv(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==_n&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let S=x===yn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==zi&&x!==xn&&!S&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Vt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Vt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Vt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),T=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=n.getParameter(n.MAX_SAMPLES),E=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:_,maxVaryings:T,maxFragmentUniforms:b,maxSamples:w,samples:E}}function Dv(n){let t=this,e=null,i=0,s=!1,r=!1,a=new mn,o=new $t,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,y=u.clipIntersection,m=u.clipShadows,p=n.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let _=r?0:i,T=_*4,b=p.clippingState||null;l.value=b,b=h(g,d,T,f);for(let w=0;w!==T;++w)b[w]=e[w];p.clippingState=b,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,f,g){let y=u!==null?u.length:0,m=null;if(y!==0){if(m=l.value,g!==!0||m===null){let p=f+y*4,_=d.matrixWorldInverse;o.getNormalMatrix(_),(m===null||m.length<p)&&(m=new Float32Array(p));for(let T=0,b=f;T!==y;++T,b+=4)a.copy(u[T]).applyMatrix4(_,o),a.normal.toArray(m,b),m[b+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,m}}var Ya=class extends qi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Ta(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Be(5,5,5),r=new Ln({name:"CubemapFromEquirect",uniforms:Ws(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:qe,blending:Bs});r.uniforms.tEquirect.value=e;let a=new Mt(s,r),o=e.minFilter;return e.minFilter===Jn&&(e.minFilter=Ai),new Ar(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},wm=256,Nv=3,Uv=20,Zm=256,Jm=16,Ov=3,zv=new L,Fv=new Xt,Tc=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ar(1,10,null),this._boxMesh=new Mt(new Be(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=zv}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,g=l.autoClearStencil,y=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(t.background=l.getClearColor(Fv));let m=new Ar(i,s,h);return m.position.copy(o),m.update(l,t),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=g,t.background=y,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Cm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Am(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(wm,bm(t))}_fromTexture(t,e){t.mapping===Gs||t.mapping===Lr?this._setSize(t.image.length===0?wm:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Rm(t,!1,!1),i=Math.log2(t)-Nv;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Rm(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Gs||t.mapping===Lr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Cm()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Am()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Bv(),this._integrationMaterial=Hv());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Jm);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-Ov)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Zm*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Gv());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,i),s.envMap.value=t.texture,this._renderCube(r,0,i)}};function Rm(n,t,e){return new Ya(n,{minFilter:Jn,generateMipmaps:t,type:yn,colorSpace:fa,depthBuffer:e})}function qa(n,t,e){return new Ln({name:n,uniforms:t,vertexShader:te.cube_vert,fragmentShader:e,side:qe,blending:Bs,depthTest:!1,depthWrite:!1})}function Bv(){return qa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Zm}u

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
	`)}function Hv(){return qa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Jm}},`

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
	`)}function Gv(){return qa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Uv}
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
	`)}function Am(){return qa("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Cm(){return qa("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Vv(n){let t=new WeakMap,e=new WeakMap,i=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Ol||f===zl)if(t.has(d)){let g=t.get(d).texture;return o(g,d.mapping)}else{let g=d.image;if(g&&g.height>0){let y=new Ya(g.height);return y.fromEquirectangularTexture(n,d),t.set(d,y),d.addEventListener("dispose",c),o(y.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,g=f===Ol||f===zl,y=f===Gs||f===Lr;if(g||y){let m=e.get(d),p=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==p)return i===null&&(i=new Tc(n)),m=g?i.fromEquirectangular(d,m):i.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{let _=d.image;return g&&_&&_.height>0||y&&_&&l(_)?(i===null&&(i=new Tc(n)),m=g?i.fromEquirectangular(d):i.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function o(d,f){return f===Ol?d.mapping=Gs:f===zl&&(d.mapping=Lr),d}function l(d){let f=0,g=6;for(let y=0;y<g;y++)d[y]!==void 0&&f++;return f===g}function c(d){let f=d.target;f.removeEventListener("dispose",c);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function Wv(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&ua("WebGLRenderer: "+i+" extension not supported."),s}}}function Xv(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let m in g.attributes)t.remove(g.attributes[m]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let y=r.get(g);y&&(t.remove(y),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),e.memory.geometries++),y}function h(g){let y=g.attributes;for(let m in y)t.update(y[m],n.ARRAY_BUFFER)}function u(g){let y=g.index,m=g.attributes.position,p=0;if(m===void 0)return;let _=y!==null?y.array.length:m.array.length/3-1,T=m.count>=65535?ba:va,b=new T(Math.ceil(_/3)*6,1),w=b.array;if(y!==null){let x=y.array;p=y.version;for(let S=0,P=0;S<_;S+=3){let A=x[S+0],D=x[S+1],U=x[S+2];w[P++]=A,w[P++]=D,w[P++]=D,w[P++]=U,w[P++]=U,w[P++]=A}}else{p=m.version;for(let x=0,S=0;x<_;x+=3){let P=x+0,A=x+1,D=x+2;w[S++]=P,w[S++]=A,w[S++]=A,w[S++]=D,w[S++]=D,w[S++]=P}}b.version=p;let E=r.get(g);E&&t.remove(E),r.set(g,b)}function d(g){let y=r.get(g);if(y){let m=g.index;m!==null&&y.version<m.version&&u(g)}else u(g);return r.get(g)}function f(){for(let g in s){let y=s[g].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function Yv(n,t,e){let i;function s(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){n.drawElements(i,d,r,u*a),e.update(d,i,1)}function c(u,d,f){f!==0&&(n.drawElementsInstanced(i,d,r,u*a,f),e.update(d,i,f))}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,f);let y=0;for(let m=0;m<f;m++)y+=d[m];e.update(y,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function qv(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:Yt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function $v(n,t,e){let i=new WeakMap,s=new Ce;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==u){let P=function(){x.dispose(),i.delete(o),o.removeEventListener("dispose",P)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],T=0;f===!0&&(T=1),g===!0&&(T=2),y===!0&&(T=3);let b=o.attributes.position.count*T,w=1;b>t.maxTextureSize&&(w=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let E=new Float32Array(b*w*4*u),x=new ga(E,b,w,u);x.type=xn,x.needsUpdate=!0;let S=T*4;for(let A=0;A<u;A++){let D=m[A],U=p[A],G=_[A],k=b*w*4*A;for(let W=0;W<D.count;W++){let Y=W*S;f===!0&&(s.fromBufferAttribute(D,W),E[k+Y+0]=s.x,E[k+Y+1]=s.y,E[k+Y+2]=s.z,E[k+Y+3]=0),g===!0&&(s.fromBufferAttribute(U,W),E[k+Y+4]=s.x,E[k+Y+5]=s.y,E[k+Y+6]=s.z,E[k+Y+7]=0),y===!0&&(s.fromBufferAttribute(G,W),E[k+Y+8]=s.x,E[k+Y+9]=s.y,E[k+Y+10]=s.z,E[k+Y+11]=G.itemSize===4?s.w:1)}}d={count:u,texture:x,size:new jt(b,w)},i.set(o,d),o.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let f=0;for(let y=0;y<c.length;y++)f+=c[y];let g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function Zv(n,t,e,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,d=t.get(c,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var Jv={[Mu]:"LINEAR_TONE_MAPPING",[Su]:"REINHARD_TONE_MAPPING",[Tu]:"CINEON_TONE_MAPPING",[Eu]:"ACES_FILMIC_TONE_MAPPING",[Ru]:"AGX_TONE_MAPPING",[Au]:"NEUTRAL_TONE_MAPPING",[wu]:"CUSTOM_TONE_MAPPING"};function jv(n,t,e,i,s,r){let a=new qi(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Ne;h.setAttribute("position",new oe([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new oe([0,2,0,0,2,0],2));let u=new vl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Mt(h,u),f=new Pa(-1,1,1,-1,0,1),g=null,y=null,m=!1,p,_=null,T=[],b=!1;this.setSize=function(w,E){a.setSize(w,E),o!==null&&o.setSize(w,E),l!==null&&l.setSize(w,E);for(let x=0;x<T.length;x++){let S=T[x];S.setSize&&S.setSize(w,E)}},this.setEffects=function(w){T=w,b=T.length>0&&T[0].isRenderPass===!0;let E=a.width,x=a.height;T.length>0&&o===null&&(o=new qi(E,x,{type:yn,depthBuffer:!1,stencilBuffer:!1}),l=new qi(E,x,{type:yn,depthBuffer:!1,stencilBuffer:!1}));let S=s===!0&&T.some(P=>P.needsDepthTexture===!0);S!==(a.depthTexture!==null)&&(S===!0&&c===null&&(c=new Zn(E,x),r===!0&&(c.format=jn,c.type=Vs)),a.dispose(),a.depthTexture=S?c:null,a.resolveDepthBuffer=S,a.storeMultisampledDepthBuffer=S);for(let P=0;P<T.length;P++){let A=T[P];A.setSize&&A.setSize(E,x),S&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(c)}},this.begin=function(w,E){if(m||w.toneMapping===Pn&&T.length===0)return!1;if(_=E,E!==null){let x=E.width,S=E.height;(a.width!==x||a.height!==S)&&this.setSize(x,S)}return b===!1&&w.setRenderTarget(a),p=w.toneMapping,w.toneMapping=Pn,!0},this.hasRenderPass=function(){return b},this.end=function(w,E){w.toneMapping=p,m=!0;let x=a,S=o;for(let P=0;P<T.length;P++){let A=T[P];A.enabled!==!1&&(A.render(w,S,x,E),A.needsSwap!==!1&&(x=S,S=S===o?l:o))}if(g!==w.outputColorSpace||y!==w.toneMapping){g=w.outputColorSpace,y=w.toneMapping,u.defines={},ae.getTransfer(g)===pe&&(u.defines.SRGB_TRANSFER="");let P=Jv[y];P&&(u.defines[P]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=x.texture,w.setRenderTarget(_),w.render(d,f),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var jm=new Ci,Km=new Zn(1,1),Qm=new Ea(1),t0=new ga,e0=new pl,i0=new Ta,km=[],Lm=[],Pm=new Float32Array(16),Im=new Float32Array(9),Dm=new Float32Array(4);function Dr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=km[s];if(r===void 0&&(r=new Float32Array(s),km[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function ti(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function ei(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function wc(n,t){let e=Lm[t];e===void 0&&(e=new Int32Array(t),Lm[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Kv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Qv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ti(e,t))return;n.uniform2fv(this.addr,t),ei(e,t)}}function tb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ti(e,t))return;n.uniform3fv(this.addr,t),ei(e,t)}}function eb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ti(e,t))return;n.uniform4fv(this.addr,t),ei(e,t)}}function ib(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(ti(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),ei(e,t)}else{if(ti(e,i))return;Dm.set(i),n.uniformMatrix2fv(this.addr,!1,Dm),ei(e,i)}}function nb(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(ti(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),ei(e,t)}else{if(ti(e,i))return;Im.set(i),n.uniformMatrix3fv(this.addr,!1,Im),ei(e,i)}}function sb(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(ti(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),ei(e,t)}else{if(ti(e,i))return;Pm.set(i),n.uniformMatrix4fv(this.addr,!1,Pm),ei(e,i)}}function rb(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function ab(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ti(e,t))return;n.uniform2iv(this.addr,t),ei(e,t)}}function ob(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ti(e,t))return;n.uniform3iv(this.addr,t),ei(e,t)}}function lb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ti(e,t))return;n.uniform4iv(this.addr,t),ei(e,t)}}function cb(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function hb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ti(e,t))return;n.uniform2uiv(this.addr,t),ei(e,t)}}function ub(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ti(e,t))return;n.uniform3uiv(this.addr,t),ei(e,t)}}function db(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ti(e,t))return;n.uniform4uiv(this.addr,t),ei(e,t)}}function Rc(n){return n.version===0&&(n.compareFunction=Fu,n.needsUpdate=!0),n}function fb(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Rc(Km):r=jm,e.setTexture2D(t||r,s)}function pb(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||e0,s)}function mb(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Rc(Qm):r=i0,e.setTextureCube(t||r,s)}function gb(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||t0,s)}function xb(n){switch(n){case 5126:return Kv;case 35664:return Qv;case 35665:return tb;case 35666:return eb;case 35674:return ib;case 35675:return nb;case 35676:return sb;case 5124:case 35670:return rb;case 35667:case 35671:return ab;case 35668:case 35672:return ob;case 35669:case 35673:return lb;case 5125:return cb;case 36294:return hb;case 36295:return ub;case 36296:return db;case 35678:case 36198:case 36298:case 36306:case 35682:return fb;case 35679:case 36299:case 36307:return pb;case 35680:case 36300:case 36308:case 36293:return mb;case 36289:case 36303:case 36311:case 36292:return gb}}function yb(n,t){n.uniform1fv(this.addr,t)}function _b(n,t){let e=Dr(t,this.size,2);n.uniform2fv(this.addr,e)}function vb(n,t){let e=Dr(t,this.size,3);n.uniform3fv(this.addr,e)}function bb(n,t){let e=Dr(t,this.size,4);n.uniform4fv(this.addr,e)}function Mb(n,t){let e=Dr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Sb(n,t){let e=Dr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Tb(n,t){let e=Dr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Eb(n,t){n.uniform1iv(this.addr,t)}function wb(n,t){n.uniform2iv(this.addr,t)}function Rb(n,t){n.uniform3iv(this.addr,t)}function Ab(n,t){n.uniform4iv(this.addr,t)}function Cb(n,t){n.uniform1uiv(this.addr,t)}function kb(n,t){n.uniform2uiv(this.addr,t)}function Lb(n,t){n.uniform3uiv(this.addr,t)}function Pb(n,t){n.uniform4uiv(this.addr,t)}function Ib(n,t,e){let i=this.cache,s=t.length,r=wc(e,s);ti(i,r)||(n.uniform1iv(this.addr,r),ei(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Rc(Km):a=jm;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Db(n,t,e){let i=this.cache,s=t.length,r=wc(e,s);ti(i,r)||(n.uniform1iv(this.addr,r),ei(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||e0,r[a])}function Nb(n,t,e){let i=this.cache,s=t.length,r=wc(e,s);ti(i,r)||(n.uniform1iv(this.addr,r),ei(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Rc(Qm):a=i0;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Ub(n,t,e){let i=this.cache,s=t.length,r=wc(e,s);ti(i,r)||(n.uniform1iv(this.addr,r),ei(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||t0,r[a])}function Ob(n){switch(n){case 5126:return yb;case 35664:return _b;case 35665:return vb;case 35666:return bb;case 35674:return Mb;case 35675:return Sb;case 35676:return Tb;case 5124:case 35670:return Eb;case 35667:case 35671:return wb;case 35668:case 35672:return Rb;case 35669:case 35673:return Ab;case 5125:return Cb;case 36294:return kb;case 36295:return Lb;case 36296:return Pb;case 35678:case 36198:case 36298:case 36306:case 35682:return Ib;case 35679:case 36299:case 36307:return Db;case 35680:case 36300:case 36308:case 36293:return Nb;case 36289:case 36303:case 36311:case 36292:return Ub}}var td=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=xb(e.type)}},ed=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Ob(e.type)}},id=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},Ku=/(\w+)(\])?(\[|\.)?/g;function Nm(n,t){n.seq.push(t),n.map[t.id]=t}function zb(n,t,e){let i=n.name,s=i.length;for(Ku.lastIndex=0;;){let r=Ku.exec(i),a=Ku.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Nm(e,c===void 0?new td(o,n,t):new ed(o,n,t));break}else{let u=e.map[o];u===void 0&&(u=new id(o),Nm(e,u)),e=u}}}var Ir=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);zb(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function Um(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Fb=37297,Bb=0;function Hb(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var Om=new $t;function Gb(n){ae._getMatrix(Om,ae.workingColorSpace,n);let t=`mat3( ${Om.elements.map(e=>e.toFixed(4))} )`;switch(ae.getTransfer(n)){case pa:return[t,"LinearTransferOETF"];case pe:return[t,"sRGBTransferOETF"];default:return Vt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function zm(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Hb(n.getShaderSource(t),o)}else return r}function Vb(n,t){let e=Gb(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Wb={[Mu]:"Linear",[Su]:"Reinhard",[Tu]:"Cineon",[Eu]:"ACESFilmic",[Ru]:"AgX",[Au]:"Neutral",[wu]:"Custom"};function Xb(n,t){let e=Wb[t];return e===void 0?(Vt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Sc=new L;function Yb(){ae.getLuminanceCoefficients(Sc);let n=Sc.x.toFixed(4),t=Sc.y.toFixed(4),e=Sc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function qb(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Xa).join(`
`)}function $b(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Zb(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function Xa(n){return n!==""}function Fm(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Bm(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Jb=/^[ \t]*#include +<([\w\d./]+)>/gm;function nd(n){return n.replace(Jb,jb)}function jb(n,t){let e=te[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return nd(e)}var Kb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Hm(n){return n.replace(Kb,Qb)}function Qb(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Gm(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var tM={[Da]:"SHADOWMAP_TYPE_PCF",[Cr]:"SHADOWMAP_TYPE_VSM"};function eM(n){return tM[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var iM={[Lr]:"ENVMAP_MODE_REFRACTION"};function nM(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":iM[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var sM={[Ul]:"ENVMAP_BLENDING_MULTIPLY",[rm]:"ENVMAP_BLENDING_MIX",[am]:"ENVMAP_BLENDING_ADD"};function rM(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":sM[n.combine]||"ENVMAP_BLENDING_NONE"}function aM(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=eM(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=nM(e),u=rM(e),d=qb(e),f=$b(r),g=s.createProgram(),y,m,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Xa).join(`
`),y.length>0&&(y+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Xa).join(`
`),m.length>0&&(m+=`
`)):(y=[Gm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Xa).join(`
`),m=[Gm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Pn?"#define TONE_MAPPING":"",e.toneMapping!==Pn?te.tonemapping_pars_fragment:"",e.toneMapping!==Pn?Xb("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",te.colorspace_pars_fragment,Vb("linearToOutputTexel",e.outputColorSpace),Yb(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Xa).join(`
`)),a=nd(a),a=Fm(a,e),a=Bm(a,e),o=nd(o),o=Fm(o,e),o=Bm(o,e),a=Hm(a),o=Hm(o),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,y=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,m=["#define varying in",e.glslVersion===Bu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Bu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=p+y+a,T=p+m+o,b=Um(s,s.VERTEX_SHADER,_),w=Um(s,s.FRAGMENT_SHADER,T);s.attachShader(g,b),s.attachShader(g,w),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function E(A){if(n.debug.checkShaderErrors){let D=s.getProgramInfoLog(g)||"",U=s.getShaderInfoLog(b)||"",G=s.getShaderInfoLog(w)||"",k=D.trim(),W=U.trim(),Y=G.trim(),B=!0,nt=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(B=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,b,w);else{let X=zm(s,b,"vertex"),Q=zm(s,w,"fragment");Yt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+k+`
`+X+`
`+Q)}else k!==""?Vt("WebGLProgram: Program Info Log:",k):(W===""||Y==="")&&(nt=!1);nt&&(A.diagnostics={runnable:B,programLog:k,vertexShader:{log:W,prefix:y},fragmentShader:{log:Y,prefix:m}})}s.deleteShader(b),s.deleteShader(w),x=new Ir(s,g),S=Zb(s,g)}let x;this.getUniforms=function(){return x===void 0&&E(this),x};let S;this.getAttributes=function(){return S===void 0&&E(this),S};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(g,Fb)),P},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Bb++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=b,this.fragmentShader=w,this}var oM=0,sd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new rd(t),e.set(t,i)),i}},rd=class{constructor(t){this.id=oM++,this.code=t,this.usedTimes=0}};function lM(n){return n===ys||n===Ba||n===Ha}function cM(n,t,e,i,s,r){let a=new xa,o=new sd,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function g(x,S,P,A,D,U){let G=A.fog,k=D.geometry,W=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?A.environment:null,Y=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,B=t.get(x.envMap||W,Y),nt=d[x.type],X=i.precision;x.precision!==null&&(X=i.getMaxPrecision(x.precision),X!==x.precision&&Vt("WebGLProgram.getParameters:",x.precision,"not supported, using",X,"instead."));let Q=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,it=Q!==void 0?Q.length:0,Et=0;k.morphAttributes.position!==void 0&&(Et=1),k.morphAttributes.normal!==void 0&&(Et=2),k.morphAttributes.color!==void 0&&(Et=3);let Wt,$,gt,Tt;if(nt){let _t=Dn[nt];Wt=_t.vertexShader,$=_t.fragmentShader}else{Wt=x.vertexShader,$=x.fragmentShader;let _t=o.getVertexShaderStage(x),me=o.getFragmentShaderStage(x);o.update(x,_t,me),gt=_t.id,Tt=me.id}let Ot=n.getRenderTarget(),xt=n.state.buffers.depth.getReversed(),qt=D.isInstancedMesh===!0,we=D.isBatchedMesh===!0,Bt=!!x.map,ue=!!x.matcap,le=!!B,ie=le&&B.isPMREMTexture===!0,je=!!x.aoMap,Fe=!!x.lightMap,ci=!!x.bumpMap&&x.wireframe===!1,ge=!!x.normalMap,Vi=!!x.displacementMap,Ge=!!x.emissiveMap,Ni=!!x.metalnessMap,Ui=!!x.roughnessMap,Ti=x.anisotropy>0,N=x.clearcoat>0,nn=x.diffuseRoughness>0,Re=x.dispersion>0,Ae=x.retroreflectivity>0,yt=x.iridescence>0,Ke=x.sheen>0,Gt=x.transmission>0,Zt=Ti&&!!x.anisotropyMap,R=N&&!!x.clearcoatMap,v=N&&!!x.clearcoatNormalMap,z=N&&!!x.clearcoatRoughnessMap,rt=nn&&!!x.diffuseRoughnessMap,K=yt&&!!x.iridescenceMap,lt=yt&&!!x.iridescenceThicknessMap,ft=Ke&&!!x.sheenColorMap,Z=Ke&&!!x.sheenRoughnessMap,J=!!x.specularMap,ht=!!x.specularColorMap,C=!!x.specularIntensityMap,j=Gt&&!!x.transmissionMap,q=Gt&&!!x.thicknessMap,ut=!!x.gradientMap,ot=!!x.alphaMap,ct=x.alphaTest>0,Dt=!!x.alphaHash,Qt=!!x.extensions,at=Pn;x.toneMapped&&(Ot===null||Ot.isXRRenderTarget===!0)&&(at=n.toneMapping);let Ft=ie?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,Kt={shaderID:nt,shaderType:x.type,shaderName:x.name,vertexShader:Wt,fragmentShader:$,defines:x.defines,customVertexShaderID:gt,customFragmentShaderID:Tt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:X,batching:we,batchingColor:we&&D._colorsTexture!==null,instancing:qt,instancingColor:qt&&D.instanceColor!==null,instancingMorph:qt&&D.morphTexture!==null,outputColorSpace:Ot===null?n.outputColorSpace:Ot.isXRRenderTarget===!0?Ot.texture.colorSpace:ae.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Bt,matcap:ue,envMap:le,envMapMode:le&&B.mapping,envMapPMREM:ie,envMapMaxLod:ie?Ft.length-1:null,envMapSize:ie?Ft[0].width:null,aoMap:je,lightMap:Fe,bumpMap:ci,normalMap:ge,displacementMap:Vi,emissiveMap:Ge,normalMapObjectSpace:ge&&x.normalMapType===cm,normalMapTangentSpace:ge&&x.normalMapType===Ga,packedNormalMap:ge&&x.normalMapType===Ga&&lM(x.normalMap.format),metalnessMap:Ni,roughnessMap:Ui,anisotropy:Ti,anisotropyMap:Zt,clearcoat:N,clearcoatMap:R,clearcoatNormalMap:v,clearcoatRoughnessMap:z,diffuseRoughness:nn,diffuseRoughnessMap:rt,dispersion:Re,retroreflection:Ae,iridescence:yt,iridescenceMap:K,iridescenceThicknessMap:lt,sheen:Ke,sheenColorMap:ft,sheenRoughnessMap:Z,specularMap:J,specularColorMap:ht,specularIntensityMap:C,transmission:Gt,transmissionMap:j,thicknessMap:q,gradientMap:ut,opaque:x.transparent===!1&&x.blending===kr&&x.alphaToCoverage===!1,alphaMap:ot,alphaTest:ct,alphaHash:Dt,combine:x.combine,mapUv:Bt&&f(x.map.channel),aoMapUv:je&&f(x.aoMap.channel),lightMapUv:Fe&&f(x.lightMap.channel),bumpMapUv:ci&&f(x.bumpMap.channel),normalMapUv:ge&&f(x.normalMap.channel),displacementMapUv:Vi&&f(x.displacementMap.channel),emissiveMapUv:Ge&&f(x.emissiveMap.channel),metalnessMapUv:Ni&&f(x.metalnessMap.channel),roughnessMapUv:Ui&&f(x.roughnessMap.channel),anisotropyMapUv:Zt&&f(x.anisotropyMap.channel),clearcoatMapUv:R&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:v&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:rt&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:K&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:lt&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:ft&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:Z&&f(x.sheenRoughnessMap.channel),specularMapUv:J&&f(x.specularMap.channel),specularColorMapUv:ht&&f(x.specularColorMap.channel),specularIntensityMapUv:C&&f(x.specularIntensityMap.channel),transmissionMapUv:j&&f(x.transmissionMap.channel),thicknessMapUv:q&&f(x.thicknessMap.channel),alphaMapUv:ot&&f(x.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(ge||Ti),vertexNormals:!!k.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!k.attributes.uv&&(Bt||ot),fog:!!G,useFog:x.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||k.attributes.normal===void 0&&ge===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:xt,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:it,morphTextureStride:Et,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:U.filter(_t=>_t.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:at,decodeVideoTexture:Bt&&x.map.isVideoTexture===!0&&ae.getTransfer(x.map.colorSpace)===pe,decodeVideoTextureEmissive:Ge&&x.emissiveMap.isVideoTexture===!0&&ae.getTransfer(x.emissiveMap.colorSpace)===pe,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Qe,flipSided:x.side===qe,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Qt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Qt&&x.extensions.multiDraw===!0||we)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Kt.vertexUv1s=l.has(1),Kt.vertexUv2s=l.has(2),Kt.vertexUv3s=l.has(3),l.clear(),Kt}function y(x){let S=[];if(x.shaderID?S.push(x.shaderID):(S.push(x.customVertexShaderID),S.push(x.customFragmentShaderID)),x.defines!==void 0)for(let P in x.defines)S.push(P),S.push(x.defines[P]);return x.isRawShaderMaterial===!1&&(m(S,x),p(S,x),S.push(n.outputColorSpace)),S.push(x.customProgramCacheKey),S.join()}function m(x,S){x.push(S.precision),x.push(S.outputColorSpace),x.push(S.envMapMode),x.push(S.envMapPMREM),x.push(S.envMapMaxLod),x.push(S.envMapSize),x.push(S.mapUv),x.push(S.alphaMapUv),x.push(S.lightMapUv),x.push(S.aoMapUv),x.push(S.bumpMapUv),x.push(S.normalMapUv),x.push(S.displacementMapUv),x.push(S.emissiveMapUv),x.push(S.metalnessMapUv),x.push(S.roughnessMapUv),x.push(S.anisotropyMapUv),x.push(S.clearcoatMapUv),x.push(S.clearcoatNormalMapUv),x.push(S.clearcoatRoughnessMapUv),x.push(S.diffuseRoughnessMapUv),x.push(S.iridescenceMapUv),x.push(S.iridescenceThicknessMapUv),x.push(S.sheenColorMapUv),x.push(S.sheenRoughnessMapUv),x.push(S.specularMapUv),x.push(S.specularColorMapUv),x.push(S.specularIntensityMapUv),x.push(S.transmissionMapUv),x.push(S.thicknessMapUv),x.push(S.combine),x.push(S.fogExp2),x.push(S.sizeAttenuation),x.push(S.morphTargetsCount),x.push(S.numSunLights),x.push(S.numDirLights),x.push(S.numPointLights),x.push(S.numSpotLights),x.push(S.numSpotLightMaps),x.push(S.numHemiLights),x.push(S.numRectAreaLights),x.push(S.numSunLightShadows),x.push(S.numDirLightShadows),x.push(S.numPointLightShadows),x.push(S.numSpotLightShadows),x.push(S.numSpotLightShadowsWithMaps),x.push(S.numLightProbes),x.push(S.numLightProbeGrids),x.push(S.shadowMapType),x.push(S.toneMapping),x.push(S.numClippingPlanes),x.push(S.numClipIntersection),x.push(S.depthPacking)}function p(x,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function _(x){let S=d[x.type],P;if(S){let A=Dn[S];P=Sm.clone(A.uniforms)}else P=x.uniforms;return P}function T(x,S){let P=h.get(S);return P!==void 0?++P.usedTimes:(P=new aM(n,S,x,s),c.push(P),h.set(S,P)),P}function b(x){if(--x.usedTimes===0){let S=c.indexOf(x);c[S]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function w(x){o.remove(x)}function E(){o.dispose()}return{getParameters:g,getProgramCacheKey:y,getUniforms:_,acquireProgram:T,releaseProgram:b,releaseShaderCache:w,programs:c,dispose:E}}function hM(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function uM(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function Vm(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Wm(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,g,y,m,p){let _=n[t];return _===void 0?(_={id:d.id,object:d,geometry:f,material:g,materialVariant:a(d),groupOrder:y,renderOrder:d.renderOrder,z:m,group:p},n[t]=_):(_.id=d.id,_.object=d,_.geometry=f,_.material=g,_.materialVariant=a(d),_.groupOrder=y,_.renderOrder=d.renderOrder,_.z=m,_.group=p),t++,_}function l(d,f,g,y,m,p,_){_.reversedDepth===!0&&(m=-m);let T=o(d,f,g,y,m,p);g.transmission>0?i.push(T):g.transparent===!0?s.push(T):e.push(T)}function c(d,f,g,y,m,p){let _=o(d,f,g,y,m,p);g.transmission>0?i.unshift(_):g.transparent===!0?s.unshift(_):e.unshift(_)}function h(d,f){e.length>1&&e.sort(d||uM),i.length>1&&i.sort(f||Vm),s.length>1&&s.sort(f||Vm)}function u(){for(let d=t,f=n.length;d<f;d++){let g=n[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function dM(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new Wm,n.set(i,[a])):s>=r.length?(a=new Wm,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function fM(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new L,color:new Xt};break;case"SpotLight":e={position:new L,direction:new L,color:new Xt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new Xt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new Xt,groundColor:new Xt};break;case"RectAreaLight":e={color:new Xt,position:new L,halfWidth:new L,halfHeight:new L};break}return n[t.id]=e,e}}}function pM(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new jt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new jt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new jt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var mM=0;function gM(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function xM(n){let t=new fM,e=pM(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new L);let s=new L,r=new xe,a=new xe;function o(c){let h=0,u=0,d=0;for(let U=0;U<9;U++)i.probe[U].set(0,0,0);let f=0,g=0,y=0,m=0,p=0,_=0,T=0,b=0,w=0,E=0,x=0,S=0,P=0,A=0;c.sort(gM);for(let U=0,G=c.length;U<G;U++){let k=c[U],W=k.color,Y=k.intensity,B=k.distance,nt=null;if(k.shadow&&k.shadow.map&&(k.shadow.map.texture.format===ys?nt=k.shadow.map.texture:nt=k.shadow.map.depthTexture||k.shadow.map.texture),k.isAmbientLight)h+=W.r*Y,u+=W.g*Y,d+=W.b*Y;else if(k.isLightProbe){for(let X=0;X<9;X++)i.probe[X].addScaledVector(k.sh.coefficients[X],Y);A++}else if(k.isSunLight){let X=t.get(k);if(X.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let Q=k.shadow,it=e.get(k);it.shadowIntensity=Q.intensity,it.shadowBias=Q.bias,it.shadowNormalBias=Q.normalBias,it.shadowRadius=Q.radius,it.shadowMapSize.copy(Q.mapSize).multiply(Q.getFrameExtents()),i.sunShadow[g]=it,i.sunShadowMap[g]=nt;let Et=Q.getViewportCount();for(let Wt=0;Wt<Et;Wt++)i.sunShadowMatrix[y+Wt]=Q.getMatrix(Wt),i.sunShadowCascade[y+Wt]=Q._cascadeData[Wt];y+=Et,g++}i.sun[f]=X,f++}else if(k.isDirectionalLight){let X=t.get(k);if(X.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let Q=k.shadow,it=e.get(k);it.shadowIntensity=Q.intensity,it.shadowBias=Q.bias,it.shadowNormalBias=Q.normalBias,it.shadowRadius=Q.radius,it.shadowMapSize=Q.mapSize,i.directionalShadow[m]=it,i.directionalShadowMap[m]=nt,i.directionalShadowMatrix[m]=k.shadow.matrix,w++}i.directional[m]=X,m++}else if(k.isSpotLight){let X=t.get(k);X.position.setFromMatrixPosition(k.matrixWorld),X.color.copy(W).multiplyScalar(Y),X.distance=B,X.coneCos=Math.cos(k.angle),X.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),X.decay=k.decay,i.spot[_]=X;let Q=k.shadow;if(k.map&&(i.spotLightMap[S]=k.map,S++,Q.updateMatrices(k),k.castShadow&&P++),i.spotLightMatrix[_]=Q.matrix,k.castShadow){let it=e.get(k);it.shadowIntensity=Q.intensity,it.shadowBias=Q.bias,it.shadowNormalBias=Q.normalBias,it.shadowRadius=Q.radius,it.shadowMapSize=Q.mapSize,i.spotShadow[_]=it,i.spotShadowMap[_]=nt,x++}_++}else if(k.isRectAreaLight){let X=t.get(k);X.color.copy(W).multiplyScalar(Y),X.halfWidth.set(k.width*.5,0,0),X.halfHeight.set(0,k.height*.5,0),i.rectArea[T]=X,T++}else if(k.isPointLight){let X=t.get(k);if(X.color.copy(k.color).multiplyScalar(k.intensity),X.distance=k.distance,X.decay=k.decay,k.castShadow){let Q=k.shadow,it=e.get(k);it.shadowIntensity=Q.intensity,it.shadowBias=Q.bias,it.shadowNormalBias=Q.normalBias,it.shadowRadius=Q.radius,it.shadowMapSize=Q.mapSize,it.shadowCameraNear=Q.camera.near,it.shadowCameraFar=Q.camera.far,i.pointShadow[p]=it,i.pointShadowMap[p]=nt,i.pointShadowMatrix[p]=k.shadow.matrix,E++}i.point[p]=X,p++}else if(k.isHemisphereLight){let X=t.get(k);X.skyColor.copy(k.color).multiplyScalar(Y),X.groundColor.copy(k.groundColor).multiplyScalar(Y),i.hemi[b]=X,b++}}T>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=vt.LTC_FLOAT_1,i.rectAreaLTC2=vt.LTC_FLOAT_2):(i.rectAreaLTC1=vt.LTC_HALF_1,i.rectAreaLTC2=vt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let D=i.hash;(D.sunLength!==f||D.directionalLength!==m||D.pointLength!==p||D.spotLength!==_||D.rectAreaLength!==T||D.hemiLength!==b||D.numSunShadows!==g||D.numDirectionalShadows!==w||D.numPointShadows!==E||D.numSpotShadows!==x||D.numSpotMaps!==S||D.numLightProbes!==A)&&(i.sun.length=f,i.directional.length=m,i.spot.length=_,i.rectArea.length=T,i.point.length=p,i.hemi.length=b,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+S-P,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=P,i.numLightProbes=A,D.sunLength=f,D.directionalLength=m,D.pointLength=p,D.spotLength=_,D.rectAreaLength=T,D.hemiLength=b,D.numSunShadows=g,D.numDirectionalShadows=w,D.numPointShadows=E,D.numSpotShadows=x,D.numSpotMaps=S,D.numLightProbes=A,i.version=mM++)}function l(c,h){let u=0,d=0,f=0,g=0,y=0,m=0,p=h.matrixWorldInverse;for(let _=0,T=c.length;_<T;_++){let b=c[_];if(b.isSunLight){let w=i.sun[u];w.direction.setFromMatrixPosition(b.matrixWorld),w.direction.transformDirection(p),u++}else if(b.isDirectionalLight){let w=i.directional[d];w.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(p),d++}else if(b.isSpotLight){let w=i.spot[g];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(p),w.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(p),g++}else if(b.isRectAreaLight){let w=i.rectArea[y];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(p),a.identity(),r.copy(b.matrixWorld),r.premultiply(p),a.extractRotation(r),w.halfWidth.set(b.width*.5,0,0),w.halfHeight.set(0,b.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),y++}else if(b.isPointLight){let w=i.point[f];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(p),f++}else if(b.isHemisphereLight){let w=i.hemi[m];w.direction.setFromMatrixPosition(b.matrixWorld),w.direction.transformDirection(p),m++}}}return{setup:o,setupView:l,state:i}}function Xm(n){let t=new xM(n),e=[],i=[],s=[];function r(u){h.camera=u,e.length=0,i.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){i.push(u)}function l(){t.setup(e),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function yM(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Xm(n),t.set(s,[o])):r>=a.length?(o=new Xm(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var _M=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,vM=`uniform sampler2D shadow_pass;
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
}`,bM=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],MM=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],Ym=new xe,Wa=new L,Qu=new L;function SM(n,t,e){let i=new ds,s=new jt,r=new jt,a=new Ce,o=new bl,l=new Ml,c={},h=e.maxTextureSize,u={[xs]:qe,[qe]:xs,[Qe]:Qe},d=new Ln({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new jt},radius:{value:4}},vertexShader:_M,fragmentShader:vM}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new Ne;g.setAttribute("position",new Yi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Mt(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Da;let p=this.type;this.render=function(E,x,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;this.type===Bp&&(Vt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Da);let P=n.getRenderTarget(),A=n.getActiveCubeFace(),D=n.getActiveMipmapLevel(),U=n.state;U.setBlending(Bs),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let G=p!==this.type;G&&x.traverse(function(k){k.material&&(Array.isArray(k.material)?k.material.forEach(W=>W.needsUpdate=!0):k.material.needsUpdate=!0)});for(let k=0,W=E.length;k<W;k++){let Y=E[k],B=Y.shadow;if(B===void 0){Vt("WebGLShadowMap:",Y,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let nt=B.getFrameExtents();s.multiply(nt),r.copy(B.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/nt.x),s.x=r.x*nt.x,B.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/nt.y),s.y=r.y*nt.y,B.mapSize.y=r.y));let X=n.state.buffers.depth.getReversed();if(B.camera._reversedDepth=X,B.map===null||G===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===Cr){if(Y.isPointLight){Vt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new qi(s.x,s.y,{format:ys,type:yn,minFilter:Ai,magFilter:Ai,generateMipmaps:!1}),B.map.texture.name=Y.name+".shadowMap",B.map.depthTexture=new Zn(s.x,s.y,xn),B.map.depthTexture.name=Y.name+".shadowMapDepth",B.map.depthTexture.format=qn,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=ai,B.map.depthTexture.magFilter=ai}else Y.isPointLight?(B.map=new Ya(s.x),B.map.depthTexture=new Ea(s.x,gn)):(B.map=new qi(s.x,s.y),B.map.depthTexture=new Zn(s.x,s.y,gn)),B.map.depthTexture.name=Y.name+".shadowMap",B.map.depthTexture.format=qn,this.type===Da?(B.map.depthTexture.compareFunction=X?zu:Ou,B.map.depthTexture.minFilter=Ai,B.map.depthTexture.magFilter=Ai):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=ai,B.map.depthTexture.magFilter=ai);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y)&&B.map.setSize(s.x,s.y);let Q=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();Y.isPointLight!==!0&&B.updateMatrices(Y,S);let it=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:S.layers;for(let Et=0;Et<Q;Et++){let Wt=B.getCamera(Et);if(Y.isPointLight){let $=B.camera,gt=B.matrix,Tt=Y.distance||$.far;Tt!==$.far&&($.far=Tt,$.updateProjectionMatrix()),Wa.setFromMatrixPosition(Y.matrixWorld),$.position.copy(Wa),Qu.copy($.position),Qu.add(bM[Et]),$.up.copy(MM[Et]),$.lookAt(Qu),$.updateMatrixWorld(),gt.makeTranslation(-Wa.x,-Wa.y,-Wa.z),Ym.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),B._frustum.setFromProjectionMatrix(Ym,$.coordinateSystem,$.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)n.setRenderTarget(B.map,Et),n.clear();else{Et===0&&(n.setRenderTarget(B.map),n.clear());let $=B.getViewport(Et);a.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),U.viewport(a)}i=B.getFrustum(Et),b(x,S,Wt,Y,it,this.type)}B.isPointLightShadow!==!0&&this.type===Cr&&_(B,S),B.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(P,A,D)};function _(E,x){let S=t.update(y);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null?E.mapPass=new qi(s.x,s.y,{format:ys,type:yn}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),d.uniforms.shadow_pass.value=E.map.depthTexture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(x,null,S,d,y,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(x,null,S,f,y,null)}function T(E,x,S,P){let A=null,D=S.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(D!==void 0)A=D;else if(A=S.isPointLight===!0?l:o,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let U=A.uuid,G=x.uuid,k=c[U];k===void 0&&(k={},c[U]=k);let W=k[G];W===void 0&&(W=A.clone(),k[G]=W,x.addEventListener("dispose",w)),A=W}if(A.visible=x.visible,A.wireframe=x.wireframe,P===Cr?A.side=x.shadowSide!==null?x.shadowSide:x.side:A.side=x.shadowSide!==null?x.shadowSide:u[x.side],A.alphaMap=x.alphaMap,A.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,A.map=x.map,A.clipShadows=x.clipShadows,A.clippingPlanes=x.clippingPlanes,A.clipIntersection=x.clipIntersection,A.displacementMap=x.displacementMap,A.displacementScale=x.displacementScale,A.displacementBias=x.displacementBias,A.wireframeLinewidth=x.wireframeLinewidth,A.linewidth=x.linewidth,S.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let U=n.properties.get(A);U.light=S}return A}function b(E,x,S,P,A,D){if(E.visible===!1)return;if(E.layers.test(A)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&D===Cr)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,E.matrixWorld);let k=t.update(E),W=E.material;if(Array.isArray(W)){let Y=k.groups;for(let B=0,nt=Y.length;B<nt;B++){let X=Y[B],Q=W[X.materialIndex];if(Q&&Q.visible){let it=T(E,Q,P,D);E.onBeforeShadow(n,E,x,S,k,it,X),n.renderBufferDirect(S,null,k,it,E,X),E.onAfterShadow(n,E,x,S,k,it,X)}}}else if(W.visible){let Y=T(E,W,P,D);E.onBeforeShadow(n,E,x,S,k,Y,null),n.renderBufferDirect(S,null,k,Y,E,null),E.onAfterShadow(n,E,x,S,k,Y,null)}}let G=E.children;for(let k=0,W=G.length;k<W;k++)b(G[k],x,S,P,A,D)}function w(E){E.target.removeEventListener("dispose",w);for(let S in c){let P=c[S],A=E.target.uuid;A in P&&(P[A].dispose(),delete P[A])}}}function TM(n,t){function e(){let C=!1,j=new Ce,q=null,ut=new Ce(0,0,0,0);return{setMask:function(ot){q!==ot&&!C&&(n.colorMask(ot,ot,ot,ot),q=ot)},setLocked:function(ot){C=ot},setClear:function(ot,ct,Dt,Qt,at){at===!0&&(ot*=Qt,ct*=Qt,Dt*=Qt),j.set(ot,ct,Dt,Qt),ut.equals(j)===!1&&(n.clearColor(ot,ct,Dt,Qt),ut.copy(j))},reset:function(){C=!1,q=null,ut.set(-1,0,0,0)}}}function i(){let C=!1,j=!1,q=null,ut=null,ot=null;return{setReversed:function(ct){if(j!==ct){let Dt=t.get("EXT_clip_control");ct?Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.ZERO_TO_ONE_EXT):Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.NEGATIVE_ONE_TO_ONE_EXT),j=ct;let Qt=ot;ot=null,this.setClear(Qt)}},getReversed:function(){return j},setTest:function(ct){ct?xt(n.DEPTH_TEST):qt(n.DEPTH_TEST)},setMask:function(ct){q!==ct&&!C&&(n.depthMask(ct),q=ct)},setFunc:function(ct){if(j&&(ct=vm[ct]),ut!==ct){switch(ct){case il:n.depthFunc(n.NEVER);break;case nl:n.depthFunc(n.ALWAYS);break;case sl:n.depthFunc(n.LESS);break;case vr:n.depthFunc(n.LEQUAL);break;case rl:n.depthFunc(n.EQUAL);break;case al:n.depthFunc(n.GEQUAL);break;case ol:n.depthFunc(n.GREATER);break;case ll:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ut=ct}},setLocked:function(ct){C=ct},setClear:function(ct){ot!==ct&&(ot=ct,j&&(ct=1-ct),n.clearDepth(ct))},reset:function(){C=!1,q=null,ut=null,ot=null,j=!1}}}function s(){let C=!1,j=null,q=null,ut=null,ot=null,ct=null,Dt=null,Qt=null,at=null;return{setTest:function(Ft){C||(Ft?xt(n.STENCIL_TEST):qt(n.STENCIL_TEST))},setMask:function(Ft){j!==Ft&&!C&&(n.stencilMask(Ft),j=Ft)},setFunc:function(Ft,Kt,_t){(q!==Ft||ut!==Kt||ot!==_t)&&(n.stencilFunc(Ft,Kt,_t),q=Ft,ut=Kt,ot=_t)},setOp:function(Ft,Kt,_t){(ct!==Ft||Dt!==Kt||Qt!==_t)&&(n.stencilOp(Ft,Kt,_t),ct=Ft,Dt=Kt,Qt=_t)},setLocked:function(Ft){C=Ft},setClear:function(Ft){at!==Ft&&(n.clearStencil(Ft),at=Ft)},reset:function(){C=!1,j=null,q=null,ut=null,ot=null,ct=null,Dt=null,Qt=null,at=null}}}let r=new e,a=new i,o=new s,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,g=[],y=null,m=!1,p=null,_=null,T=null,b=null,w=null,E=null,x=null,S=new Xt(0,0,0),P=0,A=!1,D=null,U=null,G=null,k=null,W=null,Y=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,nt=0,X=n.getParameter(n.VERSION);X.indexOf("WebGL")!==-1?(nt=parseFloat(/^WebGL (\d)/.exec(X)[1]),B=nt>=1):X.indexOf("OpenGL ES")!==-1&&(nt=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),B=nt>=2);let Q=null,it={},Et=n.getParameter(n.SCISSOR_BOX),Wt=n.getParameter(n.VIEWPORT),$=new Ce().fromArray(Et),gt=new Ce().fromArray(Wt);function Tt(C,j,q,ut){let ot=new Uint8Array(4),ct=n.createTexture();n.bindTexture(C,ct),n.texParameteri(C,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(C,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Dt=0;Dt<q;Dt++)C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY?n.texImage3D(j,0,n.RGBA,1,1,ut,0,n.RGBA,n.UNSIGNED_BYTE,ot):n.texImage2D(j+Dt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ot);return ct}let Ot={};Ot[n.TEXTURE_2D]=Tt(n.TEXTURE_2D,n.TEXTURE_2D,1),Ot[n.TEXTURE_CUBE_MAP]=Tt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ot[n.TEXTURE_2D_ARRAY]=Tt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ot[n.TEXTURE_3D]=Tt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),xt(n.DEPTH_TEST),a.setFunc(vr),ci(!1),ge(gu),xt(n.CULL_FACE),je(Bs);function xt(C){h[C]!==!0&&(n.enable(C),h[C]=!0)}function qt(C){h[C]!==!1&&(n.disable(C),h[C]=!1)}function we(C,j){return d[C]!==j?(n.bindFramebuffer(C,j),d[C]=j,C===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=j),C===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=j),!0):!1}function Bt(C,j){let q=g,ut=!1;if(C){q=f.get(j),q===void 0&&(q=[],f.set(j,q));let ot=C.textures;if(q.length!==ot.length||q[0]!==n.COLOR_ATTACHMENT0){for(let ct=0,Dt=ot.length;ct<Dt;ct++)q[ct]=n.COLOR_ATTACHMENT0+ct;q.length=ot.length,ut=!0}}else q[0]!==n.BACK&&(q[0]=n.BACK,ut=!0);ut&&n.drawBuffers(q)}function ue(C){return y!==C?(n.useProgram(C),y=C,!0):!1}let le={[Hs]:n.FUNC_ADD,[Gp]:n.FUNC_SUBTRACT,[Vp]:n.FUNC_REVERSE_SUBTRACT};le[Wp]=n.MIN,le[Xp]=n.MAX;let ie={[Yp]:n.ZERO,[qp]:n.ONE,[$p]:n.SRC_COLOR,[vu]:n.SRC_ALPHA,[tm]:n.SRC_ALPHA_SATURATE,[Kp]:n.DST_COLOR,[Jp]:n.DST_ALPHA,[Zp]:n.ONE_MINUS_SRC_COLOR,[bu]:n.ONE_MINUS_SRC_ALPHA,[Qp]:n.ONE_MINUS_DST_COLOR,[jp]:n.ONE_MINUS_DST_ALPHA,[em]:n.CONSTANT_COLOR,[im]:n.ONE_MINUS_CONSTANT_COLOR,[nm]:n.CONSTANT_ALPHA,[sm]:n.ONE_MINUS_CONSTANT_ALPHA};function je(C,j,q,ut,ot,ct,Dt,Qt,at,Ft){if(C===Bs){m===!0&&(qt(n.BLEND),m=!1);return}if(m===!1&&(xt(n.BLEND),m=!0),C!==Hp){if(C!==p||Ft!==A){if((_!==Hs||w!==Hs)&&(n.blendEquation(n.FUNC_ADD),_=Hs,w=Hs),Ft)switch(C){case kr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case xu:n.blendFunc(n.ONE,n.ONE);break;case yu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case _u:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Yt("WebGLState: Invalid blending: ",C);break}else switch(C){case kr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case xu:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case yu:Yt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case _u:Yt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Yt("WebGLState: Invalid blending: ",C);break}T=null,b=null,E=null,x=null,S.set(0,0,0),P=0,p=C,A=Ft}return}ot=ot||j,ct=ct||q,Dt=Dt||ut,(j!==_||ot!==w)&&(n.blendEquationSeparate(le[j],le[ot]),_=j,w=ot),(q!==T||ut!==b||ct!==E||Dt!==x)&&(n.blendFuncSeparate(ie[q],ie[ut],ie[ct],ie[Dt]),T=q,b=ut,E=ct,x=Dt),(Qt.equals(S)===!1||at!==P)&&(n.blendColor(Qt.r,Qt.g,Qt.b,at),S.copy(Qt),P=at),p=C,A=!1}function Fe(C,j){C.side===Qe?qt(n.CULL_FACE):xt(n.CULL_FACE);let q=C.side===qe;j&&(q=!q),ci(q),C.blending===kr&&C.transparent===!1?je(Bs):je(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),a.setFunc(C.depthFunc),a.setTest(C.depthTest),a.setMask(C.depthWrite),r.setMask(C.colorWrite);let ut=C.stencilWrite;o.setTest(ut),ut&&(o.setMask(C.stencilWriteMask),o.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),o.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),Ge(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?xt(n.SAMPLE_ALPHA_TO_COVERAGE):qt(n.SAMPLE_ALPHA_TO_COVERAGE)}function ci(C){D!==C&&(C?n.frontFace(n.CW):n.frontFace(n.CCW),D=C)}function ge(C){C!==zp?(xt(n.CULL_FACE),C!==U&&(C===gu?n.cullFace(n.BACK):C===Fp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):qt(n.CULL_FACE),U=C}function Vi(C){C!==G&&(B&&n.lineWidth(C),G=C)}function Ge(C,j,q){C?(xt(n.POLYGON_OFFSET_FILL),(k!==j||W!==q)&&(k=j,W=q,a.getReversed()&&(j=-j,q=-q),n.polygonOffset(j,q))):qt(n.POLYGON_OFFSET_FILL)}function Ni(C){C?xt(n.SCISSOR_TEST):qt(n.SCISSOR_TEST)}function Ui(C){C===void 0&&(C=n.TEXTURE0+Y-1),Q!==C&&(n.activeTexture(C),Q=C)}function Ti(C,j,q){q===void 0&&(Q===null?q=n.TEXTURE0+Y-1:q=Q);let ut=it[q];ut===void 0&&(ut={type:void 0,texture:void 0},it[q]=ut),(ut.type!==C||ut.texture!==j)&&(Q!==q&&(n.activeTexture(q),Q=q),n.bindTexture(C,j||Ot[C]),ut.type=C,ut.texture=j)}function N(){let C=it[Q];C!==void 0&&C.type!==void 0&&(n.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function nn(){try{n.compressedTexImage2D(...arguments)}catch(C){Yt("WebGLState:",C)}}function Re(){try{n.compressedTexImage3D(...arguments)}catch(C){Yt("WebGLState:",C)}}function Ae(){try{n.texSubImage2D(...arguments)}catch(C){Yt("WebGLState:",C)}}function yt(){try{n.texSubImage3D(...arguments)}catch(C){Yt("WebGLState:",C)}}function Ke(){try{n.compressedTexSubImage2D(...arguments)}catch(C){Yt("WebGLState:",C)}}function Gt(){try{n.compressedTexSubImage3D(...arguments)}catch(C){Yt("WebGLState:",C)}}function Zt(){try{n.texStorage2D(...arguments)}catch(C){Yt("WebGLState:",C)}}function R(){try{n.texStorage3D(...arguments)}catch(C){Yt("WebGLState:",C)}}function v(){try{n.texImage2D(...arguments)}catch(C){Yt("WebGLState:",C)}}function z(){try{n.texImage3D(...arguments)}catch(C){Yt("WebGLState:",C)}}function rt(C){return u[C]!==void 0?u[C]:n.getParameter(C)}function K(C,j){u[C]!==j&&(n.pixelStorei(C,j),u[C]=j)}function lt(C){$.equals(C)===!1&&(n.scissor(C.x,C.y,C.z,C.w),$.copy(C))}function ft(C){gt.equals(C)===!1&&(n.viewport(C.x,C.y,C.z,C.w),gt.copy(C))}function Z(C,j){let q=c.get(j);q===void 0&&(q=new WeakMap,c.set(j,q));let ut=q.get(C);ut===void 0&&(ut=n.getUniformBlockIndex(j,C.name),n.uniformBlockBinding(j,ut,ut),q.set(C,ut))}function J(C,j,q){let ot=c.get(j).get(C);l[ot]!==q&&(n.bindBufferBase(n.UNIFORM_BUFFER,ot,q),l[ot]=q)}function ht(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},u={},Q=null,it={},d={},l={},f=new WeakMap,g=[],y=null,m=!1,p=null,_=null,T=null,b=null,w=null,E=null,x=null,S=new Xt(0,0,0),P=0,A=!1,D=null,U=null,G=null,k=null,W=null,$.set(0,0,n.canvas.width,n.canvas.height),gt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:xt,disable:qt,bindFramebuffer:we,drawBuffers:Bt,useProgram:ue,setBlending:je,setMaterial:Fe,setFlipSided:ci,setCullFace:ge,setLineWidth:Vi,setPolygonOffset:Ge,setScissorTest:Ni,activeTexture:Ui,bindTexture:Ti,unbindTexture:N,compressedTexImage2D:nn,compressedTexImage3D:Re,texImage2D:v,texImage3D:z,pixelStorei:K,getParameter:rt,updateUBOMapping:Z,uniformBlockBinding:J,texStorage2D:Zt,texStorage3D:R,texSubImage2D:Ae,texSubImage3D:yt,compressedTexSubImage2D:Ke,compressedTexSubImage3D:Gt,scissor:lt,viewport:ft,reset:ht}}function EM(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new jt,h=new WeakMap,u=new Set,d,f=new WeakMap,g=new Set,y=new FinalizationRegistry(R=>g.delete(R)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(R,v){return m?new OffscreenCanvas(R,v):ma("canvas")}function _(R,v,z){let rt=1,K=Zt(R);if((K.width>z||K.height>z)&&(rt=z/Math.max(K.width,K.height)),rt<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let lt=Math.floor(rt*K.width),ft=Math.floor(rt*K.height);d===void 0&&(d=p(lt,ft));let Z=v?p(lt,ft):d;return Z.width=lt,Z.height=ft,Z.getContext("2d").drawImage(R,0,0,lt,ft),Vt("WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+lt+"x"+ft+")."),Z}else return"data"in R&&Vt("WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),R;return R}function T(R){return R.generateMipmaps}function b(R){n.generateMipmap(R)}function w(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function E(R,v,z,rt,K,lt=!1){if(R!==null){if(n[R]!==void 0)return n[R];Vt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let ft;rt&&(ft=t.get("EXT_texture_norm16"),ft||Vt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=v;if(v===n.RED&&(z===n.FLOAT&&(Z=n.R32F),z===n.HALF_FLOAT&&(Z=n.R16F),z===n.UNSIGNED_BYTE&&(Z=n.R8),z===n.UNSIGNED_SHORT&&ft&&(Z=ft.R16_EXT),z===n.SHORT&&ft&&(Z=ft.R16_SNORM_EXT)),v===n.RED_INTEGER&&(z===n.UNSIGNED_BYTE&&(Z=n.R8UI),z===n.UNSIGNED_SHORT&&(Z=n.R16UI),z===n.UNSIGNED_INT&&(Z=n.R32UI),z===n.BYTE&&(Z=n.R8I),z===n.SHORT&&(Z=n.R16I),z===n.INT&&(Z=n.R32I)),v===n.RG&&(z===n.FLOAT&&(Z=n.RG32F),z===n.HALF_FLOAT&&(Z=n.RG16F),z===n.UNSIGNED_BYTE&&(Z=n.RG8),z===n.UNSIGNED_SHORT&&ft&&(Z=ft.RG16_EXT),z===n.SHORT&&ft&&(Z=ft.RG16_SNORM_EXT)),v===n.RG_INTEGER&&(z===n.UNSIGNED_BYTE&&(Z=n.RG8UI),z===n.UNSIGNED_SHORT&&(Z=n.RG16UI),z===n.UNSIGNED_INT&&(Z=n.RG32UI),z===n.BYTE&&(Z=n.RG8I),z===n.SHORT&&(Z=n.RG16I),z===n.INT&&(Z=n.RG32I)),v===n.RGB_INTEGER&&(z===n.UNSIGNED_BYTE&&(Z=n.RGB8UI),z===n.UNSIGNED_SHORT&&(Z=n.RGB16UI),z===n.UNSIGNED_INT&&(Z=n.RGB32UI),z===n.BYTE&&(Z=n.RGB8I),z===n.SHORT&&(Z=n.RGB16I),z===n.INT&&(Z=n.RGB32I)),v===n.RGBA_INTEGER&&(z===n.UNSIGNED_BYTE&&(Z=n.RGBA8UI),z===n.UNSIGNED_SHORT&&(Z=n.RGBA16UI),z===n.UNSIGNED_INT&&(Z=n.RGBA32UI),z===n.BYTE&&(Z=n.RGBA8I),z===n.SHORT&&(Z=n.RGBA16I),z===n.INT&&(Z=n.RGBA32I)),v===n.RGB&&(z===n.UNSIGNED_SHORT&&ft&&(Z=ft.RGB16_EXT),z===n.SHORT&&ft&&(Z=ft.RGB16_SNORM_EXT),z===n.UNSIGNED_INT_5_9_9_9_REV&&(Z=n.RGB9_E5),z===n.UNSIGNED_INT_10F_11F_11F_REV&&(Z=n.R11F_G11F_B10F)),v===n.RGBA){let J=lt?pa:ae.getTransfer(K);z===n.FLOAT&&(Z=n.RGBA32F),z===n.HALF_FLOAT&&(Z=n.RGBA16F),z===n.UNSIGNED_BYTE&&(Z=J===pe?n.SRGB8_ALPHA8:n.RGBA8),z===n.UNSIGNED_SHORT&&ft&&(Z=ft.RGBA16_EXT),z===n.SHORT&&ft&&(Z=ft.RGBA16_SNORM_EXT),z===n.UNSIGNED_SHORT_4_4_4_4&&(Z=n.RGBA4),z===n.UNSIGNED_SHORT_5_5_5_1&&(Z=n.RGB5_A1)}return(Z===n.R16F||Z===n.R32F||Z===n.RG16F||Z===n.RG32F||Z===n.RGBA16F||Z===n.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function x(R,v){let z;return R?v===null||v===gn||v===Vs?z=n.DEPTH24_STENCIL8:v===xn?z=n.DEPTH32F_STENCIL8:v===Pr&&(z=n.DEPTH24_STENCIL8,Vt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===gn||v===Vs?z=n.DEPTH_COMPONENT24:v===xn?z=n.DEPTH_COMPONENT32F:v===Pr&&(z=n.DEPTH_COMPONENT16),z}function S(R,v){return T(R)===!0||R.isFramebufferTexture&&R.minFilter!==ai&&R.minFilter!==Ai?Math.log2(Math.max(v.width,v.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?v.mipmaps.length:1}function P(R){let v=new WeakRef(R);i.get(R).__ref=v,g.add(v),y.register(R,v,v)}function A(R){let v=i.get(R).__ref;v!==void 0&&(g.delete(v),y.unregister(v))}function D(R){G(R.target)}function U(R){k(R.target)}function G(R){R.removeEventListener("dispose",D),A(R),Y(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&u.delete(R)}function k(R){R.removeEventListener("dispose",U),A(R),nt(R)}function W(){for(let R of g){let v=R.deref();v!==void 0&&(v.isRenderTarget===!0?k(v):G(v))}g.clear(),u.clear()}function Y(R){let v=i.get(R);if(v.__webglInit===void 0)return;let z=R.source,rt=f.get(z);if(rt){let K=rt[v.__cacheKey];K.usedTimes--,K.usedTimes===0&&B(R),Object.keys(rt).length===0&&f.delete(z)}i.remove(R)}function B(R){let v=i.get(R);n.deleteTexture(v.__webglTexture);let z=R.source,rt=f.get(z);delete rt[v.__cacheKey],a.memory.textures--}function nt(R){let v=i.get(R);v.__depthDisposeCallback&&v.__depthDisposeCallback();let z=R.depthTexture;if(z&&z.renderTarget===R&&G(z),R.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(v.__webglFramebuffer[K]))for(let lt=0;lt<v.__webglFramebuffer[K].length;lt++)n.deleteFramebuffer(v.__webglFramebuffer[K][lt]);else n.deleteFramebuffer(v.__webglFramebuffer[K]);v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer[K])}else{if(Array.isArray(v.__webglFramebuffer))for(let K=0;K<v.__webglFramebuffer.length;K++)n.deleteFramebuffer(v.__webglFramebuffer[K]);else n.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&n.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let K=0;K<v.__webglColorRenderbuffer.length;K++)v.__webglColorRenderbuffer[K]&&n.deleteRenderbuffer(v.__webglColorRenderbuffer[K]);v.__webglDepthRenderbuffer&&n.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let rt=R.textures;for(let K=0,lt=rt.length;K<lt;K++){let ft=i.get(rt[K]);ft.__webglTexture&&(n.deleteTexture(ft.__webglTexture),a.memory.textures--),i.remove(rt[K])}i.remove(R)}let X=0;function Q(){X=0}function it(){return X}function Et(R){X=R}function Wt(){let R=X;return R>=s.maxTextures&&Vt("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,R}function $(R){let v=[];return v.push(R.wrapS),v.push(R.wrapT),v.push(R.wrapR||0),v.push(R.magFilter),v.push(R.minFilter),v.push(R.anisotropy),v.push(R.internalFormat),v.push(R.format),v.push(R.type),v.push(R.generateMipmaps),v.push(R.mipmapsAutoUpdate),v.push(R.premultiplyAlpha),v.push(R.flipY),v.push(R.unpackAlignment),v.push(R.colorSpace),v.join()}function gt(R,v){let z=i.get(R);if(R.isVideoTexture&&Ke(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&z.__version!==R.version){let rt=R.image;if(rt===null)Vt("WebGLRenderer: Texture marked for update but no image data found.");else if(rt.complete===!1)Vt("WebGLRenderer: Texture marked for update but image is incomplete");else{Fe(z,R,v);return}}else R.isExternalTexture&&(z.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,z.__webglTexture,n.TEXTURE0+v)}function Tt(R,v){let z=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&z.__version!==R.version){Fe(z,R,v);return}else R.isExternalTexture&&(z.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,z.__webglTexture,n.TEXTURE0+v)}function Ot(R,v){let z=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&z.__version!==R.version){Fe(z,R,v);return}e.bindTexture(n.TEXTURE_3D,z.__webglTexture,n.TEXTURE0+v)}function xt(R,v){let z=i.get(R);if(R.version>0&&z.__version!==R.version){ci(z,R,v);return}e.bindTexture(n.TEXTURE_CUBE_MAP,z.__webglTexture,n.TEXTURE0+v)}let qt={[br]:n.REPEAT,[wn]:n.CLAMP_TO_EDGE,[cl]:n.MIRRORED_REPEAT},we={[ai]:n.NEAREST,[om]:n.NEAREST_MIPMAP_NEAREST,[Na]:n.NEAREST_MIPMAP_LINEAR,[Ai]:n.LINEAR,[Fl]:n.LINEAR_MIPMAP_NEAREST,[Jn]:n.LINEAR_MIPMAP_LINEAR},Bt={[um]:n.NEVER,[Fu]:n.ALWAYS,[dm]:n.LESS,[Ou]:n.LEQUAL,[fm]:n.EQUAL,[zu]:n.GEQUAL,[pm]:n.GREATER,[mm]:n.NOTEQUAL};function ue(R,v){if(v.type===xn&&t.has("OES_texture_float_linear")===!1&&(v.magFilter===Ai||v.magFilter===Fl||v.magFilter===Na||v.magFilter===Jn||v.minFilter===Ai||v.minFilter===Fl||v.minFilter===Na||v.minFilter===Jn)&&Vt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(R,n.TEXTURE_WRAP_S,qt[v.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,qt[v.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,qt[v.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,we[v.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,we[v.minFilter]),v.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,Bt[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===ai||v.minFilter!==Na&&v.minFilter!==Jn||v.type===xn&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||i.get(v).__currentAnisotropy){let z=t.get("EXT_texture_filter_anisotropic");n.texParameterf(R,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy}}}function le(R,v){let z=!1;R.__webglInit===void 0&&(R.__webglInit=!0,v.addEventListener("dispose",D),P(v));let rt=v.source,K=f.get(rt);K===void 0&&(K={},f.set(rt,K));let lt=$(v);if(lt!==R.__cacheKey){K[lt]===void 0&&(K[lt]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,z=!0),K[lt].usedTimes++;let ft=K[R.__cacheKey];ft!==void 0&&(K[R.__cacheKey].usedTimes--,ft.usedTimes===0&&B(v)),R.__cacheKey=lt,R.__webglTexture=K[lt].texture}return z}function ie(R,v,z){return Math.floor(Math.floor(R/z)/v)}function je(R,v,z,rt){let lt=R.updateRanges;if(lt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,v.width,v.height,z,rt,v.data);else{lt.sort((C,j)=>C.start-j.start);let ft=0;for(let C=1;C<lt.length;C++){let j=lt[ft],q=lt[C],ut=j.start+j.count,ot=ie(q.start,v.width,4),ct=ie(j.start,v.width,4);q.start<=ut+1&&ot===ct&&ie(q.start+q.count-1,v.width,4)===ot?j.count=Math.max(j.count,q.start+q.count-j.start):(++ft,lt[ft]=q)}lt.length=ft+1;let Z=e.getParameter(n.UNPACK_ROW_LENGTH),J=e.getParameter(n.UNPACK_SKIP_PIXELS),ht=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,v.width);for(let C=0,j=lt.length;C<j;C++){let q=lt[C],ut=Math.floor(q.start/4),ot=Math.ceil(q.count/4),ct=ut%v.width,Dt=Math.floor(ut/v.width),Qt=ot,at=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,ct),e.pixelStorei(n.UNPACK_SKIP_ROWS,Dt),e.texSubImage2D(n.TEXTURE_2D,0,ct,Dt,Qt,at,z,rt,v.data)}R.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,Z),e.pixelStorei(n.UNPACK_SKIP_PIXELS,J),e.pixelStorei(n.UNPACK_SKIP_ROWS,ht)}}function Fe(R,v,z){let rt=n.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(rt=n.TEXTURE_2D_ARRAY),v.isData3DTexture&&(rt=n.TEXTURE_3D);let K=le(R,v),lt=v.source;e.bindTexture(rt,R.__webglTexture,n.TEXTURE0+z);let ft=i.get(lt);if(lt.version!==ft.__version||K===!0){if(e.activeTexture(n.TEXTURE0+z),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let at=ae.getPrimaries(ae.workingColorSpace),Ft=v.colorSpace===Kn?null:ae.getPrimaries(v.colorSpace),Kt=v.colorSpace===Kn||at===Ft?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Kt)}e.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment);let J=_(v.image,!1,s.maxTextureSize);J=Gt(v,J);let ht=r.convert(v.format,v.colorSpace),C=r.convert(v.type),j=E(v.internalFormat,ht,C,v.normalized,v.colorSpace,v.isVideoTexture);ue(rt,v);let q,ut=v.mipmaps,ot=v.isVideoTexture!==!0,ct=ft.__version===void 0||K===!0,Dt=lt.dataReady,Qt=S(v,J);if(v.isDepthTexture)j=x(v.format===jn,v.type),ct&&(ot?e.texStorage2D(n.TEXTURE_2D,1,j,J.width,J.height):e.texImage2D(n.TEXTURE_2D,0,j,J.width,J.height,0,ht,C,null));else if(v.isDataTexture)if(ut.length>0){ot&&ct&&e.texStorage2D(n.TEXTURE_2D,Qt,j,ut[0].width,ut[0].height);for(let at=0,Ft=ut.length;at<Ft;at++)q=ut[at],ot?Dt&&e.texSubImage2D(n.TEXTURE_2D,at,0,0,q.width,q.height,ht,C,q.data):e.texImage2D(n.TEXTURE_2D,at,j,q.width,q.height,0,ht,C,q.data);v.generateMipmaps=!1}else ot?(ct&&e.texStorage2D(n.TEXTURE_2D,Qt,j,J.width,J.height),Dt&&je(v,J,ht,C)):e.texImage2D(n.TEXTURE_2D,0,j,J.width,J.height,0,ht,C,J.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){ot&&ct&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Qt,j,ut[0].width,ut[0].height,J.depth);for(let at=0,Ft=ut.length;at<Ft;at++)if(q=ut[at],v.format!==_n)if(ht!==null)if(ot){if(Dt)if(v.layerUpdates.size>0){let Kt=Yu(q.width,q.height,v.format,v.type);for(let _t of v.layerUpdates){let me=q.data.subarray(_t*Kt/q.data.BYTES_PER_ELEMENT,(_t+1)*Kt/q.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,at,0,0,_t,q.width,q.height,1,ht,me)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,at,0,0,0,q.width,q.height,J.depth,ht,q.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,at,j,q.width,q.height,J.depth,0,q.data,0,0);else Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ot?Dt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,at,0,0,0,q.width,q.height,J.depth,ht,C,q.data):e.texImage3D(n.TEXTURE_2D_ARRAY,at,j,q.width,q.height,J.depth,0,ht,C,q.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{ot&&ct&&e.texStorage2D(n.TEXTURE_2D,Qt,j,ut[0].width,ut[0].height);for(let at=0,Ft=ut.length;at<Ft;at++)q=ut[at],v.format!==_n?ht!==null?ot?Dt&&e.compressedTexSubImage2D(n.TEXTURE_2D,at,0,0,q.width,q.height,ht,q.data):e.compressedTexImage2D(n.TEXTURE_2D,at,j,q.width,q.height,0,q.data):Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ot?Dt&&e.texSubImage2D(n.TEXTURE_2D,at,0,0,q.width,q.height,ht,C,q.data):e.texImage2D(n.TEXTURE_2D,at,j,q.width,q.height,0,ht,C,q.data)}else if(v.isDataArrayTexture)if(ot){if(ct&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Qt,j,J.width,J.height,J.depth),Dt)if(v.layerUpdates.size>0){let at=Yu(J.width,J.height,v.format,v.type);for(let Ft of v.layerUpdates){let Kt=J.data.subarray(Ft*at/J.data.BYTES_PER_ELEMENT,(Ft+1)*at/J.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ft,J.width,J.height,1,ht,C,Kt)}v.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,ht,C,J.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,j,J.width,J.height,J.depth,0,ht,C,J.data);else if(v.isData3DTexture)ot?(ct&&e.texStorage3D(n.TEXTURE_3D,Qt,j,J.width,J.height,J.depth),Dt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,ht,C,J.data)):e.texImage3D(n.TEXTURE_3D,0,j,J.width,J.height,J.depth,0,ht,C,J.data);else if(v.isFramebufferTexture){if(ct)if(ot)e.texStorage2D(n.TEXTURE_2D,Qt,j,J.width,J.height);else{let at=J.width,Ft=J.height;for(let Kt=0;Kt<Qt;Kt++)e.texImage2D(n.TEXTURE_2D,Kt,j,at,Ft,0,ht,C,null),at>>=1,Ft>>=1}}else if(v.isHTMLTexture){if("texElementImage2D"in n){let at=n.canvas;if(at.hasAttribute("layoutsubtree")||at.setAttribute("layoutsubtree","true"),J.parentNode!==at){at.appendChild(J),u.add(v),at.onpaint=Ft=>{let Kt=Ft.changedElements;for(let _t of u)Kt.includes(_t.image)&&(_t.needsUpdate=!0)},at.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,J);else{let Kt=n.RGBA,_t=n.RGBA,me=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Kt,_t,me,J)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ut.length>0){if(ot&&ct){let at=Zt(ut[0]);e.texStorage2D(n.TEXTURE_2D,Qt,j,at.width,at.height)}for(let at=0,Ft=ut.length;at<Ft;at++)q=ut[at],ot?Dt&&e.texSubImage2D(n.TEXTURE_2D,at,0,0,ht,C,q):e.texImage2D(n.TEXTURE_2D,at,j,ht,C,q);v.generateMipmaps=!1}else if(ot){if(ct){let at=Zt(J);e.texStorage2D(n.TEXTURE_2D,Qt,j,at.width,at.height)}Dt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,ht,C,J)}else e.texImage2D(n.TEXTURE_2D,0,j,ht,C,J);T(v)&&v.mipmapsAutoUpdate===!0&&b(rt),ft.__version=lt.version,v.onUpdate&&v.onUpdate(v)}R.__version=v.version}function ci(R,v,z){if(v.image.length!==6)return;let rt=le(R,v),K=v.source;e.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+z);let lt=i.get(K);if(K.version!==lt.__version||rt===!0){e.activeTexture(n.TEXTURE0+z);let ft=ae.getPrimaries(ae.workingColorSpace),Z=v.colorSpace===Kn?null:ae.getPrimaries(v.colorSpace),J=v.colorSpace===Kn||ft===Z?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let ht=v.isCompressedTexture||v.image[0].isCompressedTexture,C=v.image[0]&&v.image[0].isDataTexture,j=[];for(let _t=0;_t<6;_t++)!ht&&!C?j[_t]=_(v.image[_t],!0,s.maxCubemapSize):j[_t]=C?v.image[_t].image:v.image[_t],j[_t]=Gt(v,j[_t]);let q=j[0],ut=r.convert(v.format,v.colorSpace),ot=r.convert(v.type),ct=E(v.internalFormat,ut,ot,v.normalized,v.colorSpace),Dt=v.isVideoTexture!==!0,Qt=lt.__version===void 0||rt===!0,at=K.dataReady,Ft=S(v,q);ue(n.TEXTURE_CUBE_MAP,v);let Kt;if(v.isDepthTexture){if(ct=x(v.format===jn,v.type),Qt)if(Dt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,ct,q.width,q.height);else for(let _t=0;_t<6;_t++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,ct,q.width,q.height,0,ut,ot,null)}else if(ht){Dt&&Qt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Ft,ct,q.width,q.height);for(let _t=0;_t<6;_t++){Kt=j[_t].mipmaps;for(let me=0;me<Kt.length;me++){let ni=Kt[me];v.format!==_n?ut!==null?Dt?at&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,me,0,0,ni.width,ni.height,ut,ni.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,me,ct,ni.width,ni.height,0,ni.data):Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Dt?at&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,me,0,0,ni.width,ni.height,ut,ot,ni.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,me,ct,ni.width,ni.height,0,ut,ot,ni.data)}}}else{if(Kt=v.mipmaps,Dt&&Qt){Kt.length>0&&Ft++;let _t=Zt(j[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Ft,ct,_t.width,_t.height)}for(let _t=0;_t<6;_t++)if(C){Dt?at&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,j[_t].width,j[_t].height,ut,ot,j[_t].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,ct,j[_t].width,j[_t].height,0,ut,ot,j[_t].data);for(let me=0;me<Kt.length;me++){let ss=Kt[me].image[_t].image;Dt?at&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,me+1,0,0,ss.width,ss.height,ut,ot,ss.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,me+1,ct,ss.width,ss.height,0,ut,ot,ss.data)}}else{Dt?at&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,ut,ot,j[_t]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,ct,ut,ot,j[_t]);for(let me=0;me<Kt.length;me++){let ni=Kt[me];Dt?at&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,me+1,0,0,ut,ot,ni.image[_t]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,me+1,ct,ut,ot,ni.image[_t])}}}T(v)&&v.mipmapsAutoUpdate===!0&&b(n.TEXTURE_CUBE_MAP),lt.__version=K.version,v.onUpdate&&v.onUpdate(v)}R.__version=v.version}function ge(R,v,z,rt,K,lt){let ft=r.convert(z.format,z.colorSpace),Z=r.convert(z.type),J=E(z.internalFormat,ft,Z,z.normalized,z.colorSpace),ht=i.get(v),C=i.get(z);if(C.__renderTarget=v,!ht.__hasExternalTextures){let j=Math.max(1,v.width>>lt),q=Math.max(1,v.height>>lt);K===n.TEXTURE_3D||K===n.TEXTURE_2D_ARRAY?e.texImage3D(K,lt,J,j,q,v.depth,0,ft,Z,null):e.texImage2D(K,lt,J,j,q,0,ft,Z,null)}e.bindFramebuffer(n.FRAMEBUFFER,R),yt(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,rt,K,C.__webglTexture,0,Ae(v)):(K===n.TEXTURE_2D||K>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,rt,K,C.__webglTexture,lt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Vi(R,v,z){if(n.bindRenderbuffer(n.RENDERBUFFER,R),v.depthBuffer){let rt=v.depthTexture,K=rt&&rt.isDepthTexture?rt.type:null,lt=x(v.stencilBuffer,K),ft=v.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;yt(v)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ae(v),lt,v.width,v.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ae(v),lt,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,lt,v.width,v.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ft,n.RENDERBUFFER,R)}else{let rt=v.textures;for(let K=0;K<rt.length;K++){let lt=rt[K],ft=r.convert(lt.format,lt.colorSpace),Z=r.convert(lt.type),J=E(lt.internalFormat,ft,Z,lt.normalized,lt.colorSpace);yt(v)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ae(v),J,v.width,v.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ae(v),J,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,J,v.width,v.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ge(R,v,z){let rt=v.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,R),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let K=i.get(v.depthTexture);K.__renderTarget=v;let lt=rt?v.depthTexture.image[0]:v.depthTexture.image;(!K.__webglTexture||lt.width!==v.width||lt.height!==v.height)&&(lt.width=v.width,lt.height=v.height,v.depthTexture.needsUpdate=!0),rt?xt(v.depthTexture,0):gt(v.depthTexture,0);let ft=K.__webglTexture,Z=Ae(v),J=rt?n.TEXTURE_CUBE_MAP_POSITIVE_X+z:n.TEXTURE_2D,ht=v.depthTexture.format===jn?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(v.depthTexture.format===qn)yt(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ht,J,ft,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,ht,J,ft,0);else if(v.depthTexture.format===jn)yt(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ht,J,ft,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,ht,J,ft,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ni(R){let v=i.get(R),z=R.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==R.depthTexture){let rt=R.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),rt){let K=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,rt.removeEventListener("dispose",K)};rt.addEventListener("dispose",K),v.__depthDisposeCallback=K}v.__boundDepthTexture=rt}if(R.depthTexture&&!v.__autoAllocateDepthBuffer)if(z)for(let rt=0;rt<6;rt++)Ge(v.__webglFramebuffer[rt],R,rt);else R.texture.mipmaps.length>0?Ge(v.__webglFramebuffer[0],R,0):Ge(v.__webglFramebuffer,R,0);else if(z){v.__webglDepthbuffer=[];for(let rt=0;rt<6;rt++)if(e.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[rt]),v.__webglDepthbuffer[rt]===void 0)v.__webglDepthbuffer[rt]=n.createRenderbuffer(),Vi(v.__webglDepthbuffer[rt],R,!1);else{let K=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,lt=v.__webglDepthbuffer[rt];n.bindRenderbuffer(n.RENDERBUFFER,lt),n.framebufferRenderbuffer(n.FRAMEBUFFER,K,n.RENDERBUFFER,lt)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=n.createRenderbuffer(),Vi(v.__webglDepthbuffer,R,!1);else{let K=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,lt=v.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,lt),n.framebufferRenderbuffer(n.FRAMEBUFFER,K,n.RENDERBUFFER,lt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Ui(R,v,z){let rt=i.get(R);v!==void 0&&ge(rt.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),z!==void 0&&Ni(R)}function Ti(R){let v=R.texture,z=i.get(R),rt=i.get(v);R.addEventListener("dispose",U),P(R);let K=R.textures,lt=R.isWebGLCubeRenderTarget===!0,ft=K.length>1;if(ft||(rt.__webglTexture===void 0&&(rt.__webglTexture=n.createTexture()),rt.__version=v.version,a.memory.textures++),lt){z.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(v.mipmaps.length>0){z.__webglFramebuffer[Z]=[];for(let J=0;J<v.mipmaps.length;J++)z.__webglFramebuffer[Z][J]=n.createFramebuffer()}else z.__webglFramebuffer[Z]=n.createFramebuffer()}else{if(v.mipmaps.length>0){z.__webglFramebuffer=[];for(let Z=0;Z<v.mipmaps.length;Z++)z.__webglFramebuffer[Z]=n.createFramebuffer()}else z.__webglFramebuffer=n.createFramebuffer();if(ft)for(let Z=0,J=K.length;Z<J;Z++){let ht=i.get(K[Z]);ht.__webglTexture===void 0&&(ht.__webglTexture=n.createTexture(),a.memory.textures++)}if(R.samples>0&&yt(R)===!1){z.__webglMultisampledFramebuffer=n.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let Z=0;Z<K.length;Z++){let J=K[Z];z.__webglColorRenderbuffer[Z]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,z.__webglColorRenderbuffer[Z]);let ht=r.convert(J.format,J.colorSpace),C=r.convert(J.type),j=E(J.internalFormat,ht,C,J.normalized,J.colorSpace,R.isXRRenderTarget===!0),q=Ae(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,q,j,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Z,n.RENDERBUFFER,z.__webglColorRenderbuffer[Z])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(z.__webglDepthRenderbuffer=n.createRenderbuffer(),Vi(z.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(lt){e.bindTexture(n.TEXTURE_CUBE_MAP,rt.__webglTexture),ue(n.TEXTURE_CUBE_MAP,v);for(let Z=0;Z<6;Z++)if(v.mipmaps.length>0)for(let J=0;J<v.mipmaps.length;J++)ge(z.__webglFramebuffer[Z][J],R,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,J);else ge(z.__webglFramebuffer[Z],R,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);T(v)?b(n.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}else if(ft){for(let Z=0,J=K.length;Z<J;Z++){let ht=K[Z],C=i.get(ht),j=n.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(j=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(j,C.__webglTexture),ue(j,ht),ge(z.__webglFramebuffer,R,ht,n.COLOR_ATTACHMENT0+Z,j,0),T(ht)&&b(j)}e.unbindTexture()}else{let Z=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Z=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Z,rt.__webglTexture),ue(Z,v),v.mipmaps.length>0)for(let J=0;J<v.mipmaps.length;J++)ge(z.__webglFramebuffer[J],R,v,n.COLOR_ATTACHMENT0,Z,J);else ge(z.__webglFramebuffer,R,v,n.COLOR_ATTACHMENT0,Z,0);T(v)?b(Z):v.mipmaps.length>0&&n.texParameteri(Z,n.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&Ni(R)}function N(R){let v=R.textures;for(let z=0,rt=v.length;z<rt;z++){let K=v[z];if(T(K)&&K.mipmapsAutoUpdate===!0){let lt=w(R),ft=i.get(K).__webglTexture;e.bindTexture(lt,ft),b(lt),e.unbindTexture()}}}let nn=[];function Re(R){if(R.samples>0){if(yt(R)===!1){let v=R.textures,z=R.width,rt=R.height,K=n.COLOR_BUFFER_BIT,lt=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ft=i.get(R),Z=v.length>1;if(Z)for(let ht=0;ht<v.length;ht++)e.bindFramebuffer(n.FRAMEBUFFER,ft.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ht,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,ft.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ht,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,ft.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ft.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ft.__webglFramebuffer);for(let ht=0;ht<v.length;ht++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(K|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(K|=n.STENCIL_BUFFER_BIT)),Z){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ft.__webglColorRenderbuffer[ht]);let C=i.get(v[ht]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,C,0)}n.blitFramebuffer(0,0,z,rt,0,0,z,rt,K,n.NEAREST),l===!0&&(nn.length=0,nn.push(n.COLOR_ATTACHMENT0+ht),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&nn.push(lt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,nn))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Z)for(let ht=0;ht<v.length;ht++){e.bindFramebuffer(n.FRAMEBUFFER,ft.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ht,n.RENDERBUFFER,ft.__webglColorRenderbuffer[ht]);let C=i.get(v[ht]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,ft.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ht,n.TEXTURE_2D,C,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ft.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let v=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[v])}}}function Ae(R){return Math.min(s.maxSamples,R.samples)}function yt(R){let v=i.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Ke(R){let v=a.render.frame;h.get(R)!==v&&(h.set(R,v),R.update())}function Gt(R,v){let z=R.colorSpace,rt=R.format,K=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||z!==fa&&z!==Kn&&(ae.getTransfer(z)===pe?(rt!==_n||K!==zi)&&Vt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Yt("WebGLTextures: Unsupported texture color space:",z)),v}function Zt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=Wt,this.resetTextureUnits=Q,this.getTextureUnits=it,this.setTextureUnits=Et,this.setTexture2D=gt,this.setTexture2DArray=Tt,this.setTexture3D=Ot,this.setTextureCube=xt,this.rebindTextures=Ui,this.setupRenderTarget=Ti,this.updateRenderTargetMipmap=N,this.updateMultisampleRenderTarget=Re,this.setupDepthRenderbuffer=Ni,this.setupFrameBufferTexture=ge,this.useMultisampledRTT=yt,this.dispose=W}function wM(n,t){function e(i,s=Kn){let r,a=ae.getTransfer(s);if(i===zi)return n.UNSIGNED_BYTE;if(i===Hl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Gl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Pu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Iu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===ku)return n.BYTE;if(i===Lu)return n.SHORT;if(i===Pr)return n.UNSIGNED_SHORT;if(i===Bl)return n.INT;if(i===gn)return n.UNSIGNED_INT;if(i===xn)return n.FLOAT;if(i===yn)return n.HALF_FLOAT;if(i===Du)return n.ALPHA;if(i===Nu)return n.RGB;if(i===_n)return n.RGBA;if(i===qn)return n.DEPTH_COMPONENT;if(i===jn)return n.DEPTH_STENCIL;if(i===Uu)return n.RED;if(i===Vl)return n.RED_INTEGER;if(i===ys)return n.RG;if(i===Wl)return n.RG_INTEGER;if(i===Xl)return n.RGBA_INTEGER;if(i===Ua||i===Oa||i===za||i===Fa)if(a===pe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ua)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===za)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ua)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Oa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===za)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Fa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Yl||i===ql||i===$l||i===Zl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Yl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ql)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===$l)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Zl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Jl||i===jl||i===Kl||i===Ql||i===tc||i===Ba||i===ec)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Jl||i===jl)return a===pe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Kl)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Ql)return r.COMPRESSED_R11_EAC;if(i===tc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Ba)return r.COMPRESSED_RG11_EAC;if(i===ec)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===ic||i===nc||i===sc||i===rc||i===ac||i===oc||i===lc||i===cc||i===hc||i===uc||i===dc||i===fc||i===pc||i===mc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===ic)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===nc)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===sc)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===rc)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ac)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===oc)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===lc)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===cc)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===hc)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===uc)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===dc)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===fc)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===pc)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===mc)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===gc||i===xc||i===yc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===gc)return a===pe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===xc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===yc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===_c||i===vc||i===Ha||i===bc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===_c)return r.COMPRESSED_RED_RGTC1_EXT;if(i===vc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ha)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===bc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Vs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var RM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,AM=`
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

}`,ad=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new wa(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Ln({vertexShader:RM,fragmentShader:AM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Mt(new ki(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},od=class extends Rn{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null,y=typeof XRWebGLBinding<"u",m=new ad,p={},_=e.getContextAttributes(),T=null,b=null,w=[],E=[],x=new jt,S=null,P=null,A=new Ri;A.viewport=new Ce;let D=new Ri;D.viewport=new Ce;let U=[A,D],G=new Dl,k=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let gt=w[$];return gt===void 0&&(gt=new Er,w[$]=gt),gt.getTargetRaySpace()},this.getControllerGrip=function($){let gt=w[$];return gt===void 0&&(gt=new Er,w[$]=gt),gt.getGripSpace()},this.getHand=function($){let gt=w[$];return gt===void 0&&(gt=new Er,w[$]=gt),gt.getHandSpace()};function Y($){let gt=E.indexOf($.inputSource);if(gt===-1)return;let Tt=w[gt];Tt!==void 0&&(Tt.update($.inputSource,$.frame,c||a),Tt.dispatchEvent({type:$.type,data:$.inputSource}))}function B(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",nt);for(let $=0;$<w.length;$++){let gt=E[$];gt!==null&&(E[$]=null,w[$].disconnect(gt))}k=null,W=null,m.reset();for(let $ in p)delete p[$];if(t.setRenderTarget(T),f=null,d=null,u=null,s=null,b=null,Wt.stop(),i.isPresenting=!1,t.setPixelRatio(S),t.setSize(x.width,x.height,!1),P!==null){let $=P.camera;$.fov=P.fov,$.zoom=P.zoom,$.updateProjectionMatrix(),P=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,i.isPresenting===!0&&Vt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,i.isPresenting===!0&&Vt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&y&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(T=t.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",B),s.addEventListener("inputsourceschange",nt),_.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(x),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let Tt=null,Ot=null,xt=null;_.depth&&(xt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Tt=_.stencil?jn:qn,Ot=_.stencil?Vs:gn);let qt={colorFormat:e.RGBA8,depthFormat:xt,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(qt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),b=new qi(d.textureWidth,d.textureHeight,{format:_n,type:zi,depthTexture:new Zn(d.textureWidth,d.textureHeight,Ot,void 0,void 0,void 0,void 0,void 0,void 0,Tt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Tt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,Tt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new qi(f.framebufferWidth,f.framebufferHeight,{format:_n,type:zi,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Wt.setContext(s),Wt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function nt($){for(let gt=0;gt<$.removed.length;gt++){let Tt=$.removed[gt],Ot=E.indexOf(Tt);Ot>=0&&(E[Ot]=null,w[Ot].disconnect(Tt))}for(let gt=0;gt<$.added.length;gt++){let Tt=$.added[gt],Ot=E.indexOf(Tt);if(Ot===-1){for(let qt=0;qt<w.length;qt++)if(qt>=E.length){E.push(Tt),Ot=qt;break}else if(E[qt]===null){E[qt]=Tt,Ot=qt;break}if(Ot===-1)break}let xt=w[Ot];xt&&xt.connect(Tt)}}function X($,gt){gt===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(gt.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let gt=$.near,Tt=$.far;m.texture!==null&&(m.depthNear>0&&(gt=m.depthNear),m.depthFar>0&&(Tt=m.depthFar)),G.near=D.near=A.near=gt,G.far=D.far=A.far=Tt,(k!==G.near||W!==G.far)&&(s.updateRenderState({depthNear:G.near,depthFar:G.far}),k=G.near,W=G.far),G.layers.mask=$.layers.mask|6,A.layers.mask=G.layers.mask&-5,D.layers.mask=G.layers.mask&-3;let Ot=$.parent,xt=G.cameras;X(G,Ot);for(let qt=0;qt<xt.length;qt++)X(xt[qt],Ot);G.projectionMatrix.copy(A.projectionMatrix),G.projectionMatrixInverse.copy(A.projectionMatrixInverse),P===null&&$.isPerspectiveCamera&&(P={camera:$,fov:$.fov,zoom:$.zoom}),Q($,G,Ot)};function Q($,gt,Tt){Tt===null?$.matrix.copy(gt.matrixWorld):($.matrix.copy(Tt.matrixWorld),$.matrix.invert(),$.matrix.multiply(gt.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(gt.projectionMatrix),$.projectionMatrixInverse.copy(gt.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=ul*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return G},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function($){l=$,d!==null&&(d.fixedFoveation=$),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=$)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(G)},this.getCameraTexture=function($){return p[$]};let it=null;function Et($,gt){if(h=gt.getViewerPose(c||a),g=gt,h!==null){let Tt=h.views;f!==null&&(t.setRenderTargetFramebuffer(b,f.framebuffer),t.setRenderTarget(b));let Ot=!1;Tt.length!==G.cameras.length&&(G.cameras.length=0,Ot=!0);for(let Bt=0;Bt<Tt.length;Bt++){let ue=Tt[Bt],le=null;if(f!==null)le=f.getViewport(ue);else{let je=u.getViewSubImage(d,ue);le=je.viewport,Bt===0&&(t.setRenderTargetTextures(b,je.colorTexture,je.depthStencilTexture),t.setRenderTarget(b))}let ie=U[Bt];ie===void 0&&(ie=new Ri,ie.layers.enable(Bt),ie.viewport=new Ce,U[Bt]=ie),ie.matrix.fromArray(ue.transform.matrix),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.projectionMatrix.fromArray(ue.projectionMatrix),ie.projectionMatrixInverse.copy(ie.projectionMatrix).invert(),ie.viewport.set(le.x,le.y,le.width,le.height),Bt===0&&(G.matrix.copy(ie.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale)),Ot===!0&&G.cameras.push(ie)}let xt=s.enabledFeatures;if(xt&&xt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){u=i.getBinding();let Bt=u.getDepthInformation(Tt[0]);Bt&&Bt.isValid&&Bt.texture&&m.init(Bt,s.renderState)}if(xt&&xt.includes("camera-access")&&y){t.state.unbindTexture(),u=i.getBinding();for(let Bt=0;Bt<Tt.length;Bt++){let ue=Tt[Bt].camera;if(ue){let le=p[ue];le||(le=new wa,p[ue]=le);let ie=u.getCameraImage(ue);le.sourceTexture=ie}}}}for(let Tt=0;Tt<w.length;Tt++){let Ot=E[Tt],xt=w[Tt];Ot!==null&&xt!==void 0&&xt.update(Ot,gt,c||a)}it&&it($,gt),gt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:gt}),g=null}let Wt=new qm;Wt.setAnimationLoop(Et),this.setAnimationLoop=function($){it=$},this.dispose=function(){}}},CM=new xe,n0=new $t;n0.set(-1,0,0,0,1,0,0,0,1);function kM(n,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Vu(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,_,T,b){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,b)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),y(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,_,T):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===qe&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===qe&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let _=t.get(p),T=_.envMap,b=_.envMapRotation;T&&(m.envMap.value=T,m.envMapRotation.value.setFromMatrix4(CM.makeRotationFromEuler(b)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(n0),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,_,T){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*_,m.scale.value=T*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,_){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===qe&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function y(m,p){let _=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function LM(n,t,e,i){let s={},r={};function a(_,T){let b=T.program;i.uniformBlockBinding(_,b,s[_.id])}function o(_,T){let b=s[_.id];b===void 0&&(g(_),b=l(_),s[_.id]=b,_.addEventListener("dispose",m));let w=T.program;i.updateUBOMapping(_,w);let E=t.render.frame;r[_.id]!==E&&(c(_),r[_.id]=E)}function l(_){let T=n.createBuffer(),b=_.__size,w=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,T),n.bufferData(n.UNIFORM_BUFFER,b,w),n.bindBuffer(n.UNIFORM_BUFFER,null),T}function c(_){let T=s[_.id],b=_.uniforms,w=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,T);for(let E=0,x=b.length;E<x;E++){let S=b[E];if(Array.isArray(S))for(let P=0,A=S.length;P<A;P++)h(S[P],E,P,w);else h(S,E,0,w)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(_,T,b,w){if(d(_,T,b,w)===!0){let E=_.__offset,x=_.value;if(Array.isArray(x)){let S=0;for(let P=0;P<x.length;P++){let A=x[P],D=y(A,!0);u(A,_.__data,S),S+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,_.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,E,_.__data)}}function u(_,T,b){typeof _=="number"||typeof _=="boolean"?T[b]=_:_.isMatrix3?(T[b]=_.elements[0],T[b+1]=_.elements[1],T[b+2]=_.elements[2],T[b+3]=0,T[b+4]=_.elements[3],T[b+5]=_.elements[4],T[b+6]=_.elements[5],T[b+7]=0,T[b+8]=_.elements[6],T[b+9]=_.elements[7],T[b+10]=_.elements[8],T[b+11]=0):ArrayBuffer.isView(_)?T.set(_.subarray(0,T.length-b),b):_.toArray(T,b)}function d(_,T,b,w){let E=_.value,x=T+"_"+b;if(Array.isArray(E)){w[x]===void 0&&(w[x]=[]);let S=w[x],P=!1;for(let A=0;A<E.length;A++)f(E[A],S,A)===!0&&(P=!0);return P}return f(E,w,x)}function f(_,T,b){if(T[b]===void 0)return typeof _=="number"||typeof _=="boolean"?T[b]=_:ArrayBuffer.isView(_)?T[b]=_.slice():T[b]=_.clone(),!0;{let w=T[b];if(typeof _=="number"||typeof _=="boolean"){if(w!==_)return T[b]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(w.equals(_)===!1)return w.copy(_),!0}}return!1}function g(_){let T=_.uniforms,b=0,w=16;for(let x=0,S=T.length;x<S;x++){let P=Array.isArray(T[x])?T[x]:[T[x]];for(let A=0,D=P.length;A<D;A++){let U=P[A],G=Array.isArray(U.value)?U.value:[U.value],k=Array.isArray(T[x])||Array.isArray(U.value),W=b;for(let B=0,nt=G.length;B<nt;B++){let X=G[B],Q=y(X,k),it=b%w,Et=it%Q.boundary,Wt=it+Et;b+=Et,Wt!==0&&w-Wt<Q.storage&&(b+=w-Wt),B===0&&(W=b),b+=Q.storage}let Y=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new Y((b-W)/Float32Array.BYTES_PER_ELEMENT),U.__offset=W}}let E=b%w;return E>0&&(b+=w-E),_.__size=b,_.__cache={},this}function y(_,T){let b={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(b.boundary=4,b.storage=4):_.isVector2?(b.boundary=8,b.storage=8):_.isVector3||_.isColor?(b.boundary=16,b.storage=12):_.isVector4?(b.boundary=16,b.storage=16):_.isMatrix3?(b.boundary=16,b.storage=48):_.isMatrix4?(b.boundary=16,b.storage=64):_.isTexture?Vt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(b.boundary=16,b.storage=_.byteLength):Vt("WebGLRenderer: Unsupported uniform value type.",_),T===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function m(_){let T=_.target;T.removeEventListener("dispose",m),n.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function p(){for(let _ in s)n.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:p}}var PM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),In=null;function IM(){return In===null&&(In=new ml(PM,16,16,ys,yn),In.name="DFG_LUT",In.minFilter=Ai,In.magFilter=Ai,In.wrapS=wn,In.wrapT=wn,In.generateMipmaps=!1,In.needsUpdate=!0),In}var Ec=class{constructor(t={}){let{canvas:e=xm(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=zi}=t;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;let y=f,m=new Set([Xl,Wl,Vl]),p=new Set([zi,gn,Pr,Vs,Hl,Gl]),_=new Uint32Array(4),T=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[]},w=null,E=null,x=[],S=[],P=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Pn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,D=!1,U=null,G=null,k=null,W=null;this._outputColorSpace=wi;let Y=0,B=0,nt=null,X=-1,Q=null,it=new Ce,Et=new Ce,Wt=null,$=new Xt(0),gt=0,Tt=e.width,Ot=e.height,xt=1,qt=null,we=null,Bt=new Ce(0,0,Tt,Ot),ue=new Ce(0,0,Tt,Ot),le=!1,ie=new ds,je=new gl,Fe=!1,ci=!1,ge=new xe,Vi=new L,Ge=new Ce,Ni={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ui=!1;function Ti(){return nt===null?xt:1}let N=i;function nn(M,I){return e.getContext(M,I)}let Re,Ae,yt,Ke,Gt,Zt,R,v,z,rt,K,lt,ft,Z,J,ht,C,j,q,ut,ot,ct,Dt;try{let M={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Ft,!1),e.addEventListener("webglcontextrestored",Kt,!1),e.addEventListener("webglcontextcreationerror",_t,!1),N===null){let I="webgl2";if(N=nn(I,M),N===null)throw nn(I)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Qt()}catch(M){throw e.removeEventListener("webglcontextlost",Ft,!1),e.removeEventListener("webglcontextrestored",Kt,!1),e.removeEventListener("webglcontextcreationerror",_t,!1),Yt("WebGLRenderer: "+M.message),M}function Qt(){Re=new Wv(N),Re.init(),ot=new wM(N,Re),Ae=new Iv(N,Re,t,ot),yt=new TM(N,Re),Ae.reversedDepthBuffer&&d&&yt.buffers.depth.setReversed(!0),G=N.createFramebuffer(),k=N.createFramebuffer(),W=N.createFramebuffer(),Ke=new qv(N),Gt=new hM,Zt=new EM(N,Re,yt,Gt,Ae,ot,Ke),R=new Vv(A),v=new Zx(N),ct=new Lv(N,v),z=new Xv(N,v,Ke,ct),rt=new Zv(N,z,v,ct,Ke),j=new $v(N,Ae,Zt),J=new Dv(Gt),K=new cM(A,R,Re,Ae,ct,J),lt=new kM(A,Gt),ft=new dM,Z=new yM(Re),C=new kv(A,R,yt,rt,g,l),ht=new SM(A,rt,Ae),Dt=new LM(N,Ke,Ae,yt),q=new Pv(N,Re,Ke),ut=new Yv(N,Re,Ke),Ke.programs=K.programs,A.capabilities=Ae,A.extensions=Re,A.properties=Gt,A.renderLists=ft,A.shadowMap=ht,A.state=yt,A.info=Ke}y!==zi&&(P=new jv(y,e.width,e.height,o,s,r));let at=new od(A,N);this.xr=at,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let M=Re.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=Re.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return xt},this.setPixelRatio=function(M){M!==void 0&&(xt=M,this.setSize(Tt,Ot,!1))},this.getSize=function(M){return M.set(Tt,Ot)},this.setSize=function(M,I,H=!0){if(at.isPresenting){Vt("WebGLRenderer: Can't change size while VR device is presenting.");return}Tt=M,Ot=I,e.width=Math.floor(M*xt),e.height=Math.floor(I*xt),H===!0&&(e.style.width=M+"px",e.style.height=I+"px"),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,M,I)},this.getDrawingBufferSize=function(M){return M.set(Tt*xt,Ot*xt).floor()},this.setDrawingBufferSize=function(M,I,H){Tt=M,Ot=I,xt=H,e.width=Math.floor(M*H),e.height=Math.floor(I*H),this.setViewport(0,0,M,I)},this.setEffects=function(M){if(y===zi){Yt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let I=0;I<M.length;I++)if(M[I].isOutputPass===!0){Vt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(it)},this.getViewport=function(M){return M.copy(Bt)},this.setViewport=function(M,I,H,O){M.isVector4?Bt.set(M.x,M.y,M.z,M.w):Bt.set(M,I,H,O),yt.viewport(it.copy(Bt).multiplyScalar(Ti()).round())},this.getScissor=function(M){return M.copy(ue)},this.setScissor=function(M,I,H,O){M.isVector4?ue.set(M.x,M.y,M.z,M.w):ue.set(M,I,H,O),yt.scissor(Et.copy(ue).multiplyScalar(Ti()).round())},this.getScissorTest=function(){return le},this.setScissorTest=function(M){yt.setScissorTest(le=M)},this.setOpaqueSort=function(M){qt=M},this.setTransparentSort=function(M){we=M},this.getClearColor=function(M){return M.copy(C.getClearColor())},this.setClearColor=function(){C.setClearColor(...arguments)},this.getClearAlpha=function(){return C.getClearAlpha()},this.setClearAlpha=function(){C.setClearAlpha(...arguments)},this.clear=function(M=!0,I=!0,H=!0){let O=0;if(M){let F=!1;if(nt!==null){let pt=nt.texture.format;F=m.has(pt)}if(F){let pt=nt.texture.type,Rt=p.has(pt),dt=C.getClearColor(),bt=C.getClearAlpha(),Pt=dt.r,Jt=dt.g,se=dt.b;Rt?(_[0]=Pt,_[1]=Jt,_[2]=se,_[3]=bt,N.clearBufferuiv(N.COLOR,0,_)):(T[0]=Pt,T[1]=Jt,T[2]=se,T[3]=bt,N.clearBufferiv(N.COLOR,0,T))}else O|=N.COLOR_BUFFER_BIT}I&&(O|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),H&&(O|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O!==0&&N.clear(O)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),U=M},this.dispose=function(){e.removeEventListener("webglcontextlost",Ft,!1),e.removeEventListener("webglcontextrestored",Kt,!1),e.removeEventListener("webglcontextcreationerror",_t,!1),C.dispose(),ft.dispose(),Z.dispose(),Zt.dispose(),Gt.dispose(),R.dispose(),rt.dispose(),z.dispose(),ct.dispose(),Dt.dispose(),K.dispose(),at.dispose(),at.removeEventListener("sessionstart",tp),at.removeEventListener("sessionend",ep),Cs.stop()};function Ft(M){M.preventDefault(),Hu("WebGLRenderer: Context Lost."),D=!0}function Kt(){Hu("WebGLRenderer: Context Restored."),D=!1;let M=Ke.autoReset,I=ht.enabled,H=ht.autoUpdate,O=ht.needsUpdate,F=ht.type;Qt(),Ke.autoReset=M,ht.enabled=I,ht.autoUpdate=H,ht.needsUpdate=O,ht.type=F}function _t(M){Yt("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function me(M){let I=M.target;I.removeEventListener("dispose",me),ni(I)}function ni(M){ss(M),Gt.remove(M)}function ss(M){let I=Gt.get(M).programs;I!==void 0&&(I.forEach(function(H){K.releaseProgram(H)}),M.isShaderMaterial&&K.releaseShaderCache(M))}this.renderBufferDirect=function(M,I,H,O,F,pt){I===null&&(I=Ni);let Rt=F.isMesh&&F.matrixWorld.determinantAffine()<0,dt=tx(M,I,H,O,F);yt.setMaterial(O,Rt);let bt=H.index,Pt=1;if(O.wireframe===!0){if(bt=z.getWireframeAttribute(H),bt===void 0)return;Pt=2}let Jt=H.drawRange,se=H.attributes.position,At=Jt.start*Pt,re=(Jt.start+Jt.count)*Pt;pt!==null&&(At=Math.max(At,pt.start*Pt),re=Math.min(re,(pt.start+pt.count)*Pt)),bt!==null?(At=Math.max(At,0),re=Math.min(re,bt.count)):se!=null&&(At=Math.max(At,0),re=Math.min(re,se.count));let Ve=re-At;if(Ve<0||Ve===1/0)return;ct.setup(F,O,dt,H,bt);let ve,ye=q;if(bt!==null&&(ve=v.get(bt),ye=ut,ye.setIndex(ve)),F.isMesh)O.wireframe===!0?(yt.setLineWidth(O.wireframeLinewidth*Ti()),ye.setMode(N.LINES)):ye.setMode(N.TRIANGLES);else if(F.isLine){let fi=O.linewidth;fi===void 0&&(fi=1),yt.setLineWidth(fi*Ti()),F.isLineSegments?ye.setMode(N.LINES):F.isLineLoop?ye.setMode(N.LINE_LOOP):ye.setMode(N.LINE_STRIP)}else F.isPoints?ye.setMode(N.POINTS):F.isSprite&&ye.setMode(N.TRIANGLES);if(F.isBatchedMesh)if(Re.get("WEBGL_multi_draw"))ye.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{let fi=F._multiDrawStarts,Ct=F._multiDrawCounts,Ei=F._multiDrawCount,fe=bt?v.get(bt).bytesPerElement:1,ks=Gt.get(O).currentProgram.getUniforms();for(let pi=0;pi<Ei;pi++)ks.setValue(N,"_gl_DrawID",pi),ye.render(fi[pi]/fe,Ct[pi])}else if(F.isInstancedMesh)ye.renderInstances(At,Ve,F.count);else if(H.isInstancedBufferGeometry){let fi=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,Ct=Math.min(H.instanceCount,fi);ye.renderInstances(At,Ve,Ct)}else ye.render(At,Ve)};function Qf(M,I,H,O){U!==null&&M.isNodeMaterial&&U.setObject(O,M),Fe===!0&&J.setState(M,H,!1),M.transparent===!0&&M.side===Qe&&M.forceSinglePass===!1?(M.side=qe,M.needsUpdate=!0,sa(M,I,O),M.side=xs,M.needsUpdate=!0,sa(M,I,O),M.side=Qe):sa(M,I,O)}this.compile=function(M,I,H=null){H===null&&(H=M),U!==null&&U.renderStart(M,I,H),E=Z.get(H),E.init(I),S.push(E),H.traverseVisible(function(F){F.isLight&&F.layers.test(I.layers)&&(E.pushLight(F),F.castShadow&&E.pushShadow(F))}),M!==H&&M.traverseVisible(function(F){F.isLight&&F.layers.test(I.layers)&&(E.pushLight(F),F.castShadow&&E.pushShadow(F))}),E.setupLights(),U!==null&&U.updateLights(E.state.lightsArray),ci=this.localClippingEnabled,Fe=J.init(this.clippingPlanes,ci),Fe===!0&&J.setGlobalState(this.clippingPlanes,I),U!==null&&ht.render(E.state.shadowsArray,H,I);let O=new Set;return M.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;let pt=F.material;if(pt)if(Array.isArray(pt))for(let Rt=0;Rt<pt.length;Rt++){let dt=pt[Rt];Qf(dt,H,I,F),O.add(dt)}else Qf(pt,H,I,F),O.add(pt)}),E=S.pop(),U!==null&&U.renderEnd(),O},this.compileAsync=function(M,I,H=null){let O=this.compile(M,I,H);return new Promise(F=>{function pt(){if(O.forEach(function(Rt){let bt=Gt.get(Rt).currentProgram;(bt===void 0||bt.isReady())&&O.delete(Rt)}),O.size===0){F(M);return}setTimeout(pt,10)}Re.get("KHR_parallel_shader_compile")!==null?pt():setTimeout(pt,10)})};let Oh=null;function Kg(M){Oh&&Oh(M)}function tp(){Cs.stop()}function ep(){Cs.start()}let Cs=new qm;Cs.setAnimationLoop(Kg),typeof self<"u"&&Cs.setContext(self),this.setAnimationLoop=function(M){Oh=M,at.setAnimationLoop(M),M===null?Cs.stop():Cs.start()},at.addEventListener("sessionstart",tp),at.addEventListener("sessionend",ep),this.render=function(M,I){if(I!==void 0&&I.isCamera!==!0){Yt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;U!==null&&U.renderStart(M,I);let H=at.enabled===!0&&at.isPresenting===!0,O=P!==null&&(nt===null||H)&&P.begin(A,nt);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),at.enabled===!0&&at.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(at.cameraAutoUpdate===!0&&at.updateCamera(I),I=at.getCamera()),M.isScene===!0&&M.onBeforeRender(A,M,I,nt),E=Z.get(M,S.length),E.init(I),E.state.textureUnits=Zt.getTextureUnits(),S.push(E),ge.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),I.isArrayCamera?je.setFromArrayCamera(I):ie.setFromProjectionMatrix(ge,rn,I.reversedDepth),ci=this.localClippingEnabled,Fe=J.init(this.clippingPlanes,ci),w=ft.get(M,x.length),w.init(),x.push(w),this.info.render.frame++,at.enabled===!0&&at.isPresenting===!0){let Rt=A.xr.getDepthSensingMesh();Rt!==null&&zh(Rt,I,-1/0,A.sortObjects)}zh(M,I,0,A.sortObjects),w.finish(),U!==null&&U.updateLights(E.state.lightsArray),A.sortObjects===!0&&w.sort(qt,we),Ui=at.enabled===!1||at.isPresenting===!1||at.hasDepthSensing()===!1,Ui&&C.addToRenderList(w,M),this.info.autoReset===!0&&this.info.reset(),Fe===!0&&J.beginShadows();let F=E.state.shadowsArray;if(ht.render(F,M,I),Fe===!0&&J.endShadows(),(O&&P.hasRenderPass())===!1){let Rt=w.opaque,dt=w.transmissive;if(E.setupLights(),I.isArrayCamera){let bt=I.cameras;if(dt.length>0)for(let Pt=0,Jt=bt.length;Pt<Jt;Pt++){let se=bt[Pt];np(Rt,dt,M,se)}Ui&&C.render(M);for(let Pt=0,Jt=bt.length;Pt<Jt;Pt++){let se=bt[Pt];ip(w,M,se,se.viewport)}}else dt.length>0&&np(Rt,dt,M,I),Ui&&C.render(M),ip(w,M,I)}nt!==null&&B===0&&(Zt.updateMultisampleRenderTarget(nt),Zt.updateRenderTargetMipmap(nt)),O&&P.end(A),M.isScene===!0&&M.onAfterRender(A,M,I),ct.resetDefaultState(),X=-1,Q=null,S.pop(),S.length>0?(E=S[S.length-1],Zt.setTextureUnits(E.state.textureUnits),Fe===!0&&J.setGlobalState(A.clippingPlanes,E.state.camera)):E=null,x.pop(),x.length>0?w=x[x.length-1]:w=null,U!==null&&U.renderEnd()};function zh(M,I,H,O){if(M.visible===!1)return;if(M.layers.test(I.layers)){if(M.isGroup)H=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(I);else if(M.isLight)E.pushLight(M),M.castShadow&&E.pushShadow(M);else if(M.isSprite){let Rt=I.isArrayCamera?je:ie;if(!M.frustumCulled||M.intersectsFrustum(Rt)){O&&Ge.setFromMatrixPosition(M.matrixWorld).applyMatrix4(ge);let dt=rt.update(M),bt=M.material;bt.visible&&w.push(M,dt,bt,H,Ge.z,null,I)}}else if(M.isMesh||M.isLine||M.isPoints){let Rt=I.isArrayCamera?je:ie;if(!M.frustumCulled||M.intersectsFrustum(Rt)){let dt=rt.update(M),bt=M.material;if(O&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Ge.copy(M.boundingSphere.center)):(dt.boundingSphere===null&&dt.computeBoundingSphere(),Ge.copy(dt.boundingSphere.center)),Ge.applyMatrix4(M.matrixWorld).applyMatrix4(ge)),Array.isArray(bt)){let Pt=dt.groups;for(let Jt=0,se=Pt.length;Jt<se;Jt++){let At=Pt[Jt],re=bt[At.materialIndex];re&&re.visible&&w.push(M,dt,re,H,Ge.z,At,I)}}else bt.visible&&w.push(M,dt,bt,H,Ge.z,null,I)}}}let pt=M.children;for(let Rt=0,dt=pt.length;Rt<dt;Rt++)zh(pt[Rt],I,H,O)}function ip(M,I,H,O){let{opaque:F,transmissive:pt,transparent:Rt}=M;E.setupLightsView(H),Fe===!0&&J.setGlobalState(A.clippingPlanes,H),O&&yt.viewport(it.copy(O)),F.length>0&&Eo(F,I,H),pt.length>0&&Eo(pt,I,H),Rt.length>0&&Eo(Rt,I,H),yt.buffers.depth.setTest(!0),yt.buffers.depth.setMask(!0),yt.buffers.color.setMask(!0),yt.setPolygonOffset(!1)}function np(M,I,H,O){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[O.id]===void 0){let At=Re.has("EXT_color_buffer_half_float")||Re.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[O.id]=new qi(1,1,{generateMipmaps:!0,type:At?yn:zi,minFilter:Jn,samples:Math.max(4,Ae.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ae.workingColorSpace})}let pt=E.state.transmissionRenderTarget[O.id],Rt=O.viewport||it;pt.setSize(Rt.z*A.transmissionResolutionScale,Rt.w*A.transmissionResolutionScale);let dt=A.getRenderTarget(),bt=A.getActiveCubeFace(),Pt=A.getActiveMipmapLevel();A.setRenderTarget(pt),A.getClearColor($),gt=A.getClearAlpha(),gt<1&&A.setClearColor(16777215,.5),A.clear(),Ui&&C.render(H);let Jt=A.toneMapping;A.toneMapping=Pn;let se=O.viewport;if(O.viewport!==void 0&&(O.viewport=void 0),E.setupLightsView(O),Fe===!0&&J.setGlobalState(A.clippingPlanes,O),Eo(M,H,O),Zt.updateMultisampleRenderTarget(pt),Zt.updateRenderTargetMipmap(pt),Re.has("WEBGL_multisampled_render_to_texture")===!1){let At=!1;for(let re=0,Ve=I.length;re<Ve;re++){let ve=I[re],{object:ye,geometry:fi,material:Ct,group:Ei}=ve;if(Ct.side===Qe&&ye.layers.test(O.layers)){let fe=Ct.side;Ct.side=qe,Ct.needsUpdate=!0,sp(ye,H,O,fi,Ct,Ei),Ct.side=fe,Ct.needsUpdate=!0,At=!0}}At===!0&&(Zt.updateMultisampleRenderTarget(pt),Zt.updateRenderTargetMipmap(pt))}A.setRenderTarget(dt,bt,Pt),A.setClearColor($,gt),se!==void 0&&(O.viewport=se),A.toneMapping=Jt}function Eo(M,I,H){let O=I.isScene===!0?I.overrideMaterial:null;for(let F=0,pt=M.length;F<pt;F++){let Rt=M[F],{object:dt,geometry:bt,group:Pt}=Rt,Jt=Rt.material;Jt.allowOverride===!0&&O!==null&&(Jt=O),dt.layers.test(H.layers)&&sp(dt,I,H,bt,Jt,Pt)}}function sp(M,I,H,O,F,pt){U!==null&&F.isNodeMaterial&&U.setObject(M,F),M.onBeforeRender(A,I,H,O,F,pt),M.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),F.onBeforeRender(A,I,H,O,M,pt),F.transparent===!0&&F.side===Qe&&F.forceSinglePass===!1?(F.side=qe,F.needsUpdate=!0,A.renderBufferDirect(H,I,O,F,M,pt),F.side=xs,F.needsUpdate=!0,A.renderBufferDirect(H,I,O,F,M,pt),F.side=Qe):A.renderBufferDirect(H,I,O,F,M,pt),M.onAfterRender(A,I,H,O,F,pt)}function rp(M){let I=0;for(let H of M)H.texture!==null&&I++;return I}function sa(M,I,H){I.isScene!==!0&&(I=Ni);let O=Gt.get(M),F=E.state.lights,pt=E.state.shadowsArray,Rt=F.state.version,dt=K.getParameters(M,F.state,pt,I,H,E.state.lightProbeGridArray),bt=K.getProgramCacheKey(dt),Pt=O.programs;O.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?I.environment:null,O.fog=I.fog;let Jt=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;O.envMap=R.get(M.envMap||O.environment,Jt),O.envMapRotation=O.environment!==null&&M.envMap===null?I.environmentRotation:M.envMapRotation,Pt===void 0&&(M.addEventListener("dispose",me),Pt=new Map,O.programs=Pt,O.programVariants=new Map);let se=Pt.get(bt);if(se!==void 0){if(O.currentProgram===se&&O.lightsStateVersion===Rt)return op(M,dt),se}else dt.uniforms=K.getUniforms(M),U!==null&&M.isNodeMaterial&&U.build(M,H,dt),M.onBeforeCompile(dt,A),se=K.acquireProgram(dt,bt),Pt.set(bt,se),O.uniforms=dt.uniforms;let At=O.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(At.clippingPlanes=J.uniform),op(M,dt),O.needsLights=ix(M),O.lightsStateVersion=Rt,O.needsLights&&(At.ambientLightColor.value=F.state.ambient,At.lightProbe.value=F.state.probe,At.sunLights.value=F.state.sun,At.sunLightShadows.value=F.state.sunShadow,At.directionalLights.value=F.state.directional,At.directionalLightShadows.value=F.state.directionalShadow,At.spotLights.value=F.state.spot,At.spotLightShadows.value=F.state.spotShadow,At.rectAreaLights.value=F.state.rectArea,At.ltc_1.value=F.state.rectAreaLTC1,At.ltc_2.value=F.state.rectAreaLTC2,At.pointLights.value=F.state.point,At.pointLightShadows.value=F.state.pointShadow,At.hemisphereLights.value=F.state.hemi,At.sunShadowMatrix.value=F.state.sunShadowMatrix,At.sunShadowCascade.value=F.state.sunShadowCascade,At.directionalShadowMatrix.value=F.state.directionalShadowMatrix,At.spotLightMatrix.value=F.state.spotLightMatrix,At.spotLightMap.value=F.state.spotLightMap,At.pointShadowMatrix.value=F.state.pointShadowMatrix),O.numLightProbeGrids=rp(E.state.lightProbeGridArray),O.currentProgram=se,O.uniformsList=null,se}function Qg(M,I,H,O,F){let pt=Gt.get(M),Rt=pt.currentProgram.id+","+O+","+F,dt=pt.programVariants.get(Rt);return dt===void 0?(dt=sa(M,I,H),pt.programVariants.set(Rt,dt)):(pt.currentProgram=dt,pt.uniformsList=null,pt.outputColorSpace=O,pt.toneMapping=F),dt}function ap(M){if(M.uniformsList===null){let I=M.currentProgram.getUniforms();M.uniformsList=Ir.seqWithValue(I.seq,M.uniforms)}return M.uniformsList}function op(M,I){let H=Gt.get(M);H.outputColorSpace=I.outputColorSpace,H.batching=I.batching,H.batchingColor=I.batchingColor,H.instancing=I.instancing,H.instancingColor=I.instancingColor,H.instancingMorph=I.instancingMorph,H.skinning=I.skinning,H.morphTargets=I.morphTargets,H.morphNormals=I.morphNormals,H.morphColors=I.morphColors,H.morphTargetsCount=I.morphTargetsCount,H.numClippingPlanes=I.numClippingPlanes,H.numIntersection=I.numClipIntersection,H.vertexAlphas=I.vertexAlphas,H.vertexTangents=I.vertexTangents,H.toneMapping=I.toneMapping}function tx(M,I,H,O,F){I.isScene!==!0&&(I=Ni),Zt.resetTextureUnits();let pt=I.fog,Rt=O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial?I.environment:null,dt=nt===null?A.outputColorSpace:nt.isXRRenderTarget===!0?nt.texture.colorSpace:ae.workingColorSpace,bt=O.isMeshStandardMaterial||O.isMeshLambertMaterial&&!O.envMap||O.isMeshPhongMaterial&&!O.envMap,Pt=R.get(O.envMap||Rt,bt),Jt=O.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,se=!!H.attributes.tangent&&(!!O.normalMap||O.anisotropy>0),At=!!H.morphAttributes.position,re=!!H.morphAttributes.normal,Ve=!!H.morphAttributes.color,ve=Pn;O.toneMapped&&(nt===null||nt.isXRRenderTarget===!0)&&(ve=A.toneMapping);let ye=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,fi=ye!==void 0?ye.length:0,Ct=Gt.get(O),Ei=E.state.lights;if(Fe===!0&&(ci===!0||M!==Q)){let Pe=M===Q&&O.id===X;J.setState(O,M,Pe)}let fe=!1,ks=!1;O.version===Ct.__version?Ct.needsLights&&Ct.lightsStateVersion!==Ei.state.version||F.isBatchedMesh&&Ct.batching===!1||!F.isBatchedMesh&&Ct.batching===!0||F.isBatchedMesh&&Ct.batchingColor===!0&&F._colorsTexture===null||F.isBatchedMesh&&Ct.batchingColor===!1&&F._colorsTexture!==null||F.isInstancedMesh&&Ct.instancing===!1||!F.isInstancedMesh&&Ct.instancing===!0||F.isSkinnedMesh&&Ct.skinning===!1||!F.isSkinnedMesh&&Ct.skinning===!0||F.isInstancedMesh&&Ct.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Ct.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Ct.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Ct.instancingMorph===!1&&F.morphTexture!==null||Ct.envMap!==Pt||O.fog===!0&&Ct.fog!==pt||Ct.numClippingPlanes!==void 0&&(Ct.numClippingPlanes!==J.numPlanes||Ct.numIntersection!==J.numIntersection)||Ct.vertexAlphas!==Jt||Ct.vertexTangents!==se||Ct.morphTargets!==At||Ct.morphNormals!==re||Ct.morphColors!==Ve||Ct.morphTargetsCount!==fi||Ct.numLightProbeGrids!==rp(E.state.lightProbeGridArray)?fe=!0:(Ct.outputColorSpace!==dt||Ct.toneMapping!==ve)&&(ks=!0):(fe=!0,Ct.__version=O.version);let pi=Ct.currentProgram;(fe===!0||ks===!0)&&(pi=ks===!0?Qg(O,I,F,dt,ve):sa(O,I,F),U&&O.isNodeMaterial&&U.onUpdateProgram(O,pi,Ct));let wo=!1,rs=!1,Ls=!1,de=pi.getUniforms(),hi=Ct.uniforms;if(yt.useProgram(pi.program)&&(wo=!0,rs=!0,Ls=!0),O.id!==X&&(X=O.id,rs=!0),wo||Q!==M){yt.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),de.setValue(N,"projectionMatrix",M.projectionMatrix),de.setValue(N,"viewMatrix",M.matrixWorldInverse);let si=de.map.cameraPosition;si!==void 0&&si.setValue(N,Vi.setFromMatrixPosition(M.matrixWorld)),Ae.logarithmicDepthBuffer&&de.setValue(N,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(O.isMeshPhongMaterial||O.isMeshToonMaterial||O.isMeshLambertMaterial||O.isMeshBasicMaterial||O.isMeshStandardMaterial||O.isShaderMaterial)&&de.setValue(N,"isOrthographic",M.isOrthographicCamera===!0),Q!==M&&(Q=M,rs=!0,Ls=!0)}if(Ct.needsLights&&(Ei.state.sunShadowMap.length>0&&de.setValue(N,"sunShadowMap",Ei.state.sunShadowMap,Zt),Ei.state.directionalShadowMap.length>0&&de.setValue(N,"directionalShadowMap",Ei.state.directionalShadowMap,Zt),Ei.state.spotShadowMap.length>0&&de.setValue(N,"spotShadowMap",Ei.state.spotShadowMap,Zt),Ei.state.pointShadowMap.length>0&&de.setValue(N,"pointShadowMap",Ei.state.pointShadowMap,Zt)),F.isSkinnedMesh){de.setOptional(N,F,"bindMatrix"),de.setOptional(N,F,"bindMatrixInverse");let Pe=F.skeleton;Pe&&(Pe.boneTexture===null&&Pe.computeBoneTexture(),de.setValue(N,"boneTexture",Pe.boneTexture,Zt))}F.isBatchedMesh&&(de.setOptional(N,F,"batchingTexture"),de.setValue(N,"batchingTexture",F._matricesTexture,Zt),de.setOptional(N,F,"batchingIdTexture"),de.setValue(N,"batchingIdTexture",F._indirectTexture,Zt),de.setOptional(N,F,"batchingColorTexture"),F._colorsTexture!==null&&de.setValue(N,"batchingColorTexture",F._colorsTexture,Zt));let un=H.morphAttributes;if((un.position!==void 0||un.normal!==void 0||un.color!==void 0)&&j.update(F,H,pi),(rs||Ct.receiveShadow!==F.receiveShadow)&&(Ct.receiveShadow=F.receiveShadow,de.setValue(N,"receiveShadow",F.receiveShadow)),(O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial)&&O.envMap===null&&I.environment!==null&&(hi.envMapIntensity.value=I.environmentIntensity),hi.dfgLUT!==void 0&&(hi.dfgLUT.value=IM()),rs){if(de.setValue(N,"toneMappingExposure",A.toneMappingExposure),Ct.needsLights&&ex(hi,Ls),pt&&O.fog===!0&&lt.refreshFogUniforms(hi,pt),lt.refreshMaterialUniforms(hi,O,xt,Ot,E.state.transmissionRenderTarget[M.id]),Ct.needsLights&&Ct.numLightProbeGrids>0){let Pe=b,si=0;for(let Fn of E.state.lightProbeGridArray)Fn.texture!==null&&(Pe.textures[si]=Fn.texture,Pe.min[si]=Fn.boundingBox.min,Pe.max[si]=Fn.boundingBox.max,Pe.resolution[si]=Fn.resolution,si++);for(let Fn in Pe)Pe[Fn].length=si;hi.probesSH.value=Pe.textures,hi.probesMin.value=Pe.min,hi.probesMax.value=Pe.max,hi.probesResolution.value=Pe.resolution}Ir.upload(N,ap(Ct),hi,Zt)}if(O.isShaderMaterial&&O.uniformsNeedUpdate===!0&&(Ir.upload(N,ap(Ct),hi,Zt),O.uniformsNeedUpdate=!1),O.isSpriteMaterial&&de.setValue(N,"center",F.center),de.setValue(N,"modelViewMatrix",F.modelViewMatrix),de.setValue(N,"normalMatrix",F.normalMatrix),de.setValue(N,"modelMatrix",F.matrixWorld),O.uniformsGroups!==void 0){let Pe=O.uniformsGroups;for(let si=0,Fn=Pe.length;si<Fn;si++){let cp=Pe[si];Dt.update(cp,pi),Dt.bind(cp,pi)}}return pi}function ex(M,I){M.ambientLightColor.needsUpdate=I,M.lightProbe.needsUpdate=I,M.sunLights.needsUpdate=I,M.sunLightShadows.needsUpdate=I,M.directionalLights.needsUpdate=I,M.directionalLightShadows.needsUpdate=I,M.pointLights.needsUpdate=I,M.pointLightShadows.needsUpdate=I,M.spotLights.needsUpdate=I,M.spotLightShadows.needsUpdate=I,M.rectAreaLights.needsUpdate=I,M.hemisphereLights.needsUpdate=I}function ix(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return nt},this.setRenderTargetTextures=function(M,I,H){let O=Gt.get(M);O.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,O.__autoAllocateDepthBuffer===!1&&(O.__useRenderToTexture=!1),Gt.get(M.texture).__webglTexture=I,Gt.get(M.depthTexture).__webglTexture=O.__autoAllocateDepthBuffer?void 0:H,O.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,I){let H=Gt.get(M);H.__webglFramebuffer=I,H.__useDefaultFramebuffer=I===void 0},this.setRenderTarget=function(M,I=0,H=0){nt=M,Y=I,B=H;let O=null,F=!1,pt=!1;if(M){let dt=Gt.get(M);if(dt.__useDefaultFramebuffer!==void 0){yt.bindFramebuffer(N.FRAMEBUFFER,dt.__webglFramebuffer),it.copy(M.viewport),Et.copy(M.scissor),Wt=M.scissorTest,yt.viewport(it),yt.scissor(Et),yt.setScissorTest(Wt),X=-1;return}else if(dt.__webglFramebuffer===void 0)Zt.setupRenderTarget(M);else if(dt.__hasExternalTextures)Zt.rebindTextures(M,Gt.get(M.texture).__webglTexture,Gt.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let Jt=M.depthTexture;if(dt.__boundDepthTexture!==Jt){if(Jt!==null&&Gt.has(Jt)&&(M.width!==Jt.image.width||M.height!==Jt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Zt.setupDepthRenderbuffer(M)}}let bt=M.texture;(bt.isData3DTexture||bt.isDataArrayTexture||bt.isCompressedArrayTexture)&&(pt=!0);let Pt=Gt.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Pt[I])?O=Pt[I][H]:O=Pt[I],F=!0):M.samples>0&&Zt.useMultisampledRTT(M)===!1?O=Gt.get(M).__webglMultisampledFramebuffer:Array.isArray(Pt)?O=Pt[H]:O=Pt,it.copy(M.viewport),Et.copy(M.scissor),Wt=M.scissorTest}else it.copy(Bt).multiplyScalar(xt).floor(),Et.copy(ue).multiplyScalar(xt).floor(),Wt=le;if(H!==0&&(O=G),yt.bindFramebuffer(N.FRAMEBUFFER,O)&&yt.drawBuffers(M,O),yt.viewport(it),yt.scissor(Et),yt.setScissorTest(Wt),F){let dt=Gt.get(M.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+I,dt.__webglTexture,H)}else if(pt){let dt=I;for(let bt=0;bt<M.textures.length;bt++){let Pt=Gt.get(M.textures[bt]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+bt,Pt.__webglTexture,H,dt)}}else if(M!==null&&H!==0){let dt=Gt.get(M.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,dt.__webglTexture,H)}X=-1};function lp(M){let I=Gt.get(M);return(I.__readFormat!==M.format||I.__readType!==M.type)&&(I.__readFormat=M.format,I.__readType=M.type,I.__formatReadable=Ae.textureFormatReadable(M.format),I.__typeReadable=Ae.textureTypeReadable(M.type)),I}this.readRenderTargetPixels=function(M,I,H,O,F,pt,Rt,dt=0){if(!(M&&M.isWebGLRenderTarget)){Yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let bt=Gt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Rt!==void 0&&(bt=bt[Rt],Array.isArray(bt)&&(bt=bt[0])),bt){yt.bindFramebuffer(N.FRAMEBUFFER,bt);try{let Pt=M.textures[dt],Jt=Pt.format,se=Pt.type;M.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+dt);let At=lp(Pt);if(At.__formatReadable===!1){Yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(At.__typeReadable===!1){Yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=M.width-O&&H>=0&&H<=M.height-F&&N.readPixels(I,H,O,F,ot.convert(Jt),ot.convert(se),pt)}finally{let Pt=nt!==null?Gt.get(nt).__webglFramebuffer:null;yt.bindFramebuffer(N.FRAMEBUFFER,Pt)}}},this.readRenderTargetPixelsAsync=async function(M,I,H,O,F,pt,Rt,dt=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let bt=Gt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Rt!==void 0&&(bt=bt[Rt],Array.isArray(bt)&&(bt=bt[0])),bt)if(I>=0&&I<=M.width-O&&H>=0&&H<=M.height-F){yt.bindFramebuffer(N.FRAMEBUFFER,bt);let Pt=M.textures[dt],Jt=Pt.format,se=Pt.type;M.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+dt);let At=lp(Pt);if(At.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(At.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let re=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,re),N.bufferData(N.PIXEL_PACK_BUFFER,pt.byteLength,N.STREAM_READ),N.readPixels(I,H,O,F,ot.convert(Jt),ot.convert(se),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null);let Ve=nt!==null?Gt.get(nt).__webglFramebuffer:null;yt.bindFramebuffer(N.FRAMEBUFFER,Ve);let ve=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await _m(N,ve,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,re),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,pt),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(re),N.deleteSync(ve),pt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,I=null,H=0){let O=Math.pow(2,-H),F=Math.floor(M.image.width*O),pt=Math.floor(M.image.height*O),Rt=I!==null?I.x:0,dt=I!==null?I.y:0;Zt.setTexture2D(M,0),N.copyTexSubImage2D(N.TEXTURE_2D,H,0,0,Rt,dt,F,pt),yt.unbindTexture()},this.copyTextureToTexture=function(M,I,H=null,O=null,F=0,pt=0){let Rt,dt,bt,Pt,Jt,se,At,re,Ve,ve=M.isCompressedTexture?M.mipmaps[pt]:M.image;if(H!==null)Rt=H.max.x-H.min.x,dt=H.max.y-H.min.y,bt=H.isBox3?H.max.z-H.min.z:1,Pt=H.min.x,Jt=H.min.y,se=H.isBox3?H.min.z:0;else{let de=Math.pow(2,-F);Rt=Math.floor(ve.width*de),dt=Math.floor(ve.height*de),M.isDataArrayTexture?bt=ve.depth:M.isData3DTexture?bt=Math.floor(ve.depth*de):bt=1,Pt=0,Jt=0,se=0}O!==null?(At=O.x,re=O.y,Ve=O.z):(At=0,re=0,Ve=0);let ye=ot.convert(I.format),fi=ot.convert(I.type),Ct;I.isData3DTexture?(Zt.setTexture3D(I,0),Ct=N.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(Zt.setTexture2DArray(I,0),Ct=N.TEXTURE_2D_ARRAY):(Zt.setTexture2D(I,0),Ct=N.TEXTURE_2D),yt.activeTexture(N.TEXTURE0),yt.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,I.flipY),yt.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),yt.pixelStorei(N.UNPACK_ALIGNMENT,I.unpackAlignment);let Ei=yt.getParameter(N.UNPACK_ROW_LENGTH),fe=yt.getParameter(N.UNPACK_IMAGE_HEIGHT),ks=yt.getParameter(N.UNPACK_SKIP_PIXELS),pi=yt.getParameter(N.UNPACK_SKIP_ROWS),wo=yt.getParameter(N.UNPACK_SKIP_IMAGES);yt.pixelStorei(N.UNPACK_ROW_LENGTH,ve.width),yt.pixelStorei(N.UNPACK_IMAGE_HEIGHT,ve.height),yt.pixelStorei(N.UNPACK_SKIP_PIXELS,Pt),yt.pixelStorei(N.UNPACK_SKIP_ROWS,Jt),yt.pixelStorei(N.UNPACK_SKIP_IMAGES,se);let rs=M.isDataArrayTexture||M.isData3DTexture,Ls=I.isDataArrayTexture||I.isData3DTexture;if(M.isDepthTexture){let de=Gt.get(M),hi=Gt.get(I),un=Gt.get(de.__renderTarget),Pe=Gt.get(hi.__renderTarget);yt.bindFramebuffer(N.READ_FRAMEBUFFER,un.__webglFramebuffer),yt.bindFramebuffer(N.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let si=0;si<bt;si++)rs&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Gt.get(M).__webglTexture,F,se+si),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Gt.get(I).__webglTexture,pt,Ve+si)),N.blitFramebuffer(Pt,Jt,Pt+Rt,Jt+dt,At,re,At+Rt,re+dt,N.DEPTH_BUFFER_BIT,N.NEAREST);yt.bindFramebuffer(N.READ_FRAMEBUFFER,null),yt.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(F!==0||M.isRenderTargetTexture||Gt.has(M)){let de=Gt.get(M),hi=Gt.get(I);yt.bindFramebuffer(N.READ_FRAMEBUFFER,k),yt.bindFramebuffer(N.DRAW_FRAMEBUFFER,W);for(let un=0;un<bt;un++)rs?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,de.__webglTexture,F,se+un):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,de.__webglTexture,F),Ls?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,hi.__webglTexture,pt,Ve+un):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,hi.__webglTexture,pt),F!==0?N.blitFramebuffer(Pt,Jt,Pt+Rt,Jt+dt,At,re,At+Rt,re+dt,N.COLOR_BUFFER_BIT,N.NEAREST):Ls?N.copyTexSubImage3D(Ct,pt,At,re,Ve+un,Pt,Jt,Rt,dt):N.copyTexSubImage2D(Ct,pt,At,re,Pt,Jt,Rt,dt);yt.bindFramebuffer(N.READ_FRAMEBUFFER,null),yt.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Ls?M.isDataTexture||M.isData3DTexture?N.texSubImage3D(Ct,pt,At,re,Ve,Rt,dt,bt,ye,fi,ve.data):I.isCompressedArrayTexture?N.compressedTexSubImage3D(Ct,pt,At,re,Ve,Rt,dt,bt,ye,ve.data):N.texSubImage3D(Ct,pt,At,re,Ve,Rt,dt,bt,ye,fi,ve):M.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,pt,At,re,Rt,dt,ye,fi,ve.data):M.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,pt,At,re,ve.width,ve.height,ye,ve.data):N.texSubImage2D(N.TEXTURE_2D,pt,At,re,Rt,dt,ye,fi,ve);yt.pixelStorei(N.UNPACK_ROW_LENGTH,Ei),yt.pixelStorei(N.UNPACK_IMAGE_HEIGHT,fe),yt.pixelStorei(N.UNPACK_SKIP_PIXELS,ks),yt.pixelStorei(N.UNPACK_SKIP_ROWS,pi),yt.pixelStorei(N.UNPACK_SKIP_IMAGES,wo),pt===0&&I.generateMipmaps===!0&&I.mipmapsAutoUpdate===!0&&N.generateMipmap(Ct),yt.unbindTexture()},this.initRenderTarget=function(M){Gt.get(M).__webglFramebuffer===void 0&&Zt.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?Zt.setTextureCube(M,0):M.isData3DTexture?Zt.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?Zt.setTexture2DArray(M,0):Zt.setTexture2D(M,0),yt.unbindTexture()},this.resetState=function(){Y=0,B=0,nt=null,yt.reset(),ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return rn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ae._getDrawingBufferColorSpace(t),e.unpackColorSpace=ae._getUnpackColorSpace()}};var on=20,Ac=6,DM=[[-10,-6,5,5,1.6],[-13.5,-12.5,4,4,3],[-2,-17,16,6,4.4],[11,-9.6,2.4,2.4,7],[11,-4.4,2.4,2.4,7],[9,10,8,5,1.4],[10.5,11,3,2.5,2.8],[-6,9,2,2,1.2]],Cc=(n,t,e)=>n<t?t:n>e?e:n,kc=class{constructor(){this.half=on,this.boxes=DM.map(([t,e,i,s,r])=>({minX:t-i/2,maxX:t+i/2,minZ:e-s/2,maxZ:e+s/2,minY:0,maxY:r}))}groundAt(t,e,i,s){let r=0;for(let a of this.boxes)a.maxY<=s+.06&&a.maxY>r&&ld(t,e,i,a)&&(r=a.maxY);return r}resolveXZ(t,e,i){let s=null;this.hitBox=null;for(let o of this.boxes){if(t.y>=o.maxY-.05||t.y+i<=o.minY)continue;let l=Cc(t.x,o.minX,o.maxX),c=Cc(t.z,o.minZ,o.maxZ),h=t.x-l,u=t.z-c,d=h*h+u*u;if(!(d>=e*e)){if(d>1e-8){let f=Math.sqrt(d);h/=f,u/=f,t.x=l+h*e,t.z=c+u*e,s=[h,u]}else{let f=t.x-o.minX,g=o.maxX-t.x,y=t.z-o.minZ,m=o.maxZ-t.z,p=Math.min(f,g,y,m);p===f?(t.x=o.minX-e,s=[-1,0]):p===g?(t.x=o.maxX+e,s=[1,0]):p===y?(t.z=o.minZ-e,s=[0,-1]):(t.z=o.maxZ+e,s=[0,1])}this.hitBox=o}}let r=this.half-e,a=s;return t.x<-r&&(t.x=-r,s=[1,0]),t.x>r&&(t.x=r,s=[-1,0]),t.z<-r&&(t.z=-r,s=[0,1]),t.z>r&&(t.z=r,s=[0,-1]),s!==a&&(this.hitBox=null),s}supportAt(t,e,i){if(i<=.01)return!0;for(let s of this.boxes)if(Math.abs(s.maxY-i)<.02&&ld(t,e,.05,s))return!0;return!1}landing(t,e,i,s,r){let a=r<=0?0:-1;for(let o of this.boxes)s>=o.maxY-.001&&r<o.maxY&&ld(t,e,i,o)&&o.maxY>a&&(a=o.maxY);return a}raycast(t,e,i){let s=i;for(let a of this.boxes){let o=NM(t,e,a);o>=0&&o<s&&(s=o)}let r=this.half-.3;return e.x>1e-6&&(s=Math.min(s,(r-t.x)/e.x)),e.x<-1e-6&&(s=Math.min(s,(-r-t.x)/e.x)),e.z>1e-6&&(s=Math.min(s,(r-t.z)/e.z)),e.z<-1e-6&&(s=Math.min(s,(-r-t.z)/e.z)),e.y<-1e-6&&(s=Math.min(s,(.35-t.y)/e.y)),Math.max(0,s)}};function ld(n,t,e,i){let s=Cc(n,i.minX,i.maxX),r=Cc(t,i.minZ,i.maxZ),a=n-s,o=t-r;return a*a+o*o<e*e}function NM(n,t,e){let i=-1/0,s=1/0;for(let[r,a,o,l]of[[n.x,t.x,e.minX,e.maxX],[n.y,t.y,e.minY,e.maxY],[n.z,t.z,e.minZ,e.maxZ]]){if(Math.abs(a)<1e-8){if(r<o||r>l)return-1;continue}let c=(o-r)/a,h=(l-r)/a;if(c>h&&([c,h]=[h,c]),i=Math.max(i,c),s=Math.min(s,h),i>s)return-1}return i>=0?i:-1}function s0(n,t,e,i,s){let r=document.createElement("canvas");r.width=r.height=n;let a=r.getContext("2d");a.fillStyle=e,a.fillRect(0,0,n,n);let o=n/t;for(let c=0;c<=t;c++){let h=c%5===0;a.strokeStyle=h?s:i,a.lineWidth=h?2.2:1;let u=Math.round(c*o)+.5;a.beginPath(),a.moveTo(u,0),a.lineTo(u,n),a.stroke(),a.beginPath(),a.moveTo(0,u),a.lineTo(n,u),a.stroke()}let l=new zs(r);return l.colorSpace=wi,l.anisotropy=8,l}function r0(n,t){let i=new Se,s=s0(2048,40,"#f6f2e8","rgba(70,110,170,0.22)","rgba(70,110,170,0.5)"),r=new Mt(new ki(on*2,on*2),new Rr({map:s}));r.rotation.x=-Math.PI/2,i.add(r);let a=new Rr({color:15130576}),o=new wr({color:1776932});for(let u=0;u<4;u++){let d=new Mt(new ki(on*2,Ac),a),f=u*Math.PI/2;d.position.set(Math.sin(f)*-on,Ac/2,Math.cos(f)*-on),d.rotation.y=f,i.add(d);for(let g of[.02,Ac]){let y=new Ne().setFromPoints([new L(-on,g,0),new L(on,g,0)]),m=new Os(y,o);m.position.copy(d.position).setY(0),m.rotation.y=f,m.translateZ(.01),i.add(m)}}for(let[u,d]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let f=new Ne().setFromPoints([new L(u*on,0,d*on),new L(u*on,Ac,d*on)]);i.add(new Os(f,o))}let l=new Oi({color:16513264}),c=s0(256,4,"#fbf8f0","rgba(27,29,36,0.10)","rgba(27,29,36,0.10)");c.wrapS=c.wrapT=br;let h=new Oi({color:16777215,map:c});for(let u of t.boxes){let d=u.maxX-u.minX,f=u.maxY-u.minY,g=u.maxZ-u.minZ,y=new Be(d,f,g),m=h.clone();m.map=c.clone(),m.map.repeat.set(d/2,g/2),m.map.needsUpdate=!0;let p=new Mt(y,[l,l,m,l,l,l]);p.position.set((u.minX+u.maxX)/2,f/2,(u.minZ+u.maxZ)/2),i.add(p);let _=new Sa(new Ra(y),o);_.position.copy(p.position),_.scale.setScalar(1.002),i.add(_)}return n.add(i),i}var Qn=Math.PI*2,Ie=(n,t,e)=>n<t?t:n>e?e:n,Nn=n=>(n=(n+Math.PI)%Qn,n<0&&(n+=Qn),n-Math.PI),Lc=(n,t)=>1-Math.exp(-n*t),$a=n=>n*n*(3-2*n),a0=["bodyY","pitch","roll","spin","torsoX","twist","headX","aLx","aLz","eL","aRx","aRz","eR","lLx","lLz","kL","lRx","lRz","kR"],Nt=Object.fromEntries(a0.map((n,t)=>[n,t])),UM={bodyY:.95,pitch:0,roll:0,spin:0,torsoX:0,twist:0,headX:0,aLx:0,aLz:.15,eL:-.3,aRx:0,aRz:.15,eR:-.3,lLx:0,lLz:.06,kL:.05,lRx:0,lRz:.06,kR:.05},et=n=>Float32Array.from(a0,t=>t in n?n[t]:UM[t]),o0=n=>{let t=n.slice(),e=(i,s)=>{t[Nt[i]]=n[Nt[s]],t[Nt[s]]=n[Nt[i]]};return e("aLx","aRx"),e("aLz","aRz"),e("eL","eR"),e("lLx","lRx"),e("lLz","lRz"),e("kL","kR"),t[Nt.twist]=-n[Nt.twist],t[Nt.roll]=-n[Nt.roll],t[Nt.spin]=-n[Nt.spin],t},Te={guard:et({bodyY:.9,pitch:.08,twist:-.35,torsoX:.06,headX:-.06,aLx:-1,aLz:.3,eL:-1.9,aRx:-.6,aRz:.35,eR:-2.2,lLx:-.35,lLz:.1,kL:.35,lRx:.3,lRz:.12,kR:.35}),rise:et({bodyY:.98,pitch:.05,aLx:-2.3,aLz:.5,eL:-.5,aRx:-1.7,aRz:.6,eR:-.8,lLx:-1.1,kL:1.6,lRx:-.2,kR:.9}),fall:et({bodyY:.95,pitch:.1,aLx:-.4,aLz:1.2,eL:-.6,aRx:-.2,aRz:1.1,eR:-.5,lLx:-.5,kL:.6,lRx:.3,kR:.8}),tuck:et({bodyY:1.05,torsoX:.3,aLx:-1.3,aLz:.3,eL:-1.4,aRx:-1.3,aRz:.3,eR:-1.4,lLx:-1.9,kL:2.3,lRx:-1.8,kR:2.3}),wall:et({bodyY:.95,pitch:-.15,aLx:-2,aLz:.9,eL:-.6,aRx:-.6,aRz:1,eR:-.9,lLx:-.9,kL:1.3,lRx:.1,kR:.4,headX:-.2}),dash:et({bodyY:.85,pitch:.6,headX:-.45,aLx:1.2,aLz:.35,eL:-.2,aRx:1.1,aRz:.35,eR:-.2,lLx:-1,kL:1.1,lRx:.9,kR:.5}),land:et({bodyY:.62,pitch:.3,aLx:-.5,aLz:.5,eL:-1.2,aRx:-.4,aRz:.5,eR:-1.2,lLx:-.9,lLz:.2,kL:1.6,lRx:-.5,lRz:.2,kR:1.4}),hit:et({bodyY:.9,pitch:-.35,torsoX:-.25,headX:-.5,aLx:.5,aLz:.8,eL:-.6,aRx:.3,aRz:.9,eR:-.4,lLx:-.3,kL:.4,lRx:.35,kR:.3}),launched:et({bodyY:.95,headX:-.5,aLx:-2.6,aLz:1,eL:-.3,aRx:-2.2,aRz:1.2,eR:-.6,lLx:-.6,lLz:.4,kL:.8,lRx:.3,lRz:.4,kR:1}),block:et({bodyY:.84,pitch:.14,twist:-.2,torsoX:.1,headX:.08,aLx:-1.5,aLz:-.35,eL:-2.1,aRx:-1.35,aRz:-.25,eR:-2.2,lLx:-.45,lLz:.14,kL:.6,lRx:.35,lRz:.16,kR:.55}),mantle:et({bodyY:.72,pitch:.55,headX:-.4,aLx:-.9,aLz:.3,eL:-.3,aRx:-.9,aRz:.3,eR:-.3,lLx:-1.4,kL:2,lRx:-.4,kR:1.5}),stagger:et({bodyY:.88,pitch:-.55,torsoX:-.3,headX:-.6,aLx:.9,aLz:1.1,eL:-.4,aRx:.6,aRz:1.2,eR:-.3,lLx:-.5,kL:.5,lRx:.4,kR:.4}),blade:et({bodyY:.88,pitch:.1,twist:-.3,torsoX:.06,headX:-.06,aLx:-.9,aLz:.35,eL:-1.9,aRx:-1,aRz:.35,eR:-.9,lLx:-.45,lLz:.14,kL:.45,lRx:.35,lRz:.14,kR:.4}),karate:et({bodyY:.84,pitch:.1,twist:-.45,torsoX:.06,headX:-.06,aLx:-1.25,aLz:.3,eL:-.9,aRx:-.7,aRz:.3,eR:-2.1,lLx:-.55,lLz:.14,kL:.6,lRx:.45,lRz:.14,kR:.5}),knight:et({bodyY:.88,pitch:.1,twist:-.25,torsoX:.06,headX:-.04,aLx:-1.2,aLz:-.1,eL:-1.6,aRx:-.7,aRz:.45,eR:-1,lLx:-.4,lLz:.14,kL:.4,lRx:.35,lRz:.14,kR:.35}),held:et({bodyY:.95,pitch:-1.45,headX:-.4,aLx:-2.4,aLz:.9,eL:-.4,aRx:-2.6,aRz:.8,eR:-.6,lLx:-.4,lLz:.3,kL:.9,lRx:.2,lRz:.3,kR:1.1}),down:et({bodyY:.22,pitch:-1.5,headX:.3,aLx:-2.7,aLz:.5,eL:-.2,aRx:-2.9,aRz:.7,eR:-.4,lLx:-.1,lLz:.2,kL:.2,lRx:.05,lRz:.15,kR:.5})};var ln={lLx:-.4,lLz:.12,kL:.45,lRx:.35,lRz:.14,kR:.4},Nr={lLx:-1.2,kL:1.6,lRx:-.4,kR:1.2},cn={aLx:-1.2,aLz:-.1,eL:-1.6},$e={jab:{t:[.05,.07,.17],dmg:4,reach:1.05,h:1.4,r:.6,kb:[2.5,0],stun:.32,lunge:7,next:"cross",shake:.2,wind:et({bodyY:.9,pitch:.08,twist:-.25,aLx:-.9,aLz:.3,eL:-2.3,aRx:-.6,aRz:.35,eR:-2.2,lLx:-.35,lLz:.1,kL:.35,lRx:.3,lRz:.12,kR:.35}),strike:et({bodyY:.88,pitch:.15,twist:-.7,headX:-.1,aLx:-1.6,aLz:.65,eL:-.05,aRx:-.7,aRz:.4,eR:-2.2,lLx:-.5,lLz:.1,kL:.45,lRx:.4,lRz:.12,kR:.3})},cross:{t:[.06,.08,.2],dmg:5,reach:1.15,h:1.4,r:.6,kb:[3.5,0],stun:.36,lunge:7,next:"kick",shake:.25,wind:et({bodyY:.88,pitch:.05,twist:-.6,aLx:-1,aLz:.3,eL:-1.9,aRx:-.5,aRz:.4,eR:-2.3,lLx:-.4,lLz:.1,kL:.4,lRx:.35,lRz:.12,kR:.4}),strike:et({bodyY:.86,pitch:.2,twist:.85,headX:-.15,aLx:-1,aLz:.3,eL:-2,aRx:-1.6,aRz:.75,eR:-.05,lLx:-.55,lLz:.1,kL:.5,lRx:.5,lRz:.12,kR:.15})},kick:{t:[.13,.1,.34],dmg:9,reach:1.35,h:1.15,r:.75,kb:[5,12.5],launch:!0,lunge:6,shake:.5,spin:!0,wind:et({bodyY:.92,pitch:-.05,aLx:-.8,aLz:.6,eL:-1.8,aRx:-.3,aRz:.8,eR:-1.6,lLx:-.1,lLz:.08,kL:.3,lRx:-.6,lRz:1,kR:2}),strike:et({bodyY:.95,roll:-.45,spin:Math.PI/2,aLx:-.4,aLz:1.2,eL:-1,aRx:.3,aRz:.9,eR:-.8,lLx:.05,lLz:.25,kL:.2,lRx:-.15,lRz:1.5,kR:.05,headX:.1})},airKick:{t:[.05,.12,.2],dmg:6,reach:1.15,h:.8,r:.75,kb:[3,7.5],air:!0,bounce:7.5,lunge:6,shake:.25,wind:et({bodyY:1,pitch:-.1,lLx:-1.6,kL:2,lRx:-.3,kR:1.2,aLx:-.8,aLz:.6,eL:-1.5,aRx:-.6,aRz:.6,eR:-1.5}),strike:et({bodyY:1,pitch:-.35,headX:.2,lLx:-1.75,kL:0,lRx:.2,kR:1.6,aLx:.6,aLz:.7,eL:-.6,aRx:.8,aRz:.6,eR:-.4})},airSlam:{t:[.1,.1,.25],dmg:8,reach:1,h:.5,r:.85,kb:[5,-22],air:!0,launch:!0,slam:!0,bounce:5,lunge:5,shake:.55,wind:et({bodyY:1,pitch:-.5,lRx:-2.6,kR:.2,lLx:.2,kL:.8,aLx:-.5,aLz:1,aRx:-.5,aRz:1}),strike:et({bodyY:.95,pitch:.35,lRx:-.9,kR:0,lLx:.4,kL:1,aLx:.5,aLz:.9,eL:-.4,aRx:.5,aRz:.9,eR:-.4})},dashKick:{t:[.04,.14,.3],dmg:10,reach:1.3,h:1,r:.8,kb:[17,6],launch:!0,lunge:16,shake:.55,wind:Te.dash,strike:et({bodyY:1,pitch:-.45,headX:.35,lLx:-1.55,kL:0,lRx:-.6,kR:2,aLx:1,aLz:.5,eL:-.3,aRx:-1.4,aRz:.5,eR:-1.5})},nslash1:{t:[.05,.07,.16],dmg:4,reach:1.35,h:1.25,r:.7,kb:[2.5,0],stun:.3,lunge:8,next:"nslash2",shake:.2,blade:!0,wind:et({bodyY:.88,pitch:.1,twist:-.5,aLx:-.9,aLz:.4,eL:-1.8,aRx:-1.3,aRz:1.2,eR:-.6,...ln}),strike:et({bodyY:.86,pitch:.18,twist:.6,aLx:-.6,aLz:.6,eL:-1.5,aRx:-1.45,aRz:-.7,eR:-.1,...ln})},nslash2:{t:[.05,.07,.18],dmg:4,reach:1.35,h:1.25,r:.7,kb:[3,0],stun:.32,lunge:8,next:"nslash3",shake:.22,blade:!0,wind:et({bodyY:.86,pitch:.12,twist:.6,aLx:-.7,aLz:.5,eL:-1.6,aRx:-1.5,aRz:-.9,eR:-.5,...ln}),strike:et({bodyY:.86,pitch:.18,twist:-.6,aLx:-.8,aLz:.4,eL:-1.8,aRx:-1.45,aRz:1.1,eR:-.05,...ln})},nslash3:{t:[.1,.09,.32],dmg:8,reach:1.45,h:1.2,r:.8,kb:[4,12.5],launch:!0,lunge:7,shake:.5,blade:!0,wind:et({bodyY:.74,pitch:.35,twist:-.3,aLx:-.5,aLz:.6,eL:-1.2,aRx:.5,aRz:.5,eR:-.4,lLx:-.8,lLz:.14,kL:1.3,lRx:.4,lRz:.14,kR:.9}),strike:et({bodyY:1,pitch:-.25,twist:.3,headX:-.3,aLx:.4,aLz:.8,eL:-.6,aRx:-2.9,aRz:.15,eR:-.05,lLx:-.3,lLz:.1,kL:.2,lRx:.3,lRz:.1,kR:.3})},nAir1:{t:[.05,.11,.18],dmg:5,reach:1.3,h:.95,r:.8,kb:[3,7.5],air:!0,bounce:7.5,lunge:6,shake:.25,blade:!0,wind:et({bodyY:1,pitch:-.1,twist:-.4,aLx:-.8,aLz:.6,eL:-1.5,aRx:-1.2,aRz:1.2,eR:-.6,...Nr}),strike:et({bodyY:1,pitch:.1,twist:.5,aLx:-.5,aLz:.8,eL:-1.2,aRx:-1.3,aRz:-.8,eR:-.1,...Nr})},nAirSlam:{t:[.09,.1,.25],dmg:7,reach:1.15,h:.6,r:.9,kb:[5,-22],air:!0,launch:!0,slam:!0,bounce:5,lunge:5,shake:.55,blade:!0,wind:et({bodyY:1,pitch:-.35,aLx:-.6,aLz:.9,eL:-.8,aRx:-3,aRz:.2,eR:-.3,...Nr}),strike:et({bodyY:.95,pitch:.5,aLx:.4,aLz:.9,eL:-.4,aRx:-.6,aRz:.1,eR:-.05,lLx:-.6,kL:.9,lRx:.2,kR:1.2})},nDash:{t:[.04,.13,.28],dmg:9,reach:1.45,h:1.15,r:.85,kb:[14,5],launch:!0,lunge:17,shake:.5,blade:!0,wind:et({bodyY:.85,pitch:.55,headX:-.45,aLx:1,aLz:.4,eL:-.2,aRx:.9,aRz:.6,eR:-.3,lLx:-1,kL:1.1,lRx:.9,kR:.5}),strike:et({bodyY:.85,pitch:.5,headX:-.4,twist:.6,aLx:1,aLz:.5,eL:-.2,aRx:-1.4,aRz:-.9,eR:0,lLx:-1,kL:1,lRx:.9,kR:.4})},kar1:{t:[.04,.06,.15],dmg:3,reach:1.05,h:1.45,r:.6,kb:[2,0],stun:.32,lunge:8,next:"kar2",shake:.16,hs:.05,wind:et({bodyY:.86,pitch:.05,twist:.2,aLx:-1,aLz:.25,eL:-2,aRx:-2.5,aRz:.9,eR:-1.9,...ln}),strike:et({bodyY:.84,pitch:.2,twist:.6,headX:-.1,aLx:-1,aLz:.25,eL:-2,aRx:-1.25,aRz:.55,eR:-.12,...ln})},kar2:{t:[.04,.06,.15],dmg:3,reach:1.1,h:1.5,r:.6,kb:[2,0],stun:.32,lunge:8,next:"kar3",shake:.16,hs:.05,wind:et({bodyY:.86,pitch:.08,twist:.45,aLx:-1.3,aLz:-.45,eL:-2.4,aRx:-.8,aRz:.3,eR:-2.1,...ln}),strike:et({bodyY:.85,pitch:.15,twist:-.55,aLx:-1.55,aLz:.95,eL:-.08,aRx:-.8,aRz:.3,eR:-2.1,...ln})},kar3:{t:[.045,.07,.16],dmg:4,reach:1.25,h:.95,r:.66,kb:[3,0],stun:.34,lunge:8,next:"kar4",shake:.2,hs:.055,wind:et({bodyY:.9,pitch:-.05,twist:-.2,aLx:-1.1,aLz:.3,eL:-1.9,aRx:-.8,aRz:.35,eR:-2,lLx:.1,lLz:.1,kL:.3,lRx:-1.5,lRz:.1,kR:2.1}),strike:et({bodyY:.94,pitch:-.25,twist:-.1,headX:.1,aLx:-1,aLz:.45,eL:-1.8,aRx:-.4,aRz:.55,eR:-1.5,lLx:.15,lLz:.1,kL:.3,lRx:-1.45,lRz:.05,kR:.05})},kar4:{t:[.055,.08,.18],dmg:4,reach:1.3,h:1.35,r:.72,kb:[3.5,0],stun:.4,lunge:8,next:"kar5",shake:.24,spin:!0,hs:.055,wind:et({bodyY:.9,pitch:-.05,aLx:-.8,aLz:.6,eL:-1.8,aRx:-.3,aRz:.8,eR:-1.6,lLx:-.1,lLz:.08,kL:.3,lRx:-.9,lRz:1,kR:2}),strike:et({bodyY:.98,roll:-.55,spin:Math.PI/2,aLx:-.4,aLz:1.2,eL:-1,aRx:.3,aRz:.9,eR:-.8,lLx:.05,lLz:.25,kL:.2,lRx:-.55,lRz:1.4,kR:.65,headX:.1})},kar5:{t:[.06,.09,.3],dmg:5,reach:1.4,h:1.15,r:.78,kb:[5,12.5],launch:!0,lunge:9,shake:.5,wind:et({bodyY:1.02,pitch:.1,spin:1,aLx:-1.2,aLz:.5,eL:-1.6,aRx:-.9,aRz:.5,eR:-1.8,lLx:-1.3,lLz:.1,kL:2,lRx:-.9,lRz:.6,kR:2.1}),strike:et({bodyY:1.15,roll:-.45,spin:Math.PI/2,headX:.1,aLx:-.3,aLz:1.1,eL:-.9,aRx:.5,aRz:.8,eR:-.6,lLx:-1.4,lLz:.15,kL:2,lRx:-.1,lRz:1.5,kR:.02})},kaAir:{t:[.035,.08,.15],dmg:3,reach:1.1,h:.85,r:.72,kb:[2.5,7],air:!0,bounce:7,lunge:6,shake:.2,hs:.05,wind:et({bodyY:1,pitch:-.1,lLx:-1.6,kL:2,lRx:-.3,kR:1.2,aLx:-.8,aLz:.6,eL:-1.5,aRx:-.6,aRz:.6,eR:-1.5}),strike:et({bodyY:1,pitch:-.3,headX:.2,lLx:-1.6,kL:0,lRx:.1,kR:1.7,aLx:.5,aLz:.7,eL:-.6,aRx:.7,aRz:.6,eR:-.5})},kaAxe:{t:[.07,.1,.22],dmg:6,reach:1,h:.5,r:.85,kb:[5,-22],air:!0,launch:!0,slam:!0,bounce:5,lunge:5,shake:.5,wind:et({bodyY:1,pitch:-.5,lRx:-2.8,kR:.05,lLx:.2,kL:.8,aLx:-.5,aLz:1,aRx:-.5,aRz:1}),strike:et({bodyY:.95,pitch:.35,lRx:-.9,kR:0,lLx:.4,kL:1,aLx:.5,aLz:.9,eL:-.4,aRx:.5,aRz:.9,eR:-.4})},kaDash:{t:[.035,.14,.26],dmg:8,reach:1.3,h:1.1,r:.8,kb:[15,6],launch:!0,lunge:17,shake:.5,wind:Te.dash,strike:et({bodyY:1.1,pitch:-.4,headX:.35,lLx:-1.55,kL:0,lRx:-.7,kR:2.1,aLx:1,aLz:.5,eL:-.3,aRx:-1.4,aRz:.5,eR:-1.6})},kslash1:{t:[.1,.09,.25],dmg:6,reach:1.6,h:1.25,r:.78,kb:[3,0],stun:.38,lunge:6,next:"kslash2",shake:.3,blade:!0,wind:et({bodyY:.88,pitch:0,twist:-.3,...cn,aRx:-2.7,aRz:.6,eR:-.7,...ln}),strike:et({bodyY:.84,pitch:.3,twist:.4,...cn,aRx:-.9,aRz:-.4,eR:-.1,...ln})},kslash2:{t:[.11,.1,.27],dmg:7,reach:1.65,h:1.25,r:.8,kb:[4,0],stun:.4,lunge:6,next:"kslash3",shake:.32,blade:!0,wind:et({bodyY:.86,pitch:.1,twist:.5,...cn,aRx:-1.4,aRz:-.9,eR:-.5,...ln}),strike:et({bodyY:.86,pitch:.18,twist:-.6,...cn,aRx:-1.45,aRz:1.2,eR:-.05,...ln})},kslash3:{t:[.16,.11,.4],dmg:11,reach:1.7,h:1.2,r:.85,kb:[5,12],launch:!0,lunge:6,shake:.6,blade:!0,wind:et({bodyY:.7,pitch:.4,twist:-.35,...cn,aRx:.6,aRz:.5,eR:-.4,lLx:-.9,lLz:.16,kL:1.4,lRx:.45,lRz:.16,kR:1}),strike:et({bodyY:1,pitch:-.25,twist:.35,headX:-.3,...cn,aRx:-2.9,aRz:.15,eR:-.05,lLx:-.35,lLz:.12,kL:.2,lRx:.3,lRz:.12,kR:.3})},kAir1:{t:[.07,.11,.22],dmg:7,reach:1.45,h:.9,r:.85,kb:[3,7],air:!0,bounce:7,lunge:5,shake:.32,blade:!0,wind:et({bodyY:1,pitch:-.2,...cn,aRx:-2.8,aRz:.3,eR:-.6,...Nr}),strike:et({bodyY:1,pitch:.3,...cn,aRx:-.8,aRz:0,eR:-.1,...Nr})},kAirSlam:{t:[.12,.1,.3],dmg:10,reach:1.25,h:.6,r:.95,kb:[5,-23],air:!0,launch:!0,slam:!0,bounce:5,lunge:4,shake:.65,blade:!0,wind:et({bodyY:1,pitch:-.4,...cn,aRx:-3,aRz:.2,eR:-.3,...Nr}),strike:et({bodyY:.95,pitch:.55,...cn,aRx:-.5,aRz:.1,eR:-.05,lLx:-.6,kL:.9,lRx:.2,kR:1.2})},kDash:{t:[.05,.14,.34],dmg:11,reach:1.6,h:1.2,r:.8,kb:[17,6],launch:!0,lunge:15,shake:.6,blade:!0,wind:et({bodyY:.86,pitch:.3,twist:-.6,...cn,aRx:.4,aRz:.3,eR:-1.6,lLx:-1,kL:1.1,lRx:.9,kR:.5}),strike:et({bodyY:.86,pitch:.35,twist:.5,...cn,aRx:-1.6,aRz:.2,eR:0,lLx:-1.1,kL:.9,lRx:.9,kR:.3})},rush:{dmg:3,kb:[1.2,0],stun:.42,shake:.15,r:.7},rushEnd:{dmg:12,kb:[3,15],launch:!0,shake:.7,r:.8},pound:{dmg:8,kb:[6,11],launch:!0,shake:.55,r:2.6},throw:{dmg:10,kb:[15,7],launch:!0,unblockable:!0,grab:!0,shake:.5,r:1},kunai:{dmg:3,kb:[1.5,0],stun:.18,light:!0,shake:.08,r:.35},cut:{dmg:4,kb:[.4,0],stun:.5,shake:.2,r:1,blade:!0},cutEnd:{dmg:12,kb:[4,14],launch:!0,shake:.7,r:1.2,blade:!0},strike:{dmg:2.5,kb:[.6,0],stun:.5,shake:.12,r:1,hs:.03},strikeEnd:{dmg:11,kb:[7,13],launch:!0,shake:.7,r:1.2},bash:{dmg:7,kb:[15,4],launch:!0,guardBreak:!0,shake:.5,r:.8},whirl:{dmg:3,kb:[3,2],stun:.36,shake:.15,r:2.1,blade:!0},whirlEnd:{dmg:6,kb:[9,6],launch:!0,shake:.45,r:2.2,blade:!0},judgment:{dmg:20,kb:[6,15],launch:!0,shake:.85,r:4.5},shoulder:{dmg:9,kb:[14,6],launch:!0,shake:.5,r:.8},suplexSlam:{dmg:12,kb:[-3,-20],launch:!0,slam:!0,unblockable:!0,grab:!0,shake:.7,r:1},hookPull:{dmg:3,kb:[-13,7],launch:!0,shake:.25,r:.6},lance:{dmg:12,kb:[16,8],launch:!0,guardBreak:!0,shake:.6,r:.85,blade:!0}};$e.riposte={...$e.kslash2,t:[.03,.08,.2],dmg:8,kb:[9,9],launch:!0,lunge:10,shake:.45,next:null,stun:void 0};$e.counterPunch={...$e.cross,t:[.03,.07,.2],dmg:5,kb:[9,7],launch:!0,lunge:9,shake:.4,next:null,stun:void 0};Object.assign($e,{fireFist:{dmg:6,kb:[6,3],stun:.35,shake:.25,r:.55,hs:.05},fireRing:{dmg:6,kb:[7,10],launch:!0,shake:.4,r:1},firePillar:{dmg:6,kb:[2,15],launch:!0,shake:.5,r:1},volcano:{dmg:7,kb:[6,14],launch:!0,shake:.5,r:1},phoenixNova:{dmg:14,kb:[12,12],launch:!0,unblockable:!0,shake:.8,r:1},quakeStep:{dmg:3,kb:[3,0],stun:.6,shake:.3,r:1},quakeSpike:{dmg:7,kb:[4,13],launch:!0,shake:.4,r:1},boomBlast:{dmg:6,kb:[9,10],launch:!0,shake:.6,r:1},bowlHit:{dmg:6,kb:[8,8],launch:!0,shake:.4,r:1},piledriver:{dmg:16,kb:[2,-16],launch:!0,slam:!0,unblockable:!0,grab:!0,shake:.8,r:1},swingHit:{dmg:6,kb:[10,8],launch:!0,shake:.4,r:1},swingThrow:{dmg:14,kb:[20,9],launch:!0,unblockable:!0,grab:!0,shake:.7,r:1}});for(let n in $e)$e[n].name=n;var l0=(n,t)=>Math.hypot(n,t)||1e-4,Li=(n,t)=>{let e=t.pos.x-n.pos.x,i=t.pos.z-n.pos.z;return{dx:e,dz:i,d:l0(e,i),dy:t.pos.y-n.pos.y}},vn={lLx:-.45,lLz:.14,kL:.6,lRx:.35,lRz:.16,kR:.55},Za={bodyY:.6,lLx:-1,lLz:.2,kL:1.7,lRx:-.5,lRz:.2,kR:1.5},Pc=(n,t)=>!n||(n.puppetMode?!!t.broken:n.state!=="grabbed");function c0(n,t,e,i){let s=n.dir,r=n.perks&&n.perks.has("b_stretch");if(i.t<.16?(n.vel.x=s.x*6,n.vel.z=s.z*6):n.friction(1/60,12),r&&t){let a=Li(n,t);n.face(t,4.5),n.stretchK=Ie(1+Math.max(0,Math.min(a.d,3.4)-.7)*.75*Math.min(1,i.t/.1),1,3)}if(i.t>.07&&t){let a=Li(n,t),o=t.state==="attack"&&t.atk&&t.atk.ph===1,l=t.perks&&t.perks.has("k_unbreak")&&(t.state==="guard"||t.state==="blockstun");if(a.d<1.45+n.mods.grabR&&Math.abs(a.dy)<1.2&&t.hittable()&&t.iframes<=0&&!o&&!l&&e.grab(n,t))return i.ht=i.t,n.vel.set(0,0,0),e.sfx("block"),i.broken=!1,!0}return i.t>(r?.36:.3)&&(i.phase="miss",i.ht=i.t),!1}function h0(n,t,e,i){return!n.perks||!n.perks.has("b_chain")||i.chained||!t||t.ko||!t.hittable()||Math.hypot(t.pos.x-n.pos.x,t.pos.z-n.pos.z)>3.5||(i.chained=!0,!e.grab(n,t))?!1:(i.broken=!1,e.callout?.("Chain grab!",n),!0)}var oi={hop:et({bodyY:1,pitch:-.15,aLx:-2.9,aLz:.3,eL:-.5,aRx:-2.9,aRz:.3,eR:-.5,lLx:-1.5,kL:2,lRx:-1.2,kR:1.9}),dive:et({bodyY:.95,pitch:.5,aLx:-2.2,aLz:.2,eL:-.2,aRx:-2.2,aRz:.2,eR:-.2,lLx:-.6,kL:1,lRx:-.3,kR:1.2}),slam:et({...Za,pitch:.85,headX:-.5,aLx:-.7,aLz:.2,eL:-.1,aRx:-.7,aRz:.2,eR:-.1}),reach:et({bodyY:.86,pitch:.35,aLx:-1.5,aLz:-.15,eL:-.25,aRx:-1.5,aRz:-.15,eR:-.25,...vn}),lift:et({bodyY:.92,pitch:-.25,headX:-.4,aLx:-2.95,aLz:.2,eL:-.4,aRx:-2.95,aRz:.2,eR:-.4,...vn}),toss:et({bodyY:.84,pitch:.45,aLx:-1.1,aLz:.3,eL:-.1,aRx:-1.1,aRz:.3,eR:-.1,lLx:-.7,kL:.7,lRx:.5,kR:.3}),punchL:et({bodyY:.86,pitch:.2,twist:-.6,aLx:-1.6,aLz:.55,eL:-.05,aRx:-.9,aRz:.4,eR:-2.1,...vn}),punchR:et({bodyY:.86,pitch:.2,twist:.7,aLx:-.9,aLz:.4,eL:-2.1,aRx:-1.6,aRz:.6,eR:-.05,...vn}),upWind:et({...Za,bodyY:.68,pitch:.3,twist:.5,aLx:-.9,aLz:.4,eL:-2,aRx:.4,aRz:.3,eR:-1.6}),upper:et({bodyY:1.05,pitch:-.3,twist:-.4,headX:-.4,aLx:-.6,aLz:.6,eL:-1.4,aRx:-3,aRz:.1,eR:-.2,lLx:-.3,kL:.2,lRx:.4,kR:.4}),sprint:et({bodyY:.85,pitch:.55,headX:-.45,aLx:-1,aLz:.3,eL:-1.9,aRx:-.8,aRz:.3,eR:-2,lLx:-1,kL:1.1,lRx:.9,kR:.5})},OM={id:"pound",name:"Ground Pound",label:"Pound",cd:4,start(n,t,e,i){n.face(t,4),n.grounded?(i.phase="hop",n.vel.set(n.vel.x*.3,9.5,n.vel.z*.3),n.grounded=!1,n.pos.y+=.02):i.phase="dive",e.sfx("jump")},update(n,t,e,i){if(i.phase==="hop"&&(i.t>.24||n.vel.y<1.5)&&(i.phase="dive"),i.phase==="dive"){let s=n.dir;n.vel.set(s.x*3,-26,s.z*3),i.grav=0}return i.phase==="recover"?i.t-i.rt>.28:i.t>1.6},land(n,t,e){e.phase="recover",e.rt=e.t,e.grav=1,n.vel.set(0,0,0);let i=2.6*(1+n.mods.poundR);t.shock(n,n.pos.x,n.pos.y,n.pos.z,i);for(let s of n.foesNear?n.foesNear():[n.foeRef]){if(!s)continue;let r=Li(n,s);r.d<i&&r.dy>-.6&&r.dy<1.8&&n.hitDirect(s,t,"pound")}t.perks?.ev(n,"poundLand",{x:n.pos.x,y:n.pos.y,z:n.pos.z,R:i})},pose(n,t){return t.phase==="hop"?{p:oi.hop,rate:20}:t.phase==="dive"?{p:oi.dive,rate:26}:{p:oi.slam,rate:30}},aiWhen:(n,t,e,i)=>e<2.4&&Math.abs(i)<1.2},zM={id:"grab",name:"Grab",label:"Grab",cd:7,start(n,t,e,i){n.face(t,n.perks&&n.perks.has("b_stretch")?4.5:3),i.phase="reach"},update(n,t,e,i,s){let r=n.dir;if(i.phase==="reach")c0(n,t,e,i)&&(i.phase=n.perks&&n.perks.has("b_swing")?"swing":"hold",i.swung=new Set,i.rev=0);else if(i.phase==="hold"){if(n.vel.set(0,0,0),Pc(t,i))return i.phase="miss",i.ht=i.t,!1;t&&(t.state==="grabbed"||t.puppetMode)&&t.holdAt(n.pos.x+r.x*.45,n.pos.y+1.75,n.pos.z+r.z*.45,n.yaw),i.t-i.ht>.38&&(i.phase="toss",i.ht=i.t,t&&n.hitDirect(t,e,"throw",!0),h0(n,t,e,i)&&(i.phase="hold",i.ht=i.t+.05))}else if(i.phase==="swing"){if(n.vel.set(0,0,0),Pc(t,i))return i.phase="miss",i.ht=i.t,!1;let a=i.t-i.ht;n.yaw+=(6+Math.min(10,a*16))*(s||1/60);let o=1.55*n.scale,l=n.pos.x+Math.sin(n.yaw)*o,c=n.pos.z+Math.cos(n.yaw)*o;t&&t.holdAt(l,n.pos.y+1.15*n.scale,c,n.yaw);let h=Math.floor(a/.38);h!==i.rev&&(i.rev=h,i.swung.clear(),e.sfx("swing",1));for(let u of n.foesNear?n.foesNear():[])!u||u===t||i.swung.has(u)||!u.hittable()||Math.hypot(u.pos.x-l,u.pos.z-c)<1.6&&Math.abs(u.pos.y-n.pos.y)<2&&(i.swung.add(u),n.hitDirect(u,e,"swingHit"));a>1.15&&(i.phase="toss",i.ht=i.t,t&&n.hitDirect(t,e,"swingThrow",!0),e.cam?.addTrauma(.4))}else{if(i.phase==="toss")return i.t-i.ht>.28;if(i.phase==="miss")return i.t-i.ht>.25}return!1},pose(n,t){return t.phase==="hold"?{p:oi.lift,rate:16}:t.phase==="swing"?{p:oi.reach,rate:20}:t.phase==="toss"?{p:oi.toss,rate:30}:{p:oi.reach,rate:28}},aiWhen:(n,t,e)=>e<1.8&&(t.state==="guard"||t.state==="blockstun"||Math.random()<.3)},FM={id:"rage",name:"Rage Rush",label:"Rage",ult:!0,start(n,t,e,i){let s=n.face(t,10);i.phase=s>1.6&&s<10?"run":"flurry",i.n=0,i.ft=0,n.invuln=3,e.onUlt(n,this)},update(n,t,e,i,s){if(i.phase==="run"){if(!t)return i.phase="flurry",i.ft=i.t,!1;let r=Li(n,t);return n.yaw=Math.atan2(r.dx,r.dz),n.vel.set(r.dx/r.d*22,n.vel.y,r.dz/r.d*22),(r.d<1.4||i.t>.4)&&(i.phase="flurry",i.ft=i.t,n.vel.x=n.vel.z=0),!1}if(i.phase==="flurry"){let r=n.dir;if(n.vel.x=r.x*1.6,n.vel.z=r.z*1.6,i.t-i.ft>=i.n*.075+.05){i.n++;let a=t?Li(n,t):null;a&&a.d<2.1&&Math.abs(a.dy)<1.6?(n.yaw=Math.atan2(a.dx,a.dz),n.hitDirect(t,e,"rush")):e.sfx("swing",.5),i.n>=7&&(i.phase="upper",i.ut=i.t)}return!1}if(i.phase==="upper"){if(n.vel.x=n.vel.z=0,!i.hitDone&&i.t-i.ut>.13){i.hitDone=!0;let r=t?Li(n,t):null;r&&r.d<2.2&&Math.abs(r.dy)<1.8&&n.hitDirect(t,e,"rushEnd"),e.perks?.ev(n,"rageEnd")}return i.t-i.ut>.5}return!0},end(n){n.invuln=0},pose(n,t){return t.phase==="run"?{p:oi.sprint,rate:26}:t.phase==="flurry"?{p:t.n%2?oi.punchR:oi.punchL,rate:60}:{p:t.t-t.ut<.13?oi.upWind:oi.upper,rate:40}},aiWhen:(n,t,e)=>e<6},ts={throwWind:et({bodyY:.9,pitch:.05,twist:-.5,aLx:-1.2,aLz:.4,eL:-1.4,aRx:-2.6,aRz:.5,eR:-1.4,...vn}),throw:et({bodyY:.88,pitch:.2,twist:.6,aLx:-.4,aLz:.7,eL:-1,aRx:-1.6,aRz:.15,eR:-.05,...vn}),crouch:et({...Za,bodyY:.66,pitch:.45,aLx:.5,aLz:.5,eL:-.4,aRx:-.9,aRz:.5,eR:-.8}),zip:et({bodyY:.9,pitch:.75,headX:-.5,twist:.5,aLx:1.1,aLz:.5,eL:-.2,aRx:-1.4,aRz:-.8,eR:0,lLx:-1.1,kL:1.3,lRx:.9,kR:.6}),finWind:et({bodyY:.8,pitch:.2,twist:-.6,aLx:-.6,aLz:.6,eL:-1.2,aRx:-1.4,aRz:1.3,eR:-.4,...vn}),fin:et({bodyY:.9,pitch:-.2,twist:.5,headX:-.3,aLx:.3,aLz:.8,eL:-.6,aRx:-2.9,aRz:-.2,eR:0,lLx:-.4,kL:.3,lRx:.4,kR:.3})},BM={id:"kunai",name:"Kunai",label:"Kunai",cd:4,start(n,t,e,i){n.face(t,30),n.grounded||(n.vel.y=Math.max(n.vel.y,2),i.grav=.3),n.vel.x*=.3,n.vel.z*=.3},update(n,t,e,i){if(!i.thrown&&i.t>.08){i.thrown=!0;let s=n.dir,r=n.pos.x+s.x*.5,a=n.pos.y+1.45,o=n.pos.z+s.z*.5,l=r+s.x*20,c=a,h=o+s.z*20;t&&!t.ko&&Li(n,t).d<30&&(l=t.pos.x,c=t.pos.y+1.1,h=t.pos.z);let u=l-r,d=c-a,f=h-o,g=Math.hypot(u,d,f)||1,y=3+(n.mods.kunaiN|0);for(let m=0;m<y;m++){let p=(m-(y-1)/2)*.09,_=Math.cos(p),T=Math.sin(p),b=(u*_+f*T)/g,w=(-u*T+f*_)/g;e.shoot(n,r,a,o,b*30,d/g*30,w*30)}e.sfx("swing",.8)}return i.t>.3},pose(n,t){return{p:t.t<.08?ts.throwWind:ts.throw,rate:40}},aiWhen:(n,t,e)=>e>3.5&&e<16},HM={id:"step",name:"Shadow Step",label:"Step",cd:7,cdMod:"stepCd",start(n,t,e,i){let s=n.world,r=n.pos.clone(),a=new L,o=!1;if(t&&!t.ko){let c=Li(n,t);if(Math.hypot(c.d,c.dy)<10){o=!0;let h=Math.sin(t.yaw),u=Math.cos(t.yaw);a.set(t.pos.x-h*1.3,t.pos.y,t.pos.z-u*1.3)}}if(!o){let c=n.dir;a.copy(n.pos);for(let h=0;h<12;h++)a.x+=c.x*.5,a.z+=c.z*.5,s.resolveXZ(a,n.r,n.h)}s.resolveXZ(a,n.r,n.h);let l=s.groundAt(a.x,a.z,n.r*.6,a.y+.05);a.y<l&&(a.y=l),n.pos.copy(a),n.vel.set(0,0,0),n.grounded=a.y-l<.05,n.grounded||(i.grav=.2),t&&(n.yaw=Math.atan2(t.pos.x-n.pos.x,t.pos.z-n.pos.z)),n.iframes=.25,n.mods.ambush&&(n.ambushT=1.5),e.blink(n,r)},update(n,t,e,i){return i.t>.14},pose(){return{p:ts.crouch,rate:40}},aiWhen:(n,t,e)=>e>2.5&&e<10||e<3&&(t.state==="guard"||t.state==="blockstun")},GM={id:"cuts",name:"Thousand Cuts",label:"Cuts",ult:!0,start(n,t,e,i){let s=t?Li(n,t):null;i.ok=s&&Math.hypot(s.d,s.dy)<14&&t.hittable(),i.n=0,i.zt=0,i.phase=i.ok?"zip":"done",n.invuln=3,i.grav=0,i.ghost=!0,i.trail=!0,e.onUlt(n,this),i.ok&&this.newZip(n,t,i)},newZip(n,t,e){let i=Math.random()*Qn,s=t.pos.y+.2+Math.random()*.9;e.ax=t.pos.x+Math.cos(i)*2.7,e.az=t.pos.z+Math.sin(i)*2.7,e.ay=s,e.bx=t.pos.x-Math.cos(i)*2.7,e.bz=t.pos.z-Math.sin(i)*2.7,e.by=s+(Math.random()-.5)*.6,e.zt=e.t,e.hit=!1,n.pos.set(e.ax,e.ay,e.az),n.grounded=!1,n.yaw=Math.atan2(e.bx-e.ax,e.bz-e.az)},update(n,t,e,i){if(i.phase==="done")return i.t>.2;if(i.phase==="zip"){let s=Ie((i.t-i.zt)/.1,0,1);if(n.pos.set(i.ax+(i.bx-i.ax)*s,i.ay+(i.by-i.ay)*s,i.az+(i.bz-i.az)*s),n.vel.set((i.bx-i.ax)/.1,0,(i.bz-i.az)/.1),!i.hit&&s>.45&&(i.hit=!0,n.hitDirect(t,e,"cut")),s>=1)if(i.n++,i.n>=5){i.phase="final",i.ft=i.t;let r=t.pos.x-n.pos.x,a=t.pos.z-n.pos.z,o=l0(r,a);n.pos.set(t.pos.x-r/o*1.2,t.pos.y,t.pos.z-a/o*1.2),n.world.resolveXZ(n.pos,n.r,n.h),n.yaw=Math.atan2(t.pos.x-n.pos.x,t.pos.z-n.pos.z),n.vel.set(0,0,0),i.ghost=!1}else this.newZip(n,t,i);return!1}return i.phase==="final"&&(n.vel.set(0,0,0),!i.fin&&i.t-i.ft>.16&&(i.fin=!0,n.hitDirect(t,e,"cutEnd")),i.t-i.ft>.5)},end(n,t){n.invuln=0,t.phase!=="done"&&n.vel.set(0,0,0)},pose(n,t){return t.phase==="zip"?{p:ts.zip,rate:50}:t.phase==="final"?{p:t.t-t.ft<.16?ts.finWind:ts.fin,rate:40}:{p:ts.crouch,rate:30}},aiWhen:(n,t,e)=>e<11},cd={pL:et({bodyY:.86,pitch:.2,twist:-.6,aLx:-1.6,aLz:.55,eL:-.05,aRx:-.9,aRz:.4,eR:-2.1,...vn}),pR:et({bodyY:.86,pitch:.2,twist:.7,aLx:-.9,aLz:.4,eL:-2.1,aRx:-1.6,aRz:.6,eR:-.05,...vn}),kF:et({bodyY:.94,pitch:-.25,aLx:-1,aLz:.45,eL:-1.8,aRx:-.4,aRz:.55,eR:-1.5,lLx:.15,lLz:.1,kL:.3,lRx:-1.5,lRz:.05,kR:.05}),kH:et({bodyY:.94,pitch:-.2,roll:.3,aLx:-.5,aLz:.9,eL:-1.2,aRx:-.9,aRz:.4,eR:-1.9,lLx:-1.2,lLz:.9,kL:.3,lRx:.2,lRz:.1,kR:.4}),finWind:et({...Za,bodyY:.7,pitch:.3,aLx:-1.1,aLz:.4,eL:-1.8,aRx:-.6,aRz:.4,eR:-2}),fin:et({bodyY:1.15,roll:-.45,spin:Math.PI/2,headX:.1,aLx:-.3,aLz:1.1,eL:-.9,aRx:.5,aRz:.8,eR:-.6,lLx:-1.4,lLz:.15,kL:2,lRx:-.1,lRz:1.5,kR:.02})},hd=["pL","pR","kF","pL","kH","pR","kF","kH"],VM={id:"strikes",name:"Thousand Strikes",label:"Strikes",ult:!0,start(n,t,e,i){let s=t?Li(n,t):null;if(i.ok=s&&Math.hypot(s.d,s.dy)<14&&t.hittable(),i.n=0,i.phase=i.ok?"in":"done",n.invuln=3,i.grav=0,e.onUlt(n,this),!i.ok)return;let r=n.pos.clone(),a=Math.max(.001,s.d);n.pos.set(t.pos.x-s.dx/a*1.1,t.pos.y,t.pos.z-s.dz/a*1.1),n.world.resolveXZ(n.pos,n.r,n.h),n.yaw=Math.atan2(t.pos.x-n.pos.x,t.pos.z-n.pos.z),n.vel.set(0,0,0),n.grounded=n.pos.y<.05,e.blink(n,r),i.next=.08},update(n,t,e,i){if(i.phase==="done")return i.t>.2;let s=Li(n,t);if(s.d>1.3||Math.abs(s.dy)>.3){let r=Math.max(.001,s.d);n.pos.set(t.pos.x-s.dx/r*1.1,t.pos.y,t.pos.z-s.dz/r*1.1),n.world.resolveXZ(n.pos,n.r,n.h)}return n.yaw=Math.atan2(t.pos.x-n.pos.x,t.pos.z-n.pos.z),n.vel.set(0,0,0),i.phase==="in"&&i.t>=i.next?(n.hitDirect(t,e,"strike"),i.n++,i.next=i.t+.06,i.n>=hd.length&&(i.phase="wind",i.ft=i.t),!1):(i.phase==="wind"&&i.t-i.ft>.12&&(i.phase="fin",n.hitDirect(t,e,"strikeEnd")),i.phase==="fin"?(i.grav=1,i.t-i.ft>.42):i.t>2)},end(n){n.invuln=0},pose(n,t){return t.phase==="in"?{p:cd[hd[Math.max(0,t.n-1)%hd.length]],rate:60}:t.phase==="wind"?{p:cd.finWind,rate:40}:t.phase==="fin"?{p:cd.fin,rate:45}:{p:ts.crouch,rate:30}},aiWhen:(n,t,e)=>e<11},Ur={bash:et({bodyY:.84,pitch:.45,headX:-.35,twist:-.4,aLx:-1.55,aLz:-.25,eL:-.35,aRx:.5,aRz:.4,eR:-.6,lLx:-1,kL:1,lRx:.8,kR:.4}),whirl:et({bodyY:.86,pitch:.05,aLx:-1.5,aLz:1.25,eL:-.3,aRx:-1.5,aRz:1.3,eR:-.02,...vn}),leap:et({bodyY:1,pitch:-.25,headX:-.3,aLx:-2.9,aLz:.1,eL:-.3,aRx:-2.95,aRz:.05,eR:-.2,lLx:-1.3,kL:1.8,lRx:-.3,kR:1.2}),smash:et({...Za,bodyY:.62,pitch:.7,headX:-.4,aLx:-.7,aLz:.3,eL:-.3,aRx:-.6,aRz:.05,eR:-.02})},WM={id:"bash",name:"Shield Bash",label:"Bash",cd:4,start(n,t,e,i){n.face(t,9),i.phase="charge",e.sfx("dash")},update(n,t,e,i){let s=n.dir;return i.phase==="charge"?(n.vel.x=s.x*18,n.vel.z=s.z*18,t&&n.strikeSphere(t,e,"bash",1,1.15,.85)&&(i.phase="recover",i.rt=i.t,n.vel.x*=.15,n.vel.z*=.15),i.phase==="charge"&&i.t>.32&&(i.phase="recover",i.rt=i.t),!1):(n.friction(1/60,10),i.t-i.rt>.28)},pose(){return{p:Ur.bash,rate:30}},aiWhen:(n,t,e)=>e>2&&e<8||(t.state==="guard"||t.state==="blockstun")&&e<3},XM={id:"whirl",name:"Whirlwind",label:"Spin",cd:7,start(n,t,e,i){n.armor=!0,i.next=.1,i.hits=0,i.trail=!0,e.sfx("swing",1)},update(n,t,e,i){if(n.vel.x=n.move.x*4,n.vel.z=n.move.z*4,i.t>=i.next&&t){let r=i.t>=.86;i.next+=.18;let a=Li(n,t);a.d<(r?2.2:2.1)&&a.dy>-.8&&a.dy<1.8?n.hitDirect(t,e,r?"whirlEnd":"whirl"):e.sfx("swing",.7),r&&(i.next=99)}return i.t>1},end(n){n.armor=!1},pose(n,t){return{p:Ur.whirl,rate:30,spin:t.t*17}},aiWhen:(n,t,e)=>e<2.3},YM={id:"judgment",name:"Judgment",label:"Judge",ult:!0,start(n,t,e,i){n.invuln=3;let s=n.pos.x+n.dir.x*6,r=n.pos.z+n.dir.z*6;if(t&&!t.ko){let l=Li(n,t);l.d<14&&(s=t.pos.x,r=t.pos.z,n.yaw=Math.atan2(l.dx,l.dz))}let a=15,o=.85;n.vel.set((s-n.pos.x)/o*.5,a,(r-n.pos.z)/o*.5),n.grounded=!1,n.pos.y+=.02,i.phase="leap",e.onUlt(n,this),e.sfx("jump2")},update(n,t,e,i){if(i.phase==="leap"&&n.vel.y<0&&(i.phase="hang",i.ht=i.t,i.grav=0,n.vel.set(0,0,0)),i.phase==="hang"&&(n.vel.set(0,0,0),t&&(n.yaw=Math.atan2(t.pos.x-n.pos.x,t.pos.z-n.pos.z)),i.t-i.ht>.16&&(i.phase="slam",i.trail=!0)),i.phase==="slam"){let s=0,r=0;t&&!t.ko&&(s=Ie((t.pos.x-n.pos.x)*3,-10,10),r=Ie((t.pos.z-n.pos.z)*3,-10,10)),n.vel.set(s,-32,r)}return i.phase==="recover"?i.t-i.rt>.45:i.t>2.5},land(n,t,e){if(e.phase==="leap")return;e.phase="recover",e.rt=e.t,e.grav=1,e.trail=!1,n.vel.set(0,0,0);let i=4.5*(1+n.mods.judgR);t.shock(n,n.pos.x,n.pos.y,n.pos.z,i,!0);for(let s of n.foesNear?n.foesNear():[n.foeRef]){if(!s)continue;let r=Li(n,s);r.d<i&&r.dy>-1&&r.dy<2.5&&n.hitDirect(s,t,"judgment")}},end(n){n.invuln=0},pose(n,t){return t.phase==="leap"||t.phase==="hang"?{p:Ur.leap,rate:18}:t.phase==="slam"?{p:Ur.smash,rate:26}:{p:Ur.smash,rate:20}},aiWhen:(n,t,e)=>e<12},Or={shoulder:et({bodyY:.82,pitch:.6,twist:-.7,headX:-.5,aLx:-.6,aLz:-.2,eL:-2.2,aRx:.3,aRz:.3,eR:-1.2,lLx:-1.1,kL:1.2,lRx:.9,kR:.5}),arch:et({bodyY:.9,pitch:-1.1,headX:-.6,aLx:-2.9,aLz:.2,eL:-.3,aRx:-2.9,aRz:.2,eR:-.3,lLx:.3,kL:.9,lRx:.3,kR:.9}),hookThrow:et({bodyY:.9,pitch:.05,twist:-.3,aLx:-.8,aLz:.4,eL:-1.5,aRx:-2.2,aRz:.1,eR:-.05,...vn}),hookZip:et({bodyY:.95,pitch:-.2,headX:-.2,aRx:-2.6,aRz:.1,eR:-.05,aLx:.4,aLz:.5,eL:-.6,lLx:-.9,kL:1.4,lRx:-.2,kR:.9}),lance:et({bodyY:.84,pitch:.45,headX:-.35,twist:.5,aLx:-1.4,aLz:-.2,eL:-1.5,aRx:-1.55,aRz:.05,eR:-.02,lLx:-1,kL:1,lRx:.8,kR:.4}),cry:et({bodyY:.9,pitch:-.2,headX:-.5,aLx:-2.6,aLz:.6,eL:-.3,aRx:-2.8,aRz:.4,eR:-.2,lLx:-.5,lLz:.2,kL:.5,lRx:.4,lRz:.2,kR:.4})};function u0(n,t,e,i,s,r,a,o,l={}){let c=n.dir;if(i.phase==="run"){if(l.steer&&Math.hypot(n.move.x,n.move.z)>.2&&n.turnTo(Math.atan2(n.move.x,n.move.z),5,1/60),n.vel.x=c.x*r,n.vel.z=c.z*r,i.t>.04){for(let h of n.foesNear?n.foesNear():[t])if(!(!h||i.hitSet&&i.hitSet.has(h)||!n.strikeSphere(h,e,s,o,1.2,.85,l.ex))){if(l.pierce){(i.hitSet||(i.hitSet=new Set)).add(h);continue}i.phase="recover",i.rt=i.t,n.vel.x*=.12,n.vel.z*=.12;break}}return i.phase==="run"&&i.t>a&&(i.phase="recover",i.rt=i.t),!1}return n.friction(1/60,10),i.t-i.rt>.3}var qM={id:"charge",name:"Shoulder Charge",label:"Charge",cd:6,start(n,t,e,i){n.face(t,10),i.phase="run",n.armor=!0,e.sfx("dash")},update(n,t,e,i){let s=n.perks&&n.perks.has("b_unstop");return u0(n,t,e,i,"shoulder",20,s?.62:.45,.95,s?{pierce:!0,ex:{kb:[21,4],ln:1}}:{})},end(n){n.armor=!1},pose(n,t){return{p:t.phase==="run"?Or.shoulder:oi.toss,rate:30}},aiWhen:(n,t,e)=>e>2.5&&e<9},$M={id:"suplex",name:"Suplex",label:"Suplex",cd:8,start(n,t,e,i){n.face(t,3),i.phase="reach"},update(n,t,e,i){let s=n.dir;if(i.phase==="reach")c0(n,t,e,i)&&(i.phase="lift");else if(i.phase==="lift"){if(n.vel.set(0,0,0),Pc(t,i))return i.phase="miss",i.ht=i.t,!1;t&&(t.state==="grabbed"||t.puppetMode)&&t.holdAt(n.pos.x+s.x*.15,n.pos.y+2.25,n.pos.z+s.z*.15,n.yaw),i.t-i.ht>.32&&(i.phase="slam",i.ht=i.t,t&&(t.holdAt(n.pos.x-s.x*.9,n.pos.y+1.2,n.pos.z-s.z*.9,n.yaw),n.hitDirect(t,e,"suplexSlam",!0)),e.shock(n,n.pos.x-s.x*1.1,n.pos.y,n.pos.z-s.z*1.1,1.6))}else{if(i.phase==="slam")return i.t-i.ht>.22&&h0(n,t,e,i)?(i.phase="lift",i.ht=i.t,!1):i.t-i.ht>.4;if(i.phase==="miss")return i.t-i.ht>.25}return!1},pose(n,t){return t.phase==="lift"?{p:oi.lift,rate:16}:t.phase==="slam"?{p:Or.arch,rate:26}:{p:oi.reach,rate:28}},aiWhen:(n,t,e)=>e<1.8&&(t.state==="guard"||t.state==="blockstun"||Math.random()<.3)},ZM={id:"smoke",name:"Smoke Bomb",label:"Smoke",cd:9,start(n,t,e,i){n.hidden=1.8,n.iframes=.45,n.mods.ambush&&(n.ambushT=2.2);let s=n.dir;n.vel.set(-s.x*7,n.grounded?0:Math.max(n.vel.y,2),-s.z*7),e.smoke(n)},update(n,t,e,i){return n.friction(1/60,8),i.t>.22},pose(){return{p:ts.crouch,rate:40}},aiWhen:(n,t,e)=>e<3&&(t.state==="attack"||t.state==="skill")||n.hp<n.maxHp*.35&&e<6};function JM(n){let t=n.world;if(!t)return null;let e=n.move.x,i=n.move.z,s=Math.hypot(e,i);if(s<.2){let h=n.dir;e=h.x,i=h.z,s=1}e/=s,i/=s;let r=n.pos.x,a=n.pos.y+1.2,o=n.pos.z,l=null,c=1/0;for(let h of t.boxes){if(h.maxY<n.pos.y+.4)continue;let u=Ie(r+e*4,h.minX+.35,h.maxX-.35),d=Ie(o+i*4,h.minZ+.35,h.maxZ-.35),f=u-r,g=d-o,y=Math.hypot(f,g)||.001,m=Math.hypot(y,h.maxY-a);if(m>17)continue;let p=(f*e+g*i)/y;if(p<.35&&y>1.5)continue;let _=m*(2-p);_<c&&(c=_,l={x:u,y:h.maxY,z:d,top:!0})}if(!l){let h=t.half-.6,u=1/0;e>.01&&(u=Math.min(u,(h-r)/e)),e<-.01&&(u=Math.min(u,(-h-r)/e)),i>.01&&(u=Math.min(u,(h-o)/i)),i<-.01&&(u=Math.min(u,(-h-o)/i)),u>1.5&&u<16&&(l={x:r+e*u,y:Math.min(5.2,n.pos.y+3.5),z:o+i*u,top:!1})}return l}var jM={id:"grapple",name:"Grappling Hook",label:"Hook",cd:5,start(n,t,e,i){i.grav=.3,n.vel.x*=.3,n.vel.z*=.3;let s=null,r=1/0;for(let o of n.foesNear?n.foesNear():[t]){if(!o||!o.hittable())continue;let l=Li(n,o),c=n.dir,h=(l.dx*c.x+l.dz*c.z)/l.d,u=Math.hypot(l.d,l.dy);u<13&&l.d>2&&(h>.3||l.d<8)&&u<r&&(r=u,s=o)}if(s){i.phase="pull",i.target=s,n.yaw=Math.atan2(s.pos.x-n.pos.x,s.pos.z-n.pos.z),n.ropeTo=s.chest(new L),e.sfx("kunai");return}let a=JM(n);if(!a){i.phase="miss";let o=n.abil.indexOf(this);o>=0&&o<2&&(n.cd[o]=Math.min(n.cd[o],.8));return}i.phase="shoot",i.a=a,i.sx=n.pos.x,i.sy=n.pos.y,i.sz=n.pos.z,i.ty=a.top?a.y+.15:a.y,i.dur=Ie(Math.hypot(a.x-i.sx,i.ty-i.sy,a.z-i.sz)/26,.18,.7),n.yaw=Math.atan2(a.x-n.pos.x,a.z-n.pos.z),n.ropeTo=new L(a.x,a.y,a.z),e.sfx("kunai")},update(n,t,e,i){if(i.phase==="miss")return n.ropeTo=null,i.t>.15;if(i.phase==="pull"){let o=i.target;return o&&o.chest(n.ropeTo),!i.hit&&i.t>.1&&(i.hit=!0,o&&n.hitDirect(o,e,"hookPull")),i.t>.32?(n.ropeTo=null,!0):!1}if(i.phase==="shoot")return i.t>.08&&(i.phase="zip",i.zt=i.t,i.noPhys=!0,i.ghost=!0,n.grounded=!1,e.sfx("chase")),!1;let s=Ie((i.t-i.zt)/i.dur,0,1),r=s*s*(3-2*s),a=i.a;return n.pos.set(i.sx+(a.x-i.sx)*r,i.sy+(i.ty-i.sy)*r+Math.sin(Math.PI*s)*.9,i.sz+(a.z-i.sz)*r),n.vel.set((a.x-i.sx)/i.dur,0,(a.z-i.sz)/i.dur),s>=1?(n.ropeTo=null,i.noPhys=!1,i.ghost=!1,a.top?(n.pos.set(a.x,a.y,a.z),n.vel.set(0,0,0),n.grounded=!0,n.resetAir()):(n.vel.set(0,5,0),n.wallT=.2),!0):!1},end(n){n.ropeTo=null},pose(n,t){return{p:t.phase==="zip"?Or.hookZip:Or.hookThrow,rate:32}},aiWhen:(n,t,e)=>e>4&&e<12},KM={id:"lance",name:"Lance Charge",label:"Lance",cd:8,start(n,t,e,i){n.face(t,14),i.phase="run",n.armor=!0,i.trail=!0,e.sfx("dash")},update(n,t,e,i){return u0(n,t,e,i,"lance",21,.6,1.4)},end(n){n.armor=!1},pose(n,t){return{p:t.phase==="run"?Or.lance:Ur.bash,rate:30}},aiWhen:(n,t,e)=>e>3&&e<12},QM={id:"cry",name:"War Cry",label:"Cry",cd:12,start(n,t,e,i){n.buffT=5,n.vel.x*=.2,n.vel.z*=.2,e.cry(n)},update(n,t,e,i){return i.t>.45},pose(){return{p:Or.cry,rate:26}},aiWhen:(n,t,e)=>e<7&&n.buffT<=0},tS={id:"pile",name:"Piledriver",label:"Pile",cd:0,start(n,t,e,i){if(i.phase="catch",i.grav=0,!t||!e.grab(n,t)){i.phase="done",i.grav=1;return}i.broken=!1,n.vel.set(0,5,0),n.grounded=!1,n.pos.y+=.02,e.sfx("grab")},update(n,t,e,i){if(i.phase==="done")return i.t>.15;if(i.phase==="recover")return i.t-i.rt>.35;if(Pc(t,i))return i.phase="done",i.grav=1,!1;let s=n.dir;if(i.phase==="catch")n.vel.set(0,i.t<.12?5:0,0),t&&t.holdAt(n.pos.x+s.x*.25,n.pos.y+2.2,n.pos.z+s.z*.25,n.yaw),i.t>.2&&(i.phase="dive");else if(i.phase==="dive"&&(n.vel.set(0,-30,0),t&&t.holdAt(n.pos.x+s.x*.25,n.pos.y+.6,n.pos.z+s.z*.25,n.yaw),n.grounded&&this.land(n,e,i),i.t>1.6))return!0;return!1},land(n,t,e){if(e.phase!=="dive")return;e.phase="recover",e.rt=e.t,e.grav=1,n.vel.set(0,0,0);let i=e.foe;i&&(i.holdAt(n.pos.x,n.pos.y+.3,n.pos.z,n.yaw),n.hitDirect(i,t,"piledriver",!0)),t.shock(n,n.pos.x,n.pos.y,n.pos.z,2.6,!0),t.callout?.("Piledriver!",n)},pose(n,t){return t.phase==="catch"?{p:oi.lift,rate:22}:t.phase==="dive"?{p:oi.dive,rate:26}:{p:oi.slam,rate:26}},aiWhen:()=>!1},Fi={pound:OM,grab:zM,rage:FM,kunai:BM,step:HM,cuts:GM,strikes:VM,bash:WM,whirl:XM,judgment:YM,charge:qM,suplex:$M,smoke:ZM,grapple:jM,lance:KM,cry:QM,pile:tS},Ic=class{constructor(t,e){this.world=e;let i=new $i(.055,.42,6);i.rotateX(Math.PI/2);let s=new be({color:1382175});this.list=Array.from({length:24},()=>{let r=new Mt(i,s);return r.visible=!1,t.add(r),{m:r,v:new L,life:0,owner:null,target:null,live:!1}}),this.i=0,this.tmp=new L}spawn(t,e,i,s,r,a,o,l,c){let h=this.list[this.i];this.i=(this.i+1)%this.list.length,h.m.position.set(i,s,r),h.v.set(a,o,l),h.life=1.2,h.owner=t,h.target=e,h.live=c,h.dodged=!1,h.m.visible=!0,h.m.lookAt(this.tmp.set(i+a,s+o,r+l))}update(t,e){if(t<=0)return;let i=this.world,s=$e.kunai;for(let r of this.list){if(r.life<=0)continue;r.life-=t;let a=r.m.position;a.addScaledVector(r.v,t);let o=i.half-.1,l=r.life<=0||a.y<.05||Math.abs(a.x)>o||Math.abs(a.z)>o;if(!l){for(let c of i.boxes)if(a.x>c.minX&&a.x<c.maxX&&a.z>c.minZ&&a.z<c.maxZ&&a.y<c.maxY){l=!0;break}}if(!l&&r.live){let c=r.owner&&r.owner.foesNear?r.owner.foesNear():[r.target];for(let h of c)if(!(!h||!h.hittable()||h.hurtDist(a.x,a.y,a.z)>=s.r+.42*h.scale)){if(h.iframes>0){r.dodged||(r.dodged=!0,e.onDodge?.(h,r.owner));continue}e.onHit(r.owner,h,s,a.x,a.y,a.z),l=!0;break}}l&&(r.life=0,r.m.visible=!1)}}clear(){for(let t of this.list)t.life=0,t.m.visible=!1}};var He={brawler:{id:"brawler",name:"Brawler",blurb:"Fists, kicks and throws. Tough and straightforward.",hp:110,speed:1,jump:1,airDashes:1,wallClimbs:1,chip:1,parry:.16,moves:{ground:"jab",air:["airKick","airKick","airSlam"],dash:"dashKick"},abilities:["pound","grab","rage"],gear:"fists",idle:"guard",stats:{Health:.75,Speed:.65,Power:.7,Range:.4}},ninja:{id:"ninja",name:"Ninja",blurb:"Fast and fragile, with kunai and teleports.",hp:85,speed:1.15,jump:1.05,airDashes:2,wallClimbs:2,chip:1,parry:.16,weapon:"karate",weapons:{karate:{name:"Karate",level:1,blurb:"Quick chops and kicks in long 5-hit chains, kunai and teleports. Fragile.",moves:{ground:"kar1",air:["kaAir","kaAir","kaAir","kaAxe"],dash:"kaDash"},abilities:["kunai","step","strikes"],gear:"karate",idle:"karate",stats:{Health:.45,Speed:1,Power:.5,Range:.45}},katana:{name:"Katana",level:1,blurb:"Fast katana combos with extra reach, kunai and teleports. Fragile.",moves:{ground:"nslash1",air:["nAir1","nAir1","nAirSlam"],dash:"nDash"},abilities:["kunai","step","cuts"],gear:"katana",idle:"blade",stats:{Health:.45,Speed:1,Power:.55,Range:.75}}}},knight:{id:"knight",name:"Knight",blurb:"Sword and shield. Slow, heavy hits and the best guard.",hp:125,speed:.9,jump:.9,airDashes:1,wallClimbs:1,chip:0,parry:.22,moves:{ground:"kslash1",air:["kAir1","kAir1","kAirSlam"],dash:"kDash"},abilities:["bash","whirl","judgment"],gear:"sword",idle:"knight",stats:{Health:1,Speed:.45,Power:1,Range:.85}}},Pi=Object.keys(He),vs=n=>Object.keys(He[n]&&He[n].weapons||{});function Ii(n,t){let e=He[n]||He.brawler;if(!e.weapons)return{...e,weapon:null,weaponName:null,key:e.id};let i=e.weapons[t]?t:e.weapon,s=e.weapons[i];return{...e,...s,id:e.id,name:e.name,weapon:i,weaponName:s.name,key:`${e.id}:${i}`}}var d0=n=>n.abilities.map(t=>Fi[t]);var Dc={dmg:0,hp:0,def:0,spd:0,cdr:0,ult:0,parry:0,dodge:0,airDash:0,climbs:0,poundR:0,grabR:0,throwDmg:0,stepCd:0,kunaiN:0,judgR:0,regen:0,heavyArmor:0,counter:0,ambush:0,execute:0,momentum:0,chargeArmor:0},eS={dmg:.25,hp:.25,def:.2,spd:.15,cdr:.3,ult:.5,parry:.08,dodge:.08,stepCd:.4},iS=.006,nS=.006,zr=new Set(["brawler"]),sS={brawler:["charge","suplex"],ninja:["smoke","grapple"],knight:["cry","lance"]},Ys={brawler:[{id:"inferno",name:"Inferno",icon:"flame",blurb:"Set everything on fire.",nodes:[{id:"b_burn",name:"Burning Fists",tier:1,what:"Every hit you land sets them on fire.",desc:"Your punches, kicks, throws and skills all burn: 3 damage a second for 2 seconds after each hit. Your fists are on fire."},{id:"b_ring",name:"Fire Ring",tier:2,what:"Ground Pound sends a ring of fire rolling outward.",desc:"When Ground Pound lands, a ring of fire rolls out about 7 meters and launches everyone it passes."},{id:"b_pillar",name:"Flame Uppercut",tier:3,choice:!0,what:"Your combo finisher erupts into a pillar of fire.",desc:"The launcher at the end of your ground combo bursts into a fire pillar that launches everyone around the target."},{id:"b_heat",name:"Heat Wave",tier:3,choice:!0,what:"Every 3rd punch throws a flaming fist.",desc:"Every third ground attack you throw also fires a flaming fist that flies forward and burns whoever it hits."},{id:"b_volcano",name:"Volcano",tier:4,what:"Rage Rush ends in a volcanic eruption.",desc:"Rage Rush finishes with five fire pillars erupting in a ring around you. Your Ultimate also charges 20% faster.",mods:{ult:.2}},{id:"b_phoenix",name:"Phoenix",tier:5,what:"Once a round, rise from a K.O. in an explosion of fire.",desc:"The first time you would be knocked out each round (or each wave run), you explode instead, launching everyone nearby, and come back with 30% health. Fire wings show it is ready."}]},{id:"titan",name:"Titan",icon:"mountain",blurb:"Big, heavy and impossible to stop.",nodes:[{id:"b_iron",name:"Iron Skin",tier:1,what:"Light hits can't make you flinch.",desc:"Jabs, kunai and other light hits no longer interrupt you (you still take 85% of the damage). Your arms are plated in iron."},{id:"b_quake",name:"Quake Step",tier:2,what:"Landing from a jump staggers everyone near you.",desc:"Land from a jump or a fall and the ground shakes: enemies within 3 meters are staggered for a moment."},{id:"b_unstop",name:"Unstoppable",tier:3,choice:!0,uses:"charge",what:"Your dash attack and Shoulder Charge plow through enemies.",desc:"Your dash attack and Shoulder Charge keep going through everyone they hit and carry them along, straight into walls."},{id:"b_counter",name:"Counterpunch",tier:3,choice:!0,what:"Blocking a hit punches back automatically.",desc:"Every time you block a hit, you instantly counter with a punch that knocks them back."},{id:"b_giant",name:"Giant",tier:4,what:"You grow 20% bigger, with more reach and heavier hits.",desc:"You are 20% bigger: longer reach, 12% more damage and harder knockback. (A bigger target, too.)",mods:{dmg:.12}},{id:"b_earth",name:"Earthshaker",tier:5,what:"Ground Pound splits the floor in an erupting line.",desc:"Ground Pound also cracks the floor in a line ahead of you that erupts spike by spike, launching everything on it. Your gauntlets turn to stone."}]},{id:"wrestler",name:"Wrestler",icon:"hand",blurb:"Grab them, throw them, never let go.",nodes:[{id:"b_stretch",name:"Stretch Grab",tier:1,uses:"grab",what:"Your arms stretch to grab from 3 meters away.",desc:"Grab and Suplex reach out with stretchy stick arms, grabbing from about 3 meters away and yanking them in.",mods:{grabR:1.8}},{id:"b_boom",name:"Explosive Throw",tier:2,what:"Thrown enemies explode when they land.",desc:"Anyone you throw, suplex or piledrive explodes when they hit a wall or the floor, hurting everyone around them."},{id:"b_chain",name:"Chain Grab",tier:3,choice:!0,what:"After a throw or suplex, you grab them again.",desc:"When a Grab or Suplex finishes, you snatch them again for a second throw if they are still in reach."},{id:"b_bowl",name:"Bowling",tier:3,choice:!0,what:"Throws fling them 60% farther, knocking over what they hit.",desc:"Throws send enemies much farther. They knock over anyone they crash into, and wall splats from throws hurt three times as much."},{id:"b_pile",name:"Piledriver",tier:4,what:"Your air slam grabs them and piledrives them into the floor.",desc:"When the slam at the end of your air combo connects, you grab them and drive them into the floor with a shockwave."},{id:"b_swing",name:"Giant Swing",tier:5,uses:"grab",what:"Grab spins your victim around, smashing everyone nearby.",desc:"Grab becomes a giant swing: you spin them around three times, hitting everyone nearby with their body, then hurl them away. You get a champion's cape."}]}],ninja:[{id:"shadow",name:"Shadow",icon:"moon",blurb:"Clones, smoke and hits from nowhere.",nodes:[{id:"n_clone",name:"Shadow Clone",tier:1,uses:"step",what:"Shadow Step leaves a clone that copies your next 3 attacks.",desc:"Shadow Step leaves a shadow clone behind. It slides in next to your target and copies your next 3 attacks at half power."},{id:"n_blind",name:"Blinding Smoke",tier:2,what:"Every dash leaves smoke that blinds enemies.",desc:"Your dashes leave a cloud of smoke. Enemies caught in it lose track of you for 2 seconds."},{id:"n_assassin",name:"Assassin",tier:3,choice:!0,what:"Hits from behind do 60% more damage.",desc:"Any hit that lands on an enemy's back does 60% more damage with a red flash. Shadow Step puts you right there."},{id:"n_vanish",name:"Vanish",tier:3,choice:!0,what:"Shadow Step turns you invisible for 2 seconds.",desc:"After Shadow Step or Smoke Bomb you are invisible for 2 seconds, and your first hit out of it does 40% more damage."},{id:"n_dance",name:"Shadow Dance",tier:4,what:"Your Ultimate summons two clones that fight beside you.",desc:"When you use your Ultimate, two shadow clones appear around your target and strike with you, finishing with a launch."},{id:"n_army",name:"Shadow Army",tier:5,what:"Two shadow clones follow you and copy every attack.",desc:"Two shadow clones follow you everywhere and copy every attack you make at reduced power, on whatever is nearest to them."}]},{id:"storm",name:"Storm",icon:"bolt",blurb:"Wind and lightning in the air.",nodes:[{id:"n_wind",name:"Wind Dash",tier:1,what:"Your dash leaves a slicing wind trail.",desc:"Every dash leaves a trail of ink-wind for half a second that cuts anyone who touches it. Your scarf grows long."},{id:"n_sky",name:"Sky Step",tier:2,what:"Triple jump, and air hits refresh your jumps and dashes.",desc:"You get a third jump, and every hit you land in the air gives your jumps and air dashes back."},{id:"n_lightning",name:"Lightning Step",tier:3,choice:!0,what:"Dash straight through enemies to strike them with lightning.",desc:"Your dash passes through enemies, and each one you pass is struck by lightning and stunned for a moment."},{id:"n_cyclone",name:"Cyclone Kick",tier:3,choice:!0,what:"Air attacks whip up a tornado that hits twice.",desc:"Every air attack that lands strikes a second time a moment later and drags nearby enemies into the wind."},{id:"n_hook",name:"Grapple Slam",tier:4,uses:"grapple",what:"Grappling Hook yanks enemies in and kicks them sky-high.",desc:"Grappling Hook pulls an enemy all the way to you and you finish with a launching kick. Zipping onto a ledge sends out a shockwave."},{id:"n_storm",name:"Storm God",tier:5,what:"While in the air, every hit calls down lightning.",desc:"Every hit you land while airborne calls a lightning bolt down on your target. Sparks crackle around you."}]},{id:"strike",name:"Strike",icon:"kunai",blurb:"Kunai, combos and the killing mark.",nodes:[{id:"n_bomb",name:"Exploding Kunai",tier:1,uses:"kunai",what:"Kunai stick in and explode a second later.",desc:"Kunai that hit stick into the enemy and explode a second later, hurting everyone close by."},{id:"n_endless",name:"Endless Chain",tier:2,what:"After your launcher, keep pressing Hit to chase and keep juggling.",desc:"After your launcher lands, pressing Hit chases them automatically, and air attacks that connect don't use up your air chain."},{id:"n_pressure",name:"Pressure Points",tier:3,choice:!0,what:"Every 5th hit in a combo stuns them.",desc:"Every fifth hit of a combo strikes a pressure point: extra damage and a stun with stars over their head."},{id:"n_ricochet",name:"Ricochet Kunai",tier:3,choice:!0,uses:"kunai",what:"Kunai bounce off one target into the next.",desc:"Every kunai that hits bounces up to two more times, to another enemy or back into the same one from a new angle."},{id:"n_rain",name:"Blade Rain",tier:4,uses:"kunai",what:"Kunai also rain down from the sky on your target.",desc:"When you throw kunai, eight more rain down from the sky around your target."},{id:"n_mark",name:"Death Mark",tier:5,what:"Marked enemies take 30% more damage, and the mark jumps on a K.O.",desc:"Your hits mark enemies for 8 seconds: marked enemies take 30% more damage, and when one is knocked out the mark jumps to the next."}]}],knight:[{id:"bulwark",name:"Bulwark",icon:"shield",blurb:"The shield is a weapon.",nodes:[{id:"k_mirror",name:"Mirror Shield",tier:1,what:"A perfect parry fires a sword beam back at them.",desc:"Every parry fires a beam of light straight back at the attacker. Your shield turns to polished silver."},{id:"k_boomer",name:"Shield Boomerang",tier:2,uses:"bash",what:"Shield Bash throws your shield like a boomerang.",desc:"Shield Bash throws your shield instead: it flies out and back, breaking guards on the way out and again on the way back."},{id:"k_fortress",name:"Fortress",tier:3,choice:!0,what:"Holding guard raises a dome that blocks from every side.",desc:"While you guard, a dome of light surrounds you: you block hits and projectiles from every direction."},{id:"k_retrib",name:"Retribution",tier:3,choice:!0,what:"Damage you block powers up your next hit.",desc:"Everything you block is stored in your sword (it glows red). Your next hit releases all of it as bonus damage."},{id:"k_unbreak",name:"Unbreakable",tier:4,what:"Nothing can break your guard, and parries come easier.",desc:"Guard breaks and grabs bounce off your guard, and your parry window is 60 ms longer.",mods:{parry:.06}},{id:"k_aegis",name:"Aegis",tier:5,what:"Parries blast out a launching shockwave and refresh your skills.",desc:"Every parry releases a shockwave that launches everyone around you and instantly refreshes Skill 1 and Skill 2. Winged helm included."}]},{id:"crusader",name:"Crusader",icon:"sun",blurb:"Holy light and burning judgment.",nodes:[{id:"k_radiant",name:"Radiant Blade",tier:1,what:"Every 4th hit sends a slash of light flying.",desc:"Every fourth hit you land sends a wave of light flying forward that cuts through everything. Your sword glows."},{id:"k_ring",name:"Burning Light",tier:2,what:"Judgment and your air slam leave burning rings of light.",desc:"Judgment and the slam at the end of your air combo leave a ring of holy fire on the ground that burns enemies standing in it."},{id:"k_smite",name:"Smite",tier:3,choice:!0,what:"Your combo finisher calls down a pillar of light.",desc:"The launcher at the end of your ground combo calls a pillar of light down on the target, launching everyone around it higher."},{id:"k_holy",name:"Holy Whirlwind",tier:3,choice:!0,uses:"whirl",what:"Whirlwind drags enemies in and hits everyone around.",desc:"Whirlwind becomes a tornado of light: it pulls enemies within 5 meters in and hits everyone around you."},{id:"k_rally",name:"Rallying Cry",tier:4,what:"War Cry heals and blasts enemies away; your Ultimate shouts one free.",desc:"War Cry also heals you 15% and blasts nearby enemies away. Using your Ultimate triggers a free War Cry."},{id:"k_avatar",name:"Avatar",tier:5,what:"Your Ultimate turns you into a giant knight of light for 8 seconds.",desc:"After your Ultimate you become a giant glowing knight for 8 seconds: 45% bigger, 30% more damage, light hits can't stop you, and every other swing sends a wave of light."}]},{id:"vanguard",name:"Vanguard",icon:"lance",blurb:"Charge in and never stop.",nodes:[{id:"k_pierce",name:"Piercing Charge",tier:1,what:"Your dash attack and Lance Charge go through everyone.",desc:"Your dash attack and Lance Charge travel 40% farther and pierce through every enemy in their path."},{id:"k_moment",name:"Momentum",tier:2,what:"Sprint for 1 second to make your next attack a guaranteed launch.",desc:"Run at full speed for a second and you glow gold: your next attack launches whatever it hits, with 20% more damage."},{id:"k_cavalry",name:"Cavalry",tier:3,choice:!0,what:"Steer your dash attack and Lance Charge; Lance Charge works twice.",desc:"You can steer your dash attack and Lance Charge with the stick, and Lance Charge can be used twice before it needs to recharge."},{id:"k_wall",name:"Shield Wall",tier:3,choice:!0,uses:"bash",what:"Shield Bash drags enemies with you into walls.",desc:"Shield Bash travels farther and pins whoever it hits to your shield, driving them along until they slam into a wall."},{id:"k_breaker",name:"Ground Breaker",tier:4,what:"Your dash attack cracks the ground in an erupting line.",desc:"Your dash attack splits the ground ahead of you; it erupts spike by spike and launches everyone on the line."},{id:"k_champion",name:"Champion",tier:5,what:"K.O.s and launches reset your skill cooldowns.",desc:"Every enemy you knock out in waves, or every launch you land in a duel (once every 3 seconds), instantly refreshes Skill 1 and Skill 2. You wear a crown."}]}]},Xs={};for(let[n,t]of Object.entries(Ys))for(let e of t)for(let i of e.nodes)Xs[i.id]={node:i,branch:e,cls:n};var es=n=>Xs[n],ud=n=>80+50*(n-1);function dd(n){let t=1,e=Math.max(0,n|0);for(;t<20&&e>=ud(t);)e-=ud(t),t++;return{level:t,into:e,need:t<20?ud(t):0}}var Nc=n=>Object.values(n||{}).reduce((t,e)=>t+(e?1:0),0),rS=(n,t)=>Ys[n].find(e=>e.id===t),aS=(n,t,e)=>n.nodes.filter(i=>i.tier===t&&e[i.id]),f0=(n,t,e)=>{for(let i=1;i<t;i++)if(!aS(n,i,e).length)return!1;return!0};function p0(n){let t=Xs[n];return!t||!t.node.choice?null:t.branch.nodes.find(e=>e.choice&&e.tier===t.node.tier&&e.id!==n)||null}function qs(n,t,e,i){let s=Xs[t];if(!s||s.cls!==n)return{ok:!1,why:"Not part of this class"};let r=s.node,a=!!e[t],o=i-Nc(e),l=p0(t),c=!!(l&&e[l.id]),h=f0(s.branch,r.tier,e),u=zr.has(n),d=!a&&c&&u,f=!a&&h&&u&&(d||o>0),g="";a?g="You have it":u?h?!d&&o<=0&&(g="No points left. Level up to earn more"):g=`Unlock the ${s.branch.name} skill${r.tier>2?"s":""} above it first`:g="This tree arrives in the next update";let y=a;if(a){let m={...e};delete m[t];for(let p of s.branch.nodes)if(m[p.id]&&p.tier>r.tier&&!f0(s.branch,p.tier,m)){y=!1;break}}return{ok:!0,owned:a,unlocked:h,canBuy:f,canSwap:d,canRefund:y,why:g,left:o,rival:l}}function fd(n,t,e,i){let s=qs(n,t,e,i);if(!s.canBuy)return e;let r={...e,[t]:1};return s.canSwap&&s.rival&&delete r[s.rival.id],r}function m0(n,t,e,i){if(!qs(n,t,e,i).canRefund)return e;let r={...e};return delete r[t],r}function Fr(n,t,e){let i={};if(!Ys[n]||!t||typeof t!="object")return i;let s=[];for(let r of Ys[n])for(let a of r.nodes)t[a.id]&&s.push(a);s.sort((r,a)=>r.tier-a.tier);for(let r of s){let a=qs(n,r.id,i,e);a.canBuy&&!a.canSwap&&(i[r.id]=1)}return i}function oS(n,t){let e=[n[0],n[1]];for(let i of sS[t]||[])e.includes(i)||e.push(i);return e}function Bi(n,t,{level:e=1,nodes:i={},eq:s=null,fair:r=!1,extra:a=null}={}){let o={...Dc},l=Math.min(20,Math.max(1,e|0)),c=Fr(n,i,l),h=new Set;if(!r){o.dmg+=iS*(l-1),o.hp+=nS*(l-1);for(let y of Object.keys(c))h.add(y);if(a&&Xs[a]&&Xs[a].cls===n&&zr.has(n)){h.add(a);let y=p0(a);y&&h.delete(y.id)}for(let y of h){let m=Xs[y].node;if(m.mods)for(let[p,_]of Object.entries(m.mods))o[p]+=_}for(let[y,m]of Object.entries(eS))o[y]=Math.min(m,o[y])}let u=t.abilities.slice(0,2),d=oS(u,n),f=u[0],g=u[1];return Array.isArray(s)&&s.length===2&&d.includes(s[0])&&d.includes(s[1])&&s[0]!==s[1]&&([f,g]=s),{level:l,nodes:c,perks:h,mods:o,abilities:[f,g,t.abilities[2]],avail:d,fair:!!r}}function Uc(n,t){let e={};if(!zr.has(n))return e;let i=Ys[n].map(s=>s.id).sort(()=>Math.random()-.5);for(let s of i){let r=rS(n,s);for(let a=1;a<=5;a++){if(Nc(e)>=t)return e;let o=r.nodes.filter(h=>h.tier===a),l=o[Math.random()*o.length|0];if(!qs(n,l.id,e,t).canBuy)break;e=fd(n,l.id,e,t)}}return e}var ii=Math.PI,y0={fire:16742938,fire2:16765498,ember:16730642,steel:14672874,dark:2764086,gold:15906565,rock:8022616,leather:7031343,red:14168362,teal:5232328,violet:8080895,shadow:3877486,smoke:4869462,bolt:16773994,holy:16774351,ink:1382175,blue:5217791,yellow:15911244,white:16184040},lS=new Set(["fire","fire2","ember","teal","violet","bolt","holy","blue"]),pd={},Br=n=>{let t=n.join("_");if(pd[t])return pd[t];let[e,i=.1,s=.1,r=.1]=n,a=e==="sphere"?new Ye(i,10,8):e==="ico"?new fs(i,0):e==="cone"?new $i(i,s,7):e==="box"?new Be(i,s,r):e==="torus"?new Zi(i,s,6,18):e==="capsule"?new an(i,s,3,8):e==="cyl"?new xi(i,s,r,14,1,!0):e==="plane"?new ki(i,s):new Ye(i,8,6);return pd[t]=a},md={},Un=(n,t=1)=>{let e=`${n}_${t}`;if(md[e])return md[e];let i=typeof n=="number"?n:y0[n]??16777215,r=typeof n=="string"&&lS.has(n)||t<1?new be({color:i,transparent:t<1,opacity:t,depthWrite:t>=1,side:Qe}):new Oi({color:i,side:Qe});return md[e]=r},g0=new be({color:1382175,side:qe}),cS=new L(0,1,0),Ue=(n,t)=>[{...t,at:`${n}L`},{...t,at:`${n}R`,p:t.p?[-t.p[0],t.p[1],t.p[2]]:void 0}],x0={b_burn:[...Ue("hand",{g:["sphere",.14],c:"fire",a:"flicker"}),...Ue("hand",{g:["cone",.09,.32],c:"fire2",p:[0,-.14,0],r:[ii,0,0],a:"flicker"})],b_ring:Ue("knee",{g:["torus",.1,.03],c:"ember",p:[0,-.38,0],r:[ii/2,0,0],a:"pulse"}),b_pillar:[0,1,2].map(n=>({at:"neck",g:["cone",.07,.34],c:n===1?"fire2":"fire",p:[0,.5-Math.abs(n-1)*.04,.06-n*.1],r:[-.3+n*.3,0,0],a:"flicker"})),b_heat:Ue("elb",{g:["capsule",.035,.2],c:"fire",p:[0,-.17,.065],a:"pulse"}),b_volcano:[{at:"torso",g:["torus",.11,.035],c:"ember",p:[0,.03,0],r:[ii/2,0,0],a:"pulse"},{at:"torso",g:["sphere",.065],c:"fire2",p:[0,.38,.09],a:"pulse"}],b_phoenix:[{at:"torso",g:["cone",.24,.85],c:"fire",p:[.26,.5,-.17],r:[-.5,0,-.75],s:[1,1,.25],a:"ready"},{at:"torso",g:["cone",.24,.85],c:"fire",p:[-.26,.5,-.17],r:[-.5,0,.75],s:[1,1,.25],a:"ready"},{at:"torso",g:["cone",.14,.6],c:"fire2",p:[.2,.48,-.15],r:[-.5,0,-.75],s:[1,1,.3],a:"ready"},{at:"torso",g:["cone",.14,.6],c:"fire2",p:[-.2,.48,-.15],r:[-.5,0,.75],s:[1,1,.3],a:"ready"}],b_iron:[...Ue("arm",{g:["box",.17,.3,.17],c:"steel",p:[0,-.18,0],ink:!0}),...Ue("elb",{g:["box",.15,.24,.15],c:"steel",p:[0,-.16,0],ink:!0})],b_quake:Ue("knee",{g:["box",.19,.15,.3],c:"dark",p:[0,-.45,.05],ink:!0}),b_unstop:[...Ue("arm",{g:["box",.26,.1,.26],c:"steel",p:[0,.03,0],ink:!0}),...Ue("arm",{g:["cone",.05,.18],c:"steel",p:[0,.16,0],ink:!0})],b_counter:[-1,0,1].flatMap(n=>Ue("hand",{g:["cone",.03,.12],c:"steel",p:[n*.045,-.06,.07],r:[ii/2,0,0]})),b_giant:[{at:"neck",g:["torus",.225,.045],c:"red",p:[0,.2,0],r:[ii/2-.12,0,0]}],b_earth:Ue("hand",{g:["ico",.17],c:"rock",ink:!0}),b_stretch:[.07,.15,.23].flatMap(n=>Ue("arm",{g:["torus",.085,.018],c:"yellow",p:[0,-n,0],r:[ii/2,0,0]})),b_boom:[{at:"torso",g:["box",.045,.62,.045],c:"leather",p:[0,.26,.095],r:[0,0,.7]},...[-1,0,1].map(n=>({at:"torso",g:["sphere",.05],c:"ink",p:[n*.11,.26-n*.1,.12]}))],b_chain:Ue("elb",{g:["sphere",.085],c:"dark",p:[0,.02,-.03],ink:!0}),b_bowl:Ue("knee",{g:["sphere",.1],c:"red",p:[0,0,.05],ink:!0}),b_pile:Ue("elb",{g:["torus",.075,.03],c:"gold",p:[0,-.3,0],r:[ii/2,0,0]}),b_swing:[{at:"torso",g:["plane",.55,.95],c:"red",p:[0,.1,-.13],r:[.18,0,0],a:"wave"},{at:"torso",g:["box",.36,.05,.05],c:"gold",p:[0,.52,-.1]}],n_clone:[{at:"torso",g:["sphere",.08],c:"violet",p:[.1,.32,-.16],a:"bob"},{at:"torso",g:["sphere",.06],c:"violet",p:[-.12,.2,-.18],a:"bob"}],n_blind:[[.13,.08],[-.13,.08],[0,-.12]].map(([n,t])=>({at:"torso",g:["sphere",.06],c:"smoke",p:[n,.04,t]})),n_assassin:[{at:"neck",g:["box",.32,.1,.08],c:"dark",p:[0,.17,.18]}],n_vanish:[{at:"neck",g:["cone",.27,.36],c:"dark",p:[0,.43,-.04]}],n_dance:[{at:"neck",g:["sphere",.032],c:"violet",p:[.075,.27,.2]},{at:"neck",g:["sphere",.032],c:"violet",p:[-.075,.27,.2]}],n_army:[{at:"root",g:["sphere",.1],c:"violet",p:[.6,1.3,0],a:"spin"},{at:"root",g:["sphere",.1],c:"violet",p:[-.6,1.3,0],a:"spin"}],n_wind:[{mod:"tails",len:2.8,color:"teal"}],n_sky:Ue("knee",{g:["torus",.1,.025],c:"teal",p:[0,-.38,0],r:[ii/2,0,0],a:"spin"}),n_lightning:Ue("hand",{g:["box",.03,.22,.03],c:"bolt",p:[.05,-.08,.05],r:[0,0,.6],a:"flicker"}),n_cyclone:[{at:"torso",g:["torus",.32,.02],c:"teal",p:[0,.1,0],r:[ii/2,0,0],a:"spin"}],n_hook:[{at:"torso",g:["torus",.06,.02],c:"steel",p:[.15,-.02,.06]},{at:"torso",g:["cone",.03,.12],c:"steel",p:[.15,-.1,.06],r:[ii,0,0]}],n_storm:[{mod:"band",color:"bolt"},{at:"neck",g:["box",.03,.2,.03],c:"bolt",p:[.22,.4,0],r:[0,0,.5],a:"flicker"},{at:"neck",g:["box",.03,.2,.03],c:"bolt",p:[-.22,.36,0],r:[0,0,-.5],a:"flicker"}],n_bomb:[{at:"legR",g:["box",.09,.2,.07],c:"dark",p:[-.06,-.12,.05]},{at:"legR",g:["cone",.025,.1],c:"red",p:[-.06,.02,.05]}],n_endless:[.1,.18,.26].flatMap(n=>Ue("elb",{g:["torus",.07,.022],c:"red",p:[0,-n,0],r:[ii/2,0,0]})),n_pressure:Ue("hand",{g:["sphere",.05],c:"ember",p:[0,-.07,.03],a:"pulse"}),n_ricochet:[0,1,2,3].map(n=>({at:"torso",g:["cone",.05,.2],c:"steel",p:[0,.32,-.12],r:[0,0,n*ii/2],s:[1,1,.3]})),n_rain:[-.09,-.03,.03,.09].map(n=>({at:"torso",g:["cone",.025,.22],c:"ink",p:[n,.58,-.12]})),n_mark:[{at:"torso",g:["torus",.07,.02],c:"red",p:[0,.32,.09]},{at:"neck",g:["sphere",.03],c:"ember",p:[.075,.27,.2]},{at:"neck",g:["sphere",.03],c:"ember",p:[-.075,.27,.2]}],k_mirror:[{mod:"shield",color:16054527,rim:"gold"}],k_boomer:[0,1,2,3,4,5].map(n=>({at:"shield",g:["cone",.04,.12],c:"steel",p:[Math.cos(n*ii/3)*.33,0,Math.sin(n*ii/3)*.33],dir:[Math.cos(n*ii/3),0,Math.sin(n*ii/3)]})),k_fortress:[{at:"shield",g:["sphere",.075],c:"blue",p:[0,.07,0]}],k_retrib:[{at:"shield",g:["torus",.2,.016],c:"ember",p:[0,.03,0],r:[ii/2,0,0],a:"pulse"}],k_unbreak:Ue("arm",{g:["sphere",.15],c:"steel",p:[0,.02,0],s:[1,.7,1],ink:!0}),k_aegis:[{at:"neck",g:["cone",.08,.36],c:"gold",p:[.24,.36,-.04],r:[0,0,-1.1],s:[1,1,.35]},{at:"neck",g:["cone",.08,.36],c:"gold",p:[-.24,.36,-.04],r:[0,0,1.1],s:[1,1,.35]}],k_radiant:[{mod:"blade",color:"holy"}],k_ring:[{mod:"crest",color:"gold"}],k_smite:[{at:"neck",g:["torus",.2,.025],c:"gold",p:[0,.66,0],r:[ii/2,0,0],a:"bob"}],k_holy:[{at:"torso",g:["box",.24,.42,.02],c:"gold",p:[0,.16,.1]}],k_rally:[{at:"torso",g:["capsule",.015,.7],c:"dark",p:[.12,.6,-.13]},{at:"torso",g:["plane",.3,.22],c:"red",p:[.27,.85,-.13],a:"wave"}],k_avatar:[{at:"torso",g:["cone",.3,1],c:"holy",p:[.3,.55,-.18],r:[-.4,0,-.8],s:[1,1,.2],a:"pulse"},{at:"torso",g:["cone",.3,1],c:"holy",p:[-.3,.55,-.18],r:[-.4,0,.8],s:[1,1,.2],a:"pulse"}],k_pierce:[{mod:"bladeLen",k:1.35}],k_moment:Ue("knee",{g:["cone",.04,.14],c:"gold",p:[0,-.44,-.13],r:[-ii/2,0,0]}),k_cavalry:[{at:"neck",g:["capsule",.05,.36],c:"red",p:[0,.62,-.1],r:[-.35,0,0]}],k_wall:[{mod:"shield",scale:1.45}],k_breaker:Ue("hand",{g:["box",.14,.14,.14],c:"steel",ink:!0}),k_champion:[{at:"neck",g:["cyl",.17,.17,.12],c:"gold",p:[0,.52,0]},...[0,1,2,3,4].map(n=>({at:"neck",g:["cone",.035,.1],c:"gold",p:[Math.cos(n*1.256)*.16,.62,Math.sin(n*1.256)*.16]}))]},Oc=class{constructor(t){this.f=t,this.parts=[],this.key="";let e=this.status={},i=(s,r)=>(s.add(r),r.visible=!1,r);e.flames=i(t.torso,new Se);for(let s=0;s<4;s++){let r=new Mt(Br(["cone",.1,.42]),Un(s%2?"fire2":"fire"));r.position.set(Math.cos(s*1.57)*.13,.2+s%2*.22,Math.sin(s*1.57)*.13),e.flames.add(r)}e.stars=i(t.neck,new Se),e.stars.position.y=.62;for(let s=0;s<4;s++){let r=new Mt(Br(["ico",.06]),Un("yellow"));r.position.set(Math.cos(s*1.57)*.28,0,Math.sin(s*1.57)*.28),e.stars.add(r)}e.mark=i(t.neck,new Mt(Br(["ico",.12]),Un("ember"))),e.mark.position.y=.8,e.dome=i(t.root,new Mt(Br(["sphere",1.35]),Un(10275071,.22))),e.dome.position.y=1}set(t){let e=t?[...t].filter(r=>x0[r]).sort():[],i=e.join(",")+"|"+(this.f.cls?this.f.cls.key:"");if(i===this.key)return;this.key=i,this.clear();let s=this.f;for(let r of e)for(let a of x0[r]){if(a.mod){this.mod(a);continue}let o=a.at==="root"?s.root:a.at==="shield"?s.shieldMesh:s[a.at];if(!o)continue;let l=new Se,c=new Mt(Br(a.g),Un(a.c));if(a.ink){let h=new Mt(Br(a.g),g0);h.scale.setScalar(1.18),c.add(h)}if(a.p&&l.position.set(...a.p),a.r&&c.rotation.set(...a.r),a.dir&&c.quaternion.setFromUnitVectors(cS,new L(...a.dir).normalize()),a.s&&c.scale.set(...a.s),l.add(c),l.userData={a:a.a,s0:c.scale.clone(),seed:Math.random()*10},a.at==="root"&&a.a==="spin"){let h=new Se;h.add(l),h.userData={a:"orbit"},o.add(h),this.parts.push({obj:h,parent:o,mesh:c})}else o.add(l),this.parts.push({obj:l,parent:o,mesh:c})}}mod(t){let e=this.f,i=s=>typeof s=="number"?s:y0[s];if(t.mod==="tails")for(let s of e.tails){let r=s.userData.mesh,a=r.scale.clone(),o=r.position.y;this.mods.push(()=>{r.scale.copy(a),r.position.y=o}),r.scale.set(1.3,t.len,1.3),r.position.y=-.17*t.len,this.swap(r,Un(t.color))}else t.mod==="band"?e.band.traverse(s=>{s.isMesh&&this.swap(s,Un(t.color))}):t.mod==="shield"&&e.shieldMesh?(t.scale&&(this.mods.push(()=>e.shieldMesh.scale.setScalar(1)),e.shieldMesh.scale.setScalar(t.scale)),t.color&&e.shieldMesh.traverse(s=>{s.isMesh&&s.material!==g0&&s.material.side!==qe&&this.swap(s,Un(t.color===16054527?"white":t.color))})):t.mod==="blade"&&e.bladeMesh?this.swap(e.bladeMesh,Un(t.color)):t.mod==="bladeLen"&&e.bladeGroup?(this.mods.push(()=>e.bladeGroup.scale.set(1,1,1)),e.bladeGroup.scale.set(1,t.k,1)):t.mod==="crest"&&e.crestMesh&&this.swap(e.crestMesh,Un(t.color))}swap(t,e){let i=t.material;this.mods.push(()=>{t.material=i}),t.material=e}get mods(){return this._mods||(this._mods=[])}clear(){for(let t of this.parts)t.parent.remove(t.obj);this.parts=[];for(let t of this.mods.splice(0).reverse())t()}reset(){this.parts=[],this._mods=[],this.key=""}update(t){let e=this.f,i=e.time;for(let r of this.parts){let a=r.obj.userData,o=r.obj;if(a.a==="orbit"){o.rotation.y+=t*2.2;continue}if(!a.a)continue;let l=r.mesh;if(a.a==="flicker"){let c=.8+.35*Math.abs(Math.sin(i*23+a.seed*7));l.scale.set(a.s0.x*(.9+.2*Math.sin(i*31+a.seed)),a.s0.y*c,a.s0.z*(.9+.2*Math.cos(i*27+a.seed)))}else a.a==="pulse"?l.scale.copy(a.s0).multiplyScalar(.85+.25*(.5+.5*Math.sin(i*6+a.seed))):a.a==="spin"?o.rotation.y+=t*6:a.a==="bob"?o.position.y+=Math.sin(i*3+a.seed)*.0015:a.a==="wave"?l.rotation.x=.18+.15*Math.sin(i*5+a.seed)+Math.min(.9,Math.hypot(e.vel.x,e.vel.z)*.07):a.a==="ready"&&(o.visible=!e.phoenixUsed,o.visible&&l.scale.set(a.s0.x,a.s0.y*(.85+.3*Math.abs(Math.sin(i*9+a.seed))),a.s0.z))}let s=this.status;s.flames.visible=e.burnT>0,s.flames.visible&&s.flames.children.forEach((r,a)=>r.scale.set(1,.7+.6*Math.abs(Math.sin(i*20+a*2)),1)),s.stars.visible=e.stunT>0,s.stars.visible&&(s.stars.rotation.y+=t*7),s.mark.visible=e.markT>0,s.mark.visible&&(s.mark.rotation.y+=t*3,s.mark.position.y=.8+Math.sin(i*4)*.04),s.dome.visible=!!e.domeOn,s.dome.visible&&s.dome.scale.setScalar(1+.03*Math.sin(i*8))}};var Oe={maxSpeed:8.5,accelGround:70,accelAir:42,jump:12.5,doubleJump:11.5,wallJumpUp:12.5,wallJumpOut:8,wallClimb:9.5,wallSlide:3.2,gravity:34,fallMult:1.3,maxFall:30,dashSpeed:24,dashTime:.16,dashCooldown:.42,dodgeTime:.15,guardSpeed:3.2,chaseSpeed:34,chaseWindow:.75},_0=["s1","s2","ult"],hS={hitstun:1,blockstun:1,launched:1,down:1,getup:1,grabbed:1},v0=new Xt(1382175),uS=new Xt(15906565),dS=new Xt(16774358),b0={},ji=(n,t)=>b0[n]||(b0[n]=t()),Hr=.03,S0=new be({color:1382175,side:qe}),gd=new Oi({color:14672874}),Ja=new Oi({color:2764086}),fS=new Oi({color:15854816});function pS(){let n=document.createElement("canvas");n.width=n.height=64;let t=n.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);return e.addColorStop(0,"rgba(20,22,30,1)"),e.addColorStop(.6,"rgba(20,22,30,0.55)"),e.addColorStop(1,"rgba(20,22,30,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),new zs(n)}var xd=null;function bs(n,t,e,i,s){let r=new Se;return r.add(new Mt(ji(e,i),S0),new Mt(ji(n,t),s)),r}var $s=class{constructor(t,{color:e,accent:i,cls:s}){this.pos=new L,this.vel=new L,this.yaw=0,this.r=.4,this.h=2,this.maxHp=100,this.hp=100,this.ko=!1,this.grounded=!0,this.coyote=0,this.airJumps=1,this.airDashes=1,this.airAtks=0,this.state="move",this.st=0,this.buf={jump:0,attack:0,dash:0,s1:0,s2:0,ult:0},this.jumpHeld=!1,this.jumpCut=!0,this.move={x:0,z:0},this.guardHeld=!1,this.guardT=9,this.blockstun=0,this.dashCd=0,this.jumpT=9,this.iframes=0,this.invuln=0,this.armor=!1,this.wallT=0,this.wallN=[0,0],this.wallLock=0,this.climbs=1,this.lastWallN=null,this.sameWall=0,this.climbT=0,this.slideT=0,this.flipT=-1,this.tumble=0,this.tumbleV=0,this.splatted=!1,this.bounces=0,this.atk=null,this.lunge=0,this.hitstun=0,this.parried=!1,this.chaseT=0,this.chaseTarget=null,this.mantle=null,this.skill=null,this.cd=[0,0],this.ult=0,this.grab=null,this.brokeGuard=!1,this.comboHits=0,this.lastHitT=9,this.flash=0,this.landT=0,this.runP=0,this.ghostT=0,this.time=Math.random()*10,this.trailOn=!1,this.trail=null,this.puppetMode=!1,this.foeFace=!0,this.world=null,this.foeRef=null,this.mods={...Dc},this.level=1,this.cdMax=[1,1],this.hidden=0,this.buffT=0,this.ambushT=0,this.counterT=0,this.counterFoe=null,this.fadeA=1,this.local=!1,this.ropeTo=null,this.scale=1,this.safeT=0,this.tellT=0,this.noBreak=!1,this.perks=new Set,this.burnT=0,this.stunT=0,this.markT=0,this.blindT=0,this.boomT=0,this.boomBy=null,this.bowlT=0,this.bowlBy=null,this.phoenixUsed=!1,this.risen=!1,this.quakeCd=0,this.counterCd=0,this.counterMove=null,this.stretchK=1,this.typeScale=1,this.perkScale=1,this.avatarT=0,this.cur=Te.guard.slice(),this.tgt=Te.guard.slice(),this.build(t,e,i),this.looks=new Oc(this),this.setClass(s||He.brawler)}build(t,e,i){let s=new Oi({color:e}),r=new Oi({color:i});this.mat=s,this.inkMat=S0.clone(),this.meshes=[];let a=(p,_,T,b=!1)=>{let w=ji(`c${_}_${T}`,()=>new an(T,_,4,10)),E=ji(`o${_}_${T}`,()=>new an(T+Hr,_,4,10)),x=new Mt(w,s),S=new Mt(E,this.inkMat);return x.position.y=S.position.y=b?_/2:-_/2,p.add(S,x),this.meshes.push(x),x},o=(p,_,T,b=0)=>{let w=new Se;return w.position.set(_,T,b),p.add(w),w};this.joint=o;let l=this.root=new Se,c=this.body=o(l,0,.95);c.rotation.order="YXZ";let h=this.torso=o(c,0,0);a(h,.5,.085,!0);let u=this.neck=o(h,0,.58),d=ji("head",()=>new Ye(.22,18,14)),f=ji("headO",()=>new Ye(.22+Hr,18,14)),g=new Mt(d,s);g.position.y=.24;let y=new Mt(f,this.inkMat);y.position.y=.24,u.add(y,g),this.meshes.push(g),this.band=new Se,u.add(this.band);let m=new Mt(ji("band",()=>new Zi(.215,.035,6,20)),r);m.position.y=.29,m.rotation.x=Math.PI/2-.12,this.band.add(m),this.tails=[];for(let p of[-1,1]){let _=o(this.band,p*.05,.3,-.2),T=new Mt(ji("tail",()=>new an(.03,.34,2,6)),r);T.position.y=-.17,_.add(T),_.userData.side=p,_.userData.mesh=T,this.tails.push(_)}this.armL=o(h,.17,.5),a(this.armL,.36,.07),this.elbL=o(this.armL,0,-.36),a(this.elbL,.34,.065),this.armR=o(h,-.17,.5),a(this.armR,.36,.07),this.elbR=o(this.armR,0,-.36),a(this.elbR,.34,.065),this.handL=o(this.elbL,0,-.36),this.handR=o(this.elbR,0,-.36),this.legL=o(c,.11,0),a(this.legL,.44,.08),this.kneeL=o(this.legL,0,-.44),a(this.kneeL,.44,.075),this.legR=o(c,-.11,0),a(this.legR,.44,.08),this.kneeR=o(this.legR,0,-.44),a(this.kneeR,.44,.075),this.gear=new Se,this.gearParts=[],t.add(l),xd=xd||pS(),this.shadow=new Mt(ji("shadow",()=>new ki(1.5,1.5)),new be({map:xd,transparent:!0,depthWrite:!1,opacity:.4})),this.shadow.rotation.x=-Math.PI/2,this.shadow.renderOrder=1,t.add(this.shadow),this.rope=new Mt(ji("rope",()=>new xi(.025,.025,1,5)),new be({color:1382175})),this.rope.visible=!1,t.add(this.rope)}setFade(t){this.fadeA=t,this.root.traverse(e=>{if(!e.isMesh)return;if(e.material!==this.mat&&e.material!==this.inkMat&&!e.userData.own){if(t>=1)return;e.material=e.material.clone(),e.userData.own=!0}let i=e.material;i.transparent!==t<1&&(i.transparent=t<1,i.needsUpdate=!0),i.opacity=t,i.depthWrite=t>=1}),this.shadow.visible=t>=.3}setVisible(t){this.root.visible=t,this.shadow.visible=t,t||(this.rope.visible=!1,this.ropeTo=null,this.trail&&this.trail.cut())}setScale(t){this.typeScale=t,this.applyScale()}applyScale(){let t=this.typeScale*this.perkScale*(this.avatarT>0?1.45:1);this.scale=t,this.root.scale.setScalar(t),this.r=.4*t,this.h=2*t}buildGear(t){this.looks&&(this.looks.clear(),this.looks.reset());for(let r of this.gearParts)r.parent&&r.parent.remove(r);this.gearParts=[],this.bladeBase=this.bladeTip=null,this.shieldMesh=this.bladeMesh=this.bladeGroup=this.crestMesh=null;let e=(r,a)=>(r.add(a),this.gearParts.push(a),a),i=(r,a)=>{for(let o of[this.handL,this.handR]){let l=bs(`hand${r}`,()=>new Ye(r,12,10),`handO${r}`,()=>new Ye(r+Hr,12,10),a);e(o,l)}},s=(r,a,o,l)=>{let c=new Se;c.rotation.x=l;let h=bs(`hdl${r}`,()=>new an(.028,.18,2,6),`hdlO${r}`,()=>new an(.028+Hr,.18,2,6),Ja);h.position.y=0;let u=bs(`crs${o}`,()=>new Be(o,.04,.07),`crsO${o}`,()=>new Be(o+.05,.09,.12),Ja);u.position.y=-.12;let d=bs(`bld${r}_${a}`,()=>new Be(.03,r,a),`bldO${r}_${a}`,()=>new Be(.075,r+.05,a+.05),gd);d.position.y=-.14-r/2,c.add(h,u,d),this.bladeGroup=c,this.bladeMesh=d.children[1],this.bladeBase=new Xe,this.bladeBase.position.y=-.2,c.add(this.bladeBase),this.bladeTip=new Xe,this.bladeTip.position.y=-.14-r,c.add(this.bladeTip),e(this.handR,c)};this.band.visible=!0,this.fadeA=-1;for(let r of this.tails)r.userData.mesh.scale.set(1,1,1),r.userData.mesh.position.y=-.17;if(t==="fists"&&i(.105,fS),t==="katana"){i(.07,this.mat),s(.88,.07,.14,-.35);for(let r of this.tails)r.userData.mesh.scale.set(1,1.9,1),r.userData.mesh.position.y=-.17*1.9}if(t==="karate"){i(.075,this.mat);for(let a of this.tails)a.userData.mesh.scale.set(1,1.9,1),a.userData.mesh.position.y=-.17*1.9;let r=bs("belt",()=>new Zi(.1,.032,6,18),"beltO",()=>new Zi(.1,.032+Hr,6,18),Ja);r.rotation.x=Math.PI/2,r.position.y=.05,e(this.torso,r);for(let a of[-1,1]){let o=new Mt(ji("beltEnd",()=>new an(.022,.16,2,6)),Ja);o.position.set(a*.045,-.04,.12),o.rotation.z=a*.25,e(this.torso,o)}}if(t==="sword"){i(.075,this.mat),s(1,.11,.3,-.3);let r=bs("shield",()=>new xi(.3,.3,.05,22),"shieldO",()=>new xi(.33,.33,.1,22),gd);r.rotation.x=Math.PI/2,r.position.set(0,-.18,-.09);let a=new Mt(ji("boss",()=>new Ye(.08,10,8)),this.mat);a.position.y=.04,r.add(a),e(this.elbL,r),this.shieldMesh=r,this.band.visible=!1;let o=bs("helm",()=>new Ye(.245,18,10,0,Qn,0,Math.PI*.56),"helmO",()=>new Ye(.245+Hr,18,10,0,Qn,0,Math.PI*.56),gd);o.position.y=.22;let l=new Mt(ji("slit",()=>new Be(.3,.035,.08)),Ja);l.position.set(0,.25,.2);let c=bs("crest",()=>new Be(.04,.12,.3),"crestO",()=>new Be(.09,.17,.35),this.mat);c.position.set(0,.47,-.02),e(this.neck,o),e(this.neck,l),e(this.neck,c),this.crestMesh=c.children[1]}}setClass(t,e){let i=!this.cls||this.cls.key!==t.key;this.cls=t,this.build=e||null,this.mods=e?e.mods:{...Dc},this.level=e?e.level:1,this.abil=e?e.abilities.map(r=>Fi[r]):d0(t);let s=this.maxHp?this.hp/this.maxHp:1;this.maxHp=Math.round(t.hp*(1+this.mods.hp)*(this.hpMul||1)),this.hp=Math.max(1,Math.round(this.maxHp*s)),this.spdMax=Oe.maxSpeed*t.speed*(1+this.mods.spd)*(this.spdMul||1),this.jmp=t.jump,this.idle=Te[t.idle]||Te.guard,i&&(this.cd=[0,0],this.ult=0),this.state==="skill"&&this.setState("move"),i&&this.buildGear(t.gear),this.perks=e&&e.perks?e.perks:new Set,this.perkScale=this.perks.has("b_giant")?1.2:1,this.applyScale(),this.looks.set(this.perks)}dmgOut(t,e){let i=1+this.mods.dmg;return e.grab&&(i+=this.mods.throwDmg),this.buffT>0&&(i+=.25),this.ambushT>0&&(i+=.4,this.ambushT=0),this.mods.execute&&t&&t.hp<t.maxHp*.3&&(i+=.25),this.mods.momentum&&t&&(i+=Math.min(.2,.04*t.comboHits)),t&&t.markT>0&&(i+=.3),i*(this.dmgMul||1)}feed(t){t.jump&&(this.buf.jump=.14),t.attack&&(this.buf.attack=.2),t.dash&&(this.buf.dash=.14),t.s1&&(this.buf.s1=.2),t.s2&&(this.buf.s2=.2),t.ult&&(this.buf.ult=.2),this.jumpHeld=!!t.jumpHeld;let e=!!t.guard;e&&!this.guardHeld&&(this.guardT=0),this.guardHeld=e,this.move.x=t.mx||0,this.move.z=t.mz||0}hittable(){return!this.ko&&this.invuln<=0&&this.safeT<=0&&this.state!=="down"&&this.state!=="getup"}get dir(){return{x:Math.sin(this.yaw),z:Math.cos(this.yaw)}}chest(t){return t.set(this.pos.x,this.pos.y+1.2*this.scale,this.pos.z)}canChase(t){return this.chaseT>0&&t&&t.state==="launched"&&!t.ko&&(this.state==="attack"||this.state==="move")}skillLeft(t){return t===2?1-this.ult/100:this.abil[t]?Ie(this.cd[t]/(this.cdMax[t]||this.abil[t].cd),0,1):0}gainUlt(t){(this.state!=="skill"||!this.skill||!this.skill.ab.ult)&&(this.ult=Math.min(100,this.ult+t*(1+this.mods.ult)))}face(t,e){if(!t||t.ko)return 1/0;let i=t.pos.x-this.pos.x,s=t.pos.z-this.pos.z,r=Math.hypot(i,s);return r<e&&r>.01&&(this.yaw=Math.atan2(i,s)),r}update(t,e,i,s){this.world=e,this.foeRef=i,this.time+=t;for(let a in this.buf)this.buf[a]-=t;if(this.dashCd-=t,this.wallT-=t,this.coyote-=t,this.flash-=t,this.landT-=t,this.wallLock-=t,this.st+=t,this.jumpT+=t,this.iframes-=t,this.guardT+=t,this.chaseT-=t,this.lastHitT+=t,this.climbT-=t,this.slideT-=t,this.state!=="skill"&&(this.invuln-=t),this.quakeCd-=t,this.counterCd-=t,this.stunT-=t,this.markT-=t,this.blindT-=t,this.boomT-=t,this.bowlT-=t,this.burnT>0&&(this.burnT-=t,this.burnHurts&&!this.ko&&(this.hp=Math.max(1,this.hp-3*t))),this.avatarT>0&&(this.avatarT-=t)<=0&&this.applyScale(),this.cd[0]=Math.max(0,this.cd[0]-t),this.cd[1]=Math.max(0,this.cd[1]-t),this.hidden-=t,this.buffT-=t,this.ambushT-=t,this.safeT-=t,this.tellT-=t,this.shieldMax&&this.shield<this.shieldMax&&(this.shieldRegenT-=t)<=0&&(this.shield=Math.min(this.shieldMax,this.shield+this.shieldMax*.5*t)),this.mods.regen&&this.state==="guard"&&!this.ko&&(this.hp=Math.min(this.maxHp,this.hp+this.mods.regen*t)),this.counterT>0&&(this.counterT-=t)<=0&&this.counterFoe){let a=this.counterFoe;this.counterFoe=null,(this.state==="guard"||this.state==="blockstun"||this.state==="move")&&a.hittable()&&this.startAttack(this.counterMove||"riposte",a,s),this.counterMove=null}if(!(hS[this.state]&&!this.ko&&!this.noBreak&&this.tryBreak(i,s)))switch(this.state){case"move":this.sMove(t,i,s);break;case"guard":this.sGuard(t,i,s);break;case"blockstun":this.friction(t,9),(this.blockstun-=t)<=0&&this.setState(this.guardHeld?"guard":"move");break;case"dash":this.sDash(t,i,s);break;case"chase":this.sChase(t,i,s);break;case"attack":this.sAttack(t,i,s);break;case"skill":this.sSkill(t,i,s);break;case"mantle":this.sMantle(t,s);break;case"grabbed":this.sGrabbed(t);break;case"hitstun":this.grounded&&this.friction(t,10),(this.hitstun-=t)<=0&&this.setState("move");break;case"launched":this.tumble+=this.tumbleV*t,!this.ko&&this.st>.35&&this.lastHitT>.3&&this.buf.jump>0&&(this.buf.jump=0,this.setState("move"),this.vel.x*=.3,this.vel.z*=.3,this.vel.y=7.5,this.flipT=0,this.airJumps=0,this.airDashes=1,this.iframes=.3,this.jumpCut=!0,s.onTech?.(this));break;case"down":this.friction(t,6),!this.ko&&this.st>.75&&this.stunT<=0&&this.setState("getup");break;case"getup":this.st>.35&&(this.setState("move"),this.safeT=Math.max(this.safeT,.6));break}this.state!=="mantle"&&this.state!=="grabbed"&&!(this.state==="skill"&&this.skill&&this.skill.noPhys)&&this.physics(t,e,s),(this.perks.size||this.bowlT>0)&&s.perks?.update(this,t),this.animate(t)}setState(t){if(this.cur[Nt.spin]=Nn(this.cur[Nt.spin]),this.cur[Nt.pitch]=Nn(this.cur[Nt.pitch]),this.state==="skill"&&t!=="skill"&&this.skill){let e=this.skill;this.skill=null,e.ab.end?.(this,e),this.armor=!1}(t==="move"||t==="guard")&&this.state!=="attack"&&this.state!=="dash"&&this.state!=="skill"&&(this.comboHits=0),this.state=t,this.st=0,t!=="attack"&&(this.atk=null),t!=="hitstun"&&(this.parried=!1),t!=="grabbed"&&(this.grab=null)}friction(t,e){let i=Math.exp(-e*t);this.vel.x*=i,this.vel.z*=i}steer(t,e,i){let s=this.move.x*e,r=this.move.z*e,a=s-this.vel.x,o=r-this.vel.z,l=Math.hypot(a,o),c=i*t;l<=c?(this.vel.x=s,this.vel.z=r):l>0&&(this.vel.x+=a/l*c,this.vel.z+=o/l*c)}sMove(t,e,i){let{x:s,z:r}=this.move,a=Math.min(1,Math.hypot(s,r));if(this.guardHeld&&this.grounded){this.setState("guard");return}if(this.grounded)this.steer(t,this.spdMax,Oe.accelGround);else if(this.wallLock<=0&&a>.1){let o=Math.hypot(this.vel.x,this.vel.z);this.steer(t,Math.max(this.spdMax,o),Oe.accelAir)}if(a>.1)this.turnTo(Math.atan2(s,r),this.grounded?18:10,t);else if(this.foeFace&&e&&this.grounded){let o=e.pos.x-this.pos.x,l=e.pos.z-this.pos.z;o*o+l*l<81&&this.turnTo(Math.atan2(o,l),6,t)}if(!this.grounded&&this.wallT>0){let[o,l]=this.wallN;-(s*o+r*l)>.35&&(this.climbs>0&&this.vel.y>-4&&this.climbT<=0?(this.vel.y=Math.max(this.vel.y,Oe.wallClimb),this.climbs--,this.climbT=.3,this.flipT=-1,this.yaw=Math.atan2(-o,-l),i.sfx("climb")):this.vel.y<0&&(this.vel.y=Math.max(this.vel.y,-Oe.wallSlide),this.slideT=.08,this.yaw=Math.atan2(-o,-l)))}this.tryChase(e,i)||this.trySkill(e,i)||this.tryAttack(e,i)||this.tryDash(i)||this.tryJump(i)}sGuard(t,e,i){if(!this.guardHeld||!this.grounded){this.setState("move");return}this.steer(t,Oe.guardSpeed,40),e&&this.turnTo(Math.atan2(e.pos.x-this.pos.x,e.pos.z-this.pos.z),20,t),!this.tryDash(i)&&(this.trySkill(e,i)||this.tryAttack(e,i)||this.tryJump(i))}turnTo(t,e,i){this.yaw+=Nn(t-this.yaw)*Lc(e,i)}canWallJump(){return this.lastWallN?!(this.wallN[0]*this.lastWallN[0]+this.wallN[1]*this.lastWallN[1]>.9&&this.sameWall>=1):!0}resetAir(){this.airJumps=1,this.airDashes=this.cls.airDashes+this.mods.airDash,this.airAtks=0,this.lastWallN=null,this.sameWall=0,this.climbs=this.cls.wallClimbs+this.mods.climbs}tryJump(t){if(this.buf.jump<=0)return!1;if(this.grounded||this.coyote>0)this.vel.y=Oe.jump*this.jmp,this.grounded=!1,this.coyote=0,this.jumpCut=!1,this.jumpT=0,t.sfx("jump");else if(this.wallT>0&&this.canWallJump()){let[e,i]=this.wallN,s=this.move.x*-i+this.move.z*e;this.vel.x=e*Oe.wallJumpOut-i*s*4,this.vel.z=i*Oe.wallJumpOut+e*s*4,this.vel.y=Oe.wallJumpUp*this.jmp,this.yaw=Math.atan2(this.vel.x,this.vel.z);let r=this.lastWallN&&e*this.lastWallN[0]+i*this.lastWallN[1]>.9;this.sameWall=r?this.sameWall+1:0,this.lastWallN=[e,i],this.wallT=0,this.wallLock=.12,this.jumpCut=!0,this.flipT=0,this.airJumps=1,this.airDashes=this.cls.airDashes+this.mods.airDash,this.climbs=this.cls.wallClimbs+this.mods.climbs,t.sfx("jump2"),t.onWallJump?.(this)}else if(this.airJumps>0){this.airJumps--,this.vel.y=Oe.doubleJump*this.jmp,this.jumpCut=!0,this.flipT=0;let{x:e,z:i}=this.move;if(Math.hypot(e,i)>.2){let s=Math.max(this.spdMax,Math.hypot(this.vel.x,this.vel.z)*.8),r=Math.hypot(e,i);this.vel.x=e/r*s*Math.min(1,r),this.vel.z=i/r*s*Math.min(1,r)}t.sfx("jump2")}else return!1;return this.buf.jump=0,this.state!=="move"&&this.setState("move"),!0}tryDash(t){if(this.buf.dash<=0||this.dashCd>0||!this.grounded&&this.airDashes<=0)return!1;this.grounded||this.airDashes--;let{x:e,z:i}=this.move;Math.hypot(e,i)>.2&&(this.yaw=Math.atan2(e,i));let s=this.dir,r=Oe.dashSpeed*(.9+.1*this.cls.speed);return this.vel.set(s.x*r,0,s.z*r),this.buf.dash=0,this.dashCd=Oe.dashCooldown,this.flipT=-1,this.iframes=Oe.dodgeTime+this.mods.dodge,this.setState("dash"),t.sfx("dash"),!0}sDash(t,e,i){if(this.buf.attack>0){this.startAttack(this.cls.moves.dash,e,i);return}if(!this.trySkill(e,i)){if(this.grounded&&this.buf.jump>0){this.vel.x*=.62,this.vel.z*=.62,this.setState("move"),this.tryJump(i);return}this.st>=Oe.dashTime&&(this.vel.x*=.5,this.vel.z*=.5,this.setState("move"))}}tryChase(t,e){if(!this.canChase(t))return!1;if(this.buf.dash>0)return this.buf.dash=0,this.chaseT=0,this.chaseTarget=t,this.dashCd=.25,this.iframes=.25,this.flipT=-1,t.pos.y-this.pos.y>.2&&(this.grounded=!1,this.pos.y+=.02),this.setState("chase"),e.onChase?.(this,"dash"),!0;if(this.buf.jump>0){this.buf.jump=0,this.chaseT=0;let i=t.pos.x-this.pos.x,s=t.pos.z-this.pos.z,r=Math.hypot(i,s)||1,a=Math.max(.5,t.pos.y-this.pos.y+.8),o=Ie(Math.sqrt(2*Oe.gravity*a),11,21),l=Math.min(16,Math.max(0,r-1.1)/(o/Oe.gravity));return this.vel.set(i/r*l,o,s/r*l),this.yaw=Math.atan2(i,s),this.grounded=!1,this.pos.y+=.02,this.jumpCut=!0,this.flipT=0,this.airJumps=1,this.airDashes=this.cls.airDashes,this.setState("move"),e.onChase?.(this,"jump"),!0}return!1}sChase(t,e,i){if(this.trySkill(e,i))return;let s=this.chaseTarget,r=s.pos.x-this.pos.x,a=s.pos.y+.1-this.pos.y,o=s.pos.z-this.pos.z,l=Math.hypot(r,a,o)||1;if(this.yaw=Math.atan2(r,o),l<1.35||this.st>.45||s.state!=="launched"||this.buf.attack>0&&l<2.8){this.vel.set(s.vel.x*.8,0,s.vel.z*.8),s.pos.y>.3&&(this.grounded=!1,this.vel.y=Math.max(2.5,s.vel.y*.9)),this.airJumps=Math.max(this.airJumps,1),this.setState("move"),this.buf.attack>0&&this.tryAttack(e,i);return}let h=Oe.chaseSpeed;this.vel.set(r/l*h,a/l*h,o/l*h)}startMantle(t,e,i){let s=this.pos.x-e[0]*(this.r+.32),r=this.pos.z-e[1]*(this.r+.32),a=t.maxY-this.pos.y;this.mantle={x0:this.pos.x,y0:this.pos.y,z0:this.pos.z,x1:s,y1:t.maxY,z1:r,t:0,dur:.15+a*.07,n:e},this.vel.set(0,0,0),this.yaw=Math.atan2(-e[0],-e[1]),this.flipT=-1,this.setState("mantle"),i.sfx("climb")}sMantle(t,e){let i=this.mantle;i.t+=t;let s=Ie(i.t/i.dur,0,1),r=$a(Math.min(1,s*1.6)),a=$a(Ie((s-.35)/.65,0,1));this.pos.set(i.x0+(i.x1-i.x0)*a,i.y0+(i.y1-i.y0)*r,i.z0+(i.z1-i.z0)*a),this.shadow.position.set(this.pos.x,i.y1+.015,this.pos.z),s>=1&&(this.grounded=!0,this.vel.set(-i.n[0]*4,0,-i.n[1]*4),this.resetAir(),this.landT=.06,this.setState("move"))}skillReady(t){return!!this.abil[t]&&(t===2?this.ult>=100:this.cd[t]<=0)}spendSkill(t,e=1){let i=this.abil[t];if(t<2){let s=Math.min(.5,this.mods.cdr+(i.cdMod&&this.mods[i.cdMod]||0));this.cd[t]=this.cdMax[t]=i.cd*(1-s)*e}else this.ult=0}trySkill(t,e){for(let i=0;i<3;i++){let s=_0[i];if(!(this.buf[s]<=0||!this.skillReady(i)))return this.buf[s]=0,this.spendSkill(i),this.startSkill(this.abil[i],t,e),!0}return!1}tryBreak(t,e){for(let i=0;i<3;i++){let s=_0[i];if(this.buf[s]<=0||!this.skillReady(i))continue;this.buf[s]=0,this.spendSkill(i,2);let r=this.state;return this.setState("move"),this.hitstun=0,this.blockstun=0,this.comboHits=0,this.chaseT=0,this.flipT=-1,this.safeT=.45,this.flash=.12,this.vel.x*=.2,this.vel.z*=.2,this.grounded||(this.vel.y=Math.max(this.vel.y,3)),e.onBreak?.(this,r),this.startSkill(this.abil[i],t,e),!0}return!1}startSkill(t,e,i){this.flipT=-1,t.id!=="smoke"&&(this.hidden=Math.min(this.hidden,0)),this.setState("skill"),this.skill={ab:t,t:0,grav:1,foe:e},t.start(this,e,i,this.skill),i.onSkill?.(this,t)}sSkill(t,e,i){let s=this.skill;if(!s){this.setState("move");return}s.t+=t,s.ab.update(this,s.foe||e,i,s,t)&&this.state==="skill"&&this.skill===s&&this.setState("move")}strikeSphere(t,e,i,s,r,a,o){let l=$e[i],c=this.dir;if(!t||!t.hittable())return null;let h=this.scale,u=this.pos.x+c.x*s*h,d=this.pos.y+r*h,f=this.pos.z+c.z*s*h;return t.hurtDist(u,d,f)>=(a??l.r)*Math.sqrt(h)+.42*t.scale?null:t.iframes>0?(e.onDodge?.(t,this),"dodge"):e.onHit(this,t,l,u,d,f,o)}hitDirect(t,e,i,s=!1,r){let a=$e[i];return!t||!s&&!t.hittable()?null:!s&&t.iframes>0?(e.onDodge?.(t,this),"dodge"):e.onHit(this,t,a,t.pos.x,t.pos.y+1.1*t.scale,t.pos.z,r)}grabbedAt(t,e,i,s,r=.9){this.setState("grabbed"),this.grab={x:t,y:e,z:i,t:r},this.yaw=s+Math.PI/2,this.vel.set(0,0,0),this.grounded=!1,this.flipT=-1}holdAt(t,e,i,s){if(this.puppetMode){this.onRemoteHold?.(t,e,i,s);return}this.grab&&(this.grab.x=t,this.grab.y=e,this.grab.z=i,this.grab.t=Math.max(this.grab.t,.35),this.yaw=s+Math.PI/2)}sGrabbed(t){let e=this.grab;if(!e){this.setState("move");return}let i=Lc(25,t);this.pos.x+=(e.x-this.pos.x)*i,this.pos.y+=(e.y-this.pos.y)*i,this.pos.z+=(e.z-this.pos.z)*i,this.shadow.position.set(this.pos.x,.015,this.pos.z),(e.t-=t)<=0&&(this.setState("move"),this.vel.set(0,-2,0))}tryAttack(t,e){if(this.buf.attack<=0)return!1;let i=this.cls.moves,s;return this.state==="dash"?s=i.dash:this.grounded?this.state==="attack"&&this.atk?s=this.atk.m.next:s=i.ground:s=i.air[Math.min(this.airAtks,i.air.length-1)],s?(this.startAttack(s,t,e),!0):!1}startAttack(t,e,i){let s=$e[t];this.hidden=Math.min(this.hidden,0),s.air&&this.airAtks++,this.buf.attack=0,this.flipT=-1;let r=this.state==="attack"?this.atk:null;this.setState("attack"),this.atk={m:s,name:t,t:0,ph:0,hit:!1,dodged:!1,mirror:s.air&&!s.slam&&!s.blade&&this.airAtks%2===0};let a=t===this.cls.moves.dash,o=a?s.lunge*.8:s.lunge*.35;if(e&&e.hittable()){let l=e.pos.x-this.pos.x,c=e.pos.z-this.pos.z,h=e.pos.y-this.pos.y,u=Math.hypot(l,c);u<(a?7:4.5)&&Math.abs(h)<3.2&&(this.yaw=Math.atan2(l,c),o=Ie((u-s.reach*this.scale+.1)/(s.t[0]+s.t[1]),0,s.lunge),s.air&&!s.slam&&(this.vel.y=Ie(h*4,-3,6)))}this.lunge=o,s.air&&!this.grounded&&(s.slam?this.vel.y=2:r||(this.vel.y=Math.max(this.vel.y,1.5))),a&&this.perks.has("b_unstop")&&(this.atk.pierce=!0,this.lunge=Math.max(this.lunge,s.lunge*.8)*1.25,this.atk.ex={kb:[20,4],ln:1}),i.sfx("swing",s.launch?1:.6),i.perks?.attack(this,t,s)}sAttack(t,e,i){let s=this.atk,r=s.m;s.t+=t;let[a,o,l]=r.t,c=s.t<a?0:s.t<a+o?1:s.t<a+o+l?2:3;s.ph=c;let h=this.dir,u=s.pierce&&c===2&&s.t<a+o+l*.45;if(c<=1||u?(this.vel.x=h.x*this.lunge,this.vel.z=h.z*this.lunge):this.friction(t,this.grounded?14:3),c===1||u){let d=this.scale,f=this.pos.x+h.x*r.reach*d,g=this.pos.y+r.h*d,y=this.pos.z+h.z*r.reach*d,m=this.foesNear?this.foesNear():e?[e]:[];for(let p of m){if(!p||!p.hittable()||s.hits&&s.hits.has(p)||p.hurtDist(f,g,y)>=r.r*Math.sqrt(d)+.42*p.scale)continue;if(p.iframes>0){s.dodged||(s.dodged=!0,i.onDodge?.(p,this));continue}(s.hits||(s.hits=new Set)).add(p),s.hit=!0;let _=i.onHit(this,p,r,f,g,y,s.ex);if(_==="hit")r.bounce&&(this.vel.y=r.bounce),(r.launch||r.kb[0]>=10)&&(this.chaseT=Oe.chaseWindow);else if(_==="parry")return}}if(c>=1){if(s.hit&&(this.tryChase(e,i)||this.trySkill(e,i)||this.tryJump(i)||this.tryDash(i))||this.trySkill(e,i))return;if((c===2||s.hit)&&this.buf.attack>0){let d=this.cls.moves.air,f=this.grounded?r.next:this.airAtks<d.length?d[this.airAtks]:null;if(f){this.startAttack(f,e,i);return}}}c===3&&this.setState("move")}hurtDist(t,e,i){let s=this.pos.y+.3*this.scale,r=this.pos.y+1.7*this.scale,a=Ie(e,s,r);return Math.hypot(t-this.pos.x,e-a,i-this.pos.z)}armored(){return!!(this.armor||this.buffT>0||this.avatarT>0||this.perks.has("b_iron")&&this.state!=="launched"&&this.state!=="grabbed"&&this.state!=="down"||this.alwaysArmor&&this.state!=="launched"&&this.state!=="grabbed"||this.mods.heavyArmor&&this.state==="attack"&&this.atk&&this.atk.m&&this.atk.m.launch||this.mods.chargeArmor&&(this.state==="attack"&&this.atk&&this.atk.name===this.cls.moves.dash||this.state==="skill"&&this.skill&&(this.skill.ab.id==="bash"||this.skill.ab.id==="lance")))}receive(t,e,i,s,r,a){this.brokeGuard=!1,a&&(a.kb&&(t={...t,kb:a.kb,launch:t.launch||!!a.ln}),a.kbMul&&a.kbMul!==1&&(t={...t,kb:[t.kb[0]*a.kbMul,t.kb[1]>0?t.kb[1]*(1+(a.kbMul-1)*.5):t.kb[1]]})),s*=1-this.mods.def;let o=Math.sin(this.yaw),l=Math.cos(this.yaw),c=o*-e+l*-i>.15;if((this.state==="guard"||this.state==="blockstun")&&c&&!t.unblockable){if(this.guardT<this.cls.parry+this.mods.parry)return"parry";let h=!this.shieldMax||(this.shield-=s*1.2)>0;if(h||(this.shield=0,this.shieldRegenT=3),!t.guardBreak&&h){this.setState("blockstun"),this.blockstun=t.launch?.32:.2;let u=t.launch?7:3.5;return this.vel.x=e*u,this.vel.z=i*u,this.hp=Math.max(1,this.hp-s*.12*this.cls.chip),this.gainUlt(s*.25),"block"}this.brokeGuard=!0}if(this.brokeGuard&&this.shieldMax&&(this.shield=0,this.shieldRegenT=3,this.lose(s,r),this.lastHitT=0,this.comboHits++,!this.ko))return this.stagger(e,i),this.hitstun=1,"hit";if(this.armored()&&!t.launch&&!t.grab){let h=this.armor?.5:this.perks.has("b_iron")&&!this.buffT?.85:this.armorDmg??.5;return this.lose(s*h,r),this.flash=.06,this.ko&&(this.setState("move"),this.takeHit({...t,launch:!0,kb:[10,9]},e,i)),"hit"}return this.lose(s,r),this.gainUlt(s*.6),this.comboHits++,this.lastHitT=0,this.takeHit(this.ko?{...t,launch:!0,slam:!1,kb:[Math.max(t.kb[0],10),Math.max(t.kb[1],9)]}:t,e,i),"hit"}lose(t,e){if(this.hp-=t,!(this.hp>0)){if(e&&this.perks.has("b_phoenix")&&!this.phoenixUsed){this.phoenixUsed=!0,this.risen=!0,this.hp=Math.max(1,Math.round(this.maxHp*.3)),this.safeT=1.4,this.flash=.2;return}e?(this.hp=0,this.ko=!0):this.hp=1}}spendStored(){let t=this.stored||0;return this.stored=0,t}applyStatus(t,e,i=!0){t&&(t.burn>0&&i&&(this.burnT=Math.max(this.burnT,Math.min(4,t.burn)),this.burnHurts=!0),t.stun>0&&(this.stunT=Math.max(this.stunT,Math.min(2,t.stun)),this.state==="hitstun"&&(this.hitstun=Math.max(this.hitstun,this.stunT))),t.mark>0&&(this.markT=Math.max(this.markT,Math.min(10,t.mark))),t.blind>0&&(this.blindT=Math.max(this.blindT,Math.min(4,t.blind))),t.boom&&(this.boomT=1.6,this.boomBy=e),t.bowl&&(this.bowlT=1.6,this.bowlBy=e,this.bowled=null))}stagger(t,e){this.setState("hitstun"),this.hitstun=.7,this.parried=!0,this.vel.x=t*4,this.vel.z=e*4,this.flash=.12,this.flipT=-1}takeHit(t,e,i){this.yaw=Math.atan2(-e,-i);let s=!this.grounded||this.state==="launched"||this.state==="grabbed";if(this.vel.x=e*t.kb[0],this.vel.z=i*t.kb[0],this.flash=.1,this.flipT=-1,this.chaseT=0,t.launch||s&&!t.light){let r=Math.max(.55,1-.035*Math.max(0,this.comboHits-3)),a=t.kb[1]!==0?t.kb[1]:Math.max(this.vel.y,4.5);this.vel.y=a>0?a*r:a,this.state!=="launched"&&(this.tumble=0,this.bounces=0),this.setState("launched"),this.tumbleV=t.slam?6:t.launch?-9:-3,this.splatted=!1,this.grounded&&(this.grounded=!1,this.pos.y+=.02),this.slammed=!!t.slam}else this.setState("hitstun"),this.hitstun=t.stun||.3,s&&(this.vel.y=Math.max(this.vel.y,1.5))}physics(t,e,i){let s=Oe.gravity;this.state==="dash"||this.state==="chase"?s=0:this.state==="skill"?s*=this.skill?this.skill.grav:1:this.state==="attack"&&!this.grounded?s*=this.atk&&this.atk.ph<=1?.2:.55:this.state==="launched"||this.state==="hitstun"?s*=.8+Math.min(.6,.035*this.comboHits):this.vel.y<0&&(s*=Oe.fallMult),this.state==="move"&&!this.jumpHeld&&!this.jumpCut&&this.jumpT>.12&&this.vel.y>3&&(this.vel.y*=.62,this.jumpCut=!0),this.grounded||(this.vel.y=Math.max(this.vel.y-s*t,-Oe.maxFall-(this.state==="skill"?10:0)));let r=this.pos.y;this.pos.x+=this.vel.x*t,this.pos.z+=this.vel.z*t;let a=e.resolveXZ(this.pos,this.r,this.h);if(a){let c=e.hitBox;if(c&&!this.grounded&&this.state==="move"&&this.vel.y<7){let u=c.maxY-this.pos.y,d=-(this.move.x*a[0]+this.move.z*a[1]);if(u>.05&&u<1.5&&d>.3){this.startMantle(c,a,i);return}}let h=this.vel.x*a[0]+this.vel.z*a[1];h<0&&(this.state==="launched"&&-h>7&&!this.splatted?(this.vel.x-=1.35*h*a[0],this.vel.z-=1.35*h*a[1],this.vel.y=Math.max(this.vel.y,4),this.splatted=!0,this.tumbleV*=-.6,i.onWallSplat(this,a,-h),this.boomT>0&&i.perks?.impact(this)):(this.vel.x-=h*a[0],this.vel.z-=h*a[1])),this.grounded||(this.wallT=.15,this.wallN=a)}if(this.grounded){let c=e.groundAt(this.pos.x,this.pos.z,this.r*.6,this.pos.y);this.pos.y-c>.05?(this.grounded=!1,this.coyote=this.state==="move"?.1:0,this.vel.y=Math.min(this.vel.y,0)):this.pos.y=c}else if(this.pos.y+=this.vel.y*t,this.vel.y<=0){let c=e.landing(this.pos.x,this.pos.z,this.r*.6,r,this.pos.y);c>=0&&(this.pos.y=c,this.land(i))}let o=e.groundAt(this.pos.x,this.pos.z,.05,this.pos.y+.01),l=Ie(1-(this.pos.y-o)/8,.35,1);this.shadow.position.set(this.pos.x,o+.015,this.pos.z),this.shadow.scale.setScalar(l*this.scale),this.shadow.material.opacity=.42*l}land(t){let e=this.vel.y;if(this.state==="skill"&&this.skill){this.grounded=!0,this.vel.y=0,this.resetAir(),this.flipT>=0&&(this.flipT=-1,this.cur[Nt.pitch]=Nn(this.cur[Nt.pitch])),this.skill.ab.land?.(this,t,this.skill);return}if(this.state==="launched"){if(this.boomT>0&&t.perks?.impact(this),this.slammed&&e<-12&&this.bounces<1){this.bounces++,this.vel.y=8,this.tumbleV=7,this.vel.x*=.5,this.vel.z*=.5,t.onBounce(this,-e);return}this.grounded=!0,this.vel.y=0,this.vel.x*=.35,this.vel.z*=.35,this.setState("down"),t.onKnockdown?.(this,-e)}else this.grounded=!0,this.vel.y=0,this.state==="attack"&&this.atk&&this.atk.m.air&&this.setState("move"),this.state==="hitstun"&&(this.hitstun=Math.min(this.hitstun,.15)),this.landT=e<-12?.13:.08,t.sfx("land",Math.min(1,-e/25)),this.perks.size&&this.state==="move"&&t.perks?.land(this,e);this.flipT>=0&&(this.flipT=-1,this.cur[Nt.pitch]=Nn(this.cur[Nt.pitch])),this.resetAir()}animate(t){let e=this.tgt,i=this.cur,s=14,r=null,a=null,o=this.state;if(this.trailOn=!1,o==="move")if(this.grounded){let c=Math.hypot(this.vel.x,this.vel.z),h=Ie(c/this.spdMax,0,1);if(h>.06)this.runP+=t*(4+c*1.25),this.runPose(this.runP,h,e);else{e.set(this.idle);let u=Math.sin(this.time*2.4);e[Nt.bodyY]+=u*.012,e[Nt.torsoX]+=u*.02}this.landT>0&&(e.set(Te.land),s=30)}else if(this.climbT>0)this.runP+=t*16,this.runPose(this.runP,1,e),e[Nt.pitch]=-.3,e[Nt.lLx]-=.6,e[Nt.lRx]-=.6,s=24;else if(this.flipT>=0){this.flipT+=t;let c=Ie(this.flipT/.42,0,1);e.set(Te.tuck),r=$a(c)*Qn,s=22,c>=1&&(this.flipT=-1,i[Nt.pitch]=0,r=null)}else this.slideT>0||this.wallT>.05&&this.vel.y<4?(e.set(Te.wall),s=16):(e.set(this.vel.y>1?Te.rise:Te.fall),s=10);else if(o==="guard")e.set(Te.block),s=24;else if(o==="blockstun")e.set(Te.block),e[Nt.pitch]-=.2,e[Nt.bodyY]-=.05,s=30;else if(o==="dash")e.set(Te.dash),s=30;else if(o==="chase")e.set(Te.dash),e[Nt.pitch]=.55-Math.atan2(this.vel.y,Math.hypot(this.vel.x,this.vel.z))*.9,s=30;else if(o==="mantle")e.set(Te.mantle),s=26;else if(o==="attack"){let c=this.atk,h=c.m,[u,d,f]=h.t;if(c.ph===0?(e.set(h.wind),s=30):c.ph===1||c.t<u+d+f*.35?(e.set(h.strike),s=48):(e.set(this.grounded?this.idle:Te.fall),s=11),c.mirror&&e.set(o0(e)),h.spin&&c.ph<=1){let g=Ie(c.t/(u+d*.5),0,1);a=$a(g)*(Math.PI/2-Qn)}this.trailOn=!!h.blade&&(c.ph===1||c.ph===0&&c.t>u*.5||c.ph===2&&c.t<u+d+.04)}else if(o==="skill"&&this.skill){let c=this.skill.ab.pose(this,this.skill);e.set(c.p),s=c.rate||20,c.pitch!==void 0&&(r=c.pitch),c.spin!==void 0&&(a=c.spin),this.trailOn=!!this.skill.trail&&!!this.bladeTip}else o==="grabbed"?(e.set(Te.held),s=18):o==="hitstun"?(e.set(this.parried?Te.stagger:Te.hit),s=35):o==="launched"?(e.set(Te.launched),r=this.tumble,s=14):o==="down"?(e.set(Te.down),s=this.st<.1?20:10):o==="getup"&&(e.set(Te.land),s=12);r===null&&(i[Nt.pitch]=Nn(i[Nt.pitch])),a===null&&(i[Nt.spin]=Nn(i[Nt.spin]));let l=Lc(s,t);for(let c=0;c<i.length;c++)i[c]+=(e[c]-i[c])*l;r!==null&&(i[Nt.pitch]=r),a!==null&&(i[Nt.spin]=a),this.applyPose(t)}runPose(t,e,i){i.set(this.idle);let s=Math.sin(t),r=Math.cos(t),a=(o,l)=>{i[Nt[o]]+=(l-i[Nt[o]])*Math.min(1,e*1.6)};a("bodyY",.93-.08*e+.08*e*Math.abs(s)),a("pitch",.3*e),a("twist",.25*s*e),a("torsoX",.05),a("headX",-.2*e),a("lLx",-s*.95*e),a("kL",.25+1.4*Math.max(0,r)*e),a("lLz",.05),a("lRx",s*.95*e),a("kR",.25+1.4*Math.max(0,-r)*e),a("lRz",.05),a("aLx",s*.85*e-.2),a("aLz",.15),a("eL",-1.5),a("aRx",-s*.85*e-.2),a("aRz",.15),a("eR",-1.5)}applyPose(t){let e=this.cur;this.root.position.copy(this.pos),this.root.rotation.y=this.yaw,this.body.position.y=e[Nt.bodyY],this.body.rotation.set(e[Nt.pitch],e[Nt.spin],e[Nt.roll]),this.torso.rotation.set(e[Nt.torsoX],e[Nt.twist],0),this.neck.rotation.x=e[Nt.headX],this.armL.rotation.set(e[Nt.aLx],0,e[Nt.aLz]),this.elbL.rotation.x=e[Nt.eL],this.armR.rotation.set(e[Nt.aRx],0,-e[Nt.aRz]),this.elbR.rotation.x=e[Nt.eR],this.armL.scale.y=this.armR.scale.y=this.stretchK,this.stretchK=1+(this.stretchK-1)*.8,this.legL.rotation.set(e[Nt.lLx],0,e[Nt.lLz]),this.kneeL.rotation.x=e[Nt.kL],this.legR.rotation.set(e[Nt.lRx],0,-e[Nt.lRz]),this.kneeR.rotation.x=e[Nt.kR];let i=Math.hypot(this.vel.x,this.vel.z)+Math.abs(this.vel.y)*.5;for(let o of this.tails){let l=Math.sin(this.time*(8+i)+o.userData.side)*(.08+i*.012);o.rotation.x=.5+Ie(i*.09,0,1)+l,o.rotation.z=o.userData.side*.25}let s=this.flash>0?.6:0;if(s<=0&&this.safeT>0){let o=Math.sin(this.time*45)>0?.45:.05;this.mat.emissive.setRGB(o,o,o)}else if(s<=0&&this.tellT>0){let o=.22+.18*Math.sin(this.time*30);this.mat.emissive.setRGB(o,o,o*.7)}else if(s<=0&&this.burnT>0){let o=.25+.2*Math.abs(Math.sin(this.time*17));this.mat.emissive.setRGB(o*1.6,o*.6,0)}else if(s<=0&&this.avatarT>0){let o=.3+.1*Math.sin(this.time*6);this.mat.emissive.setRGB(o,o*.8,o*.3)}else if(s<=0&&this.enraged){let o=.15+.15*(.5+.5*Math.sin(this.time*7));this.mat.emissive.setRGB(o,0,0)}else this.mat.emissive.setRGB(s,s,s);this.tellT>0?this.inkMat.color.copy(dS):this.buffT>0?this.inkMat.color.copy(v0).lerp(uS,.65+.35*Math.sin(this.time*9)):this.inkMat.color.copy(v0),this.looks.update(t);let r=this.hidden>0?this.local?.35:.08:1;if(r!==this.fadeA&&this.setFade(r),this.ropeTo){this.root.updateMatrixWorld(!0);let o=this.handR.getWorldPosition(M0);ja.subVectors(this.ropeTo,o);let l=ja.length()||.001;this.rope.position.copy(o).addScaledVector(ja,.5),this.rope.quaternion.setFromUnitVectors(mS,ja.divideScalar(l)),this.rope.scale.set(1,l,1),this.rope.visible=!0}else this.rope.visible=!1;(this.state==="dash"||this.state==="chase"||this.state==="skill"&&this.skill&&this.skill.ghost||this.ghostNet)&&(this.ghostT-=t)<=0&&(this.ghostT=this.state==="dash"?.035:.025,this.root.updateMatrixWorld(!0),this.onGhost?.(this)),this.trail&&this.bladeTip&&(this.trailOn?(this.root.updateMatrixWorld(!0),this.trail.push(this.bladeBase.getWorldPosition(M0),this.bladeTip.getWorldPosition(ja))):this.trail.cut())}snapshot(t){let e=i=>Math.round(i*1e3)/1e3;return{s:t,t:performance.now(),p:[e(this.pos.x),e(this.pos.y),e(this.pos.z)],v:[e(this.vel.x),e(this.vel.y),e(this.vel.z)],y:e(this.yaw),st:this.state,g:this.grounded?1:0,c:Array.from(this.cur,e),hp:e(this.hp),ko:this.ko?1:0,i:this.iframes>0?1:0,f:this.flash>0?1:0,ch:this.comboHits,iv:this.invuln>0?1:0,tr:this.trailOn?1:0,gh:this.state==="skill"&&this.skill&&this.skill.ghost?1:0,at:this.state==="attack"&&this.atk?this.atk.ph:-1,hd:this.hidden>0?1:0,bf:this.buffT>0?1:0,sf:this.safeT>0?1:0,tl:this.tellT>0?1:0,rp:this.ropeTo?[e(this.ropeTo.x),e(this.ropeTo.y),e(this.ropeTo.z)]:0,bn:this.burnT>0?1:0,sn:this.stunT>0?1:0,mk:this.markT>0?1:0,av:this.avatarT>0?1:0,pu:this.phoenixUsed?1:0,dm:this.domeOn?1:0,sk:e(this.stretchK)}}puppet(t,e,i){if(this.puppetMode=!0,this.time+=e,t){let{a:o,b:l,k:c,ex:h}=t,u=(f,g)=>f+(g-f)*c;this.pos.set(u(o.p[0],l.p[0])+l.v[0]*h,u(o.p[1],l.p[1])+l.v[1]*h,u(o.p[2],l.p[2])+l.v[2]*h),this.vel.set(u(o.v[0],l.v[0]),u(o.v[1],l.v[1]),u(o.v[2],l.v[2])),this.yaw=o.y+Nn(l.y-o.y)*c;let d=c<.5?o:l;d.st!==this.state?(this.state=d.st,this.st=0):this.st+=e,this.grounded=!!d.g,this.hp=l.hp,this.ko=!!l.ko,this.iframes=d.i?1:0,this.flash=d.f?.05:0,this.comboHits=d.ch||0,this.invuln=d.iv?1:0,this.trailOn=!!d.tr,this.ghostNet=!!d.gh,this.hidden=d.hd?1:0,this.buffT=d.bf?1:0,this.safeT=d.sf?1:0,this.tellT=d.tl?1:0,this.burnT=d.bn?1:0,this.stunT=d.sn?1:0,this.markT=d.mk?1:0,this.phoenixUsed=!!d.pu,this.domeOn=!!d.dm,this.stretchK=Math.min(3,Math.max(1,+d.sk||1)),!!d.av!=this.avatarT>0&&(this.avatarT=d.av?99:0,this.applyScale()),Array.isArray(d.rp)&&d.rp.length===3?this.ropeTo=(this._rp||(this._rp=new L)).set(+d.rp[0]||0,+d.rp[1]||0,+d.rp[2]||0):this.ropeTo=null,this.atk=d.st==="attack"&&d.at>=0?{ph:d.at,puppet:!0}:null;for(let f=0;f<this.cur.length;f++)this.cur[f]=f===Nt.pitch||f===Nt.spin?o.c[f]+Nn(l.c[f]-o.c[f])*c:u(o.c[f],l.c[f]);h>0&&i.resolveXZ(this.pos,this.r,this.h)}let s=i.groundAt(this.pos.x,this.pos.z,.05,this.pos.y+.01);this.pos.y<s&&(this.pos.y=s);let r=Ie(1-(this.pos.y-s)/8,.35,1);this.shadow.position.set(this.pos.x,s+.015,this.pos.z),this.shadow.scale.setScalar(r),this.shadow.material.opacity=.42*r;let a=this.trailOn;this.applyPose(e),this.trailOn=a}setColor(t){this.mat.color.setHex(t)}reset(t,e,i){this.pos.set(t,0,e),this.vel.set(0,0,0),this.yaw=i,this.grounded=!0,this.setState("move"),this.hp=this.maxHp,this.ko=!1,this.comboHits=0,this.chaseT=0,this.iframes=0,this.invuln=0,this.armor=!1,this.mantle=null,this.flipT=-1,this.cd=[0,0],this.hidden=0,this.buffT=0,this.ambushT=0,this.counterT=0,this.counterFoe=null,this.ropeTo=null,this.safeT=0,this.tellT=0,this.burnT=this.stunT=this.markT=this.blindT=this.boomT=this.bowlT=0,this.boomBy=this.bowlBy=null,this.phoenixUsed=!1,this.risen=!1,this.counterMove=null,this.stretchK=1,this.domeOn=!1,this.avatarT>0&&(this.avatarT=0,this.applyScale()),this.resetAir();for(let s in this.buf)this.buf[s]=0;this.cur.set(this.idle),this.trail&&this.trail.cut()}},M0=new L,ja=new L,mS=new L(0,1,0);var T0=Math.PI*2,is=(n,t,e)=>n<t?t:n>e?e:n,Ka=n=>(n=(n+Math.PI)%T0,n<0&&(n+=T0),n-Math.PI),_i=(n,t)=>1-Math.exp(-n*t),zc=(n,t,e)=>{let i=is((e-n)/(t-n),0,1);return i*i*(3-2*i)},Bc={calm:{motion:.5,shake:.45,lock:3.2},normal:{motion:1,shake:1,lock:5},wild:{motion:1.5,shake:1.4,lock:7}},Zs=new L,Ki=new L,gS=new L,Fc=class{constructor(t,e){this.cam=t,this.world=e,this.baseYaw=Math.PI,this.yaw=Math.PI,this.manualYaw=0,this.manualPitch=0,this.manualIdle=9,this.dist=6,this.engage=1,this.roll=0,this.t=0,this.look=new L(0,1.2,0),this.trauma=0,this.fovKick=0,this.fov=60,this.baseFov=60,this.cine=null,this.preset=Bc.normal,this.shakeOn=!0,this.vpitch=0,this.obstruct=0,this.colDist=6,this.occl=0}setAspect(t){this.portrait=t<1,this.baseFov=t>=1?60:is(2*Math.atan(Math.tan(72*Math.PI/360)/t)*180/Math.PI,60,92)}addTrauma(t){this.trauma=Math.min(1,this.trauma+t*this.preset.shake)}cinematic(t){this.cine={t:0,dur:1,yaw:0,dist:0,pitch:0,focus:null,...t}}snap(t,e){let i=e.pos.x-t.pos.x,s=e.pos.z-t.pos.z;this.baseYaw=this.yaw=Math.atan2(i,s),this.manualYaw=this.manualPitch=0,this.look.set(t.pos.x,t.pos.y+1.2,t.pos.z),this.cine=null,this.trauma=0}update(t,e,i,s){let r=this.preset,a=r.motion;this.t+=t;let o=e.pos,l=i.pos,c=l.x-o.x,h=l.z-o.z,u=Math.hypot(c,h),d=l.y-o.y,f=1-zc(10,17,u);this.engage+=(f-this.engage)*_i(2,t);let g=this.engage,y=g*zc(.7,2.2,u);this.manualYaw-=s.camDX,this.manualPitch=is(this.manualPitch+s.camDY,-.3,.75),s.camDX||s.camDY?this.manualIdle=0:this.manualIdle+=t;let m=this.manualYaw*(1-g);this.baseYaw+=m,this.manualYaw-=m,this.manualIdle>.9&&(this.manualYaw*=1-_i(1.8,t),this.manualPitch*=1-_i(.8,t));let p=Math.atan2(c,h);this.baseYaw+=Ka(p-this.baseYaw)*_i(r.lock,t)*y;let _=Math.hypot(e.vel.x,e.vel.z);if(_>2&&y<.99){let Ti=Ka(Math.atan2(e.vel.x,e.vel.z)-this.baseYaw);Math.abs(Ti)<2.3&&(this.baseYaw+=Ti*_i(1.4*Math.min(1,_/8),t)*(1-y))}this.baseYaw=Ka(this.baseYaw);let T=0,b=this.cine;b&&(b.t+=t,T=zc(0,.16,b.t)*(1-zc(b.dur-.5,b.dur,b.t)),b.t>=b.dur&&(this.cine=null,b=null,T=0));let w=T*a,E=this.baseYaw+this.manualYaw+(b?b.yaw*w:0);this.yaw=Ka(this.yaw+Ka(E-this.yaw)*_i(9,t)),Zs.set(o.x,o.y+1.1,o.z).project(this.cam),Ki.set(l.x,l.y+1.1,l.z).project(this.cam);let x=u<8&&Ki.z>Zs.z&&Math.abs(Ki.x-Zs.x)<(this.portrait?.3:.16)&&Math.abs(Ki.y-Zs.y)<.5;this.occl+=((x?1:0)-this.occl)*_i(x?4:1.2,t);let S=.27+this.manualPitch+(b?b.pitch*w:0);S+=this.occl*g*(this.portrait?.24:.14),S-=is(d*.05,-.2,.25)*g,this.portrait&&(S+=.13);let P=e.grounded?0:is(-e.vel.y*.014,-.1,.24);this.vpitch+=(P-this.vpitch)*_i(4,t),S+=this.vpitch+this.obstruct,S=is(S,-.25,1.2);let A=Zs.set(o.x,o.y+1.2,o.z),D=Ki.set(l.x,l.y+1.1,l.z),U=gS.copy(A).lerp(D,.42*y);U.x+=e.vel.x*.15*(1-g),U.z+=e.vel.z*.15*(1-g),!e.grounded&&e.state!=="launched"&&(U.y+=is(e.vel.y*.1,-1.4,.9)),b&&b.focus&&U.lerp(b.focus.chest(Ki),.55*T);let G=_i(10,t),k=_i(5+Math.min(8,Math.abs(U.y-this.look.y)*2),t);this.look.x+=(U.x-this.look.x)*G,this.look.z+=(U.z-this.look.z)*G,this.look.y+=(U.y-this.look.y)*k;let W=6.8+(4.9+is(u-2,0,9)*.45+Math.min(3,Math.abs(d)*.35)-6.8)*g+(b?b.dist*T:0);e.state==="attack"&&u<3&&(W*=1-.1*a),this.portrait&&(W+=1.3),this.dist+=(W-this.dist)*_i(4,t);let Y=-Math.cos(this.yaw),B=Math.sin(this.yaw),nt=.85*(.35+.65*g)*(this.portrait?.75:1)*(1+.8*this.occl),X=Math.sin(this.yaw)*Math.cos(S),Q=-Math.sin(S),it=Math.cos(this.yaw)*Math.cos(S),Et=this.look.x+Y*nt*.45,Wt=this.look.y,$=this.look.z+B*nt*.45,gt=Et-X*this.dist+Y*nt*.55,Tt=Wt-Q*this.dist,Ot=$-it*this.dist+B*nt*.55;Zs.set(Et,Wt,$),Ki.set(gt-Et,Tt-Wt,Ot-$);let xt=Ki.length();Ki.divideScalar(xt||1);let qt=this.world.raycast(Zs,Ki,xt),we=qt<xt-.05;this.obstruct+=((we?.5:0)-this.obstruct)*_i(we?3:1.2,t);let Bt=we?Math.max(.9,qt-.3):xt;this.colDist=Bt<this.colDist?Bt:this.colDist+(Bt-this.colDist)*_i(4,t),gt=Et+Ki.x*this.colDist,Tt=Wt+Ki.y*this.colDist,Ot=$+Ki.z*this.colDist,this.trauma=Math.max(0,this.trauma-t*1.6);let ue=this.shakeOn?this.trauma*this.trauma:0,le=this.t,ie=Math.sin(le*31.7)*.6+Math.sin(le*47.3+1.3)*.4,je=Math.sin(le*37.1+2.1)*.6+Math.sin(le*53.9+.4)*.4,Fe=Math.sin(le*29.3+4.2),ci=.02*a,ge=ie*ue*.45+Math.sin(le*.9)*ci,Vi=je*ue*.45+Math.sin(le*1.3+1)*ci;gt+=Y*ge,Ot+=B*ge,Tt+=Vi,this.cam.position.set(gt,Tt,Ot),this.cam.lookAt(Et+Y*ge*.3,Wt+Vi*.3,$+B*ge*.3);let Ge=e.vel.x*Y+e.vel.z*B,Ni=is(-Ge*.006*a,-.06,.06)+(b?(b.yaw>0?1:-1)*.05*w:0);this.roll+=(Ni-this.roll)*_i(3,t),this.cam.rotateZ(this.roll+Fe*ue*.05),this.fovKick+=(0-this.fovKick)*_i(4,t);let Ui=this.baseFov+(e.state==="dash"?7*a:0)+this.fovKick*a;this.fov+=(Ui-this.fov)*_i(6,t),Math.abs(this.cam.fov-this.fov)>.01&&(this.cam.fov=this.fov,this.cam.updateProjectionMatrix())}};var E0={Space:"jump",KeyJ:"attack",KeyK:"dash",ShiftLeft:"dash",ShiftRight:"dash",KeyU:"s1",KeyI:"s2",KeyO:"ult",Digit1:"s1",Digit2:"s2",Digit3:"ult",Tab:"target",KeyT:"target"},w0=["jump","attack","dash","guard","s1","s2","ult","target"],yd=n=>Object.fromEntries(w0.map(t=>[t,n])),Hc=56,Gc=class{constructor(t,e){this.keys=new Set,this.held=yd(0),this.pressed=yd(!1),this.stickZone=i=>i<innerWidth*.45,this.onStickRest=null,this.stick={id:null,x:0,y:0,ox:0,oy:0},this.touchBtns=new Map,this.camPtr=null,this.camDX=0,this.camDY=0,this.mouseCam=null,this.padPrev=[],this.padHeldJump=!1,this.stickEl=t,this.knobEl=e,this.onDevice=null,this.enabled=!0,this.bind()}press(t){this.enabled&&(this.pressed[t]=!0)}bind(){addEventListener("keydown",e=>{e.target.closest&&e.target.closest(".ui")||(["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Tab"].includes(e.code)&&e.preventDefault(),this.onDevice?.("keys"),!e.repeat&&E0[e.code]&&this.press(E0[e.code]),this.keys.add(e.code))}),addEventListener("keyup",e=>this.keys.delete(e.code)),addEventListener("blur",()=>{this.keys.clear(),this.releaseAll()});let t={passive:!1};document.addEventListener("pointerdown",e=>this.down(e),t),document.addEventListener("pointermove",e=>this.moveP(e),t),document.addEventListener("pointerup",e=>this.up(e),t),document.addEventListener("pointercancel",e=>this.up(e),t),document.addEventListener("contextmenu",e=>{e.target.closest(".ui")||e.preventDefault()}),document.addEventListener("touchstart",e=>{e.target.closest(".ui")||e.preventDefault()},t),document.addEventListener("touchmove",e=>{e.target.closest(".ui")||e.preventDefault()},t),document.addEventListener("gesturestart",e=>e.preventDefault(),t)}down(t){if(t.target.closest(".ui"))return;if(t.pointerType==="mouse"){t.button===0&&this.press("attack"),t.button===2&&(this.mouseCam={x:t.clientX,y:t.clientY}),this.onDevice?.("keys");return}this.onDevice?.("touch"),t.preventDefault();let e=t.target.closest("[data-btn]");if(e){let i=e.dataset.btn;this.touchBtns.set(t.pointerId,e),this.held[i]++,this.press(i),e.classList.add("on");return}if(this.stick.id===null&&this.stickZone(t.clientX,t.clientY)){let i=this.stick;i.id=t.pointerId,i.ox=t.clientX,i.oy=t.clientY,i.x=i.y=0,this.stickEl.style.left=`${t.clientX}px`,this.stickEl.style.top=`${t.clientY}px`,this.stickEl.classList.add("live"),this.knobEl.style.transform="translate(-50%,-50%)"}else this.camPtr===null&&(this.camPtr={id:t.pointerId,x:t.clientX,y:t.clientY})}moveP(t){if(t.pointerType==="mouse"){this.mouseCam&&(this.camDX+=(t.clientX-this.mouseCam.x)*.005,this.camDY+=(t.clientY-this.mouseCam.y)*.004,this.mouseCam={x:t.clientX,y:t.clientY});return}let e=this.stick;if(t.pointerId===e.id){let i=t.clientX-e.ox,s=t.clientY-e.oy,r=Math.hypot(i,s);if(r>Hc){let a=(r-Hc)/r;e.ox+=i*a,e.oy+=s*a,i=t.clientX-e.ox,s=t.clientY-e.oy,this.stickEl.style.left=`${e.ox}px`,this.stickEl.style.top=`${e.oy}px`}e.x=i/Hc,e.y=s/Hc,this.knobEl.style.transform=`translate(calc(-50% + ${i}px), calc(-50% + ${s}px))`}else this.camPtr&&t.pointerId===this.camPtr.id&&(this.camDX+=(t.clientX-this.camPtr.x)*.0065,this.camDY+=(t.clientY-this.camPtr.y)*.004,this.camPtr.x=t.clientX,this.camPtr.y=t.clientY)}up(t){if(t.pointerType==="mouse"){t.button===2&&(this.mouseCam=null);return}let e=this.touchBtns.get(t.pointerId);if(e){this.touchBtns.delete(t.pointerId);let i=e.dataset.btn;this.held[i]=Math.max(0,this.held[i]-1),this.held[i]||e.classList.remove("on")}t.pointerId===this.stick.id&&this.releaseStick(),this.camPtr&&t.pointerId===this.camPtr.id&&(this.camPtr=null)}releaseStick(){let t=this.stick;t.id=null,t.x=t.y=0,this.stickEl.classList.remove("live"),this.stickEl.style.left=this.stickEl.style.top="",this.knobEl.style.transform="translate(-50%,-50%)",this.onStickRest?.()}releaseAll(){this.releaseStick(),this.camPtr=null,this.mouseCam=null;for(let t of this.touchBtns.values())t.classList.remove("on");this.touchBtns.clear(),this.held=yd(0)}poll(t){let e=this.keys,i=(e.has("KeyD")||e.has("ArrowRight")?1:0)-(e.has("KeyA")||e.has("ArrowLeft")?1:0),s=(e.has("KeyW")||e.has("ArrowUp")?1:0)-(e.has("KeyS")||e.has("ArrowDown")?1:0),r=Math.hypot(i,s);r>1&&(i/=r,s/=r);let a=e.has("Space")||this.held.jump>0,o=e.has("KeyL")||this.held.guard>0;this.camDX+=((e.has("KeyE")?1:0)-(e.has("KeyQ")?1:0))*2.2*t;let l=this.stick;if(l.id!==null){let u=Math.hypot(l.x,l.y);if(u>.12){let d=Math.min(1,(u-.12)/.6);i=l.x/u*d,s=-l.y/u*d}}let c=navigator.getGamepads?navigator.getGamepads():[];for(let u of c){if(!u||!u.connected)continue;let d=b=>Math.abs(b)<.18?0:b,f=d(u.axes[0]||0),g=d(u.axes[1]||0),y=d(u.axes[2]||0),m=d(u.axes[3]||0),p=b=>!!(u.buttons[b]&&u.buttons[b].pressed),_=b=>p(b)&&!this.padPrev[b];(f||g||y||m||u.buttons.some(b=>b.pressed))&&this.onDevice?.("pad"),(f||g)&&(i=f,s=-g),this.camDX+=y*2.6*t,this.camDY+=m*1.3*t,_(0)&&this.press("jump"),_(2)&&this.press("attack"),_(1)&&this.press("dash"),_(3)&&this.press("s1"),_(5)&&this.press("s2"),_(7)&&this.press("ult"),_(11)&&this.press("target"),p(0)&&(a=!0),(p(4)||p(6))&&(o=!0),this.padPrev=u.buttons.map(b=>b.pressed);break}let h={mx:i,my:s,jumpHeld:a,guard:o,jump:this.pressed.jump,attack:this.pressed.attack,dash:this.pressed.dash,s1:this.pressed.s1,s2:this.pressed.s2,ult:this.pressed.ult,target:this.pressed.target,camDX:this.camDX,camDY:this.camDY};for(let u of w0)this.pressed[u]=!1;return this.camDX=this.camDY=0,this.enabled||(h.mx=h.my=0,h.jumpHeld=h.guard=!1,h.camDX=h.camDY=0),h}};var oR=new L(0,1,0),xS=new L,Vc=class{constructor(t,e){this.scene=t,this.world=e,this.mats={},this.decalMats={};let i=new fs(.07,1);this.drops=Array.from({length:80},()=>{let l=new Mt(i,this.ink(1382175));return l.visible=!1,t.add(l),{m:l,v:new L,life:0,color:0}});let s=new Fs(1,14);this.decals=Array.from({length:140},()=>{let l=new Mt(s,this.decalMat(1382175));return l.visible=!1,l.renderOrder=1,t.add(l),l}),this.di=0;let r=new kn(.7,.8,36);this.rings=Array.from({length:8},()=>{let l=new Mt(r,new be({color:1382175,transparent:!0,depthWrite:!1,side:Qe}));return l.visible=!1,l.renderOrder=3,t.add(l),{m:l,life:0,dur:.2,s:1}}),this.ri=0;let a=new kn(.86,1,48);a.rotateX(-Math.PI/2),this.shocks=Array.from({length:4},()=>{let l=new Mt(a,new be({color:1382175,transparent:!0,depthWrite:!1,side:Qe}));return l.visible=!1,l.renderOrder=2,t.add(l),{m:l,life:0,dur:.4,r:2}}),this.si=0;let o=new fs(1,1);this.puffs=Array.from({length:14},()=>{let l=new Mt(o,new be({color:3816774,transparent:!0,depthWrite:!1}));return l.visible=!1,l.renderOrder=4,t.add(l),{m:l,life:0,dur:1,s:1,v:new L}}),this.pi=0,this.ghostSets=new Map,this.budget=1}puff(t,e,i,s=1,r=6,a=3816774,o=1.1){for(let l=0;l<r;l++){let c=this.puffs[this.pi];this.pi=(this.pi+1)%this.puffs.length;let h=Math.random()*Math.PI*2,u=Math.random()*.6*s;c.m.position.set(t+Math.cos(h)*u,e+Math.random()*.8*s,i+Math.sin(h)*u),c.v.set(Math.cos(h)*.8,.4+Math.random()*.6,Math.sin(h)*.8),c.m.material.color.setHex(a),c.s=s*(.55+Math.random()*.4),c.life=c.dur=o*(.75+Math.random()*.5),c.m.visible=!0}}shock(t,e,i,s,r=!1){let a=this.shocks[this.si];this.si=(this.si+1)%this.shocks.length,a.m.position.set(t,e+.04,i),a.life=a.dur=r?.55:.38,a.r=s,a.m.visible=!0;for(let o=0;o<(r?18:10);o++){let l=o/(r?18:10)*Math.PI*2;this.decal(t+Math.cos(l)*s*.55,e,i+Math.sin(l)*s*.55,0,1,0,.12+Math.random()*.15,1382175)}this.splash(t,e+.2,i,0,0,1382175,r?16:8,r?1.3:.9)}ink(t){return this.mats[t]||(this.mats[t]=new be({color:t}))}decalMat(t){return this.decalMats[t]||(this.decalMats[t]=new be({color:t,transparent:!0,opacity:.85,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}))}splash(t,e,i,s,r,a,o,l=1){o=Math.max(1,Math.round(o*this.budget));for(let c=0;c<o;c++){let h=this.drops.find(d=>d.life<=0)||this.drops[Math.random()*this.drops.length|0];h.m.position.set(t,e,i),h.m.material=this.ink(a),h.color=a;let u=(3+Math.random()*7)*l;h.v.set(s*u+(Math.random()-.5)*5,1.5+Math.random()*5*l,r*u+(Math.random()-.5)*5),h.life=1.6,h.m.scale.setScalar(.6+Math.random()*1.1),h.m.visible=!0}}decal(t,e,i,s,r,a,o,l){let c=this.decals[this.di];this.di=(this.di+1)%this.decals.length,c.material=this.decalMat(l),c.position.set(t+s*.012,e+r*.012,i+a*.012),c.lookAt(xS.set(t+s,e+r,i+a)),c.rotateZ(Math.random()*6.28),c.scale.set(o*(.8+Math.random()*.5),o*(.8+Math.random()*.5),1),c.visible=!0}ring(t,e,i,s=1,r=1382175){let a=this.rings[this.ri];this.ri=(this.ri+1)%this.rings.length,a.m.position.set(t,e,i),a.m.material.color.setHex(r),a.life=a.dur=.2+.08*s,a.s=s,a.m.visible=!0}ghost(t){let e=this.ghostSets.get(t);if(!e){e={i:0,list:[]};for(let s=0;s<7;s++){let r=new be({color:t.mat.color,transparent:!0,opacity:0,depthWrite:!1}),a=t.meshes.map(o=>{let l=new Mt(o.geometry,r);return l.matrixAutoUpdate=!1,l.visible=!1,this.scene.add(l),l});e.list.push({mat:r,meshes:a,life:0})}this.ghostSets.set(t,e)}let i=e.list[e.i];e.i=(e.i+1)%e.list.length,t.meshes.forEach((s,r)=>{i.meshes[r].matrix.copy(s.matrixWorld),i.meshes[r].matrixWorldNeedsUpdate=!0,i.meshes[r].visible=!0}),i.life=.22,i.mat.opacity=.4}update(t,e,i){let s=this.world;if(t>0){for(let r of this.drops){if(r.life<=0)continue;r.life-=t,r.v.y-=30*t;let a=r.m.position;a.addScaledVector(r.v,t);let o=s.groundAt(a.x,a.z,.01,a.y+.3),l=s.half-.02;if(a.y<=o)this.decal(a.x,o,a.z,0,1,0,.06+Math.random()*.12*r.m.scale.x,r.color),r.life=0;else if(Math.abs(a.x)>l||Math.abs(a.z)>l){let c=Math.abs(a.x)>l?-Math.sign(a.x):0,h=c?0:-Math.sign(a.z);this.decal(Math.max(-l,Math.min(l,a.x)),a.y,Math.max(-l,Math.min(l,a.z)),c,0,h,.1+Math.random()*.12,r.color),r.life=0}r.life<=0&&(r.m.visible=!1)}for(let r of this.ghostSets.values())for(let a of r.list)a.life<=0||(a.life-=t,a.mat.opacity=Math.max(0,a.life/.22)*.4,a.life<=0&&a.meshes.forEach(o=>o.visible=!1))}for(let r of this.shocks){if(r.life<=0)continue;r.life-=e;let a=1-Math.max(0,r.life)/r.dur;r.m.scale.setScalar(.2+r.r*Math.sqrt(a)),r.m.material.opacity=(1-a)*.85,r.life<=0&&(r.m.visible=!1)}for(let r of this.puffs){if(r.life<=0)continue;r.life-=e;let a=1-Math.max(0,r.life)/r.dur;r.m.position.addScaledVector(r.v,e),r.m.scale.setScalar(r.s*(.4+.9*Math.sqrt(a))),r.m.material.opacity=(1-a)*.55,r.life<=0&&(r.m.visible=!1)}for(let r of this.rings){if(r.life<=0)continue;r.life-=e;let a=1-Math.max(0,r.life)/r.dur;r.m.quaternion.copy(i.quaternion),r.m.scale.setScalar(r.s*(.3+1.05*Math.sqrt(a))),r.m.material.opacity=(1-a)*.75,r.life<=0&&(r.m.visible=!1)}}clearMarks(){for(let t of this.decals)t.visible=!1}},Wc=class{constructor(){this.ctx=null,this.on=!0}unlock(){try{if(!this.ctx){let t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.ctx=new t,this.out=this.ctx.createGain(),this.out.gain.value=.7,this.out.connect(this.ctx.destination);let e=this.ctx.sampleRate;this.noise=this.ctx.createBuffer(1,e,this.ctx.sampleRate);let i=this.noise.getChannelData(0);for(let s=0;s<e;s++)i[s]=Math.random()*2-1}this.ctx.state==="suspended"&&this.ctx.resume()}catch{this.ctx=null}}tone(t,e,i,s,r="sine",a=0){let o=this.ctx,l=o.currentTime+a,c=o.createOscillator(),h=o.createGain();c.type=r,c.frequency.setValueAtTime(t,l),c.frequency.exponentialRampToValueAtTime(Math.max(20,e),l+i),h.gain.setValueAtTime(s,l),h.gain.exponentialRampToValueAtTime(.001,l+i),c.connect(h).connect(this.out),c.start(l),c.stop(l+i+.02)}hiss(t,e,i,s,r=1,a="bandpass"){let o=this.ctx,l=o.currentTime,c=o.createBufferSource(),h=o.createBiquadFilter(),u=o.createGain();c.buffer=this.noise,h.type=a,h.Q.value=r,h.frequency.setValueAtTime(t,l),h.frequency.exponentialRampToValueAtTime(e,l+i),u.gain.setValueAtTime(1e-4,l),u.gain.exponentialRampToValueAtTime(s,l+Math.min(.02,i*.3)),u.gain.exponentialRampToValueAtTime(.001,l+i),c.connect(h).connect(u).connect(this.out),c.start(l,Math.random()*.5),c.stop(l+i+.02)}play(t,e=1){if(!this.on||!this.ctx||this.ctx.state!=="running")return;let i=.92+Math.random()*.16;switch(t){case"hit":this.tone(170*i,50,.14+.1*e,.35+.35*e),this.hiss(2600*i,1200,.06,.25+.2*e,.9),e>.8&&this.tone(95,32,.3,.45);break;case"swing":this.hiss(700*i,2300,.12,.05*e+.02,1.4);break;case"dash":this.hiss(500*i,3200,.18,.1,1.2);break;case"jump":this.tone(240*i,380,.08,.05,"triangle");break;case"jump2":this.tone(380*i,640,.1,.05,"triangle"),this.hiss(900,2600,.14,.05,1.2);break;case"land":this.tone(110*i,45,.1,.04+.12*e);break;case"splat":this.tone(120,30,.35,.65),this.hiss(900,200,.25,.35,.7,"lowpass");break;case"bounce":this.tone(150*i,40,.25,.5),this.hiss(600,150,.18,.25,.7,"lowpass");break;case"thud":this.tone(90*i,35,.2,.25*e+.05);break;case"break":this.hiss(5200,1400,.2,.22,1.6),this.tone(620*i,1240,.16,.08,"triangle"),this.tone(160,60,.18,.25);break;case"block":this.hiss(3200,1800,.05,.2,2),this.tone(420*i,300,.07,.1,"square");break;case"parry":this.tone(880,1320,.18,.16,"triangle"),this.tone(1320,1760,.3,.09,"sine",.05),this.hiss(4200,2e3,.08,.2,1.5);break;case"dodge":this.hiss(1200,4200,.25,.12,1.5),this.tone(600,900,.2,.04);break;case"chase":this.hiss(400,5200,.24,.16,1.2),this.tone(220,660,.2,.06,"triangle");break;case"climb":this.tone(300*i,430,.06,.05,"triangle");break;case"ko":this.tone(140,30,.9,.7),this.hiss(800,100,.6,.4,.7,"lowpass");break;case"ult":this.tone(220,880,.35,.12,"sawtooth"),this.tone(440,1320,.45,.08,"triangle",.08),this.hiss(300,6e3,.5,.12,.8);break;case"shock":this.tone(90*i,28,.45,.6),this.hiss(1200,120,.4,.35,.7,"lowpass");break;case"blink":this.hiss(6e3,800,.18,.12,2),this.tone(900,300,.15,.05,"triangle");break;case"grab":this.tone(200*i,140,.1,.25,"square");break;case"kunai":this.hiss(2500*i,6e3,.1,.08,3);break;case"fire":this.hiss(900*i,300,.35,.22*e+.05,.6,"lowpass"),this.tone(160*i,70,.25,.12*e);break;case"boom":this.tone(110*i,28,.5,.6*e+.1),this.hiss(1500,90,.45,.4*e+.1,.6,"lowpass");break;case"zap":this.hiss(7e3,2500,.12,.25,4),this.tone(1400*i,300,.14,.08,"sawtooth");break;case"light":this.tone(660*i,990,.3,.08,"triangle"),this.tone(990,1320,.4,.05,"sine",.06),this.hiss(4e3,7e3,.25,.08,2);break;case"unlock":[523,659,784,1047].forEach((s,r)=>this.tone(s,s*1.01,.32,.09,"triangle",r*.08)),this.tone(130,65,.6,.35),this.hiss(300,6e3,.6,.12,.8);break}}},Js=class{constructor(t,e=1382175,i=14){this.n=i,this.pts=[],this.life=.18,this.p=new Float32Array(i*6),this.c=new Float32Array(i*8);let s=new Ne;s.setAttribute("position",new Yi(this.p,3)),s.setAttribute("color",new Yi(this.c,4));let r=[];for(let a=0;a<i-1;a++){let o=a*2;r.push(o,o+1,o+2,o+1,o+3,o+2)}s.setIndex(r),s.setDrawRange(0,0),this.geo=s,this.mesh=new Mt(s,new be({vertexColors:!0,transparent:!0,side:Qe,depthWrite:!1})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=4,t.add(this.mesh),this.col=new Xt(e)}push(t,e){let i=this.pts[0];if(i&&i.t.distanceToSquared(e)<4e-4)return;let s=this.pts.length>=this.n?this.pts.pop():{b:new L,t:new L,age:0};s.b.copy(t),s.t.copy(e),s.age=0,this.pts.unshift(s)}cut(){this.cutting=!0}update(t){let e=this.pts;for(let s of e)s.age+=t;for(;e.length&&e[e.length-1].age>this.life;)e.pop();let i=e.length;for(let s=0;s<i;s++){let r=e[s],a=Math.max(0,1-r.age/this.life)*(1-s/this.n)*.95;this.p.set([r.b.x,r.b.y,r.b.z,r.t.x,r.t.y,r.t.z],s*6),this.c.set([this.col.r,this.col.g,this.col.b,a*.45,this.col.r,this.col.g,this.col.b,a],s*8)}this.geo.attributes.position.needsUpdate=!0,this.geo.attributes.color.needsUpdate=!0,this.geo.setDrawRange(0,i>=2?(i-1)*6:0)}};var Ms={easy:{skill:.12,think:.42,react:.34,guardIdle:.1,block:.2,parry:0,dodge:.05,combo:.45,chase:0,tech:.15,aggro:.45,rest:[.8,1.6],escape:.08},normal:{skill:.3,think:.26,react:.22,guardIdle:.22,block:.42,parry:.1,dodge:.15,combo:.75,chase:.4,tech:.4,aggro:.7,rest:[.4,1],escape:.25},hard:{skill:.55,think:.15,react:.15,guardIdle:.3,block:.5,parry:.3,dodge:.3,combo:.95,chase:.85,tech:.75,aggro:.9,rest:[.15,.55],escape:.5}},yS={hitstun:1,blockstun:1,launched:1,down:1,getup:1,grabbed:1},R0=["s1","s2","ult"],Gr=class{constructor(t,e,i="duel"){this.me=t,this.foe=e,this.kind=i,this.token=!0,this.D=Ms.normal,this.reset()}reset(){this.t=0,this.plan="approach",this.planT=.6,this.side=1,this.guardUntil=0,this.seen=null,this.reaction=null,this.reactAt=0,this.repress=!1,this.decided=null,this.cont=!1,this.doChase=!1,this.chasing=!1,this.restT=.8,this.prevState="move",this.stuckT=0,this.kickNext=!1,this.techRolled=!1,this.techGo=!1,this.inHurt=!1,this.breakGo=!1,this.breakAt=0,this.pend=null,this.pendAt=0}act(t,e){let i=this.D.windup||0;if(i<=0){t[e]=!0,e==="dashKick"&&(t.dash=!0,t.dashKick=!1,this.kickNext=!0);return}this.pend=e,this.pendAt=this.t+i,this.me.tellT=i+.05}update(t){let e=this.me,i=this.foe,s=this.D,r={mx:0,mz:0,jumpHeld:!0,guard:!1,jump:!1,attack:!1,dash:!1,s1:!1,s2:!1,ult:!1};if(this.t+=t,this.planT-=t,this.restT-=t,e.ko||i.ko)return this.pend=null,r;if(yS[e.state]){if(this.pend=null,e.tellT=0,this.inHurt||(this.inHurt=!0,this.breakGo=Math.random()<(s.escape||0),this.breakAt=this.t+.12+Math.random()*.3),this.breakGo&&this.t>=this.breakAt){let g=e.skillReady(0)?0:e.skillReady(1)?1:e.skillReady(2)&&Math.random()<.5?2:-1;if(g>=0)return r[R0[g]]=!0,this.breakGo=!1,r}}else this.inHurt=!1;if(this.pend)if(e.state!=="move"&&e.state!=="guard")this.pend=null,e.tellT=0;else if(this.t>=this.pendAt){let g=this.pend;this.pend=null,g==="dashKick"?(r.dash=!0,this.kickNext=!0):r[g]=!0;let y=i.pos.x-e.pos.x,m=i.pos.z-e.pos.z,p=Math.hypot(y,m)||1;return r.mx=y/p*.3,r.mz=m/p*.3,r}else{let g=i.pos.x-e.pos.x,y=i.pos.z-e.pos.z,m=Math.hypot(g,y)||1;return r.mx=g/m*.05,r.mz=y/m*.05,r}if(i.hidden>0&&e.state!=="launched"){if(this.lost||(this.lost=!0,this.seenAt={x:i.pos.x,z:i.pos.z},this.reaction=null,this.guardUntil=0),e.state==="move"||e.state==="guard"){let g=this.seenAt.x+Math.cos(this.t*1.7)*3,y=this.seenAt.z+Math.sin(this.t*1.3)*3,m=g-e.pos.x,p=y-e.pos.z,_=Math.hypot(m,p)||1;_>.6&&(r.mx=m/_*.5,r.mz=p/_*.5)}return r}this.lost=!1;let a=i.pos.x-e.pos.x,o=i.pos.z-e.pos.z,l=Math.hypot(a,o)||.001,c=i.pos.y-e.pos.y,h=a/l,u=o/l,d=(g=1)=>{r.mx=h*g,r.mz=u*g};if(this.prevState==="attack"&&e.state!=="attack"&&e.state!=="chase"){let[g,y]=s.rest;this.restT=g+Math.random()*(y-g),this.planT=0}if(this.prevState=e.state,e.state==="launched")return!this.techRolled&&e.st>.35&&e.lastHitT>.3&&(this.techRolled=!0,this.techGo=Math.random()<s.tech),this.techGo&&(r.jump=!0),r;this.techRolled=!1,this.techGo=!1;let f=i.state==="attack"?i.atk:i.state==="skill"?i.skill:null;if(f&&f!==this.seen&&l<3.6){this.seen=f;let g=Math.random();this.reaction=g<s.parry?"parry":g<s.parry+s.block?"block":g<s.parry+s.block+s.dodge?"dodge":null,this.reactAt=this.t+s.react*(.75+Math.random()*.5)}if(this.reaction&&this.t>=this.reactAt&&(e.state==="move"||e.state==="guard")&&(this.reaction==="dodge"?(r.dash=!0,r.mx=-u*this.side,r.mz=h*this.side):(this.reaction==="parry"&&(this.repress=!0),this.guardUntil=this.t+.5),this.reaction=null),this.t<this.guardUntil&&(r.guard=!0),this.repress&&(r.guard=!1,this.repress=!1),e.state==="dash"&&this.kickNext)return r.attack=!0,this.kickNext=!1,r;if(e.state==="attack"&&e.atk){let g=e.atk;return g.hit&&this.decided!==g&&(this.decided=g,this.cont=Math.random()<s.combo,this.doChase=e.chaseT>0&&Math.random()<s.chase),g.hit&&(this.doChase&&e.canChase(i)?(r.dash=!0,this.doChase=!1,this.chasing=!0):this.cont&&g.ph>=1&&(r.attack=!0)),r}if(e.state==="chase")return Math.hypot(l,c)<2.6&&(r.attack=!0),r;if(e.state==="skill")return d(1),r;if(!e.grounded&&this.chasing&&i.state==="launched"&&Math.hypot(l,c)<3)return d(.6),r.attack=Math.random()<s.combo,r;if(e.grounded&&(this.chasing=!1),e.state!=="move"&&e.state!=="guard")return r;if(this.kind==="ranged")return l<3&&e.grounded&&e.dashCd<=0&&Math.random()<t*4?(r.dash=!0,r.mx=-h,r.mz=-u):l<9-2.5?(r.mx=-h*.9,r.mz=-u*.9):l>12?d(.9):(r.mx=-u*this.side*.7,r.mz=h*this.side*.7,Math.random()<t*.5&&(this.side=-this.side)),this.token&&e.cd[0]<=0&&l>3.5&&l<16&&Math.abs(c)<4&&Math.random()<t*(s.fire||2.5)&&this.act(r,"s1"),this.unstick(t,r,e),r;if(!this.token&&this.restT<=0)return l<3.4?(r.mx=-h*.7,r.mz=-u*.7):l>6.5?d(.8):(r.mx=-u*this.side*.6+h*.1,r.mz=h*this.side*.6+u*.1,Math.random()<t*.4&&(this.side=-this.side)),this.t<this.guardUntil&&(r.guard=!0),this.unstick(t,r,e),r;if(this.planT<=0){if(this.planT=s.think*(.8+Math.random()*.8),this.restT<=0&&i.state!=="down"&&i.state!=="getup")for(let y=2;y>=0;y--){let m=e.abil&&e.abil[y];if(!m)continue;if((y===2?e.ult>=100:e.cd[y]<=0)&&m.aiWhen(e,i,l,c)&&Math.random()<s.skill*(y===2?1.6:1))return this.act(r,R0[y]),d(.3),r}let g=Math.random();i.state==="down"||i.state==="getup"?this.plan=g<.5?"approach":"strafe":this.restT>0?this.plan=g<.55?"strafe":g<.85?"backoff":"guard":l>7?this.plan=g<.3*s.aggro&&l<11?"dashIn":"approach":l>2.3?this.plan=g<s.aggro*.65?"approach":g<s.aggro*.65+.15?"dashKick":"strafe":this.plan=g<s.aggro?"attack":g<s.aggro+s.guardIdle?"guard":"backoff",Math.random()<.3&&(this.side=-this.side)}switch(this.plan){case"approach":d(1);break;case"dashIn":d(1),l>5&&(r.dash=!0),this.plan="approach";break;case"dashKick":d(1),l<6.5&&l>2.4&&Math.abs(c)<1&&this.act(r,"dashKick"),this.plan="approach";break;case"strafe":r.mx=-u*this.side*.75+h*.2,r.mz=h*this.side*.75+u*.2;break;case"backoff":r.mx=-h*.8,r.mz=-u*.8;break;case"guard":r.guard=!0;break;case"attack":l<2.2&&Math.abs(c)<1.5?(this.act(r,"attack"),this.plan="wait"):d(1);break;default:break}return e.grounded&&c>1.2&&l<6&&(this.plan==="approach"||this.plan==="attack")&&(d(1),r.jump=!0),!e.grounded&&c>.6&&e.vel.y<2&&e.airJumps>0&&l<6&&(d(1),r.jump=!0),!e.grounded&&Math.hypot(l,c)<2.2&&Math.random()<s.aggro*.5&&(r.attack=!0),e.grounded&&i.grounded===!1&&c>.8&&c<3&&l<2.5&&Math.random()<s.aggro*t*3&&(r.jump=!0),this.unstick(t,r,e),r.guard&&!r.dash&&!r.attack&&!r.jump&&(r.mx*=.5,r.mz*=.5),r}unstick(t,e,i){let s=Math.hypot(e.mx,e.mz)>.5;i.grounded&&s&&Math.hypot(i.vel.x,i.vel.z)<1?this.stuckT+=t:this.stuckT=0,this.stuckT>.3&&(e.jump=!0,this.stuckT=0)}};var _d=[{id:"bAtk",size:94,font:18},{id:"bJump",size:70,font:15},{id:"bDash",size:70,font:15},{id:"bGuard",size:64,font:14},{id:"bS1",size:58,font:12},{id:"bS2",size:58,font:12},{id:"bUlt",size:64,font:12},{id:"bTgt",size:50,font:11}],_S={bAtk:"Hit",bJump:"Jump",bDash:"Dash",bGuard:"Guard",bS1:"Skill 1",bS2:"Skill 2",bUlt:"Ultimate",bTgt:"Target (waves)",stick:"Joystick"},vS={land:{bJump:[110,180],bGuard:[110,135],bDash:[110,90],bS1:[195,170],bS2:[195,132],bUlt:[195,95]},port:{bJump:[110,180],bGuard:[110,135],bDash:[110,90],bS1:[190,150],bS2:[190,120],bUlt:[190,92]}},A0="sf-layout",Xc=(n,t,e)=>n<t?t:n>e?e:n,bn=n=>document.getElementById(n),Yc=class{constructor(){this.saved={};try{this.saved=JSON.parse(localStorage.getItem(A0)||"{}")||{}}catch{this.saved={}}this.editing=!1,this.sel=null,this.drag=null,this.onDone=null,addEventListener("resize",()=>this.apply()),this.bindEditor(),this.apply()}orient(){return innerWidth>=innerHeight?"land":"port"}defaults(){let t=this.orient(),e=innerHeight,i=t==="land"?Xc((e-70)/290,.72,1):1,s=t==="land"?Xc(e/390,.82,1):1,r=69*s,a=73*s,o={bAtk:{x:r,y:a,s:94*s}};for(let l of _d){if(l.id==="bAtk"||l.id==="bTgt")continue;let[c,h]=vS[t][l.id],u=h*Math.PI/180;o[l.id]={x:r-c*i*Math.cos(u),y:a+c*i*Math.sin(u),s:l.size*s}}return o.stick={x:86,y:92,s:116},o.bTgt={x:104,y:e-32,s:50},o}current(){return{...this.defaults(),...this.saved[this.orient()]||{}}}apply(){let t=this.L=this.current();for(let e of _d){let i=bn(e.id),s=t[e.id];!i||!s||(i.style.width=i.style.height=`${s.s}px`,i.style.right=`calc(${(s.x-s.s/2).toFixed(1)}px + env(safe-area-inset-right))`,i.style.bottom=`calc(${(s.y-s.s/2).toFixed(1)}px + env(safe-area-inset-bottom))`,i.style.fontSize=`${Math.round(e.font*Math.min(1.3,s.s/e.size))}px`)}this.restStick()}restStick(){let t=this.L.stick,e=bn("stick"),i=bn("knob");!e||e.classList.contains("live")||(e.style.left=`calc(${t.x.toFixed(1)}px + env(safe-area-inset-left))`,e.style.top=`calc(100% - ${t.y.toFixed(1)}px - env(safe-area-inset-bottom))`,e.style.width=e.style.height=`${t.s}px`,i.style.width=i.style.height=`${Math.round(t.s*.47)}px`)}inStickZone(t,e){let i=this.L.stick,s=i.x,r=innerHeight-i.y;return Math.hypot(t-s,e-r)<i.s*1.3?!0:s<innerWidth/2&&t<innerWidth*.45}save(){try{localStorage.setItem(A0,JSON.stringify(this.saved))}catch{}}set(t,e){let i=this.orient();this.saved[i]=this.saved[i]||{},this.saved[i][t]=e,this.apply()}enter(){this.editing=!0,document.body.classList.add("editing"),bn("editBar").hidden=!1,this.select("bAtk")}exit(){this.editing=!1,this.drag=null,document.body.classList.remove("editing"),bn("editBar").hidden=!0;for(let t of document.querySelectorAll(".lsel"))t.classList.remove("lsel");this.save(),this.onDone?.()}baseSize(t){return t==="stick"?116:_d.find(e=>e.id===t).size}select(t){this.sel=t;for(let i of document.querySelectorAll(".lsel"))i.classList.remove("lsel");bn(t).classList.add("lsel"),bn("editName").textContent=_S[t];let e=this.defaults()[t];bn("editSize").value=String(Math.round(this.L[t].s/e.s*100))}bindEditor(){let t={capture:!0,passive:!1};document.addEventListener("pointerdown",i=>{if(!this.editing||i.target.closest("#editBar"))return;i.preventDefault(),i.stopPropagation();let s=i.target.closest("[data-btn], #stick");if(!s)return;this.select(s.id);let r=this.L[s.id];this.drag={id:s.id,pid:i.pointerId,sx:i.clientX,sy:i.clientY,x0:r.x,y0:r.y}},t),document.addEventListener("pointermove",i=>{if(!this.editing)return;i.target.closest("#editBar")||i.stopPropagation();let s=this.drag;if(!s||i.pointerId!==s.pid)return;i.preventDefault();let r=this.L[s.id],a=r.s/2,o=i.clientX-s.sx,l=i.clientY-s.sy,c=s.id==="stick"?s.x0+o:s.x0-o;this.set(s.id,{x:Xc(c,a,innerWidth-a),y:Xc(s.y0-l,a,innerHeight-a),s:r.s})},t);let e=i=>{this.editing&&(i.target.closest("#editBar")||i.stopPropagation(),this.drag&&i.pointerId===this.drag.pid&&(this.drag=null))};document.addEventListener("pointerup",e,t),document.addEventListener("pointercancel",e,t),bn("editSize").addEventListener("input",i=>{if(!this.sel)return;let s=this.defaults()[this.sel],r=this.L[this.sel];this.set(this.sel,{x:r.x,y:r.y,s:s.s*(+i.target.value/100)})}),bn("editReset").addEventListener("click",()=>{delete this.saved[this.orient()],this.apply(),this.sel&&this.select(this.sel)}),bn("editDone").addEventListener("click",()=>this.exit())}};var vd=class{constructor(){this.encoder=new TextEncoder,this._pieces=[],this._parts=[]}append_buffer(t){this.flush(),this._parts.push(t)}append(t){this._pieces.push(t)}flush(){if(this._pieces.length>0){let t=new Uint8Array(this._pieces);this._parts.push(t),this._pieces=[]}}toArrayBuffer(){let t=[];for(let e of this._parts)t.push(e);return bS(t).buffer}};function bS(n){let t=0;for(let s of n)t+=s.byteLength;let e=new Uint8Array(t),i=0;for(let s of n){let r=new Uint8Array(s.buffer,s.byteOffset,s.byteLength);e.set(r,i),i+=s.byteLength}return e}function Sd(n){return new bd(n).unpack()}function Td(n){let t=new Md,e=t.pack(n);return e instanceof Promise?e.then(()=>t.getBuffer()):t.getBuffer()}var bd=class{constructor(t){this.index=0,this.dataBuffer=t,this.dataView=new Uint8Array(this.dataBuffer),this.length=this.dataBuffer.byteLength}unpack(){let t=this.unpack_uint8();if(t<128)return t;if((t^224)<32)return(t^224)-32;let e;if((e=t^160)<=15)return this.unpack_raw(e);if((e=t^176)<=15)return this.unpack_string(e);if((e=t^144)<=15)return this.unpack_array(e);if((e=t^128)<=15)return this.unpack_map(e);switch(t){case 192:return null;case 193:return;case 194:return!1;case 195:return!0;case 202:return this.unpack_float();case 203:return this.unpack_double();case 204:return this.unpack_uint8();case 205:return this.unpack_uint16();case 206:return this.unpack_uint32();case 207:return this.unpack_uint64();case 208:return this.unpack_int8();case 209:return this.unpack_int16();case 210:return this.unpack_int32();case 211:return this.unpack_int64();case 212:return;case 213:return;case 214:return;case 215:return;case 216:return e=this.unpack_uint16(),this.unpack_string(e);case 217:return e=this.unpack_uint32(),this.unpack_string(e);case 218:return e=this.unpack_uint16(),this.unpack_raw(e);case 219:return e=this.unpack_uint32(),this.unpack_raw(e);case 220:return e=this.unpack_uint16(),this.unpack_array(e);case 221:return e=this.unpack_uint32(),this.unpack_array(e);case 222:return e=this.unpack_uint16(),this.unpack_map(e);case 223:return e=this.unpack_uint32(),this.unpack_map(e)}}unpack_uint8(){let t=this.dataView[this.index]&255;return this.index++,t}unpack_uint16(){let t=this.read(2),e=(t[0]&255)*256+(t[1]&255);return this.index+=2,e}unpack_uint32(){let t=this.read(4),e=((t[0]*256+t[1])*256+t[2])*256+t[3];return this.index+=4,e}unpack_uint64(){let t=this.read(8),e=((((((t[0]*256+t[1])*256+t[2])*256+t[3])*256+t[4])*256+t[5])*256+t[6])*256+t[7];return this.index+=8,e}unpack_int8(){let t=this.unpack_uint8();return t<128?t:t-256}unpack_int16(){let t=this.unpack_uint16();return t<32768?t:t-65536}unpack_int32(){let t=this.unpack_uint32();return t<2**31?t:t-2**32}unpack_int64(){let t=this.unpack_uint64();return t<2**63?t:t-2**64}unpack_raw(t){if(this.length<this.index+t)throw new Error(`BinaryPackFailure: index is out of range ${this.index} ${t} ${this.length}`);let e=this.dataBuffer.slice(this.index,this.index+t);return this.index+=t,e}unpack_string(t){let e=this.read(t),i=0,s="",r,a;for(;i<t;)r=e[i],r<160?(a=r,i++):(r^192)<32?(a=(r&31)<<6|e[i+1]&63,i+=2):(r^224)<16?(a=(r&15)<<12|(e[i+1]&63)<<6|e[i+2]&63,i+=3):(a=(r&7)<<18|(e[i+1]&63)<<12|(e[i+2]&63)<<6|e[i+3]&63,i+=4),s+=String.fromCodePoint(a);return this.index+=t,s}unpack_array(t){let e=new Array(t);for(let i=0;i<t;i++)e[i]=this.unpack();return e}unpack_map(t){let e={};for(let i=0;i<t;i++){let s=this.unpack();e[s]=this.unpack()}return e}unpack_float(){let t=this.unpack_uint32(),e=t>>31,i=(t>>23&255)-127,s=t&8388607|8388608;return(e===0?1:-1)*s*2**(i-23)}unpack_double(){let t=this.unpack_uint32(),e=this.unpack_uint32(),i=t>>31,s=(t>>20&2047)-1023,a=(t&1048575|1048576)*2**(s-20)+e*2**(s-52);return(i===0?1:-1)*a}read(t){let e=this.index;if(e+t<=this.length)return this.dataView.subarray(e,e+t);throw new Error("BinaryPackFailure: read index out of range")}},Md=class{getBuffer(){return this._bufferBuilder.toArrayBuffer()}pack(t){if(typeof t=="string")this.pack_string(t);else if(typeof t=="number")Math.floor(t)===t?this.pack_integer(t):this.pack_double(t);else if(typeof t=="boolean")t===!0?this._bufferBuilder.append(195):t===!1&&this._bufferBuilder.append(194);else if(t===void 0)this._bufferBuilder.append(192);else if(typeof t=="object")if(t===null)this._bufferBuilder.append(192);else{let e=t.constructor;if(t instanceof Array){let i=this.pack_array(t);if(i instanceof Promise)return i.then(()=>this._bufferBuilder.flush())}else if(t instanceof ArrayBuffer)this.pack_bin(new Uint8Array(t));else if("BYTES_PER_ELEMENT"in t){let i=t;this.pack_bin(new Uint8Array(i.buffer,i.byteOffset,i.byteLength))}else if(t instanceof Date)this.pack_string(t.toString());else{if(t instanceof Blob)return t.arrayBuffer().then(i=>{this.pack_bin(new Uint8Array(i)),this._bufferBuilder.flush()});if(e==Object||e.toString().startsWith("class")){let i=this.pack_object(t);if(i instanceof Promise)return i.then(()=>this._bufferBuilder.flush())}else throw new Error(`Type "${e.toString()}" not yet supported`)}}else throw new Error(`Type "${typeof t}" not yet supported`);this._bufferBuilder.flush()}pack_bin(t){let e=t.length;if(e<=15)this.pack_uint8(160+e);else if(e<=65535)this._bufferBuilder.append(218),this.pack_uint16(e);else if(e<=4294967295)this._bufferBuilder.append(219),this.pack_uint32(e);else throw new Error("Invalid length");this._bufferBuilder.append_buffer(t)}pack_string(t){let e=this._textEncoder.encode(t),i=e.length;if(i<=15)this.pack_uint8(176+i);else if(i<=65535)this._bufferBuilder.append(216),this.pack_uint16(i);else if(i<=4294967295)this._bufferBuilder.append(217),this.pack_uint32(i);else throw new Error("Invalid length");this._bufferBuilder.append_buffer(e)}pack_array(t){let e=t.length;if(e<=15)this.pack_uint8(144+e);else if(e<=65535)this._bufferBuilder.append(220),this.pack_uint16(e);else if(e<=4294967295)this._bufferBuilder.append(221),this.pack_uint32(e);else throw new Error("Invalid length");let i=s=>{if(s<e){let r=this.pack(t[s]);return r instanceof Promise?r.then(()=>i(s+1)):i(s+1)}};return i(0)}pack_integer(t){if(t>=-32&&t<=127)this._bufferBuilder.append(t&255);else if(t>=0&&t<=255)this._bufferBuilder.append(204),this.pack_uint8(t);else if(t>=-128&&t<=127)this._bufferBuilder.append(208),this.pack_int8(t);else if(t>=0&&t<=65535)this._bufferBuilder.append(205),this.pack_uint16(t);else if(t>=-32768&&t<=32767)this._bufferBuilder.append(209),this.pack_int16(t);else if(t>=0&&t<=4294967295)this._bufferBuilder.append(206),this.pack_uint32(t);else if(t>=-2147483648&&t<=2147483647)this._bufferBuilder.append(210),this.pack_int32(t);else if(t>=-9223372036854776e3&&t<=9223372036854776e3)this._bufferBuilder.append(211),this.pack_int64(t);else if(t>=0&&t<=18446744073709552e3)this._bufferBuilder.append(207),this.pack_uint64(t);else throw new Error("Invalid integer")}pack_double(t){let e=0;t<0&&(e=1,t=-t);let i=Math.floor(Math.log(t)/Math.LN2),s=t/2**i-1,r=Math.floor(s*2**52),a=2**32,o=e<<31|i+1023<<20|r/a&1048575,l=r%a;this._bufferBuilder.append(203),this.pack_int32(o),this.pack_int32(l)}pack_object(t){let e=Object.keys(t),i=e.length;if(i<=15)this.pack_uint8(128+i);else if(i<=65535)this._bufferBuilder.append(222),this.pack_uint16(i);else if(i<=4294967295)this._bufferBuilder.append(223),this.pack_uint32(i);else throw new Error("Invalid length");let s=r=>{if(r<e.length){let a=e[r];if(t.hasOwnProperty(a)){this.pack(a);let o=this.pack(t[a]);if(o instanceof Promise)return o.then(()=>s(r+1))}return s(r+1)}};return s(0)}pack_uint8(t){this._bufferBuilder.append(t)}pack_uint16(t){this._bufferBuilder.append(t>>8),this._bufferBuilder.append(t&255)}pack_uint32(t){let e=t&4294967295;this._bufferBuilder.append((e&4278190080)>>>24),this._bufferBuilder.append((e&16711680)>>>16),this._bufferBuilder.append((e&65280)>>>8),this._bufferBuilder.append(e&255)}pack_uint64(t){let e=t/4294967296,i=t%2**32;this._bufferBuilder.append((e&4278190080)>>>24),this._bufferBuilder.append((e&16711680)>>>16),this._bufferBuilder.append((e&65280)>>>8),this._bufferBuilder.append(e&255),this._bufferBuilder.append((i&4278190080)>>>24),this._bufferBuilder.append((i&16711680)>>>16),this._bufferBuilder.append((i&65280)>>>8),this._bufferBuilder.append(i&255)}pack_int8(t){this._bufferBuilder.append(t&255)}pack_int16(t){this._bufferBuilder.append((t&65280)>>8),this._bufferBuilder.append(t&255)}pack_int32(t){this._bufferBuilder.append(t>>>24&255),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255)}pack_int64(t){let e=Math.floor(t/4294967296),i=t%2**32;this._bufferBuilder.append((e&4278190080)>>>24),this._bufferBuilder.append((e&16711680)>>>16),this._bufferBuilder.append((e&65280)>>>8),this._bufferBuilder.append(e&255),this._bufferBuilder.append((i&4278190080)>>>24),this._bufferBuilder.append((i&16711680)>>>16),this._bufferBuilder.append((i&65280)>>>8),this._bufferBuilder.append(i&255)}constructor(){this._bufferBuilder=new vd,this._textEncoder=new TextEncoder}};var k0=!0,L0=!0;function Vr(n,t,e){let i=n.match(t);return i&&i.length>=e&&parseFloat(i[e],10)}function On(n,t,e){if(!n.RTCPeerConnection)return;if(!Object.getOwnPropertyDescriptor(EventTarget.prototype,"addEventListener").writable){Qa("Unable to polyfill events");return}let s=n.RTCPeerConnection.prototype,r=s.addEventListener;s.addEventListener=function(o,l){if(o!==t)return r.apply(this,arguments);let c=h=>{let u=e(h);u&&(l.handleEvent?l.handleEvent(u):l(u))};return this._eventMap=this._eventMap||{},this._eventMap[t]||(this._eventMap[t]=new Map),this._eventMap[t].set(l,c),r.apply(this,[o,c])};let a=s.removeEventListener;s.removeEventListener=function(o,l){if(o!==t||!this._eventMap||!this._eventMap[t])return a.apply(this,arguments);if(!this._eventMap[t].has(l))return a.apply(this,arguments);let c=this._eventMap[t].get(l);return this._eventMap[t].delete(l),this._eventMap[t].size===0&&delete this._eventMap[t],Object.keys(this._eventMap).length===0&&delete this._eventMap,a.apply(this,[o,c])},Object.defineProperty(s,"on"+t,{get(){return this["_on"+t]},set(o){this["_on"+t]&&(this.removeEventListener(t,this["_on"+t]),delete this["_on"+t]),o&&this.addEventListener(t,this["_on"+t]=o)},enumerable:!0,configurable:!0})}function P0(n){return typeof n!="boolean"?new Error("Argument type: "+typeof n+". Please use a boolean."):(k0=n,n?"adapter.js logging disabled":"adapter.js logging enabled")}function I0(n){return typeof n!="boolean"?new Error("Argument type: "+typeof n+". Please use a boolean."):(L0=!n,"adapter.js deprecation warnings "+(n?"disabled":"enabled"))}function Qa(){if(typeof window=="object"){if(k0)return;typeof console<"u"&&typeof console.log=="function"&&console.log.apply(console,arguments)}}function Wr(n,t){L0&&console.warn(n+" is deprecated, please use "+t+" instead.")}function D0(n){let t={browser:null,version:null};if(typeof n>"u"||!n.navigator||!n.navigator.userAgent)return t.browser="Not a browser.",t;let{navigator:e}=n;if(e.userAgentData&&e.userAgentData.brands){let i=e.userAgentData.brands.find(s=>s.brand==="Chromium");if(i){let s=parseInt(i.version,10);if(s>=90)return{browser:"chrome",version:s}}}if(e.mozGetUserMedia)t.browser="firefox",t.version=parseInt(Vr(e.userAgent,/Firefox\/(\d+)\./,1));else if(e.webkitGetUserMedia||n.isSecureContext===!1&&n.webkitRTCPeerConnection)t.browser="chrome",t.version=parseInt(Vr(e.userAgent,/Chrom(e|ium)\/(\d+)\./,2))||null;else if(n.RTCPeerConnection&&e.userAgent.match(/AppleWebKit\/(\d+)\./))t.browser="safari",t.version=parseInt(Vr(e.userAgent,/AppleWebKit\/(\d+)\./,1)),t.supportsUnifiedPlan=n.RTCRtpTransceiver&&"currentDirection"in n.RTCRtpTransceiver.prototype,t._safariVersion=Vr(e.userAgent,/Version\/(\d+(\.?\d+))/,1);else return t.browser="Not a supported browser.",t;return t}function C0(n){return Object.prototype.toString.call(n)==="[object Object]"}function wd(n){return C0(n)?Object.keys(n).reduce(function(t,e){let i=C0(n[e]),s=i?wd(n[e]):n[e],r=i&&!Object.keys(s).length;return s===void 0||r?t:Object.assign(t,{[e]:s})},{}):n}function Ed(n,t,e){!t||e.has(t.id)||(e.set(t.id,t),Object.keys(t).forEach(i=>{i.endsWith("Id")?Ed(n,n.get(t[i]),e):i.endsWith("Ids")&&t[i].forEach(s=>{Ed(n,n.get(s),e)})}))}function Rd(n,t,e){let i=e?"outbound-rtp":"inbound-rtp",s=new Map;if(t===null)return s;let r=[];return n.forEach(a=>{a.type==="track"&&a.trackIdentifier===t.id&&r.push(a)}),r.forEach(a=>{n.forEach(o=>{o.type===i&&o.trackId===a.id&&Ed(n,o,s)})}),s}var Zc={};Ro(Zc,{fixNegotiationNeeded:()=>Id,shimAddTrackRemoveTrack:()=>Pd,shimAddTrackRemoveTrackWithNative:()=>U0,shimGetSendersWithDtmf:()=>kd,shimGetUserMedia:()=>qc,shimMediaStream:()=>Ad,shimOnTrack:()=>Cd,shimPeerConnection:()=>$c,shimSenderReceiverGetStats:()=>Ld});var N0=Qa;function qc(n,t){if(t.version>=64)return;let e=n&&n.navigator;if(!e.mediaDevices)return;let i=function(o){if(typeof o!="object"||o.mandatory||o.optional)return o;let l={};return Object.keys(o).forEach(c=>{if(c==="require"||c==="advanced"||c==="mediaSource")return;let h=typeof o[c]=="object"?o[c]:{ideal:o[c]};h.exact!==void 0&&typeof h.exact=="number"&&(h.min=h.max=h.exact);let u=function(d,f){return d?d+f.charAt(0).toUpperCase()+f.slice(1):f==="deviceId"?"sourceId":f};if(h.ideal!==void 0){l.optional=l.optional||[];let d={};typeof h.ideal=="number"?(d[u("min",c)]=h.ideal,l.optional.push(d),d={},d[u("max",c)]=h.ideal,l.optional.push(d)):(d[u("",c)]=h.ideal,l.optional.push(d))}h.exact!==void 0&&typeof h.exact!="number"?(l.mandatory=l.mandatory||{},l.mandatory[u("",c)]=h.exact):["min","max"].forEach(d=>{h[d]!==void 0&&(l.mandatory=l.mandatory||{},l.mandatory[u(d,c)]=h[d])})}),o.advanced&&(l.optional=(l.optional||[]).concat(o.advanced)),l},s=function(o,l){if(t.version>=61)return l(o);if(o=JSON.parse(JSON.stringify(o)),o&&typeof o.audio=="object"){let c=function(h,u,d){u in h&&!(d in h)&&(h[d]=h[u],delete h[u])};o=JSON.parse(JSON.stringify(o)),c(o.audio,"autoGainControl","googAutoGainControl"),c(o.audio,"noiseSuppression","googNoiseSuppression"),o.audio=i(o.audio)}if(o&&typeof o.video=="object"){let c=o.video.facingMode;c=c&&(typeof c=="object"?c:{ideal:c});let h=t.version<66;if(c&&(c.exact==="user"||c.exact==="environment"||c.ideal==="user"||c.ideal==="environment")&&!(e.mediaDevices.getSupportedConstraints&&e.mediaDevices.getSupportedConstraints().facingMode&&!h)){delete o.video.facingMode;let u;if(c.exact==="environment"||c.ideal==="environment"?u=["back","rear"]:(c.exact==="user"||c.ideal==="user")&&(u=["front"]),u)return e.mediaDevices.enumerateDevices().then(d=>{d=d.filter(g=>g.kind==="videoinput");let f=d.find(g=>u.some(y=>g.label.toLowerCase().includes(y)));return!f&&d.length&&u.includes("back")&&(f=d[d.length-1]),f&&(o.video.deviceId=c.exact?{exact:f.deviceId}:{ideal:f.deviceId}),o.video=i(o.video),N0("chrome: "+JSON.stringify(o)),l(o)})}o.video=i(o.video)}return N0("chrome: "+JSON.stringify(o)),l(o)},r=function(o){return t.version>=64?o:{name:{PermissionDeniedError:"NotAllowedError",PermissionDismissedError:"NotAllowedError",InvalidStateError:"NotAllowedError",DevicesNotFoundError:"NotFoundError",ConstraintNotSatisfiedError:"OverconstrainedError",TrackStartError:"NotReadableError",MediaDeviceFailedDueToShutdown:"NotAllowedError",MediaDeviceKillSwitchOn:"NotAllowedError",TabCaptureError:"AbortError",ScreenCaptureError:"AbortError",DeviceCaptureError:"AbortError"}[o.name]||o.name,message:o.message,constraint:o.constraint||o.constraintName,toString(){return this.name+(this.message&&": ")+this.message}}},a=function(o,l,c){s(o,h=>{e.webkitGetUserMedia(h,l,u=>{c&&c(r(u))})})};if(e.getUserMedia=a.bind(e),e.mediaDevices.getUserMedia){let o=e.mediaDevices.getUserMedia.bind(e.mediaDevices);e.mediaDevices.getUserMedia=function(l){return s(l,c=>o(c).then(h=>{if(c.audio&&!h.getAudioTracks().length||c.video&&!h.getVideoTracks().length)throw h.getTracks().forEach(u=>{u.stop()}),new DOMException("","NotFoundError");return h},h=>Promise.reject(r(h))))}}}function Ad(n){n.MediaStream=n.MediaStream||n.webkitMediaStream}function Cd(n,t){if(!(t.version>102))if(typeof n=="object"&&n.RTCPeerConnection&&!("ontrack"in n.RTCPeerConnection.prototype)){Object.defineProperty(n.RTCPeerConnection.prototype,"ontrack",{get(){return this._ontrack},set(i){this._ontrack&&this.removeEventListener("track",this._ontrack),this.addEventListener("track",this._ontrack=i)},enumerable:!0,configurable:!0});let e=n.RTCPeerConnection.prototype.setRemoteDescription;n.RTCPeerConnection.prototype.setRemoteDescription=function(){return this._ontrackpoly||(this._ontrackpoly=s=>{s.stream.addEventListener("addtrack",r=>{let a;n.RTCPeerConnection.prototype.getReceivers?a=this.getReceivers().find(l=>l.track&&l.track.id===r.track.id):a={track:r.track};let o=new Event("track");o.track=r.track,o.receiver=a,o.transceiver={receiver:a},o.streams=[s.stream],this.dispatchEvent(o)}),s.stream.getTracks().forEach(r=>{let a;n.RTCPeerConnection.prototype.getReceivers?a=this.getReceivers().find(l=>l.track&&l.track.id===r.id):a={track:r};let o=new Event("track");o.track=r,o.receiver=a,o.transceiver={receiver:a},o.streams=[s.stream],this.dispatchEvent(o)})},this.addEventListener("addstream",this._ontrackpoly)),e.apply(this,arguments)}}else On(n,"track",e=>(e.transceiver||Object.defineProperty(e,"transceiver",{value:{receiver:e.receiver}}),e))}function kd(n){if(typeof n=="object"&&n.RTCPeerConnection&&!("getSenders"in n.RTCPeerConnection.prototype)&&"createDTMFSender"in n.RTCPeerConnection.prototype){let t=function(s,r){return{track:r,get dtmf(){return this._dtmf===void 0&&(r.kind==="audio"?this._dtmf=s.createDTMFSender(r):this._dtmf=null),this._dtmf},_pc:s}};if(!n.RTCPeerConnection.prototype.getSenders){n.RTCPeerConnection.prototype.getSenders=function(){return this._senders=this._senders||[],this._senders.slice()};let s=n.RTCPeerConnection.prototype.addTrack;n.RTCPeerConnection.prototype.addTrack=function(o,l){let c=s.apply(this,arguments);return c||(c=t(this,o),this._senders.push(c)),c};let r=n.RTCPeerConnection.prototype.removeTrack;n.RTCPeerConnection.prototype.removeTrack=function(o){r.apply(this,arguments);let l=this._senders.indexOf(o);l!==-1&&this._senders.splice(l,1)}}let e=n.RTCPeerConnection.prototype.addStream;n.RTCPeerConnection.prototype.addStream=function(r){this._senders=this._senders||[],e.apply(this,[r]),r.getTracks().forEach(a=>{this._senders.push(t(this,a))})};let i=n.RTCPeerConnection.prototype.removeStream;n.RTCPeerConnection.prototype.removeStream=function(r){this._senders=this._senders||[],i.apply(this,[r]),r.getTracks().forEach(a=>{let o=this._senders.find(l=>l.track===a);o&&this._senders.splice(this._senders.indexOf(o),1)})}}else if(typeof n=="object"&&n.RTCPeerConnection&&"getSenders"in n.RTCPeerConnection.prototype&&"createDTMFSender"in n.RTCPeerConnection.prototype&&n.RTCRtpSender&&!("dtmf"in n.RTCRtpSender.prototype)){let t=n.RTCPeerConnection.prototype.getSenders;n.RTCPeerConnection.prototype.getSenders=function(){let i=t.apply(this,[]);return i.forEach(s=>s._pc=this),i},Object.defineProperty(n.RTCRtpSender.prototype,"dtmf",{get(){return this._dtmf===void 0&&(this.track.kind==="audio"?this._dtmf=this._pc.createDTMFSender(this.track):this._dtmf=null),this._dtmf}})}}function Ld(n,t){if(t.version>=67||!(typeof n=="object"&&n.RTCPeerConnection&&n.RTCRtpSender&&n.RTCRtpReceiver))return;if(!("getStats"in n.RTCRtpSender.prototype)){let i=n.RTCPeerConnection.prototype.getSenders;i&&(n.RTCPeerConnection.prototype.getSenders=function(){let a=i.apply(this,[]);return a.forEach(o=>o._pc=this),a});let s=n.RTCPeerConnection.prototype.addTrack;s&&(n.RTCPeerConnection.prototype.addTrack=function(){let a=s.apply(this,arguments);return a._pc=this,a}),n.RTCRtpSender.prototype.getStats=function(){let a=this;return this._pc.getStats().then(o=>Rd(o,a.track,!0))}}if(!("getStats"in n.RTCRtpReceiver.prototype)){let i=n.RTCPeerConnection.prototype.getReceivers;i&&(n.RTCPeerConnection.prototype.getReceivers=function(){let r=i.apply(this,[]);return r.forEach(a=>a._pc=this),r}),On(n,"track",s=>(s.receiver._pc=s.srcElement,s)),n.RTCRtpReceiver.prototype.getStats=function(){let r=this;return this._pc.getStats().then(a=>Rd(a,r.track,!1))}}if(!("getStats"in n.RTCRtpSender.prototype&&"getStats"in n.RTCRtpReceiver.prototype))return;let e=n.RTCPeerConnection.prototype.getStats;n.RTCPeerConnection.prototype.getStats=function(){if(arguments.length>0&&arguments[0]instanceof n.MediaStreamTrack){let s=arguments[0],r,a,o;return this.getSenders().forEach(l=>{l.track===s&&(r?o=!0:r=l)}),this.getReceivers().forEach(l=>(l.track===s&&(a?o=!0:a=l),l.track===s)),o||r&&a?Promise.reject(new DOMException("There are more than one sender or receiver for the track.","InvalidAccessError")):r?r.getStats():a?a.getStats():Promise.reject(new DOMException("There is no sender or receiver for the track.","InvalidAccessError"))}return e.apply(this,arguments)}}function U0(n){n.RTCPeerConnection.prototype.getLocalStreams=function(){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},Object.keys(this._shimmedLocalStreams).map(a=>this._shimmedLocalStreams[a][0])};let t=n.RTCPeerConnection.prototype.addTrack;n.RTCPeerConnection.prototype.addTrack=function(a,o){if(!o)return t.apply(this,arguments);this._shimmedLocalStreams=this._shimmedLocalStreams||{};let l=t.apply(this,arguments);return this._shimmedLocalStreams[o.id]?this._shimmedLocalStreams[o.id].indexOf(l)===-1&&this._shimmedLocalStreams[o.id].push(l):this._shimmedLocalStreams[o.id]=[o,l],l};let e=n.RTCPeerConnection.prototype.addStream;n.RTCPeerConnection.prototype.addStream=function(a){this._shimmedLocalStreams=this._shimmedLocalStreams||{},a.getTracks().forEach(c=>{if(this.getSenders().find(u=>u.track===c))throw new DOMException("Track already exists.","InvalidAccessError")});let o=this.getSenders();e.apply(this,arguments);let l=this.getSenders().filter(c=>o.indexOf(c)===-1);this._shimmedLocalStreams[a.id]=[a].concat(l)};let i=n.RTCPeerConnection.prototype.removeStream;n.RTCPeerConnection.prototype.removeStream=function(a){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},delete this._shimmedLocalStreams[a.id],i.apply(this,arguments)};let s=n.RTCPeerConnection.prototype.removeTrack;n.RTCPeerConnection.prototype.removeTrack=function(a){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},a&&Object.keys(this._shimmedLocalStreams).forEach(o=>{let l=this._shimmedLocalStreams[o].indexOf(a);l!==-1&&this._shimmedLocalStreams[o].splice(l,1),this._shimmedLocalStreams[o].length===1&&delete this._shimmedLocalStreams[o]}),s.apply(this,arguments)}}function Pd(n,t){if(!n.RTCPeerConnection)return;if(n.RTCPeerConnection.prototype.addTrack&&t.version>=65)return U0(n);let e=n.RTCPeerConnection.prototype.getLocalStreams;n.RTCPeerConnection.prototype.getLocalStreams=function(){let h=e.apply(this);return this._reverseStreams=this._reverseStreams||{},h.map(u=>this._reverseStreams[u.id])};let i=n.RTCPeerConnection.prototype.addStream;n.RTCPeerConnection.prototype.addStream=function(h){if(this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},h.getTracks().forEach(u=>{if(this.getSenders().find(f=>f.track===u))throw new DOMException("Track already exists.","InvalidAccessError")}),!this._reverseStreams[h.id]){let u=new n.MediaStream(h.getTracks());this._streams[h.id]=u,this._reverseStreams[u.id]=h,h=u}i.apply(this,[h])};let s=n.RTCPeerConnection.prototype.removeStream;n.RTCPeerConnection.prototype.removeStream=function(h){this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},s.apply(this,[this._streams[h.id]||h]),delete this._reverseStreams[this._streams[h.id]?this._streams[h.id].id:h.id],delete this._streams[h.id]},n.RTCPeerConnection.prototype.addTrack=function(h,u){if(this.signalingState==="closed")throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.","InvalidStateError");let d=[].slice.call(arguments,1);if(d.length!==1||!d[0].getTracks().find(y=>y===h))throw new DOMException("The adapter.js addTrack polyfill only supports a single  stream which is associated with the specified track.","NotSupportedError");if(this.getSenders().find(y=>y.track===h))throw new DOMException("Track already exists.","InvalidAccessError");this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{};let g=this._streams[u.id];if(g)g.addTrack(h),Promise.resolve().then(()=>{this.dispatchEvent(new Event("negotiationneeded"))});else{let y=new n.MediaStream([h]);this._streams[u.id]=y,this._reverseStreams[y.id]=u,this.addStream(y)}return this.getSenders().find(y=>y.track===h)};function r(c,h){let u=h.sdp;return Object.keys(c._reverseStreams||[]).forEach(d=>{let f=c._reverseStreams[d],g=c._streams[f.id];u=u.replace(new RegExp(g.id,"g"),f.id)}),new RTCSessionDescription({type:h.type,sdp:u})}function a(c,h){let u=h.sdp;return Object.keys(c._reverseStreams||[]).forEach(d=>{let f=c._reverseStreams[d],g=c._streams[f.id];u=u.replace(new RegExp(f.id,"g"),g.id)}),new RTCSessionDescription({type:h.type,sdp:u})}["createOffer","createAnswer"].forEach(function(c){let h=n.RTCPeerConnection.prototype[c],u={[c](){let d=arguments;return arguments.length&&typeof arguments[0]=="function"?h.apply(this,[g=>{let y=r(this,g);d[0].apply(null,[y])},g=>{d[1]&&d[1].apply(null,g)},arguments[2]]):h.apply(this,arguments).then(g=>r(this,g))}};n.RTCPeerConnection.prototype[c]=u[c]});let o=n.RTCPeerConnection.prototype.setLocalDescription;n.RTCPeerConnection.prototype.setLocalDescription=function(){return!arguments.length||!arguments[0].type?o.apply(this,arguments):(arguments[0]=a(this,arguments[0]),o.apply(this,arguments))};let l=Object.getOwnPropertyDescriptor(n.RTCPeerConnection.prototype,"localDescription");Object.defineProperty(n.RTCPeerConnection.prototype,"localDescription",{get(){let c=l.get.apply(this);return c.type===""?c:r(this,c)}}),n.RTCPeerConnection.prototype.removeTrack=function(h){if(this.signalingState==="closed")throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.","InvalidStateError");if(!h._pc)throw new DOMException("Argument 1 of RTCPeerConnection.removeTrack does not implement interface RTCRtpSender.","TypeError");if(!(h._pc===this))throw new DOMException("Sender was not created by this connection.","InvalidAccessError");this._streams=this._streams||{};let d;Object.keys(this._streams).forEach(f=>{this._streams[f].getTracks().find(y=>h.track===y)&&(d=this._streams[f])}),d&&(d.getTracks().length===1?this.removeStream(this._reverseStreams[d.id]):d.removeTrack(h.track),this.dispatchEvent(new Event("negotiationneeded")))}}function $c(n,t){!n.RTCPeerConnection&&n.webkitRTCPeerConnection&&(n.RTCPeerConnection=n.webkitRTCPeerConnection),n.RTCPeerConnection&&t.version<53&&["setLocalDescription","setRemoteDescription","addIceCandidate"].forEach(function(e){let i=n.RTCPeerConnection.prototype[e],s={[e](){return arguments[0]=new(e==="addIceCandidate"?n.RTCIceCandidate:n.RTCSessionDescription)(arguments[0]),i.apply(this,arguments)}};n.RTCPeerConnection.prototype[e]=s[e]})}function Id(n,t){t.version>102||On(n,"negotiationneeded",e=>{let i=e.target;if(!((t.version<72||i.getConfiguration&&i.getConfiguration().sdpSemantics==="plan-b")&&i.signalingState!=="stable"))return e})}var Kc={};Ro(Kc,{shimAddTransceiver:()=>Bd,shimCreateAnswer:()=>Vd,shimCreateOffer:()=>Gd,shimGetDisplayMedia:()=>O0,shimGetParameters:()=>Hd,shimGetStats:()=>Nd,shimGetUserMedia:()=>Jc,shimOnTrack:()=>Dd,shimPeerConnection:()=>jc,shimRTCDataChannel:()=>Fd,shimReceiverGetStats:()=>Od,shimRemoveStream:()=>zd,shimSenderGetStats:()=>Ud});function Jc(n,t){let e=n&&n.navigator;if(!e.mediaDevices)return;let i=n&&n.MediaStreamTrack;if(e.getUserMedia=function(s,r,a){Wr("navigator.getUserMedia","navigator.mediaDevices.getUserMedia"),e.mediaDevices.getUserMedia(s).then(r,a)},!(t.version>55&&"autoGainControl"in e.mediaDevices.getSupportedConstraints())){let s=function(a,o,l){o in a&&!(l in a)&&(a[l]=a[o],delete a[o])},r=e.mediaDevices.getUserMedia.bind(e.mediaDevices);if(e.mediaDevices.getUserMedia=function(a){return typeof a=="object"&&typeof a.audio=="object"&&(a=JSON.parse(JSON.stringify(a)),s(a.audio,"autoGainControl","mozAutoGainControl"),s(a.audio,"noiseSuppression","mozNoiseSuppression")),r(a)},i&&i.prototype.getSettings){let a=i.prototype.getSettings;i.prototype.getSettings=function(){let o=a.apply(this,arguments);return s(o,"mozAutoGainControl","autoGainControl"),s(o,"mozNoiseSuppression","noiseSuppression"),o}}if(i&&i.prototype.applyConstraints){let a=i.prototype.applyConstraints;i.prototype.applyConstraints=function(o){return this.kind==="audio"&&typeof o=="object"&&(o=JSON.parse(JSON.stringify(o)),s(o,"autoGainControl","mozAutoGainControl"),s(o,"noiseSuppression","mozNoiseSuppression")),a.apply(this,[o])}}}}function O0(n,t){n.navigator.mediaDevices&&(n.navigator.mediaDevices&&"getDisplayMedia"in n.navigator.mediaDevices||(n.navigator.mediaDevices.getDisplayMedia=function(i){if(!(i&&i.video)){let s=new DOMException("getDisplayMedia without video constraints is undefined");return s.name="NotFoundError",s.code=8,Promise.reject(s)}return i.video===!0?i.video={mediaSource:t}:i.video.mediaSource=t,n.navigator.mediaDevices.getUserMedia(i)}))}function Dd(n){typeof n=="object"&&n.RTCTrackEvent&&"receiver"in n.RTCTrackEvent.prototype&&!("transceiver"in n.RTCTrackEvent.prototype)&&Object.defineProperty(n.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function jc(n,t){typeof n!="object"||!(n.RTCPeerConnection||n.mozRTCPeerConnection)||(!n.RTCPeerConnection&&n.mozRTCPeerConnection&&(n.RTCPeerConnection=n.mozRTCPeerConnection),t.version<53&&["setLocalDescription","setRemoteDescription","addIceCandidate"].forEach(function(e){let i=n.RTCPeerConnection.prototype[e],s={[e](){return arguments[0]=new(e==="addIceCandidate"?n.RTCIceCandidate:n.RTCSessionDescription)(arguments[0]),i.apply(this,arguments)}};n.RTCPeerConnection.prototype[e]=s[e]}))}function Nd(n,t){if(typeof n!="object"||!(n.RTCPeerConnection||n.mozRTCPeerConnection)||t.version>=151)return;let e={inboundrtp:"inbound-rtp",outboundrtp:"outbound-rtp",candidatepair:"candidate-pair",localcandidate:"local-candidate",remotecandidate:"remote-candidate"},i=n.RTCPeerConnection.prototype.getStats;n.RTCPeerConnection.prototype.getStats=function(){let[r,a,o]=arguments;return this.signalingState==="closed"?Promise.resolve(new Map):i.apply(this,[r||null]).then(l=>{if(t.version<53&&!a)try{l.forEach(c=>{c.type=e[c.type]||c.type})}catch(c){if(c.name!=="TypeError")throw c;l.forEach((h,u)=>{l.set(u,Object.assign({},h,{type:e[h.type]||h.type}))})}return l}).then(a,o)}}function Ud(n){if(!(typeof n=="object"&&n.RTCPeerConnection&&n.RTCRtpSender)||n.RTCRtpSender&&"getStats"in n.RTCRtpSender.prototype)return;let t=n.RTCPeerConnection.prototype.getSenders;t&&(n.RTCPeerConnection.prototype.getSenders=function(){let s=t.apply(this,[]);return s.forEach(r=>r._pc=this),s});let e=n.RTCPeerConnection.prototype.addTrack;e&&(n.RTCPeerConnection.prototype.addTrack=function(){let s=e.apply(this,arguments);return s._pc=this,s}),n.RTCRtpSender.prototype.getStats=function(){return this.track?this._pc.getStats(this.track):Promise.resolve(new Map)}}function Od(n){if(!(typeof n=="object"&&n.RTCPeerConnection&&n.RTCRtpSender)||n.RTCRtpSender&&"getStats"in n.RTCRtpReceiver.prototype)return;let t=n.RTCPeerConnection.prototype.getReceivers;t&&(n.RTCPeerConnection.prototype.getReceivers=function(){let i=t.apply(this,[]);return i.forEach(s=>s._pc=this),i}),On(n,"track",e=>(e.receiver._pc=e.srcElement,e)),n.RTCRtpReceiver.prototype.getStats=function(){return this._pc.getStats(this.track)}}function zd(n){!n.RTCPeerConnection||"removeStream"in n.RTCPeerConnection.prototype||(n.RTCPeerConnection.prototype.removeStream=function(e){Wr("removeStream","removeTrack"),this.getSenders().forEach(i=>{i.track&&e.getTracks().includes(i.track)&&this.removeTrack(i)})})}function Fd(n){n.DataChannel&&!n.RTCDataChannel&&(n.RTCDataChannel=n.DataChannel)}function Bd(n,t){if(!(typeof n=="object"&&n.RTCPeerConnection)||t.version>=110)return;let e=n.RTCPeerConnection.prototype.addTransceiver;e&&(n.RTCPeerConnection.prototype.addTransceiver=function(){this.setParametersPromises=[];let s=arguments[1]&&arguments[1].sendEncodings;s===void 0&&(s=[]),s=[...s];let r=s.length>0;r&&s.forEach(o=>{if("rid"in o&&!/^[a-z0-9]{0,16}$/i.test(o.rid))throw new TypeError("Invalid RID value provided.");if("scaleResolutionDownBy"in o&&!(parseFloat(o.scaleResolutionDownBy)>=1))throw new RangeError("scale_resolution_down_by must be >= 1.0");if("maxFramerate"in o&&!(parseFloat(o.maxFramerate)>=0))throw new RangeError("max_framerate must be >= 0.0")});let a=e.apply(this,arguments);if(r){let{sender:o}=a,l=o.getParameters();(!("encodings"in l)||l.encodings.length===1&&Object.keys(l.encodings[0]).length===0)&&(l.encodings=s,o.sendEncodings=s,this.setParametersPromises.push(o.setParameters(l).then(()=>{delete o.sendEncodings}).catch(()=>{delete o.sendEncodings})))}return a})}function Hd(n,t){if(!(typeof n=="object"&&n.RTCRtpSender)||t.version>=110)return;let e=n.RTCRtpSender.prototype.getParameters;e&&(n.RTCRtpSender.prototype.getParameters=function(){let s=e.apply(this,arguments);return"encodings"in s||(s.encodings=[].concat(this.sendEncodings||[{}])),s})}function Gd(n,t){if(!(typeof n=="object"&&n.RTCPeerConnection)||t.version>=110)return;let e=n.RTCPeerConnection.prototype.createOffer;n.RTCPeerConnection.prototype.createOffer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>e.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):e.apply(this,arguments)}}function Vd(n,t){if(!(typeof n=="object"&&n.RTCPeerConnection)||t.version>=110)return;let e=n.RTCPeerConnection.prototype.createAnswer;n.RTCPeerConnection.prototype.createAnswer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>e.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):e.apply(this,arguments)}}var Qc={};Ro(Qc,{shimAudioContext:()=>jd,shimCallbacksAPI:()=>Yd,shimConstraints:()=>z0,shimCreateOfferLegacy:()=>Jd,shimGetUserMedia:()=>qd,shimLocalStreamsAPI:()=>Wd,shimRTCIceServerUrls:()=>$d,shimRemoteStreamsAPI:()=>Xd,shimTrackEventTransceiver:()=>Zd});function Wd(n){if(!(typeof n!="object"||!n.RTCPeerConnection)){if("getLocalStreams"in n.RTCPeerConnection.prototype||(n.RTCPeerConnection.prototype.getLocalStreams=function(){return this._localStreams||(this._localStreams=[]),this._localStreams}),!("addStream"in n.RTCPeerConnection.prototype)){let t=n.RTCPeerConnection.prototype.addTrack;n.RTCPeerConnection.prototype.addStream=function(i){this._localStreams||(this._localStreams=[]),this._localStreams.includes(i)||this._localStreams.push(i),i.getAudioTracks().forEach(s=>t.call(this,s,i)),i.getVideoTracks().forEach(s=>t.call(this,s,i))},n.RTCPeerConnection.prototype.addTrack=function(i,...s){return s&&s.forEach(r=>{this._localStreams?this._localStreams.includes(r)||this._localStreams.push(r):this._localStreams=[r]}),t.apply(this,arguments)}}"removeStream"in n.RTCPeerConnection.prototype||(n.RTCPeerConnection.prototype.removeStream=function(e){this._localStreams||(this._localStreams=[]);let i=this._localStreams.indexOf(e);if(i===-1)return;this._localStreams.splice(i,1);let s=e.getTracks();this.getSenders().forEach(r=>{s.includes(r.track)&&this.removeTrack(r)})})}}function Xd(n){if(!(typeof n!="object"||!n.RTCPeerConnection)&&("getRemoteStreams"in n.RTCPeerConnection.prototype||(n.RTCPeerConnection.prototype.getRemoteStreams=function(){return this._remoteStreams?this._remoteStreams:[]}),!("onaddstream"in n.RTCPeerConnection.prototype))){Object.defineProperty(n.RTCPeerConnection.prototype,"onaddstream",{get(){return this._onaddstream},set(e){this._onaddstream&&(this.removeEventListener("addstream",this._onaddstream),this.removeEventListener("track",this._onaddstreampoly)),this.addEventListener("addstream",this._onaddstream=e),this.addEventListener("track",this._onaddstreampoly=i=>{i.streams.forEach(s=>{if(this._remoteStreams||(this._remoteStreams=[]),this._remoteStreams.includes(s))return;this._remoteStreams.push(s);let r=new Event("addstream");r.stream=s,this.dispatchEvent(r)})})}});let t=n.RTCPeerConnection.prototype.setRemoteDescription;n.RTCPeerConnection.prototype.setRemoteDescription=function(){let i=this;return this._onaddstreampoly||this.addEventListener("track",this._onaddstreampoly=function(s){s.streams.forEach(r=>{if(i._remoteStreams||(i._remoteStreams=[]),i._remoteStreams.indexOf(r)>=0)return;i._remoteStreams.push(r);let a=new Event("addstream");a.stream=r,i.dispatchEvent(a)})}),t.apply(i,arguments)}}}function Yd(n){if(typeof n!="object"||!n.RTCPeerConnection)return;let t=n.RTCPeerConnection.prototype,e=t.createOffer,i=t.createAnswer,s=t.setLocalDescription,r=t.setRemoteDescription,a=t.addIceCandidate;t.createOffer=function(c,h){let u=arguments.length>=2?arguments[2]:arguments[0],d=e.apply(this,[u]);return h?(d.then(c,h),Promise.resolve()):d},t.createAnswer=function(c,h){let u=arguments.length>=2?arguments[2]:arguments[0],d=i.apply(this,[u]);return h?(d.then(c,h),Promise.resolve()):d};let o=function(l,c,h){let u=s.apply(this,[l]);return h?(u.then(c,h),Promise.resolve()):u};t.setLocalDescription=o,o=function(l,c,h){let u=r.apply(this,[l]);return h?(u.then(c,h),Promise.resolve()):u},t.setRemoteDescription=o,o=function(l,c,h){let u=a.apply(this,[l]);return h?(u.then(c,h),Promise.resolve()):u},t.addIceCandidate=o}function qd(n){let t=n&&n.navigator;if(t.mediaDevices&&t.mediaDevices.getUserMedia){let e=t.mediaDevices,i=e.getUserMedia.bind(e);t.mediaDevices.getUserMedia=s=>i(z0(s))}!t.getUserMedia&&t.mediaDevices&&t.mediaDevices.getUserMedia&&(t.getUserMedia=function(i,s,r){t.mediaDevices.getUserMedia(i).then(s,r)}.bind(t))}function z0(n){return n&&n.video!==void 0?Object.assign({},n,{video:wd(n.video)}):n}function $d(n){if(!n.RTCPeerConnection)return;let t=n.RTCPeerConnection;n.RTCPeerConnection=function(i,s){if(i&&i.iceServers){let r=[];for(let a=0;a<i.iceServers.length;a++){let o=i.iceServers[a];o.urls===void 0&&o.url?(Wr("RTCIceServer.url","RTCIceServer.urls"),o=JSON.parse(JSON.stringify(o)),o.urls=o.url,delete o.url,r.push(o)):r.push(i.iceServers[a])}i.iceServers=r}return new t(i,s)},n.RTCPeerConnection.prototype=t.prototype,"generateCertificate"in t&&Object.defineProperty(n.RTCPeerConnection,"generateCertificate",{get(){return t.generateCertificate}})}function Zd(n){typeof n=="object"&&n.RTCTrackEvent&&"receiver"in n.RTCTrackEvent.prototype&&!("transceiver"in n.RTCTrackEvent.prototype)&&Object.defineProperty(n.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function Jd(n){let t=n.RTCPeerConnection.prototype.createOffer;n.RTCPeerConnection.prototype.createOffer=function(i){if(i){typeof i.offerToReceiveAudio<"u"&&(i.offerToReceiveAudio=!!i.offerToReceiveAudio);let s=this.getTransceivers().find(a=>a.receiver.track.kind==="audio");i.offerToReceiveAudio===!1&&s?s.direction==="sendrecv"?s.setDirection?s.setDirection("sendonly"):s.direction="sendonly":s.direction==="recvonly"&&(s.setDirection?s.setDirection("inactive"):s.direction="inactive"):i.offerToReceiveAudio===!0&&!s&&this.addTransceiver("audio",{direction:"recvonly"}),typeof i.offerToReceiveVideo<"u"&&(i.offerToReceiveVideo=!!i.offerToReceiveVideo);let r=this.getTransceivers().find(a=>a.receiver.track.kind==="video");i.offerToReceiveVideo===!1&&r?r.direction==="sendrecv"?r.setDirection?r.setDirection("sendonly"):r.direction="sendonly":r.direction==="recvonly"&&(r.setDirection?r.setDirection("inactive"):r.direction="inactive"):i.offerToReceiveVideo===!0&&!r&&this.addTransceiver("video",{direction:"recvonly"})}return t.apply(this,arguments)}}function jd(n){typeof n!="object"||n.AudioContext||(n.AudioContext=n.webkitAudioContext)}var tf={};Ro(tf,{removeExtmapAllowMixed:()=>ih,shimAddIceCandidateNullOrEmpty:()=>no,shimConnectionState:()=>eh,shimMaxMessageSize:()=>eo,shimParameterlessSetLocalDescription:()=>so,shimRTCIceCandidate:()=>to,shimRTCIceCandidateRelayProtocol:()=>th,shimSendThrowTypeError:()=>io});var Xr=hp(Qd());function to(n){if(!n.RTCIceCandidate||n.RTCIceCandidate&&"foundation"in n.RTCIceCandidate.prototype)return;let t=n.RTCIceCandidate;n.RTCIceCandidate=function(i){if(typeof i=="object"&&i.candidate&&i.candidate.indexOf("a=")===0&&(i=JSON.parse(JSON.stringify(i)),i.candidate=i.candidate.substring(2)),i.candidate&&i.candidate.length){let s=new t(i),r=Xr.default.parseCandidate(i.candidate);for(let a in r)a in s||Object.defineProperty(s,a,{value:r[a]});return s.toJSON=function(){return{candidate:s.candidate,sdpMid:s.sdpMid,sdpMLineIndex:s.sdpMLineIndex,usernameFragment:s.usernameFragment}},s}return new t(i)},n.RTCIceCandidate.prototype=t.prototype,On(n,"icecandidate",e=>(e.candidate&&Object.defineProperty(e,"candidate",{value:new n.RTCIceCandidate(e.candidate),writable:"false"}),e))}function th(n){!n.RTCIceCandidate||n.RTCIceCandidate&&"relayProtocol"in n.RTCIceCandidate.prototype||On(n,"icecandidate",t=>{if(t.candidate){let e=Xr.default.parseCandidate(t.candidate.candidate);e.type==="relay"&&(t.candidate.relayProtocol={0:"tls",1:"tcp",2:"udp"}[e.priority>>24])}return t})}function eo(n,t){if(!n.RTCPeerConnection||t.browser==="chrome"&&t.version>102||t.browser==="firefox"&&t.version>=113)return;"sctp"in n.RTCPeerConnection.prototype||Object.defineProperty(n.RTCPeerConnection.prototype,"sctp",{get(){return typeof this._sctp>"u"?null:this._sctp}});let e=function(o){if(!o||!o.sdp)return!1;let l=Xr.default.splitSections(o.sdp);return l.shift(),l.some(c=>{let h=Xr.default.parseMLine(c);return h&&h.kind==="application"&&h.protocol.indexOf("SCTP")!==-1})},i=function(o){let l=o.sdp.match(/mozilla...THIS_IS_SDPARTA-(\d+)/);if(l===null||l.length<2)return-1;let c=parseInt(l[1],10);return c!==c?-1:c},s=function(o){let l=65536;return t.browser==="firefox"&&(t.version<57?o===-1?l=16384:l=2147483637:t.version<60?l=t.version===57?65535:65536:l=2147483637),l},r=function(o,l){let c=65536;t.browser==="firefox"&&t.version===57&&(c=65535);let h=Xr.default.matchPrefix(o.sdp,"a=max-message-size:");return h.length>0?c=parseInt(h[0].substring(19),10):t.browser==="firefox"&&l!==-1&&(c=2147483637),c},a=n.RTCPeerConnection.prototype.setRemoteDescription;n.RTCPeerConnection.prototype.setRemoteDescription=function(){if(this._sctp=null,t.browser==="chrome"&&t.version>=76){let{sdpSemantics:l}=this.getConfiguration();l==="plan-b"&&Object.defineProperty(this,"sctp",{get(){return typeof this._sctp>"u"?null:this._sctp},enumerable:!0,configurable:!0})}if(e(arguments[0])){let l=i(arguments[0]),c=s(l),h=r(arguments[0],l),u;c===0&&h===0?u=Number.POSITIVE_INFINITY:c===0||h===0?u=Math.max(c,h):u=Math.min(c,h);let d={};Object.defineProperty(d,"maxMessageSize",{get(){return u}}),this._sctp=d}return a.apply(this,arguments)}}function io(n,t){if(!(n.RTCPeerConnection&&"createDataChannel"in n.RTCPeerConnection.prototype)||t.browser==="chrome"&&t.version>=149||t.browser==="firefox"&&t.version>60)return;function e(s,r){let a=s.send;s.send=function(){let l=arguments[0],c=l.length||l.size||l.byteLength;if(s.readyState==="open"&&r.sctp&&c>r.sctp.maxMessageSize)throw new TypeError("Message too large (can send a maximum of "+r.sctp.maxMessageSize+" bytes)");return a.apply(s,arguments)}}let i=n.RTCPeerConnection.prototype.createDataChannel;n.RTCPeerConnection.prototype.createDataChannel=function(){let r=i.apply(this,arguments);return e(r,this),r},On(n,"datachannel",s=>(e(s.channel,s.target),s))}function eh(n){if(!n.RTCPeerConnection||"connectionState"in n.RTCPeerConnection.prototype)return;let t=n.RTCPeerConnection.prototype;Object.defineProperty(t,"connectionState",{get(){return{completed:"connected",checking:"connecting"}[this.iceConnectionState]||this.iceConnectionState},enumerable:!0,configurable:!0}),Object.defineProperty(t,"onconnectionstatechange",{get(){return this._onconnectionstatechange||null},set(e){this._onconnectionstatechange&&(this.removeEventListener("connectionstatechange",this._onconnectionstatechange),delete this._onconnectionstatechange),e&&this.addEventListener("connectionstatechange",this._onconnectionstatechange=e)},enumerable:!0,configurable:!0}),["setLocalDescription","setRemoteDescription"].forEach(e=>{let i=t[e];t[e]=function(){return this._connectionstatechangepoly||(this._connectionstatechangepoly=s=>{let r=s.target;if(r._lastConnectionState!==r.connectionState){r._lastConnectionState=r.connectionState;let a=new Event("connectionstatechange",s);r.dispatchEvent(a)}return s},this.addEventListener("iceconnectionstatechange",this._connectionstatechangepoly)),i.apply(this,arguments)}})}function ih(n,t){if(!n.RTCPeerConnection||t.browser==="chrome"&&t.version>=71||t.browser==="safari"&&t._safariVersion>=13.1)return;let e=n.RTCPeerConnection.prototype.setRemoteDescription;n.RTCPeerConnection.prototype.setRemoteDescription=function(s){if(s&&s.sdp&&s.sdp.indexOf(`
a=extmap-allow-mixed`)!==-1){let r=s.sdp.split(`
`).filter(a=>a.trim()!=="a=extmap-allow-mixed").join(`
`);n.RTCSessionDescription&&s instanceof n.RTCSessionDescription?arguments[0]=new n.RTCSessionDescription({type:s.type,sdp:r}):s.sdp=r}return e.apply(this,arguments)}}function no(n,t){if(!(n.RTCPeerConnection&&n.RTCPeerConnection.prototype))return;let e=n.RTCPeerConnection.prototype.addIceCandidate;!e||e.length===0||(n.RTCPeerConnection.prototype.addIceCandidate=function(){return arguments[0]?(t.browser==="chrome"&&t.version<78||t.browser==="firefox"&&t.version<68||t.browser==="safari")&&arguments[0]&&arguments[0].candidate===""?Promise.resolve():e.apply(this,arguments):(arguments[1]&&arguments[1].apply(null),Promise.resolve())})}function so(n,t){if(!(n.RTCPeerConnection&&n.RTCPeerConnection.prototype))return;let e=n.RTCPeerConnection.prototype.setLocalDescription;!e||e.length===0||(n.RTCPeerConnection.prototype.setLocalDescription=function(){let s=arguments[0]||{};if(typeof s!="object"||s.type&&s.sdp)return e.apply(this,arguments);if(s={type:s.type,sdp:s.sdp},!s.type)switch(this.signalingState){case"stable":case"have-local-offer":case"have-remote-pranswer":s.type="offer";break;default:s.type="answer";break}return s.sdp||s.type!=="offer"&&s.type!=="answer"?e.apply(this,[s]):(s.type==="offer"?this.createOffer:this.createAnswer).apply(this).then(a=>e.apply(this,[a]))})}var MS=hp(Qd());function F0({window:n}={},t={shimChrome:!0,shimFirefox:!0,shimSafari:!0}){let e=Qa,i=D0(n),s={browserDetails:i,commonShim:tf,extractVersion:Vr,disableLog:P0,disableWarnings:I0,sdp:MS};switch(i.browser){case"chrome":if(!Zc||!$c||!t.shimChrome)return e("Chrome shim is not included in this adapter release."),s;if(i.version===null)return e("Chrome shim can not determine version, not shimming."),s;e("adapter.js shimming chrome."),s.browserShim=Zc,no(n,i),so(n,i),qc(n,i),Ad(n,i),$c(n,i),Cd(n,i),Pd(n,i),kd(n,i),Ld(n,i),Id(n,i),to(n,i),th(n,i),eh(n,i),eo(n,i),io(n,i),ih(n,i);break;case"firefox":if(!Kc||!jc||!t.shimFirefox)return e("Firefox shim is not included in this adapter release."),s;e("adapter.js shimming firefox."),s.browserShim=Kc,no(n,i),so(n,i),Jc(n,i),jc(n,i),Nd(n,i),Dd(n,i),zd(n,i),Ud(n,i),Od(n,i),Fd(n,i),Bd(n,i),Hd(n,i),Gd(n,i),Vd(n,i),to(n,i),eh(n,i),eo(n,i),io(n,i);break;case"safari":if(!Qc||!t.shimSafari)return e("Safari shim is not included in this adapter release."),s;e("adapter.js shimming safari."),s.browserShim=Qc,no(n,i),so(n,i),$d(n,i),Jd(n,i),Yd(n,i),Wd(n,i),Xd(n,i),Zd(n,i),qd(n,i),jd(n,i),to(n,i),th(n,i),eo(n,i),io(n,i),ih(n,i);break;default:e("Unsupported browser!");break}return s}var SS=F0({window:typeof window>"u"?void 0:window}),ef=SS;function Qs(n,t,e,i){Object.defineProperty(n,t,{get:e,set:i,enumerable:!0,configurable:!0})}var sh=class{constructor(){this.chunkedMTU=16300,this._dataCount=1,this.chunk=t=>{let e=[],i=t.byteLength,s=Math.ceil(i/this.chunkedMTU),r=0,a=0;for(;a<i;){let o=Math.min(i,a+this.chunkedMTU),l=t.slice(a,o),c={__peerData:this._dataCount,n:r,data:l,total:s};e.push(c),a=o,r++}return this._dataCount++,e}}};function TS(n){let t=0;for(let s of n)t+=s.byteLength;let e=new Uint8Array(t),i=0;for(let s of n)e.set(s,i),i+=s.byteLength;return e}var nf=ef.default||ef,ro=new class{isWebRTCSupported(){return typeof RTCPeerConnection<"u"}isBrowserSupported(){let n=this.getBrowser(),t=this.getVersion();return this.supportedBrowsers.includes(n)?n==="chrome"?t>=this.minChromeVersion:n==="firefox"?t>=this.minFirefoxVersion:n==="safari"?!this.isIOS&&t>=this.minSafariVersion:!1:!1}getBrowser(){return nf.browserDetails.browser}getVersion(){return nf.browserDetails.version||0}isUnifiedPlanSupported(){let n=this.getBrowser(),t=nf.browserDetails.version||0;if(n==="chrome"&&t<this.minChromeVersion)return!1;if(n==="firefox"&&t>=this.minFirefoxVersion)return!0;if(!window.RTCRtpTransceiver||!("currentDirection"in RTCRtpTransceiver.prototype))return!1;let e,i=!1;try{e=new RTCPeerConnection,e.addTransceiver("audio"),i=!0}catch{}finally{e&&e.close()}return i}toString(){return`Supports:
    browser:${this.getBrowser()}
    version:${this.getVersion()}
    isIOS:${this.isIOS}
    isWebRTCSupported:${this.isWebRTCSupported()}
    isBrowserSupported:${this.isBrowserSupported()}
    isUnifiedPlanSupported:${this.isUnifiedPlanSupported()}`}constructor(){this.isIOS=typeof navigator<"u"?["iPad","iPhone","iPod"].includes(navigator.platform):!1,this.supportedBrowsers=["firefox","chrome","safari"],this.minFirefoxVersion=59,this.minChromeVersion=72,this.minSafariVersion=605}},ES=n=>!n||/^[A-Za-z0-9]+(?:[ _-][A-Za-z0-9]+)*$/.test(n),H0=()=>Math.random().toString(36).slice(2),B0={iceServers:[{urls:"stun:stun.l.google.com:19302"},{urls:["turn:eu-0.turn.peerjs.com:3478","turn:us-0.turn.peerjs.com:3478"],username:"peerjs",credential:"peerjsp"}],sdpSemantics:"unified-plan"},sf=class extends sh{noop(){}blobToArrayBuffer(t,e){let i=new FileReader;return i.onload=function(s){s.target&&e(s.target.result)},i.readAsArrayBuffer(t),i}binaryStringToArrayBuffer(t){let e=new Uint8Array(t.length);for(let i=0;i<t.length;i++)e[i]=t.charCodeAt(i)&255;return e.buffer}isSecure(){return location.protocol==="https:"}constructor(...t){super(...t),this.CLOUD_HOST="0.peerjs.com",this.CLOUD_PORT=443,this.chunkedBrowsers={Chrome:1,chrome:1},this.defaultConfig=B0,this.browser=ro.getBrowser(),this.browserVersion=ro.getVersion(),this.pack=Td,this.unpack=Sd,this.supports=(function(){let e={browser:ro.isBrowserSupported(),webRTC:ro.isWebRTCSupported(),audioVideo:!1,data:!1,binaryBlob:!1,reliable:!1};if(!e.webRTC)return e;let i;try{i=new RTCPeerConnection(B0),e.audioVideo=!0;let s;try{s=i.createDataChannel("_PEERJSTEST",{ordered:!0}),e.data=!0,e.reliable=!!s.ordered;try{s.binaryType="blob",e.binaryBlob=!ro.isIOS}catch{}}catch{}finally{s&&s.close()}}catch{}finally{i&&i.close()}return e})(),this.validateId=ES,this.randomToken=H0}},Hi=new sf,wS="PeerJS: ";var rf=class{get logLevel(){return this._logLevel}set logLevel(t){this._logLevel=t}log(...t){this._logLevel>=3&&this._print(3,...t)}warn(...t){this._logLevel>=2&&this._print(2,...t)}error(...t){this._logLevel>=1&&this._print(1,...t)}setLogFunction(t){this._print=t}_print(t,...e){let i=[wS,...e];for(let s in i)i[s]instanceof Error&&(i[s]="("+i[s].name+") "+i[s].message);t>=3?console.log(...i):t>=2?console.warn("WARNING",...i):t>=1&&console.error("ERROR",...i)}constructor(){this._logLevel=0}},kt=new rf,gf={},RS=Object.prototype.hasOwnProperty,Di="~";function co(){}Object.create&&(co.prototype=Object.create(null),new co().__proto__||(Di=!1));function AS(n,t,e){this.fn=n,this.context=t,this.once=e||!1}function G0(n,t,e,i,s){if(typeof e!="function")throw new TypeError("The listener must be a function");var r=new AS(e,i||n,s),a=Di?Di+t:t;return n._events[a]?n._events[a].fn?n._events[a]=[n._events[a],r]:n._events[a].push(r):(n._events[a]=r,n._eventsCount++),n}function nh(n,t){--n._eventsCount===0?n._events=new co:delete n._events[t]}function bi(){this._events=new co,this._eventsCount=0}bi.prototype.eventNames=function(){var t=[],e,i;if(this._eventsCount===0)return t;for(i in e=this._events)RS.call(e,i)&&t.push(Di?i.slice(1):i);return Object.getOwnPropertySymbols?t.concat(Object.getOwnPropertySymbols(e)):t};bi.prototype.listeners=function(t){var e=Di?Di+t:t,i=this._events[e];if(!i)return[];if(i.fn)return[i.fn];for(var s=0,r=i.length,a=new Array(r);s<r;s++)a[s]=i[s].fn;return a};bi.prototype.listenerCount=function(t){var e=Di?Di+t:t,i=this._events[e];return i?i.fn?1:i.length:0};bi.prototype.emit=function(t,e,i,s,r,a){var o=Di?Di+t:t;if(!this._events[o])return!1;var l=this._events[o],c=arguments.length,h,u;if(l.fn){switch(l.once&&this.removeListener(t,l.fn,void 0,!0),c){case 1:return l.fn.call(l.context),!0;case 2:return l.fn.call(l.context,e),!0;case 3:return l.fn.call(l.context,e,i),!0;case 4:return l.fn.call(l.context,e,i,s),!0;case 5:return l.fn.call(l.context,e,i,s,r),!0;case 6:return l.fn.call(l.context,e,i,s,r,a),!0}for(u=1,h=new Array(c-1);u<c;u++)h[u-1]=arguments[u];l.fn.apply(l.context,h)}else{var d=l.length,f;for(u=0;u<d;u++)switch(l[u].once&&this.removeListener(t,l[u].fn,void 0,!0),c){case 1:l[u].fn.call(l[u].context);break;case 2:l[u].fn.call(l[u].context,e);break;case 3:l[u].fn.call(l[u].context,e,i);break;case 4:l[u].fn.call(l[u].context,e,i,s);break;default:if(!h)for(f=1,h=new Array(c-1);f<c;f++)h[f-1]=arguments[f];l[u].fn.apply(l[u].context,h)}}return!0};bi.prototype.on=function(t,e,i){return G0(this,t,e,i,!1)};bi.prototype.once=function(t,e,i){return G0(this,t,e,i,!0)};bi.prototype.removeListener=function(t,e,i,s){var r=Di?Di+t:t;if(!this._events[r])return this;if(!e)return nh(this,r),this;var a=this._events[r];if(a.fn)a.fn===e&&(!s||a.once)&&(!i||a.context===i)&&nh(this,r);else{for(var o=0,l=[],c=a.length;o<c;o++)(a[o].fn!==e||s&&!a[o].once||i&&a[o].context!==i)&&l.push(a[o]);l.length?this._events[r]=l.length===1?l[0]:l:nh(this,r)}return this};bi.prototype.removeAllListeners=function(t){var e;return t?(e=Di?Di+t:t,this._events[e]&&nh(this,e)):(this._events=new co,this._eventsCount=0),this};bi.prototype.off=bi.prototype.removeListener;bi.prototype.addListener=bi.prototype.on;bi.prefixed=Di;bi.EventEmitter=bi;gf=bi;var tr={};Qs(tr,"ConnectionType",()=>Ts);Qs(tr,"PeerErrorType",()=>Ze);Qs(tr,"BaseConnectionErrorType",()=>af);Qs(tr,"DataConnectionErrorType",()=>xf);Qs(tr,"SerializationType",()=>hh);Qs(tr,"SocketEventType",()=>Ss);Qs(tr,"ServerMessageType",()=>vi);var Ts=(function(n){return n.Data="data",n.Media="media",n})({}),Ze=(function(n){return n.BrowserIncompatible="browser-incompatible",n.Disconnected="disconnected",n.InvalidID="invalid-id",n.InvalidKey="invalid-key",n.Network="network",n.PeerUnavailable="peer-unavailable",n.SslUnavailable="ssl-unavailable",n.ServerError="server-error",n.SocketError="socket-error",n.SocketClosed="socket-closed",n.UnavailableID="unavailable-id",n.WebRTC="webrtc",n})({}),af=(function(n){return n.NegotiationFailed="negotiation-failed",n.ConnectionClosed="connection-closed",n})({}),xf=(function(n){return n.NotOpenYet="not-open-yet",n.MessageToBig="message-too-big",n})({}),hh=(function(n){return n.Binary="binary",n.BinaryUTF8="binary-utf8",n.JSON="json",n.None="raw",n})({}),Ss=(function(n){return n.Message="message",n.Disconnected="disconnected",n.Error="error",n.Close="close",n})({}),vi=(function(n){return n.Heartbeat="HEARTBEAT",n.Candidate="CANDIDATE",n.Offer="OFFER",n.Answer="ANSWER",n.Open="OPEN",n.Error="ERROR",n.IdTaken="ID-TAKEN",n.InvalidKey="INVALID-KEY",n.Leave="LEAVE",n.Expire="EXPIRE",n})({}),V0="1.5.5",of=class extends gf.EventEmitter{constructor(t,e,i,s,r,a=5e3){super(),this.pingInterval=a,this._disconnected=!0,this._messagesQueue=[];let o=t?"wss://":"ws://";this._baseUrl=o+e+":"+i+s+"peerjs?key="+r}start(t,e){this._id=t;let i=`${this._baseUrl}&id=${t}&token=${e}`;this._socket||!this._disconnected||(this._socket=new WebSocket(i+"&version="+V0),this._disconnected=!1,this._socket.onmessage=s=>{let r;try{r=JSON.parse(s.data),kt.log("Server message received:",r)}catch{kt.log("Invalid server message",s.data);return}this.emit(Ss.Message,r)},this._socket.onclose=s=>{this._disconnected||(kt.log("Socket closed.",s),this._cleanup(),this._disconnected=!0,this.emit(Ss.Disconnected))},this._socket.onopen=()=>{this._disconnected||(this._sendQueuedMessages(),kt.log("Socket open"),this._scheduleHeartbeat())})}_scheduleHeartbeat(){this._wsPingTimer=setTimeout(()=>{this._sendHeartbeat()},this.pingInterval)}_sendHeartbeat(){if(!this._wsOpen()){kt.log("Cannot send heartbeat, because socket closed");return}let t=JSON.stringify({type:vi.Heartbeat});this._socket.send(t),this._scheduleHeartbeat()}_wsOpen(){return!!this._socket&&this._socket.readyState===1}_sendQueuedMessages(){let t=[...this._messagesQueue];this._messagesQueue=[];for(let e of t)this.send(e)}send(t){if(this._disconnected)return;if(!this._id){this._messagesQueue.push(t);return}if(!t.type){this.emit(Ss.Error,"Invalid message");return}if(!this._wsOpen())return;let e=JSON.stringify(t);this._socket.send(e)}close(){this._disconnected||(this._cleanup(),this._disconnected=!0)}_cleanup(){this._socket&&(this._socket.onopen=this._socket.onmessage=this._socket.onclose=null,this._socket.close(),this._socket=void 0),clearTimeout(this._wsPingTimer)}},rh=class{constructor(t){this.connection=t}startConnection(t){let e=this._startPeerConnection();if(this.connection.peerConnection=e,this.connection.type===Ts.Media&&t._stream&&this._addTracksToConnection(t._stream,e),t.originator){let i=this.connection,s={ordered:!!t.reliable},r=e.createDataChannel(i.label,s);i._initializeDataChannel(r),this._makeOffer()}else this.handleSDP("OFFER",t.sdp)}_startPeerConnection(){kt.log("Creating RTCPeerConnection.");let t=new RTCPeerConnection(this.connection.provider.options.config);return this._setupListeners(t),t}_setupListeners(t){let e=this.connection.peer,i=this.connection.connectionId,s=this.connection.type,r=this.connection.provider;kt.log("Listening for ICE candidates."),t.onicecandidate=a=>{!a.candidate||!a.candidate.candidate||(kt.log(`Received ICE candidates for ${e}:`,a.candidate),r.socket.send({type:vi.Candidate,payload:{candidate:a.candidate,type:s,connectionId:i},dst:e}))},t.oniceconnectionstatechange=()=>{switch(t.iceConnectionState){case"failed":kt.log("iceConnectionState is failed, closing connections to "+e),this.connection.emitError(af.NegotiationFailed,"Negotiation of connection to "+e+" failed."),this.connection.close();break;case"closed":kt.log("iceConnectionState is closed, closing connections to "+e),this.connection.emitError(af.ConnectionClosed,"Connection to "+e+" closed."),this.connection.close();break;case"disconnected":kt.log("iceConnectionState changed to disconnected on the connection with "+e);break;case"completed":t.onicecandidate=()=>{};break}this.connection.emit("iceStateChanged",t.iceConnectionState)},kt.log("Listening for data channel"),t.ondatachannel=a=>{kt.log("Received data channel");let o=a.channel;r.getConnection(e,i)._initializeDataChannel(o)},kt.log("Listening for remote stream"),t.ontrack=a=>{kt.log("Received remote stream");let o=a.streams[0],l=r.getConnection(e,i);if(l.type===Ts.Media){let c=l;this._addStreamToMediaConnection(o,c)}}}cleanup(){kt.log("Cleaning up PeerConnection to "+this.connection.peer);let t=this.connection.peerConnection;if(!t)return;this.connection.peerConnection=null,t.onicecandidate=t.oniceconnectionstatechange=t.ondatachannel=t.ontrack=()=>{};let e=t.signalingState!=="closed",i=!1,s=this.connection.dataChannel;s&&(i=!!s.readyState&&s.readyState!=="closed"),(e||i)&&t.close()}async _makeOffer(){let t=this.connection.peerConnection,e=this.connection.provider;try{let i=await t.createOffer(this.connection.options.constraints);kt.log("Created offer."),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform=="function"&&(i.sdp=this.connection.options.sdpTransform(i.sdp)||i.sdp);try{await t.setLocalDescription(i),kt.log("Set localDescription:",i,`for:${this.connection.peer}`);let s={sdp:i,type:this.connection.type,connectionId:this.connection.connectionId,metadata:this.connection.metadata};if(this.connection.type===Ts.Data){let r=this.connection;s={...s,label:r.label,reliable:r.reliable,serialization:r.serialization}}e.socket.send({type:vi.Offer,payload:s,dst:this.connection.peer})}catch(s){s!="OperationError: Failed to set local offer sdp: Called in wrong state: kHaveRemoteOffer"&&(e.emitError(Ze.WebRTC,s),kt.log("Failed to setLocalDescription, ",s))}}catch(i){e.emitError(Ze.WebRTC,i),kt.log("Failed to createOffer, ",i)}}async _makeAnswer(){let t=this.connection.peerConnection,e=this.connection.provider;try{let i=await t.createAnswer();kt.log("Created answer."),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform=="function"&&(i.sdp=this.connection.options.sdpTransform(i.sdp)||i.sdp);try{await t.setLocalDescription(i),kt.log("Set localDescription:",i,`for:${this.connection.peer}`),e.socket.send({type:vi.Answer,payload:{sdp:i,type:this.connection.type,connectionId:this.connection.connectionId},dst:this.connection.peer})}catch(s){e.emitError(Ze.WebRTC,s),kt.log("Failed to setLocalDescription, ",s)}}catch(i){e.emitError(Ze.WebRTC,i),kt.log("Failed to create answer, ",i)}}async handleSDP(t,e){e=new RTCSessionDescription(e);let i=this.connection.peerConnection,s=this.connection.provider;kt.log("Setting remote description",e);let r=this;try{await i.setRemoteDescription(e),kt.log(`Set remoteDescription:${t} for:${this.connection.peer}`),t==="OFFER"&&await r._makeAnswer()}catch(a){s.emitError(Ze.WebRTC,a),kt.log("Failed to setRemoteDescription, ",a)}}async handleCandidate(t){kt.log("handleCandidate:",t);try{await this.connection.peerConnection.addIceCandidate(t),kt.log(`Added ICE candidate for:${this.connection.peer}`)}catch(e){this.connection.provider.emitError(Ze.WebRTC,e),kt.log("Failed to handleCandidate, ",e)}}_addTracksToConnection(t,e){if(kt.log(`add tracks from stream ${t.id} to peer connection`),!e.addTrack)return kt.error("Your browser does't support RTCPeerConnection#addTrack. Ignored.");t.getTracks().forEach(i=>{e.addTrack(i,t)})}_addStreamToMediaConnection(t,e){kt.log(`add stream ${t.id} to media connection ${e.connectionId}`),e.addStream(t)}},ah=class extends gf.EventEmitter{emitError(t,e){kt.error("Error:",e),this.emit("error",new lf(`${t}`,e))}},lf=class extends Error{constructor(t,e){typeof e=="string"?super(e):(super(),Object.assign(this,e)),this.type=t}},oh=class extends ah{get open(){return this._open}constructor(t,e,i){super(),this.peer=t,this.provider=e,this.options=i,this._open=!1,this.metadata=i.metadata}},df,oo=class oo extends oh{get type(){return Ts.Media}get localStream(){return this._localStream}get remoteStream(){return this._remoteStream}constructor(t,e,i){super(t,e,i),this._localStream=this.options._stream,this.connectionId=this.options.connectionId||oo.ID_PREFIX+Hi.randomToken(),this._negotiator=new rh(this),this._localStream&&this._negotiator.startConnection({_stream:this._localStream,originator:!0})}_initializeDataChannel(t){this.dataChannel=t,this.dataChannel.onopen=()=>{kt.log(`DC#${this.connectionId} dc connection success`),this.emit("willCloseOnRemote")},this.dataChannel.onclose=()=>{kt.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}addStream(t){kt.log("Receiving stream",t),this._remoteStream=t,super.emit("stream",t)}handleMessage(t){let e=t.type,i=t.payload;switch(t.type){case vi.Answer:this._negotiator.handleSDP(e,i.sdp),this._open=!0;break;case vi.Candidate:this._negotiator.handleCandidate(i.candidate);break;default:kt.warn(`Unrecognized message type:${e} from peer:${this.peer}`);break}}answer(t,e={}){if(this._localStream){kt.warn("Local stream already exists on this MediaConnection. Are you answering a call twice?");return}this._localStream=t,e&&e.sdpTransform&&(this.options.sdpTransform=e.sdpTransform),this._negotiator.startConnection({...this.options._payload,_stream:t});let i=this.provider._getMessages(this.connectionId);for(let s of i)this.handleMessage(s);this._open=!0}close(){this._negotiator&&(this._negotiator.cleanup(),this._negotiator=null),this._localStream=null,this._remoteStream=null,this.provider&&(this.provider._removeConnection(this),this.provider=null),this.options&&this.options._stream&&(this.options._stream=null),this.open&&(this._open=!1,super.emit("close"))}};df=new WeakMap,ra(oo,df,oo.ID_PREFIX="mc_");var lh=oo,cf=class{constructor(t){this._options=t}_buildRequest(t){let e=this._options.secure?"https":"http",{host:i,port:s,path:r,key:a}=this._options,o=new URL(`${e}://${i}:${s}${r}${a}/${t}`);return o.searchParams.set("ts",`${Date.now()}${Math.random()}`),o.searchParams.set("version",V0),fetch(o.href,{referrerPolicy:this._options.referrerPolicy})}async retrieveId(){try{let t=await this._buildRequest("id");if(t.status!==200)throw new Error(`Error. Status:${t.status}`);return t.text()}catch(t){kt.error("Error retrieving ID",t);let e="";throw this._options.path==="/"&&this._options.host!==Hi.CLOUD_HOST&&(e=" If you passed in a `path` to your self-hosted PeerServer, you'll also need to pass in that same path when creating a new Peer."),new Error("Could not get an ID from the server."+e)}}async listAllPeers(){try{let t=await this._buildRequest("peers");if(t.status!==200){if(t.status===401){let e="";throw this._options.host===Hi.CLOUD_HOST?e="It looks like you're using the cloud server. You can email team@peerjs.com to enable peer listing for your API key.":e="You need to enable `allow_discovery` on your self-hosted PeerServer to use this feature.",new Error("It doesn't look like you have permission to list peers IDs. "+e)}throw new Error(`Error. Status:${t.status}`)}return t.json()}catch(t){throw kt.error("Error retrieving list peers",t),new Error("Could not get list peers from the server."+t)}}},ff,pf,Ks=class Ks extends oh{get type(){return Ts.Data}constructor(t,e,i){super(t,e,i),this.connectionId=this.options.connectionId||Ks.ID_PREFIX+H0(),this.label=this.options.label||this.connectionId,this.reliable=!!this.options.reliable,this._negotiator=new rh(this),this._negotiator.startConnection(this.options._payload||{originator:!0,reliable:this.reliable})}_initializeDataChannel(t){this.dataChannel=t,this.dataChannel.onopen=()=>{kt.log(`DC#${this.connectionId} dc connection success`),this._open=!0,this.emit("open")},this.dataChannel.onmessage=e=>{kt.log(`DC#${this.connectionId} dc onmessage:`,e.data)},this.dataChannel.onclose=()=>{kt.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}close(t){if(t?.flush){this.send({__peerData:{type:"close"}});return}this._negotiator&&(this._negotiator.cleanup(),this._negotiator=null),this.provider&&(this.provider._removeConnection(this),this.provider=null),this.dataChannel&&(this.dataChannel.onopen=null,this.dataChannel.onmessage=null,this.dataChannel.onclose=null,this.dataChannel=null),this.open&&(this._open=!1,super.emit("close"))}send(t,e=!1){if(!this.open){this.emitError(xf.NotOpenYet,"Connection is not open. You should listen for the `open` event before sending messages.");return}return this._send(t,e)}async handleMessage(t){let e=t.payload;switch(t.type){case vi.Answer:await this._negotiator.handleSDP(t.type,e.sdp);break;case vi.Candidate:await this._negotiator.handleCandidate(e.candidate);break;default:kt.warn("Unrecognized message type:",t.type,"from peer:",this.peer);break}}};ff=new WeakMap,pf=new WeakMap,ra(Ks,ff,Ks.ID_PREFIX="dc_"),ra(Ks,pf,Ks.MAX_BUFFERED_AMOUNT=8388608);var ch=Ks,ho=class extends ch{get bufferSize(){return this._bufferSize}_initializeDataChannel(t){super._initializeDataChannel(t),this.dataChannel.binaryType="arraybuffer",this.dataChannel.addEventListener("message",e=>this._handleDataMessage(e))}_bufferedSend(t){(this._buffering||!this._trySend(t))&&(this._buffer.push(t),this._bufferSize=this._buffer.length)}_trySend(t){if(!this.open)return!1;if(this.dataChannel.bufferedAmount>ch.MAX_BUFFERED_AMOUNT)return this._buffering=!0,setTimeout(()=>{this._buffering=!1,this._tryBuffer()},50),!1;try{this.dataChannel.send(t)}catch(e){return kt.error(`DC#:${this.connectionId} Error when sending:`,e),this._buffering=!0,this.close(),!1}return!0}_tryBuffer(){if(!this.open||this._buffer.length===0)return;let t=this._buffer[0];this._trySend(t)&&(this._buffer.shift(),this._bufferSize=this._buffer.length,this._tryBuffer())}close(t){if(t?.flush){this.send({__peerData:{type:"close"}});return}this._buffer=[],this._bufferSize=0,super.close()}constructor(...t){super(...t),this._buffer=[],this._bufferSize=0,this._buffering=!1}},ao=class extends ho{close(t){super.close(t),this._chunkedData={}}constructor(t,e,i){super(t,e,i),this.chunker=new sh,this.serialization=hh.Binary,this._chunkedData={}}_handleDataMessage({data:t}){let e=Sd(t),i=e.__peerData;if(i){if(i.type==="close"){this.close();return}this._handleChunk(e);return}this.emit("data",e)}_handleChunk(t){let e=t.__peerData,i=this._chunkedData[e]||{data:[],count:0,total:t.total};if(i.data[t.n]=new Uint8Array(t.data),i.count++,this._chunkedData[e]=i,i.total===i.count){delete this._chunkedData[e];let s=TS(i.data);this._handleDataMessage({data:s})}}_send(t,e){let i=Td(t);if(i instanceof Promise)return this._send_blob(i);if(!e&&i.byteLength>this.chunker.chunkedMTU){this._sendChunks(i);return}this._bufferedSend(i)}async _send_blob(t){let e=await t;if(e.byteLength>this.chunker.chunkedMTU){this._sendChunks(e);return}this._bufferedSend(e)}_sendChunks(t){let e=this.chunker.chunk(t);kt.log(`DC#${this.connectionId} Try to send ${e.length} chunks...`);for(let i of e)this.send(i,!0)}},hf=class extends ho{_handleDataMessage({data:t}){super.emit("data",t)}_send(t,e){this._bufferedSend(t)}constructor(...t){super(...t),this.serialization=hh.None}},uf=class extends ho{_handleDataMessage({data:t}){let e=this.parse(this.decoder.decode(t)),i=e.__peerData;if(i&&i.type==="close"){this.close();return}this.emit("data",e)}_send(t,e){let i=this.encoder.encode(this.stringify(t));if(i.byteLength>=Hi.chunkedMTU){this.emitError(xf.MessageToBig,"Message too big for JSON channel");return}this._bufferedSend(i)}constructor(...t){super(...t),this.serialization=hh.JSON,this.encoder=new TextEncoder,this.decoder=new TextDecoder,this.stringify=JSON.stringify,this.parse=JSON.parse}};var mf,lo=class lo extends ah{get id(){return this._id}get options(){return this._options}get open(){return this._open}get socket(){return this._socket}get connections(){let t=Object.create(null);for(let[e,i]of this._connections)t[e]=i;return t}get destroyed(){return this._destroyed}get disconnected(){return this._disconnected}constructor(t,e){super(),this._serializers={raw:hf,json:uf,binary:ao,"binary-utf8":ao,default:ao},this._id=null,this._lastServerId=null,this._destroyed=!1,this._disconnected=!1,this._open=!1,this._connections=new Map,this._lostMessages=new Map;let i;if(t&&t.constructor==Object?e=t:t&&(i=t.toString()),e={debug:0,host:Hi.CLOUD_HOST,port:Hi.CLOUD_PORT,path:"/",key:lo.DEFAULT_KEY,token:Hi.randomToken(),config:Hi.defaultConfig,referrerPolicy:"strict-origin-when-cross-origin",serializers:{},...e},this._options=e,this._serializers={...this._serializers,...this.options.serializers},this._options.host==="/"&&(this._options.host=window.location.hostname),this._options.path&&(this._options.path[0]!=="/"&&(this._options.path="/"+this._options.path),this._options.path[this._options.path.length-1]!=="/"&&(this._options.path+="/")),this._options.secure===void 0&&this._options.host!==Hi.CLOUD_HOST?this._options.secure=Hi.isSecure():this._options.host==Hi.CLOUD_HOST&&(this._options.secure=!0),this._options.logFunction&&kt.setLogFunction(this._options.logFunction),kt.logLevel=this._options.debug||0,this._api=new cf(e),this._socket=this._createServerConnection(),!Hi.supports.audioVideo&&!Hi.supports.data){this._delayedAbort(Ze.BrowserIncompatible,"The current browser does not support WebRTC");return}if(i&&!Hi.validateId(i)){this._delayedAbort(Ze.InvalidID,`ID "${i}" is invalid`);return}i?this._initialize(i):this._api.retrieveId().then(s=>this._initialize(s)).catch(s=>this._abort(Ze.ServerError,s))}_createServerConnection(){let t=new of(this._options.secure,this._options.host,this._options.port,this._options.path,this._options.key,this._options.pingInterval);return t.on(Ss.Message,e=>{this._handleMessage(e)}),t.on(Ss.Error,e=>{this._abort(Ze.SocketError,e)}),t.on(Ss.Disconnected,()=>{this.disconnected||(this.emitError(Ze.Network,"Lost connection to server."),this.disconnect())}),t.on(Ss.Close,()=>{this.disconnected||this._abort(Ze.SocketClosed,"Underlying socket is already closed.")}),t}_initialize(t){this._id=t,this.socket.start(t,this._options.token)}_handleMessage(t){let e=t.type,i=t.payload,s=t.src;switch(e){case vi.Open:this._lastServerId=this.id,this._open=!0,this.emit("open",this.id);break;case vi.Error:this._abort(Ze.ServerError,i.msg);break;case vi.IdTaken:this._abort(Ze.UnavailableID,`ID "${this.id}" is taken`);break;case vi.InvalidKey:this._abort(Ze.InvalidKey,`API KEY "${this._options.key}" is invalid`);break;case vi.Leave:kt.log(`Received leave message from ${s}`),this._cleanupPeer(s),this._connections.delete(s);break;case vi.Expire:this.emitError(Ze.PeerUnavailable,`Could not connect to peer ${s}`);break;case vi.Offer:{let r=i.connectionId,a=this.getConnection(s,r);if(a&&(a.close(),kt.warn(`Offer received for existing Connection ID:${r}`)),i.type===Ts.Media){let l=new lh(s,this,{connectionId:r,_payload:i,metadata:i.metadata});a=l,this._addConnection(s,a),this.emit("call",l)}else if(i.type===Ts.Data){let l=new this._serializers[i.serialization](s,this,{connectionId:r,_payload:i,metadata:i.metadata,label:i.label,serialization:i.serialization,reliable:i.reliable});a=l,this._addConnection(s,a),this.emit("connection",l)}else{kt.warn(`Received malformed connection type:${i.type}`);return}let o=this._getMessages(r);for(let l of o)a.handleMessage(l);break}default:{if(!i){kt.warn(`You received a malformed message from ${s} of type ${e}`);return}let r=i.connectionId,a=this.getConnection(s,r);a&&a.peerConnection?a.handleMessage(t):r?this._storeMessage(r,t):kt.warn("You received an unrecognized message:",t);break}}}_storeMessage(t,e){this._lostMessages.has(t)||this._lostMessages.set(t,[]),this._lostMessages.get(t).push(e)}_getMessages(t){let e=this._lostMessages.get(t);return e?(this._lostMessages.delete(t),e):[]}connect(t,e={}){if(e={serialization:"default",...e},this.disconnected){kt.warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect, or call reconnect on this peer if you believe its ID to still be available."),this.emitError(Ze.Disconnected,"Cannot connect to new Peer after disconnecting from server.");return}let i=new this._serializers[e.serialization](t,this,e);return this._addConnection(t,i),i}call(t,e,i={}){if(this.disconnected){kt.warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect."),this.emitError(Ze.Disconnected,"Cannot connect to new Peer after disconnecting from server.");return}if(!e){kt.error("To call a peer, you must provide a stream from your browser's `getUserMedia`.");return}let s=new lh(t,this,{...i,_stream:e});return this._addConnection(t,s),s}_addConnection(t,e){kt.log(`add connection ${e.type}:${e.connectionId} to peerId:${t}`),this._connections.has(t)||this._connections.set(t,[]),this._connections.get(t).push(e)}_removeConnection(t){let e=this._connections.get(t.peer);if(e){let i=e.indexOf(t);i!==-1&&e.splice(i,1)}this._lostMessages.delete(t.connectionId)}getConnection(t,e){let i=this._connections.get(t);if(!i)return null;for(let s of i)if(s.connectionId===e)return s;return null}_delayedAbort(t,e){setTimeout(()=>{this._abort(t,e)},0)}_abort(t,e){kt.error("Aborting!"),this.emitError(t,e),this._lastServerId?this.disconnect():this.destroy()}destroy(){this.destroyed||(kt.log(`Destroy peer with ID:${this.id}`),this.disconnect(),this._cleanup(),this._destroyed=!0,this.emit("close"))}_cleanup(){for(let t of this._connections.keys())this._cleanupPeer(t),this._connections.delete(t);this.socket.removeAllListeners()}_cleanupPeer(t){let e=this._connections.get(t);if(e)for(let i of e)i.close()}disconnect(){if(this.disconnected)return;let t=this.id;kt.log(`Disconnect peer with ID:${t}`),this._disconnected=!0,this._open=!1,this.socket.close(),this._lastServerId=t,this._id=null,this.emit("disconnected",t)}reconnect(){if(this.disconnected&&!this.destroyed)kt.log(`Attempting reconnection to server with ID ${this._lastServerId}`),this._disconnected=!1,this._initialize(this._lastServerId);else{if(this.destroyed)throw new Error("This peer cannot reconnect to the server. It has already been destroyed.");if(!this.disconnected&&!this.open)kt.error("In a hurry? We're still trying to make the initial connection!");else throw new Error(`Peer ${this.id} cannot reconnect because it is not disconnected from the server!`)}}listAllPeers(t=e=>{}){this._api.listAllPeers().then(e=>t(e)).catch(e=>this._abort(Ze.ServerError,e))}};mf=new WeakMap,ra(lo,mf,lo.DEFAULT_KEY="peerjs");var uo=lo;var W0="ABCDEFGHJKLMNPQRSTUVWXYZ",CS="sfight-",kS=()=>Array.from({length:4},()=>W0[Math.random()*W0.length|0]).join(""),fh=n=>String(n||"").toUpperCase().replace(/[^A-Z]/g,"").slice(0,4),X0=n=>CS+n.toLowerCase(),q0="https://theagentredstone-cell.github.io/Stick-fighting-like-animation-or-keyframe/";function $0(){return new URLSearchParams(location.search).get("artifact")==="1"||typeof RTCPeerConnection>"u"?!0:/(^|\.)(claude\.ai|claudeusercontent\.com|anthropic\.com)$/.test(location.hostname)}function Y0(){let n=new URLSearchParams(location.search),t={debug:0,config:{iceServers:[{urls:"stun:stun.l.google.com:19302"}]}};return n.get("peerhost")&&(t.host=n.get("peerhost"),t.port=+(n.get("peerport")||443),t.path=n.get("peerpath")||"/",t.secure=n.get("peersecure")!=="0"),n.get("ice")==="none"&&(t.config={iceServers:[]}),t}var LS={"peer-unavailable":"Nobody is hosting with that code. Check the letters and try again.",network:"Couldn't reach the matchmaking server. Check your internet and try again.","server-error":"Couldn't reach the matchmaking server. Try again in a moment.","socket-error":"Couldn't reach the matchmaking server. Check your internet and try again.","socket-closed":"Lost the connection to the matchmaking server.","browser-incompatible":"This browser can't do online play. Try Chrome, Safari or Edge.",webrtc:"The connection to your friend failed. Some networks block direct connections.",disconnected:"Lost the connection to the matchmaking server."},Z0=n=>LS[n&&n.type]||n&&n.message||"Something went wrong with the connection.",uh=class{constructor(){this.peer=null,this.ctl=null,this.snap=null,this.role=null,this.code="",this.ready=!1,this.closed=!1,this.lastRecv=0,this.on={code:null,ready:null,msg:null,snap:null,close:null,error:null}}host(t=3){this.role="host",this.code=kS();let e=this.peer=new uo(X0(this.code),Y0());e.on("open",()=>this.on.code?.(this.code)),e.on("connection",i=>{if(this.ready||i.label==="ctl"&&this.ctl||i.label==="snap"&&this.snap){i.close();return}this.attach(i)}),e.on("error",i=>{if(i.type==="unavailable-id"&&t>1&&!this.closed){e.destroy(),this.host(t-1);return}this.fail(i)}),e.on("disconnected",()=>{!this.ready&&!this.closed&&this.fail({type:"disconnected"})})}join(t){this.role="guest",this.code=fh(t);let e=this.peer=new uo(Y0());e.on("open",()=>{let i=X0(this.code);this.attach(e.connect(i,{label:"ctl",reliable:!0,serialization:"json"})),this.attach(e.connect(i,{label:"snap",reliable:!1,serialization:"json"}))}),e.on("error",i=>this.fail(i)),e.on("disconnected",()=>{!this.ready&&!this.closed&&this.fail({type:"disconnected"})})}attach(t){t.label==="snap"?this.snap=t:this.ctl=t,t.on("open",()=>this.checkReady()),t.on("data",e=>{this.lastRecv=performance.now(),t.label==="snap"?this.on.snap?.(e):this.on.msg?.(e)}),t.on("close",()=>this.drop()),t.on("error",e=>this.fail({type:"webrtc",message:e&&e.message})),t.open&&this.checkReady()}checkReady(){this.ready||!this.ctl||!this.snap||!this.ctl.open||!this.snap.open||(this.ready=!0,this.lastRecv=performance.now(),this.on.ready?.(this.role))}send(t){this.ctl&&this.ctl.open&&this.ctl.send(t)}sendSnap(t){this.snap&&this.snap.open&&this.snap.send(t)}drop(){if(this.closed)return;let t=this.ready;this.close(),this.on.close?.(t)}fail(t){if(this.closed)return;let e=this.ready;this.close(),e?this.on.close?.(!0):this.on.error?.(t)}close(){if(!this.closed){this.closed=!0;try{this.send({t:"bye"})}catch{}try{this.ctl&&this.ctl.close()}catch{}try{this.snap&&this.snap.close()}catch{}try{this.peer&&this.peer.destroy()}catch{}}}},dh=class{constructor(){this.list=[],this.lastSeq=-1,this.offs=[]}push(t){if(t.s<=this.lastSeq)return;this.lastSeq=t.s;let e=performance.now()-t.t;this.offs.push(e),this.offs.length>90&&this.offs.shift(),this.list.push(t),this.list.length>40&&this.list.shift()}sample(t=70){let e=this.list;if(!e.length)return null;let i=Math.min(...this.offs),s=performance.now()-i-t;if(s<=e[0].t)return{a:e[0],b:e[0],k:0,ex:0};for(let a=e.length-1;a>0;a--)if(e[a-1].t<=s){let o=e[a-1],l=e[a];return s>=l.t?{a:l,b:l,k:0,ex:Math.min(.12,(s-l.t)/1e3)}:{a:o,b:l,k:(s-o.t)/Math.max(1,l.t-o.t),ex:0}}let r=e[e.length-1];return{a:r,b:r,k:0,ex:Math.min(.12,(s-r.t)/1e3)}}clear(){this.list=[],this.lastSeq=-1,this.offs=[]}};var J0="sf-progress-v2",PS="sf-progress-v1";function IS(){let n={};for(let t of Pi)n[t]={xp:0,nodes:{},eq:null,best:0};return{v:2,cls:n,notice:0}}var ph=class{constructor(){this.data=IS(),this.listeners=[];try{let t=JSON.parse(localStorage.getItem(J0)||"null");if(t&&t.v===2&&t.cls&&typeof t.cls=="object")this.load(t,!0);else{let e=JSON.parse(localStorage.getItem(PS)||"null");if(e&&e.v===1&&e.cls&&typeof e.cls=="object"){this.load(e,!1);let i=Pi.some(s=>e.cls[s]&&e.cls[s].nodes&&Object.keys(e.cls[s].nodes).length);this.data.notice=i?1:0,this.save()}}}catch{}}load(t,e){for(let i of Pi){let s=t.cls[i];if(!s||typeof s!="object")continue;let r=this.data.cls[i];r.xp=Math.max(0,Math.floor(+s.xp||0)),r.best=Math.max(0,Math.floor(+s.best||0)),r.nodes=e?Fr(i,s.nodes,this.level(i)):{},r.eq=Array.isArray(s.eq)&&s.eq.length===2?s.eq.map(String):null}e&&(this.data.notice=t.notice?1:0)}save(){try{localStorage.setItem(J0,JSON.stringify(this.data))}catch{}for(let t of this.listeners)t()}get notice(){return!!this.data.notice}seenNotice(){this.data.notice=0,this.save()}entry(t){return this.data.cls[t]||this.data.cls[Pi[0]]}level(t){return dd(this.entry(t).xp).level}info(t){return dd(this.entry(t).xp)}addXP(t,e){let i=this.entry(t),s=this.level(t);i.xp=Math.max(0,i.xp+Math.max(0,Math.round(e)));let r=this.level(t);return this.save(),{before:s,after:r,gained:Math.max(0,r-s),max:r>=20}}setNodes(t,e){this.entry(t).nodes=Fr(t,e,this.level(t)),this.save()}setEquip(t,e){this.entry(t).eq=e,this.save()}setBest(t,e){let i=this.entry(t);return e>i.best?(i.best=e,this.save(),!0):!1}};var Ee=n=>document.getElementById(n),Qi=n=>String(n).replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),j0={brawler:"M11 24 Q11 13 20 13 Q22 6 28 8 Q31 4 35 8 Q41 6 42 12 Q49 13 49 21 L50 39 Q50 54 30 54 Q11 54 10 39 Z",ninja:"M30 2 L38 21 L58 30 L38 39 L30 58 L22 39 L2 30 L22 21 Z",knight:"M30 4 L52 11 C52 33 45 47 30 57 C15 47 8 33 8 11 Z"},K0={flame:{d:"M30 15 C35 23 41 26 39 36 C38 43 34 46 30 46 C25 46 21 42 21 36 C21 30 26 28 26 21 C29 24 30 27 30 15 Z",fill:!0},mountain:{d:"M15 43 L26 24 L31 32 L35 26 L45 43 Z",fill:!0},hand:{d:"M22 40 L22 27 Q22 24 25 24 L25 33 L25 20 Q25 17 28 17 L28 31 L28 18 Q28 15 31 15 L31 31 L31 20 Q31 17 34 17 L34 33 L36 29 Q38 26 40 28 L36 40 Q34 45 28 45 Q22 45 22 40 Z",fill:!0},moon:{d:"M36 15 A15 15 0 1 0 36 45 A11.5 11.5 0 1 1 36 15 Z",fill:!0},bolt:{d:"M34 13 L21 33 L30 33 L26 47 L40 26 L31 26 Z",fill:!0},kunai:{d:"M30 12 L35 30 L30 35 L25 30 Z M28 35 H32 V42 H28 Z M30 43 A3 3 0 1 0 30.01 43",fill:!0},shield:{d:"M30 15 L42 19 C42 32 38 40 30 45 C22 40 18 32 18 19 Z",fill:!0},sun:{d:"M30 24 A6 6 0 1 0 30.01 24 Z M30 13 V18 M30 42 V47 M13 30 H18 M42 30 H47 M18 18 L21.5 21.5 M38.5 38.5 L42 42 M18 42 L21.5 38.5 M38.5 21.5 L42 18",fill:!1},lance:{d:"M16 44 L40 20 M35 17 L45 15 L43 25 Z M20 35 L25 40",fill:!1}};function _f(n,t,e=""){let i=K0[t]||K0.flame;return`<svg viewBox="0 0 60 60" aria-hidden="true" ${e}><path class="sh" d="${j0[n]||j0.brawler}"/><path class="ic${i.fill?"":" st"}" d="${i.d}"/></svg>`}var mh=class{constructor({progress:t,loadoutOf:e,onChange:i,onClose:s,onTry:r,canTry:a,sfx:o}){Object.assign(this,{p:t,loadoutOf:e,onChange:i,onClose:s,onTry:r,canTry:a,sfx:o}),this.el=Ee("skills"),this.card=this.el.querySelector(".card"),this.cls=Pi[0],this.sel=null,this.el.addEventListener("click",l=>this.click(l)),Ee("skDone").addEventListener("click",()=>this.close()),Ee("skReset").addEventListener("click",()=>{this.p.setNodes(this.cls,{}),this.changed()}),this.un=Ee("unlock"),this.un.addEventListener("click",l=>{l.target.closest("#unTry")?(this.hideUnlock(),this.tryIt(this.unNode)):(l.target.closest("#unOk")||l.target===this.un)&&this.hideUnlock()})}open(t,e=null){this.cls=He[t]?t:Pi[0],this.sel=e&&es(e)&&es(e).cls===this.cls?e:null,this.render(),this.el.hidden=!1,this.sel&&requestAnimationFrame(()=>this.el.querySelector(`[data-node="${this.sel}"]`)?.scrollIntoView({block:"center"}))}close(){this.el.hidden=!0,this.onClose?.()}changed(){this.render(),this.onChange?.(this.cls)}click(t){let e=t.target.closest("[data-skc]");if(e){this.cls=e.dataset.skc,this.sel=null,this.render();return}let i=t.target.closest("[data-node]");if(i){this.sel=this.sel===i.dataset.node?null:i.dataset.node,this.render();return}let s=t.target.closest("[data-eq]");if(s){this.equip(+s.dataset.eq,s.dataset.ab);return}if(t.target.closest("#skAdd")&&this.sel){let a=this.p.entry(this.cls).nodes,o=fd(this.cls,this.sel,a,this.p.level(this.cls));o!==a&&(this.p.setNodes(this.cls,o),this.changed(),this.showUnlock(this.sel));return}if(t.target.closest("#skDel")&&this.sel){this.p.setNodes(this.cls,m0(this.cls,this.sel,this.p.entry(this.cls).nodes,this.p.level(this.cls))),this.changed();return}if(t.target.closest("#skTry")&&this.sel){this.tryIt(this.sel);return}let r=t.target.closest("[data-use]");if(r){this.equipFor(r.dataset.use);return}t.target===this.el&&this.close()}tryIt(t){!t||this.canTry&&!this.canTry()||(this.el.hidden=!0,this.onTry?.(t))}build(t=this.cls){let e=this.p.entry(t);return Bi(t,this.loadoutOf(t),{level:this.p.level(t),nodes:e.nodes,eq:e.eq})}equip(t,e){let i=this.build();if(!i.avail.includes(e))return;let s=i.abilities.slice(0,2),r=1-t;s[r]===e&&(s[r]=s[t]),s[t]=e,this.p.setEquip(this.cls,s),this.changed()}equipFor(t){let e=this.build();e.abilities.slice(0,2).includes(t)||!e.avail.includes(t)||this.equip(1,t)}render(){let t=this.cls,e=this.p.entry(t),i=this.p.info(t),s=i.level,r=e.nodes,a=s-Nc(r);this.card.dataset.cls=t,Ee("skCls").innerHTML=Pi.map(_=>`<button data-skc="${_}" aria-pressed="${_===t}">${Qi(He[_].name)} \xB7 ${this.p.level(_)}</button>`).join(""),Ee("skLv").textContent=`${He[t].name} level ${s}`,Ee("skPts").textContent=`${a} point${a===1?"":"s"} to spend`,Ee("skXp").style.width=i.need?`${Math.round(i.into/i.need*100)}%`:"100%",Ee("skXpT").textContent=i.need?`${i.into} / ${i.need} XP to level ${s+1}`:"Max level";let o=this.build();for(let _ of[0,1])Ee(`eq${_}`).innerHTML=o.avail.map(T=>`<button data-eq="${_}" data-ab="${Qi(T)}" aria-pressed="${o.abilities[_]===T}">${Qi(Fi[T].label)}</button>`).join("");Ee("skUlt").textContent=Fi[o.abilities[2]].name,Ee("skSoon").hidden=zr.has(t);let l=(_,T)=>{let b=qs(t,_.id,r,s),w=["nd",b.owned?"own":b.canBuy?"avail":"locked",this.sel===_.id?"sel":"",_.tier===5?"cap":"",_.choice?"ch":""].join(" "),E=b.owned?"unlocked":b.canBuy?"can unlock":"locked";return`<button class="${w}" data-node="${_.id}" aria-pressed="${this.sel===_.id}" aria-label="${Qi(_.name)}, ${E}">${_f(t,T.icon)}<span>${Qi(_.name)}</span></button>`};Ee("tree").innerHTML=Ys[t].map(_=>{let T="";for(let b=1;b<=5;b++){let w=_.nodes.filter(x=>x.tier===b),E=w.some(x=>r[x.id]);T+=`<div class="tier t${b}${E?" lit":""}${w.length>1?" fork":""}">${w.map(x=>l(x,_)).join('<i class="or">or</i>')}</div>`}return`<section class="branch"><header>${_f(t,_.icon,'class="bic"')}<h3>${Qi(_.name)}</h3><p>${Qi(_.blurb)}</p></header>${T}</section>`}).join("");let c=Ee("nodeInfo"),h=Ee("skAdd"),u=Ee("skDel"),d=Ee("skTry"),f=Ee("skDone"),g=this.sel&&es(this.sel)?es(this.sel).node:null;if(h.hidden=u.hidden=d.hidden=!g,f.className=g?"ghost":"primary",!g){c.innerHTML="<p>Tap a skill to see what it does. Every one changes how a move works and shows on your fighter. Tier 3 is a choice; swap any time. Reset is free.</p>";return}let y=qs(t,g.id,r,s),m="";g.uses&&Fi[g.uses]&&!o.abilities.includes(g.uses)&&(m=` <span class="use">Upgrades ${Qi(Fi[g.uses].name)}, which isn't equipped. <button class="ghost sm" data-use="${Qi(g.uses)}">Equip it</button></span>`);let p=!y.owned&&!y.canBuy&&y.why?` <span class="why">${Qi(y.why)}.</span>`:"";c.innerHTML=`<p><b class="nm">${Qi(g.name)}</b>${g.tier===5?" <em>capstone</em>":g.choice?" <em>choice</em>":""}<br><strong>${Qi(g.what)}</strong> ${Qi(g.desc)}${m}${p}</p>`,h.textContent=y.owned?"Unlocked":y.canSwap?"Choose this":"Unlock",h.disabled=y.owned||!y.canBuy,u.disabled=!y.canRefund,d.disabled=!!(this.canTry&&!this.canTry())||!zr.has(t)}showUnlock(t){let e=es(t);if(!e)return;this.unNode=t;let i=this.un.querySelector(".ucard");this.un.dataset.cls=e.cls,Ee("unIcon").innerHTML=_f(e.cls,e.branch.icon),Ee("unName").textContent=e.node.name,Ee("unWhat").textContent=e.node.what,Ee("unBranch").textContent=`${He[e.cls].name} \xB7 ${e.branch.name}${e.node.tier===5?" capstone":""}`,Ee("unTry").disabled=!!(this.canTry&&!this.canTry()),Ee("unSparks").innerHTML=Array.from({length:18},(s,r)=>`<i style="--a:${r/18*360}deg;--d:${.5+Math.random()*.6}s;--r:${120+Math.random()*160}px"></i>`).join(""),i.classList.remove("go"),i.offsetWidth,i.classList.add("go"),this.un.hidden=!1,this.sfx?.play("unlock"),Ee("unOk").focus({preventScroll:!0})}hideUnlock(){this.un.hidden=!0}};var vf=1382175,DS=Math.PI*2,Q0=(n,t,e)=>n<t?t:n>e?e:n,tg=n=>n[Math.random()*n.length|0],eg={grunt:{name:"Grunt",cls:"brawler",scale:.82,hp:.34,spd:1.08,dmg:.34,color:15233887,score:100,ai:{skill:0,think:.36,react:.36,guardIdle:.05,block:.1,parry:0,dodge:.03,combo:.35,chase:0,tech:.1,aggro:.7,rest:[1.2,2.2],escape:0}},brute:{name:"Brute",cls:"brawler",scale:1.32,hp:1.3,spd:.76,dmg:.85,color:9382434,armor:.85,score:300,ai:{skill:.2,think:.4,react:.42,guardIdle:0,block:0,parry:0,dodge:0,combo:.6,chase:.1,tech:.2,aggro:.65,rest:[1.3,2.2],escape:0}},shield:{name:"Shield",cls:"knight",scale:1,hp:.7,spd:.88,dmg:.6,color:12601148,shield:40,score:250,ai:{skill:.12,think:.32,react:.2,guardIdle:.7,block:.8,parry:.03,dodge:0,combo:.5,chase:0,tech:.3,aggro:.35,rest:[.9,1.6],escape:0}},thrower:{name:"Thrower",cls:"ninja",weapon:"karate",scale:.92,hp:.55,spd:1,dmg:.42,color:14257020,kind:"ranged",score:200,ai:{skill:0,think:.3,react:.28,guardIdle:0,block:.1,parry:0,dodge:.2,combo:.45,chase:0,tech:.35,aggro:.5,rest:[.6,1.1],escape:0,fire:1}},boss:{name:"Boss",cls:null,scale:1.45,hp:2.8,spd:.95,dmg:.95,color:5969683,boss:!0,score:2e3,ai:{...Ms.normal,skill:.5,react:.18,block:.4,parry:.12,dodge:.2,combo:.85,chase:.6,tech:.5,aggro:.8,rest:[.4,.9],escape:.25}}},ig={easy:{dmg:.6,hp:.8,rest:1.4,react:1.3,heal:.5,windup:.45,fire:.6,turns:n=>n<=6?1:2,boss:{block:.2,parry:.03,dodge:.1,skill:.35,combo:.6,chase:.3,escape:.1}},normal:{dmg:1,hp:1,rest:1,react:1,heal:.35,windup:.32,fire:1,turns:n=>n<=3?1:2,boss:{}},hard:{dmg:1.2,hp:1.15,rest:.75,react:.85,heal:.25,windup:.2,fire:1.3,turns:n=>n<=2?1:n<=6?2:3,boss:{block:.5,parry:.25,dodge:.3,skill:.6,combo:.95,chase:.8,escape:.4}}};function NS(n){if(n%5===0)return["boss",...Array(Math.floor(n/5)).fill("grunt")];let t={1:["grunt","grunt","grunt"],2:["grunt","grunt","grunt","brute"],3:["grunt","grunt","grunt","shield","thrower"],4:["grunt","grunt","brute","shield","thrower"]};if(t[n])return t[n].slice();let e=[],i=(r,a)=>{for(let o=0;o<a;o++)e.push(r)};i("grunt",3+Math.floor((n-5)/2)),i("brute",Math.floor((n+1)/4)),i("shield",Math.floor(n/4)),i("thrower",Math.floor((n-1)/4));let s=e.splice(0,2);for(let r=e.length-1;r>0;r--){let a=Math.random()*(r+1)|0;[e[r],e[a]]=[e[a],e[r]]}return s.concat(e)}var ng=[{id:"power",name:"Power",desc:"+12% damage",max:5,apply:n=>{n.dmg+=.12}},{id:"vital",name:"Vitality",desc:"+15% max health and heal 40%",max:5,apply:n=>{n.hp+=.15,n.heal+=.4}},{id:"quick",name:"Quick Skills",desc:"Skills recharge 15% faster",max:3,apply:n=>{n.cdr+=.15}},{id:"leech",name:"Lifesteal",desc:"Heal 6% of the damage you deal",max:3,apply:n=>{n.leech+=.06}},{id:"dash",name:"Extra Dash",desc:"+1 air dash per jump",max:2,apply:n=>{n.airDash+=1}},{id:"fury",name:"Fury",desc:"Ultimate charges 30% faster",max:3,apply:n=>{n.ult+=.3}},{id:"iron",name:"Iron Body",desc:"Take 10% less damage",max:3,apply:n=>{n.def+=.1}},{id:"swift",name:"Swift",desc:"+8% run speed",max:3,apply:n=>{n.spd+=.08}},{id:"revive",name:"Second Chance",desc:"Once: get back up at 40% health instead of losing",max:1,rare:!0,apply:n=>{n.revive=1}}],US=5,gh=class{constructor(t){this.ctx=t,this.slots=[],this.on=!1,this.state="off",this.wave=0,this.boss=null,this.run=null}slot(){let t=this.slots.find(e=>!e.active);if(!t){let e=new $s(this.ctx.scene,{color:13777455,accent:vf,cls:Ii("brawler")});e.trail=new Js(this.ctx.scene),e.onGhost=i=>this.ctx.fx.ghost(i),e.setVisible(!1),t={f:e,ai:null,active:!1,type:null,t:0},this.slots.push(t)}return t}start(){this.on=!0,this.wave=0,this.boss=null,this.run={score:0,kills:0,xp:0,dmg:0,picks:{},mods:{dmg:0,hp:0,def:0,spd:0,cdr:0,ult:0,airDash:0,leech:0,revive:0,heal:0}},this.hideAll(),this.next()}stop(){this.on=!1,this.state="off",this.boss=null,this.hideAll()}hideAll(){for(let t of this.slots)t.active=!1,t.f.setVisible(!1),t.f.foesNear=null}next(){this.wave++,this.queue=NS(this.wave),this.state="intro",this.t=1.6,this.spawnT=0,this.ctx.callout(this.wave%5===0?`Wave ${this.wave}: boss!`:`Wave ${this.wave}`,"#15171f",!0)}alive(){let t=[];for(let e of this.slots)e.active&&!e.f.ko&&t.push(e.f);return t}activeSlots(){return this.slots.filter(t=>t.active)}left(){return this.queue.length+this.alive().length}typeOf(t){let e=this.slots.find(i=>i.f===t);return e?eg[e.type]:null}dw(){return ig[this.ctx.diff?this.ctx.diff():"normal"]||ig.normal}spawnPoint(){let t=this.ctx.player.pos,e=this.ctx.world;for(let i=0;i<40;i++){let s=Math.random()*DS,r=14+Math.random()*4,a=Q0(Math.cos(s)*r,-18.5,18.5),o=Q0(Math.sin(s)*r,-18.5,18.5);if(!e.boxes.some(l=>a>l.minX-.8&&a<l.maxX+.8&&o>l.minZ-.8&&o<l.maxZ+.8)&&!(Math.hypot(a-t.x,o-t.z)<9))return{x:a,z:o}}return{x:-t.x*.5,z:t.z>0?-15:15}}spawn(t){let e=eg[t],i=this.slot(),s=i.f,r=this.wave,a=this.ctx.player,o=e.cls||tg(Pi),l=vs(o),c=Ii(o,e.weapon||(l.length?tg(l):null)),h=this.dw(),u=(1+.06*(r-1))*h.hp,d=Math.min(1.5,.72+.055*(r-1))*h.dmg;s.hpMul=e.hp*u*(e.boss?1+.25*(Math.floor(r/5)-1):1),s.spdMul=e.spd,s.dmgMul=e.dmg*d,s.alwaysArmor=!!e.armor,s.armorDmg=e.armor||.5,s.shieldMax=e.shield||0,s.shield=s.shieldMax,s.shieldRegenT=0,s.enraged=!1,s.boss=!!e.boss,s.rageT=0,s.noBreak=!e.boss,s.setScale(e.scale);let f=Math.min(20,2+r),g=e.boss?Bi(c.id,c,{level:f,nodes:Uc(c.id,f)}):Bi(c.id,c,{level:1});s.maxHp=0,s.setClass(c,g),s.setColor(e.color);let y=this.ctx.fx.ghostSets.get(s);if(y)for(let _ of y.list)_.mat.color.copy(s.mat.color);let m=this.spawnPoint();s.reset(m.x,m.z,Math.atan2(a.pos.x-m.x,a.pos.z-m.z)),s.ult=e.boss?50:0,s.foesNear=()=>[this.ctx.player],s.setVisible(!0),i.ai=new Gr(s,a,e.kind||"duel");let p=e.ai.rest;i.ai.D={...e.ai,...e.boss?h.boss:{},rest:[p[0]*h.rest,p[1]*h.rest],react:e.ai.react*h.react,windup:e.boss?h.windup*.6:h.windup,fire:(e.ai.fire||2.5)*h.fire*Math.min(2,1+.1*(r-3))},i.active=!0,i.type=t,i.t=0,this.ctx.fx.puff(m.x,.2,m.z,1.3*e.scale,6,vf,.8),this.ctx.fx.ring(m.x,1,m.z,1.6*e.scale,e.color),this.ctx.sfx.play("blink"),e.boss&&(this.boss=s,this.ctx.callout(`${c.name} boss!`,"#5b1713",!0))}tick(t){let e=this.ctx.player,i=this.ctx.fx,s=this.run;for(let u of this.slots)u.active&&(u.t+=t,u.f.ko&&(u.f.state==="down"&&u.f.st>1||u.t>40||u.f.pos.y<-5)&&(i.puff(u.f.pos.x,u.f.pos.y+.3,u.f.pos.z,1.2*u.f.scale,5,vf,.7),u.active=!1,u.f.setVisible(!1),u.f.foesNear=null,u.f===this.boss&&(this.boss=null)));if(this.state==="intro")(this.t-=t)<=0&&(this.state="fight");else if(this.state==="fight"){this.spawnT-=t;let u=this.alive();this.queue.length&&u.length<US&&this.spawnT<=0&&(this.spawn(this.queue.shift()),this.spawnT=.7),!this.queue.length&&!u.length&&(this.state="clear",this.t=1.5,s.xp+=30+10*this.wave,e.hp=Math.min(e.maxHp,e.hp+e.maxHp*this.dw().heal),this.ctx.callout("Wave clear!","#2f5bd8",!0),this.ctx.sfx.play("ult"))}else this.state==="clear"?(this.t-=t)<=0&&(this.state="pick",this.ctx.onClear(this.wave)):this.state==="over"&&(this.t-=t)<=0&&(this.state="done",this.ctx.onOver());let r=this.slots.filter(u=>u.active&&!u.f.ko&&u.ai&&u.ai.kind!=="ranged");r.sort((u,d)=>Math.hypot(u.f.pos.x-e.pos.x,u.f.pos.z-e.pos.z)-Math.hypot(d.f.pos.x-e.pos.x,d.f.pos.z-e.pos.z));let a=e.state==="launched"||e.state==="down"||e.state==="getup"||e.state==="grabbed"||e.safeT>0,o=this.dw().turns(this.wave),l=this.boss&&!this.boss.ko;r.forEach((u,d)=>{u.ai.token=!a&&(u.f.boss||d<(l?Math.max(0,o-1):o))});for(let u of this.slots)u.active&&u.ai&&u.ai.kind==="ranged"&&(u.ai.token=!a);let c=this.boss;if(c&&!c.ko&&!c.enraged&&c.hp<c.maxHp*.5){c.enraged=!0,c.spdMul*=1.2,c.dmgMul*=1.25,c.rageT=1.6,c.spdMax*=1.2;let u=this.slots.find(d=>d.f===c);u&&(u.ai.D={...u.ai.D,think:.1,react:.12,aggro:1,rest:[.1,.3]}),this.ctx.callout("Boss enraged!","#5b1713",!0),this.ctx.onBossRage?.(c)}c&&c.enraged&&c.rageT>0&&(c.rageT-=t)<=0&&(c.ult=100);let h=this.state==="over"||this.state==="done"||e.ko;for(let u of this.slots)u.active&&u.f.feed(u.f.ko||h?{}:u.ai.update(t))}ko(t){let e=this.run;if(t===this.ctx.player)return e.mods.revive?(e.mods.revive=0,t.ko=!1,t.hp=Math.max(1,t.maxHp*.4),t.iframes=1.5,this.ctx.callout("Second chance!","#2f5bd8",!0),!1):(this.state="over",this.t=2.4,e.xp+=Math.round(e.dmg*.2),!0);let i=this.typeOf(t);return e.kills++,e.score+=Math.round((i?i.score:100)*this.ctx.mult()),t===this.boss&&this.ctx.callout("Boss down!","#2f5bd8",!0),!1}addHit(t){this.run.dmg+=t,this.run.score+=Math.round(t*10*this.ctx.mult())}choices(){let t=this.run,e=ng.filter(s=>(t.picks[s.id]||0)<s.max&&!(s.rare&&Math.random()<.6)),i=[];for(;i.length<3&&e.length;)i.push(e.splice(Math.random()*e.length|0,1)[0]);return i}pick(t){let e=ng.find(s=>s.id===t);if(!e)return;let i=this.run;i.picks[t]=(i.picks[t]||0)+1,e.apply(i.mods)}};var zt={fire:16742938,fire2:16765498,ember:16730642,light:16771496,gold:15906565,holy:16774351,bolt:16773994,teal:5232328,violet:8080895,shadow:2760522,ink:1382175,rock:8022616,steel:14672874,red:14693163,beam:14085375,smoke:3816774},xh={fire:zt.fire,light:zt.holy,bolt:zt.bolt,rock:zt.rock,smoke:zt.smoke,wind:zt.teal,beam:zt.beam,gold:zt.gold,shadow:zt.violet,ink:zt.ink},sg={},ke=(n,t)=>sg[n]||(sg[n]=t()),rg={},_e=(n,t=1)=>{let e=`${n}_${t}`;return rg[e]||(rg[e]=new be({color:n,transparent:t<1,opacity:t,depthWrite:t>=1,side:Qe}))},OS=new L(0,1,0),tn=new L,zS=new L,fo=(n,t,e,i)=>Math.hypot(n-e,t-i);function FS(n,t,e,i,s,r){let a=s-e,o=r-i,l=a*a+o*o||1e-6,c=Math.max(0,Math.min(1,((n-e)*a+(t-i)*o)/l));return Math.hypot(n-(e+a*c),t-(i+o*c))}var yh=class{constructor(t,e,i){this.scene=t,this.world=e,this.ctx=i,this.list=[]}spawn(t,e,i=!0){let s={...e,owner:t,live:i,t:0,hit:new Set,done:!1};return s.dx=s.dx??0,s.dz=s.dz??0,s.px=s.x,s.py=s.y,s.pz=s.z,s.obj=this.build(s),s.obj&&this.scene.add(s.obj),this.list.push(s),s}clear(t){for(let e of this.list)(!t||e.owner===t)&&this.kill(e);this.list=this.list.filter(e=>!e.done)}kill(t){t.done||(t.done=!0,t.obj&&(this.scene.remove(t.obj),t.obj=null),this.ctx.onEnd?.(t))}build(t){let e=new Se,i=xh[t.look]??zt.fire;if(t.k==="proj"){if(t.look==="fist"){e.add(new Mt(ke("fistCore",()=>new Ye(.24,12,10)),_e(zt.fire2))),e.add(new Mt(ke("fistOut",()=>new Ye(.4,12,10)),_e(zt.fire,.55)));let s=new Mt(ke("fistK",()=>new Be(.5,.18,.2)),_e(zt.ember,.8));s.position.z=.25,e.add(s)}else if(t.look==="wave"||t.look==="beamWave"){let s=new Mt(ke("crescent",()=>new Zi(.95,.09,6,22,Math.PI)),_e(t.look==="beamWave"?zt.beam:zt.holy,.9));s.rotation.z=Math.PI/2,e.add(s);let r=new Mt(ke("crescentG",()=>new Zi(.95,.22,6,22,Math.PI)),_e(zt.gold,.25));r.rotation.z=Math.PI/2,e.add(r)}else if(t.look==="beam"){let s=new Mt(ke("beam",()=>new xi(.08,.08,2.4,8)),_e(16777215));s.rotation.x=Math.PI/2,e.add(s);let r=new Mt(ke("beamO",()=>new xi(.22,.22,2.6,10)),_e(zt.beam,.45));r.rotation.x=Math.PI/2,e.add(r)}else if(t.look==="boomer"){let s=new Mt(ke("bmr",()=>new xi(.34,.34,.07,22)),_e(zt.steel)),r=new Mt(ke("bmrR",()=>new Zi(.34,.04,6,22)),_e(zt.gold));r.rotation.x=Math.PI/2;let a=new Se;a.add(s,r),e.add(a),e.userData.spin=a}else e.add(new Mt(ke("orb",()=>new Ye(.25,10,8)),_e(i)));return e.position.set(t.x,t.y,t.z),e.lookAt(tn.set(t.x+t.dx,t.y+(t.vy||0)*.05,t.z+t.dz)),e}if(t.k==="ring"){let s=new Mt(ke("hzRing",()=>{let r=new kn(.82,1,48);return r.rotateX(-Math.PI/2),r}),_e(i,.85));if(e.add(s),t.look==="fire"){let r=new Mt(ke("hzRingF",()=>{let a=new kn(.62,.82,48);return a.rotateX(-Math.PI/2),a}),_e(zt.fire2,.6));e.add(r)}return e.position.set(t.x,t.y+.06,t.z),e.scale.setScalar(.01),e}if(t.k==="line"){t.spikes=[];for(let s=0;s<t.n;s++){let r=new Se,a=new Mt(ke("spike",()=>new $i(.42,1.6,6)),_e(i));a.position.y=.8;let o=new Mt(ke("spike2",()=>new $i(.26,1.1,5)),_e(t.look==="rock"?10193524:zt.fire2));o.position.set(.32,.55,.1),o.rotation.z=-.4,r.add(a,o),r.position.set(t.x+t.dx*t.gap*(s+1),t.y,t.z+t.dz*t.gap*(s+1)),r.rotation.y=Math.random()*6.28,r.scale.set(1,.01,1),r.visible=!1,e.add(r),t.spikes.push(r)}return e}if(t.k==="pillar"){if(t.look==="bolt"){let s=0,r=0,a=13,o=_e(zt.bolt);for(let c=0;c<7;c++){let h=(Math.random()-.5)*1.2,u=(Math.random()-.5)*1.2,d=a-13/7,f=new Mt(ke("boltSeg",()=>new Be(.12,1,.12)),o);tn.set(h-s,d-a,u-r);let g=tn.length();f.position.set((s+h)/2,(a+d)/2,(r+u)/2),f.quaternion.setFromUnitVectors(OS,tn.normalize()),f.scale.set(1,g,1),e.add(f),s=h,r=u,a=d}let l=new Mt(ke("boltFlash",()=>new Ye(.9,10,8)),_e(zt.bolt,.5));e.add(l)}else{let s=new Mt(ke("pillar",()=>new xi(.75,1,9,18,1,!0)),_e(i,.45));s.position.y=4.5;let r=new Mt(ke("pillarC",()=>new xi(.35,.55,9,12,1,!0)),_e(t.look==="fire"?zt.fire2:16777215,.6));r.position.y=4.5,e.add(s,r)}return e.position.set(t.x,t.y,t.z),e.scale.set(t.r/1.2,.01,t.r/1.2),e.visible=!(t.delay>0),e}if(t.k==="zone"){if(t.look==="smoke")return null;let s=new Mt(ke("zoneR",()=>{let a=new kn(.88,1,48);return a.rotateX(-Math.PI/2),a}),_e(i,.9)),r=new Mt(ke("zoneD",()=>{let a=new Fs(1,40);return a.rotateX(-Math.PI/2),a}),_e(i,.22));return e.add(s,r),e.position.set(t.x,t.y+.05,t.z),e.scale.setScalar(t.r),e}if(t.k==="bomb"){let s=new Mt(ke("bombK",()=>new $i(.06,.4,6)),_e(zt.ink));s.rotation.x=Math.PI/2;let r=new Mt(ke("bombG",()=>new Ye(.16,8,6)),_e(zt.red,.85));return r.position.z=-.2,e.add(s,r),e.userData.glow=r,e}if(t.k==="seg"){let s=fo(t.x,t.z,t.x2,t.z2)||.01,r=new Mt(ke("segP",()=>new ki(1,1)),_e(i,.6));r.scale.set(s,.9,1),e.add(r);let a=new Mt(ke("segP",()=>new ki(1,1)),_e(zt.ink,.35));return a.scale.set(s,.25,1),a.position.y=-.3,e.add(a),e.position.set((t.x+t.x2)/2,t.y+1,(t.z+t.z2)/2),e.rotation.y=Math.atan2(-(t.z2-t.z),t.x2-t.x),e}return null}update(t){if(t<=0)return;let e=this.ctx,i=this.world;for(let s of this.list){if(s.done)continue;if(s.delay>0){if(s.delay-=t,s.delay>0)continue;s.obj&&(s.obj.visible=!0),s.t=0,this.onStart(s)}s.t+=t;let r=s.live?e.foes(s.owner):[],a=(o,l,c,h,u=s.mv,d=s.ex)=>!o||s.hit.has(o)||!o.hittable()?!1:(s.hit.add(o),e.hit(s.owner,o,u,l,c,h,{...d||{},src:"hz"}),!0);switch(s.k){case"proj":{if(s.ret&&!s.back&&s.t>=s.range/s.sp/2&&(s.back=!0,s.hit.clear()),s.back){let h=s.owner.pos;tn.set(h.x-s.px,h.y+1.1-s.py,h.z-s.pz);let u=tn.length()||1;if(u<.9||s.t>3){this.kill(s);break}s.dx=tn.x/u,s.dz=tn.z/u,s.vyN=tn.y/u}let o=s.sp;s.px+=s.dx*o*t,s.pz+=s.dz*o*t,s.py+=(s.back?(s.vyN||0)*o:s.vy||0)*t,s.obj&&(s.obj.position.set(s.px,s.py,s.pz),s.obj.userData.spin?s.obj.userData.spin.rotation.y+=t*25:s.obj.lookAt(zS.set(s.px+s.dx,s.py,s.pz+s.dz)),s.look==="fist"&&Math.random()<t*25&&e.fx.puff(s.px,s.py-.2,s.pz,.35,1,zt.fire,.4));let l=i.half-.1,c=Math.abs(s.px)>l||Math.abs(s.pz)>l||s.py<.05;if(!c&&!s.ret){for(let h of i.boxes)if(s.px>h.minX&&s.px<h.maxX&&s.pz>h.minZ&&s.pz<h.maxZ&&s.py<h.maxY){c=!0;break}}if(!s.ret&&s.t*o>=s.range&&(c=!0),!c){for(let h of r)if(!(s.hit.has(h)||!h.hittable())&&!(h.hurtDist(s.px,s.py,s.pz)>=s.r+.42*h.scale)){if(h.iframes>0){s.hit.add(h),e.dodge?.(h,s.owner);continue}if(e.walls?.(h,s)){c=!s.ret,s.hit.add(h);break}if(a(h,s.px,s.py,s.pz),!s.pierce&&!s.ret){c=!0;break}}}c&&(s.look==="fist"&&(e.fx.puff(s.px,s.py,s.pz,.8,4,zt.fire,.6),e.fx.ring(s.px,s.py,s.pz,1.2,zt.fire)),s.ret?s.back=!0:this.kill(s));break}case"ring":{let o=Math.min(1,s.t/s.life),l=s.r0||0,c=l+(s.R-l)*Math.sqrt(o),h=s.prevR??l;if(s.prevR=c,s.obj){s.obj.scale.setScalar(Math.max(.01,c));let u=Math.round(.85*(1-o*o)*10)/10;s.obj.children[0].material=_e(xh[s.look]??zt.fire,Math.max(.1,u))}if(s.look==="fire"&&Math.random()<t*40){let u=Math.random()*6.28;e.fx.puff(s.x+Math.cos(u)*c,s.y+.2,s.z+Math.sin(u)*c,.45,1,Math.random()<.5?zt.fire:zt.fire2,.5)}for(let u of r){let d=fo(u.pos.x,u.pos.z,s.x,s.z),f=u.pos.y-s.y;d<=c+.6&&d>=h-.9&&f>-.8&&f<(s.hy||1.8)&&a(u,u.pos.x,u.pos.y+1,u.pos.z)}s.t>=s.life&&this.kill(s);break}case"line":{let o=Math.min(s.n,Math.floor(s.t/s.dt)+1);for(s.up=s.up||0;s.up<o;){let l=s.up++,c=s.x+s.dx*s.gap*(l+1),h=s.z+s.dz*s.gap*(l+1);if(Math.abs(c)>i.half-.5||Math.abs(h)>i.half-.5){s.up=s.n;break}let u=i.groundAt(c,h,.05,s.y+.5),d=s.spikes&&s.spikes[l];d&&(d.position.set(c,u,h),d.visible=!0,d.userData.t0=s.t),e.fx.decal(c,u,h,0,1,0,.5+Math.random()*.3,zt.ink),Math.random()<.6&&e.fx.puff(c,u+.3,h,.6,2,s.look==="rock"?9075302:zt.fire,.5),e.sfx("shock",.4);for(let f of r){let g=fo(f.pos.x,f.pos.z,c,h),y=f.pos.y-u;g<s.r&&y>-.6&&y<2.2&&a(f,f.pos.x,f.pos.y+.8,f.pos.z)}}if(s.spikes)for(let l of s.spikes){if(!l.visible)continue;let c=s.t-l.userData.t0,h=c<.08?c/.08:c<.45?1:Math.max(.01,1-(c-.45)/.3);l.scale.set(1,Math.max(.01,h),1)}s.t>s.n*s.dt+.8&&this.kill(s);break}case"pillar":{if(!s.fired){s.fired=!0,e.sfx(s.look==="bolt"?"zap":s.look==="fire"?"fire":"light",1),e.fx.ring(s.x,s.y+.8,s.z,1.8,xh[s.look]??zt.fire),s.look==="fire"&&e.fx.puff(s.x,s.y+.5,s.z,1.2,5,zt.fire,.8);for(let c of r){let h=fo(c.pos.x,c.pos.z,s.x,s.z),u=c.pos.y-s.y;h<s.r&&u>-1&&u<(s.hy||5)&&a(c,c.pos.x,c.pos.y+1,c.pos.z)}}let o=s.life||.5,l=s.t/o;if(s.obj)if(s.look==="bolt")s.obj.visible=Math.sin(s.t*80)>-.3,s.obj.scale.set(1,1,1);else{let c=l<.15?l/.15:1,h=s.r/1.2*(l>.6?Math.max(.01,1-(l-.6)/.4):1);s.obj.scale.set(h,Math.max(.01,c),h)}s.t>=o&&this.kill(s);break}case"zone":{if(s.look==="smoke")Math.random()<t*14&&e.fx.puff(s.x+(Math.random()-.5)*s.r,s.y+.3,s.z+(Math.random()-.5)*s.r,.9,1,zt.smoke,.9);else if(s.obj){let o=s.t>s.life-.4?Math.max(0,(s.life-s.t)/.4):1;if(s.obj.scale.setScalar(s.r*(1+.04*Math.sin(s.t*12))),s.obj.children[0].material=_e(xh[s.look]??zt.gold,Math.round(.9*o*10)/10),Math.random()<t*10){let l=Math.random()*6.28,c=Math.random()*s.r;e.fx.puff(s.x+Math.cos(l)*c,s.y+.2,s.z+Math.sin(l)*c,.35,1,s.look==="fire"?zt.fire:zt.holy,.5)}}if(s.tickT=(s.tickT??0)-t,s.tickT<=0){s.tickT=s.tick||.5;for(let o of r){let l=fo(o.pos.x,o.pos.z,s.x,s.z),c=o.pos.y-s.y;l>s.r||c<-.6||c>2.2||(s.mv?o.hittable()&&o.iframes<=0&&e.hit(s.owner,o,s.mv,o.pos.x,o.pos.y+.6,o.pos.z,{...s.ex||{},src:"hz"}):e.status(s.owner,o,s.ex||{}))}}s.t>=s.life&&this.kill(s);break}case"bomb":{let o=s.on;if(o&&!o.ko&&(o.chest(tn),s.px=tn.x+(s.ox||0),s.py=tn.y+(s.oy||0),s.pz=tn.z+(s.oz||0)),s.obj&&(s.obj.position.set(s.px,s.py,s.pz),s.obj.rotation.y=s.yaw||0,s.obj.userData.glow.scale.setScalar(1+.5*Math.max(0,Math.sin(s.t*(10+s.t*30))))),s.t>=s.life){e.fx.ring(s.px,s.py,s.pz,2,zt.fire),e.fx.ring(s.px,s.py,s.pz,1.3,zt.ink),e.fx.puff(s.px,s.py-.4,s.pz,1.1,5,zt.fire,.7),e.sfx("boom",.8);for(let l of r)(l===o||Math.hypot(l.pos.x-s.px,l.pos.y+1-s.py,l.pos.z-s.pz)<s.r)&&l.hittable()&&l.iframes<=0&&e.hit(s.owner,l,s.mv,s.px,s.py,s.pz,{...s.ex||{},src:"hz"});this.kill(s)}break}case"seg":{if(s.obj)for(let o of s.obj.children)o.material=_e(o.material.color.getHex(),Math.max(0,Math.round(.6*(1-s.t/s.life)*10)/10));for(let o of r){let l=o.pos.y-s.y;l<-.8||l>2.4||FS(o.pos.x,o.pos.z,s.x,s.z,s.x2,s.z2)<s.r&&a(o,o.pos.x,o.pos.y+1,o.pos.z)}s.t>=s.life&&this.kill(s);break}}}this.list.some(s=>s.done)&&(this.list=this.list.filter(s=>!s.done))}onStart(t){t.k==="pillar"&&t.obj&&(t.obj.visible=!0)}},BS=new be({color:3877486,transparent:!0,opacity:.6,depthWrite:!1}),_h=class{constructor(t){this.scene=t,this.list=[],this.m=new xe,this.m2=new xe}spawn(t,e){let i=t.meshes.map(r=>{let a=new Mt(r.geometry,BS);return a.matrixAutoUpdate=!1,a.frustumCulled=!1,this.scene.add(a),a}),s={owner:t,meshes:i,pos:new L(e.x,e.y??t.pos.y,e.z),yaw:e.yaw??t.yaw,life:e.life??5,uses:e.uses??3,power:e.power??.5,follow:!!e.follow,side:e.side||1,live:e.live!==!1,tgt:e.tgt||null,t:0,lunge:0,alpha:0};return this.list.push(s),s}remove(t){for(let e of t.meshes)this.scene.remove(e);t.dead=!0}clear(t){for(let e of this.list)(!t||e.owner===t)&&this.remove(e);this.list=this.list.filter(e=>!e.dead)}count(t,e){return this.list.filter(i=>i.owner===t&&!i.dead&&(e===void 0||i.follow===e)).length}copy(t,e,i,s,r){for(let a of this.list){if(a.dead||a.owner!==t||!a.live||a.uses<=0)continue;a.follow||a.uses--;let o=ag(a.pos,i,3.2);if(!o)continue;a.tgt=o,a.lunge=.18;let l=(e.t?e.t[0]:.05)+.03;r(l,()=>{a.dead||!o.hittable()||o.iframes>0||Math.hypot(o.pos.x-a.pos.x,o.pos.z-a.pos.z)>2.6||Math.abs(o.pos.y-a.pos.y)>2||s(t,o,e.name,o.pos.x,o.pos.y+1.1,o.pos.z,{mul:a.power,src:"clone"})})}}update(t,e){for(let i of this.list){if(i.dead)continue;let s=i.owner;if(i.t+=t,i.follow||(i.life-=t),i.life<=0||!i.follow&&i.uses<=0&&i.lunge<=0&&i.t>.4||!s.root.visible){this.remove(i);continue}let r,a,o=s.pos.y,l=s.yaw,c=e?e(s):[],h=i.tgt&&!i.tgt.ko&&c.includes(i.tgt)?i.tgt:ag(i.pos,c,9);if(i.follow&&(!h||Math.hypot(h.pos.x-s.pos.x,h.pos.z-s.pos.z)>6)){let f=s.dir;r=s.pos.x-f.x*1.3+f.z*i.side*1.1,a=s.pos.z-f.z*1.3-f.x*i.side*1.1}else if(h){let f=h.pos.x-s.pos.x,g=h.pos.z-s.pos.z,y=Math.hypot(f,g)||1,m=-g/y,p=f/y,_=i.follow?i.side:1;r=h.pos.x+m*1.4*_+f/y*.3,a=h.pos.z+p*1.4*_+g/y*.3,o=h.pos.y,l=Math.atan2(h.pos.x-i.pos.x,h.pos.z-i.pos.z)}else r=i.pos.x,a=i.pos.z;let u=i.lunge>0?20:7;i.lunge-=t;let d=1-Math.exp(-u*t);i.pos.x+=(r-i.pos.x)*d,i.pos.z+=(a-i.pos.z)*d,i.pos.y+=(o-i.pos.y)*d,i.yaw=l,i.alpha=Math.min(1,i.alpha+t*4),this.m.makeTranslation(-s.pos.x,-s.pos.y,-s.pos.z),this.m2.makeRotationY(i.yaw-s.yaw).multiply(this.m),this.m.makeTranslation(i.pos.x,i.pos.y,i.pos.z).multiply(this.m2),s.root.updateMatrixWorld(!0),s.meshes.forEach((f,g)=>{let y=i.meshes[g];y.matrix.multiplyMatrices(this.m,f.matrixWorld),y.matrixWorldNeedsUpdate=!0,y.visible=s.root.visible})}this.list.some(i=>i.dead)&&(this.list=this.list.filter(i=>!i.dead))}};function ag(n,t,e){let i=null,s=e;for(let r of t||[]){if(!r||r.ko)continue;let a=Math.hypot(r.pos.x-n.x,r.pos.z-n.z);a<s&&(s=a,i=r)}return i}var vh=class{constructor(t){this.c=t}has(t,e){return!!(t&&t.perks&&t.perks.has(e))}extras(t,e,i){let s={};return!t||!t.perks||!t.perks.size||(this.has(t,"b_burn")&&(s.burn=2),this.has(t,"b_giant")&&(s.kbMul=1.2),i.grab&&(this.has(t,"b_boom")&&(s.boom=1),this.has(t,"b_bowl")&&(s.bowl=1,s.kbMul=(s.kbMul||1)*1.6))),s}landed(t,e,i,s,r,a,o){if(!t.perks||!t.perks.size)return;let l=this.c;this.has(t,"b_burn")&&l.fx.puff(r,a,o,.45,2,Math.random()<.5?zt.fire:zt.fire2,.45),!(s&&s.src)&&this.has(t,"b_pile")&&i.slam&&i.air&&t.state==="attack"&&!t.puppetMode&&e.hittable()&&!e.ko&&t.startSkill(Fi.pile,e,l.game)}attack(t,e,i){if(!t.perks||!t.perks.size)return;let s=this.c,r=!i.air&&e!==t.cls.moves.dash&&i.lunge!==void 0&&e!=="counterPunch"&&e!=="riposte";r&&this.has(t,"b_heat")&&(t.heatN=(t.heatN||0)+1,t.heatN%3===0&&s.later(i.t[0],()=>{if(t.ko)return;let a=t.dir,o=t.scale;s.spawn(t,{k:"proj",look:"fist",x:t.pos.x+a.x*.6*o,y:t.pos.y+1.3*o,z:t.pos.z+a.z*.6*o,dx:a.x,dz:a.z,sp:22,range:13,r:.55,mv:"fireFist"}),s.sfx("fire",.7)})),r&&i.launch&&this.has(t,"b_pillar")&&s.later(i.t[0]+.05,()=>{if(t.ko||t.state!=="attack")return;let a=t.dir,o=t.scale,l=(i.reach||1.2)*o+.2;s.spawn(t,{k:"pillar",look:"fire",x:t.pos.x+a.x*l,y:t.pos.y,z:t.pos.z+a.z*l,r:2.4,life:.55,mv:"firePillar"}),s.cam.addTrauma(.3)})}ev(t,e,i={}){if(!t.perks||!t.perks.size)return;let s=this.c;if(e==="poundLand"){if(this.has(t,"b_ring")&&(s.spawn(t,{k:"ring",look:"fire",x:i.x,y:i.y,z:i.z,r0:i.R,R:7.5,life:.65,mv:"fireRing"}),s.sfx("fire",1)),this.has(t,"b_earth")){let r=t.dir;s.spawn(t,{k:"line",look:"rock",x:i.x,y:i.y,z:i.z,dx:r.x,dz:r.z,n:9,gap:1.45,dt:.055,r:1.35,mv:"quakeSpike"}),s.cam.addTrauma(.4)}}else if(e==="rageEnd"&&this.has(t,"b_volcano")){for(let r=0;r<5;r++){let a=t.yaw+r/5*Math.PI*2;s.spawn(t,{k:"pillar",look:"fire",x:t.pos.x+Math.sin(a)*2.8,y:t.pos.y,z:t.pos.z+Math.cos(a)*2.8,r:1.9,life:.6,delay:.05+r*.07,mv:"volcano"})}s.cam.addTrauma(.5),s.callout("Volcano!","#ff7a1a")}else e==="quake"&&(s.spawn(t,{k:"ring",look:"rock",x:t.pos.x,y:t.pos.y,z:t.pos.z,r0:.4,R:3.2,life:.22,mv:"quakeStep",hy:1.2}),s.fx.shock(t.pos.x,t.pos.y,t.pos.z,3,!1),s.cam.addTrauma(.3),s.sfx("shock",.6))}blocked(t,e,i){!t.perks||!t.perks.size||this.has(t,"b_counter")&&t.counterCd<=0&&e&&!e.ko&&(t.counterCd=.7,t.counterT=.05,t.counterFoe=e,t.counterMove="counterPunch")}parried(){}land(t,e){this.has(t,"b_quake")&&-e>9&&t.quakeCd<=0&&(t.quakeCd=.6,this.ev(t,"quake"))}impact(t){let e=this.c,i=t.boomBy;t.boomT=0,e.fx.ring(t.pos.x,t.pos.y+.8,t.pos.z,2.6,zt.fire),e.fx.ring(t.pos.x,t.pos.y+.8,t.pos.z,1.6,zt.ink),e.fx.puff(t.pos.x,t.pos.y+.4,t.pos.z,1.3,6,zt.fire,.7),e.sfx("boom",1),e.cam.addTrauma(.45),e.hurt(t,6),i&&!i.puppetMode?e.spawn(i,{k:"ring",look:"fire",x:t.pos.x,y:t.pos.y,z:t.pos.z,r0:.3,R:3,life:.25,mv:"boomBlast"}):e.boomRemote?.(t)}bowl(t){let e=this.c,i=t.bowlBy;if(i){t.bowled=t.bowled||new Set;for(let s of e.foes(i))s===t||t.bowled.has(s)||!s.hittable()||Math.hypot(s.pos.x-t.pos.x,s.pos.z-t.pos.z)<1.3*Math.max(1,s.scale)&&Math.abs(s.pos.y-t.pos.y)<1.6&&(t.bowled.add(s),e.hit(i,s,"bowlHit",s.pos.x,s.pos.y+1,s.pos.z,{src:"perk"}))}}update(t,e){t.bowlT>0&&t.state==="launched"&&this.bowl(t)}phoenix(t){let e=this.c;e.spawn(t,{k:"ring",look:"fire",x:t.pos.x,y:t.pos.y,z:t.pos.z,r0:.3,R:5.5,life:.4,mv:"phoenixNova"});for(let i=0;i<3;i++)e.fx.puff(t.pos.x,t.pos.y+.6+i*.5,t.pos.z,1.6,5,i%2?zt.fire2:zt.fire,1);e.fx.ring(t.pos.x,t.pos.y+1.2,t.pos.z,3.2,zt.fire),e.cam.addTrauma(.7),e.cam.fovKick=-8,e.sfx("fire",1),e.sfx("ult",1),e.callout("Phoenix!","#ff7a1a",!0)}};var mt=n=>document.getElementById(n),Sf=3103704,Tf=13777455,Sn=1382175,Ut={cam:"normal",shake:"on",opp:"fight",diff:"normal",sound:"on",quality:"high",cls:"brawler",foeCls:"random",wpn:{},match:"off"};try{let n=JSON.parse(localStorage.getItem("sf-settings")||"{}");delete n.dummy,Object.assign(Ut,n)}catch{}(!Ut.wpn||typeof Ut.wpn!="object")&&(Ut.wpn={});var Hf=()=>{try{localStorage.setItem("sf-settings",JSON.stringify(Ut))}catch{}},nr=(n=Gf())=>Ut.wpn[n],ea=()=>Ii(Gf(),nr()),li=null,Gf=()=>li?li.cls:Ut.cls,Th=n=>n[Math.random()*n.length|0],Mi=new ph;function Rh(n=Gf()){let t=Mi.entry(n);if(li&&n===li.cls){let e=Ii(n,nr(n)),i=t.eq,s=es(li.node),r=Bi(n,e,{level:Mi.level(n),nodes:t.nodes,eq:i});return s&&s.node.uses&&!r.abilities.includes(s.node.uses)&&r.avail.includes(s.node.uses)&&(i=[r.abilities[0]===s.node.uses?r.abilities[1]:r.abilities[0],s.node.uses]),Bi(n,e,{level:Mi.level(n),nodes:t.nodes,eq:i,extra:li.node})}return Bi(n,Ii(n,nr(n)),{level:Mi.level(n),nodes:t.nodes,eq:t.eq,fair:tt.on&&tt.fair})}function HS(n){if(Ut.match!=="on")return Bi(n.id,n,{level:1});let t=Mi.level(Ut.cls),e=Uc(n.id,t),s=Bi(n.id,n,{level:t,nodes:e}).avail.slice(),r=Th(s),a=Th(s.filter(o=>o!==r));return Bi(n.id,n,{level:t,nodes:e,eq:Math.random()<.6?[r,a]:null})}var It=null,tt={on:!1,host:!1,practice:!0,fair:!1,seq:0,sendAcc:0,hitId:0,pending:new Map},Ah=new dh;var _o=()=>wt&&wt.on||(tt.on?!tt.practice:Ut.opp==="fight"&&!li),GS=mt("game"),Vf=new Ec({canvas:GS,antialias:!0,powerPreference:"high-performance"}),Si=new _a,xg=15196627;Si.background=new Xt(xg);Si.fog=new ya(xg,38,85);Si.add(new ka(16777215,14208955,1.9));var yg=new Ia(16777215,1.4);yg.position.set(6,14,8);Si.add(yg);var jr=new Ri(60,1,.1,200),Gi=new kc;r0(Si,Gi);var he=new Vc(Si,Gi),ee=new Wc,V=new $s(Si,{color:Sf,accent:Sn,cls:ea()});V.local=!0;var St=new $s(Si,{color:Tf,accent:Sn,cls:Ii("brawler")});V.onGhost=St.onGhost=n=>he.ghost(n);V.trail=new Js(Si);St.trail=new Js(Si);var sr=new Ic(Si,Gi),Wf=n=>wt&&wt.on?n===V?wt.alive():[V]:n===V?[St]:[V],qr=[],_g=(n,t)=>qr.push({t:n,fn:t}),vo=new yh(Si,Gi,{hit:(n,t,e,i,s,r,a)=>$e[e]&&Lt.onHit(n,t,$e[e],i,s,r,a),status:(n,t,e)=>VS(n,t,e),foes:Wf,dodge:(n,t)=>Lt.onDodge(n,t),fx:he,sfx:(n,t)=>ee.play(n,t)}),Ch=new _h(Si),hn=new vh({get game(){return Lt},spawn:(n,t)=>Xf(n,t),hit:(n,t,e,i,s,r,a)=>$e[e]&&Lt.onHit(n,t,$e[e],i,s,r,a),foes:Wf,later:_g,fx:he,clones:Ch,get cam(){return ne},sfx:(n,t)=>ee.play(n,t),callout:(n,t,e)=>De(n,t,e),colorOf:n=>di(n),hurt:(n,t)=>If(n,t),boomRemote:n=>{tt.on&&n===V&&It.send({t:"fx",k:"boom",p:[n.pos.x,n.pos.y,n.pos.z]})}}),vg=["k","look","x","y","z","dx","dz","vy","sp","range","r","r0","R","n","gap","dt","life","delay","tick","pierce","ret","mv","hy","x2","z2"];function Xf(n,t){let e=vo.spawn(n,t,!n.puppetMode);if(tt.on&&It&&n===V){let i={};for(let s of vg)t[s]!==void 0&&(i[s]=typeof t[s]=="number"?Math.round(t[s]*1e3)/1e3:t[s]);t.on&&(i.on=t.on===St?"you":"me"),It.send({t:"fx",k:"hz",s:i})}return e}function VS(n,t,e){if(t.puppetMode){tt.on&&It&&n===V&&It.send({t:"st",ex:bg(e)});return}t.applyStatus(e,n,!(tt.on&&tt.practice))}function bg(n){let t={};if(!n)return t;for(let e of["burn","stun","mark","blind","boom","bowl","kbMul","ln"])n[e]&&(t[e]=+n[e]||0);return Array.isArray(n.kb)&&(t.kb=[+n.kb[0]||0,+n.kb[1]||0]),t}function og(n){if(!n||typeof n!="object")return{};let t=(i,s)=>Math.max(0,Math.min(s,+i||0)),e={burn:t(n.burn,4),stun:t(n.stun,2),mark:t(n.mark,10),blind:t(n.blind,4),boom:n.boom?1:0,bowl:n.bowl?1:0,ln:n.ln?1:0};return n.kbMul&&(e.kbMul=Math.max(.5,Math.min(2,+n.kbMul||1))),Array.isArray(n.kb)&&(e.kb=[Math.max(-25,Math.min(25,+n.kb[0]||0)),Math.max(-25,Math.min(25,+n.kb[1]||0))]),e}function kh(){vo.clear(),Ch.clear(),qr.length=0}var ne=new Fc(jr,Gi),Le=new Gc(mt("stick"),mt("knob")),Kr=new Gr(St,V),bo=new Yc;Le.stickZone=(n,t)=>bo.inStickZone(n,t);Le.onStickRest=()=>bo.restStick();var $r={c:"brawler",w:null},wt=new gh({scene:Si,world:Gi,fx:he,sfx:ee,player:V,callout:(n,t,e)=>De(n,t,e),mult:()=>Mg(),diff:()=>Ut.diff,onClear:n=>a1(n),onOver:()=>o1()}),Je=null,Ef=0,wf={pos:new L,vel:new L,state:"move",grounded:!0,chest(n){return n.copy(this.pos)}},Mg=()=>ze.t>0?1+Math.min(2,ze.hits*.1):1,ns=n=>Math.hypot(n.pos.x-V.pos.x,n.pos.z-V.pos.z);function WS(n){Ef-=n;let t=wt.alive();if(!t.length){Je=null;return}if(Je&&t.includes(Je)){if(Ef>0)return;let a=ns(Je),o=t.reduce((l,c)=>ns(c)<ns(l)?c:l);if(a<14&&!(ns(o)<3&&a>7))return}let e=Math.sin(ne.yaw),i=Math.cos(ne.yaw),s=null,r=1/0;for(let a of t){let o=ns(a)||.01,l=((a.pos.x-V.pos.x)*e+(a.pos.z-V.pos.z)*i)/o,c=o*(l>.3?1:1.6);c<r&&(r=c,s=a)}Je=s}function Sg(){let n=wt.alive().sort((t,e)=>ns(t)-ns(e));n.length&&(Je=n[(n.indexOf(Je)+1)%n.length],Ef=3,ee.play("climb"))}function Tg(n){V.setColor(n?Tf:Sf),St.setColor(n?Sf:Tf);for(let t of[V,St]){let e=he.ghostSets.get(t);if(e)for(let i of e.list)i.mat.color.copy(t.mat.color)}document.body.classList.toggle("guest",n)}var Es=mt("combo"),XS=mt("hits"),YS=mt("dmg"),er=mt("callout"),qS=mt("hint"),$S=mt("bJump"),ZS=mt("bDash"),JS=mt("mode"),Eg=mt("nameF"),jS=mt("nameP"),po=mt("xpToast"),Rs={p:{fill:mt("hpP"),trail:mt("hpPt"),wins:mt("winsP"),last:-1},f:{fill:mt("hpF"),trail:mt("hpFt"),wins:mt("winsF"),last:-1}},ze={hits:0,dmg:0,t:0},wg=[0,1,2].map(n=>({btn:mt(["bS1","bS2","bUlt"][n]),bar:document.querySelectorAll("#skillbar .sk")[n],k:-1,ready:null}));function Lh(){V.abil.forEach((n,t)=>{let e=wg[t];e.btn.querySelector(".lbl").textContent=n.label,e.bar.querySelector(".lbl").textContent=n.label,e.btn.setAttribute("aria-label",n.name),e.k=-1})}function KS(){for(let n=0;n<3;n++){let t=wg[n],e=Math.round(V.skillLeft(n)*50)/50;if(e!==t.k){t.k=e,t.btn.style.setProperty("--k",e),t.bar.style.setProperty("--k",e);let i=e<=0;i!==t.ready&&(t.ready=i,t.btn.classList.toggle("ready",i),t.bar.classList.toggle("ready",i))}}}var Ht={over:!1,t:0,n:1,winsP:0,winsF:0};function Yf(){XS.textContent=ze.hits,YS.textContent=`${Math.round(ze.dmg)} damage`,Es.classList.add("show"),Es.classList.remove("pop"),Es.offsetWidth,Es.classList.add("pop")}var Rf=0,bf=-9,mo=null;function De(n,t="#d23a2f",e=!1){let i=performance.now()/1e3;if(e&&i-bf<.9){mo={text:n,color:t,at:bf+.9};return}e&&(bf=i),er.textContent=n,er.style.color=t,er.classList.toggle("big",e),er.classList.remove("pop"),er.offsetWidth,er.classList.add("pop"),Rf=e?1.6:1.1}var di=n=>`#${n.mat.color.getHexString()}`;function lg(n,t){let e=Math.max(0,t.hp/t.maxHp);Math.abs(e-n.last)<.001||(n.last=e,n.fill.style.transform=`scaleX(${e})`,n.trail.style.transform=`scaleX(${e})`)}function zn(){Rs.p.wins.textContent="\u25CF".repeat(Ht.winsP),Rs.f.wins.textContent="\u25CF".repeat(Ht.winsF)}function As(){JS.textContent=(tt.practice?"Practice: no damage":`Round ${Ht.n}`)+(tt.fair?" \xB7 fair fight":""),qf(),document.body.classList.toggle("online",tt.on),document.body.classList.toggle("fight",_o()||tt.on),mt("soloSet").hidden=tt.on||wt.on,document.body.classList.toggle("waves",wt.on),mt("quitRun").hidden=!wt.on,mt("onlineSet").hidden=!tt.on,mt("leave").hidden=!tt.on,mt("reset").hidden=tt.on,mt("hostOnly").hidden=!tt.on||tt.host;for(let n of document.querySelectorAll("[data-match]"))n.setAttribute("aria-pressed",String(n.dataset.match==="practice"===tt.practice)),n.disabled=!tt.host;for(let n of document.querySelectorAll("[data-fair]"))n.setAttribute("aria-pressed",String(n.dataset.fair==="on"===tt.fair)),n.disabled=!tt.host}function qf(){jS.textContent=`You \xB7 Lv ${V.level}`,Eg.textContent=`${tt.on?"Friend":"Red"} \xB7 Lv ${St.level}`}var Af=0;function QS(n){po.textContent=n,po.classList.remove("show"),po.offsetWidth,po.classList.add("show"),Af=2.4}var Cf=0,Rg="";function Ag(n,t=""){if(n<=0)return;let e=Mi.addXP(Ut.cls,n);QS(`+${n} XP${t?` \xB7 ${t}`:""}`),e.gained&&(Rg=`Level up! ${ea().name} ${e.after}`,Cf=1.4),Dh()}var go={dmg:0};function t1(n){if(!(tt.on?!tt.practice:Ut.opp==="fight"&&!li))return;let e=tt.on?1:{easy:.75,normal:1,hard:1.5}[Ut.diff]||1;Ag(Math.round((25+(n?35:0)+go.dmg*.4)*e),n?"round won":"round")}function rr(){if(V.setClass(ea(),Rh()),Lh(),tt.on)St.setClass(Ii($r.c,$r.w),Zg());else{let n=li?"brawler":Ut.foeCls==="random"?Th(Pi):Ut.foeCls,t=vs(n),e=Ii(n,t.length?Th(t):null);St.setClass(e,li?Bi(e.id,e,{level:1}):HS(e))}if(go.dmg=0,tt.on){let n=tt.host?4:-4;V.reset(0,n,tt.host?Math.PI:0),St.reset(0,-n,tt.host?0:Math.PI),Ah.clear()}else V.reset(0,7,Math.PI),St.reset(0,1,0);Kr.reset(),Kr.D=Ms[Ut.diff]||Ms.normal,sr.clear(),kh(),ne.snap(V,St),he.clearMarks(),ze.hits=0,ze.t=0,Es.classList.remove("show"),Ht.over=!1,Rs.p.last=Rs.f.last=-1}function Tn(){rr(),As(),tt.on&&tt.practice?De("Practice: no damage","#15171f",!0):_o()&&De(`Round ${Ht.n}: fight!`,"#15171f",!0)}function kf(n,t,e,i,s,r,a,o){if(Lt.hitstop=t.hs??(t.launch?.12:.065),ne.addTrauma(t.shake*(o?1:1.2)),he.ring(e,i,s,t.launch?1.6:1),he.splash(e,i,s,r,a,Sn,t.launch?12:5,t.launch?1.3:.9),ee.play("hit",t.launch?1:.55),t.launch&&!n.ko&&(!wt.on||o)){Qr(t.slam?.12:.28,.25),ne.fovKick=-6;let l=Math.random()<.5?-1:1;t.slam?ne.cinematic({dur:.8,yaw:l*.45,pitch:.35,dist:1.2,focus:n}):ne.cinematic({dur:1.05,yaw:l*1.1,pitch:.05,dist:2.4,focus:n})}}function Lf(n,t,e){Lt.hitstop=.045,ne.addTrauma(.12),he.ring(n,t,e,.8,9080732),ee.play("block")}function Pf(n,t,e,i){Lt.hitstop=.12,Qr(.3,.3),ne.addTrauma(.35),ne.fovKick=-4,he.ring(t,e,i,1.9,16777215),he.ring(t,e,i,1.2,Sn),ee.play("parry"),De("Parry!",di(n))}function Cg(n,t){let e=n.pos.x-t[0]*n.r,i=n.pos.y+1.1,s=n.pos.z-t[1]*n.r;Lt.hitstop=.09,ne.addTrauma(.55),ne.cinematic({dur:.7,dist:-1.2,focus:n}),he.ring(e,i,s,2),he.decal(e-t[0]*.38,i,s-t[1]*.38,t[0],0,t[1],.9,Sn),he.splash(e,i,s,t[0],t[1],Sn,14,1.2),ee.play("splat"),n===St&&(ze.dmg+=4,ze.t=1.4,Yf()),De("Wall splat!",di(n===V?St:V))}function kg(n){Lt.hitstop=.06,ne.addTrauma(.45),he.decal(n.pos.x,n.pos.y,n.pos.z,0,1,0,1.1,Sn),he.splash(n.pos.x,n.pos.y+.2,n.pos.z,0,0,Sn,12,1),ee.play("bounce"),n===St&&(ze.dmg+=3,ze.t=1.4,Yf()),De("Ground bounce!",di(n===V?St:V))}function Lg(n){let t=n.pos.y+1*n.scale;he.puff(n.pos.x,t,n.pos.z,1.4*n.scale,8,Sn,.9),he.ring(n.pos.x,t,n.pos.z,2.2*n.scale,16777215),he.ring(n.pos.x,t,n.pos.z,1.4*n.scale,Sn),ne.addTrauma(n===V?.3:.2),ee.play("break"),De("Break!",di(n))}function Pg(n){he.ring(n.pos.x,n.pos.y+1,n.pos.z,1.2,n.mat.color.getHex()),ee.play("jump2"),De("Recover!",di(n))}function cg(n){ze.t<=0&&(ze.hits=0,ze.dmg=0),ze.hits++,ze.dmg+=n,ze.t=1.4,Yf()}function If(n,t){tt.on&&tt.practice||n.puppetMode||n.ko||(n.lose(t,_o()),n.risen&&(n.risen=!1,hn.phoenix(n)),n.ko&&Eh(n))}var Lt={paused:!0,paint:Sn,hitstop:0,slowT:0,slowScale:.25,timeScale:1,sfx:(n,t)=>ee.play(n,t),onHit(n,t,e,i,s,r,a){let o=t.pos.x-n.pos.x,l=t.pos.z-n.pos.z,c=Math.hypot(o,l);c<.01?(o=Math.sin(n.yaw),l=Math.cos(n.yaw)):(o/=c,l/=c);let h={...hn.extras(n,t,e),...a||{}},u=e.dmg*Math.max(.4,1-.07*t.comboHits)*n.dmgOut(t,e)*(h.mul||1)+(h.src?0:n.spendStored());if(tt.on){let f=Math.sin(t.yaw)*-o+Math.cos(t.yaw)*-l>.15,y=(t.state==="guard"||t.state==="blockstun")&&f&&!e.guardBreak&&!e.unblockable?"block":"hit",m=++tt.hitId;return tt.pending.set(m,{dx:o,dz:l,x:i,y:s,z:r,guess:y}),It.send({t:"hit",id:m,mv:e.name,dx:o,dz:l,dmg:u,x:i,y:s,z:r,ex:bg(h)}),n.gainUlt(y==="block"?u*.3:u),y==="block"?Lf(i,s,r):(cg(u),go.dmg+=u,kf(t,e,i,s,r,o,l,!0),hn.landed(n,t,e,h,i,s,r)),y}let d=t.receive(e,o,l,u,_o(),h);if(t.risen&&(t.risen=!1,hn.phoenix(t)),d==="parry")return n.stagger(-o,-l),Pf(t,i,s,r),t.mods.counter&&(t.counterT=.12,t.counterFoe=n),hn.parried(t,n),d;if(d==="block")return n.gainUlt(u*.3),Lf(i,s,r),hn.blocked(t,n,u),d;if(n.gainUlt(u),t.applyStatus(h,n,!0),n===V&&(cg(u),go.dmg+=u),wt.on&&n===V){wt.addHit(u);let f=wt.run.mods.leech;f&&(V.hp=Math.min(V.maxHp,V.hp+u*f))}return kf(t,e,i,s,r,o,l,n===V),t.brokeGuard&&De("Guard break!",di(n)),hn.landed(n,t,e,h,i,s,r),t.ko&&Eh(t),d},callout(n,t,e){De(n,typeof t=="string"?t:di(t),e)},get cam(){return ne},onDodge(n){if(tt.on){ee.play("dodge"),It.send({t:"fx",k:"dodge"});return}n===V&&(Qr(.45,.3),ne.fovKick=5,De("Dodge!",di(V))),ee.play("dodge")},onChase(n){ee.play("chase"),n===V&&(ne.fovKick=9),tt.on&&n===V&&It.send({t:"fx",k:"chase"})},onBreak(n){Lg(n),tt.on&&n===V&&It.send({t:"fx",k:"break"})},onTech(n){Pg(n),tt.on&&n===V&&It.send({t:"fx",k:"tech"})},onWallSplat(n,t){Cg(n,t),tt.on&&n===V&&It.send({t:"fx",k:"splat",n:t}),If(n,n.bowlT>0?12:4)},onBounce(n){kg(n),tt.on&&n===V&&It.send({t:"fx",k:"bounce"}),If(n,3)},onKnockdown(n,t){ne.addTrauma(Math.min(.3,t*.015)),ee.play("thud",Math.min(1,t/15)),tt.on&&n===V&&It.send({t:"fx",k:"down",v:t})},onUlt(n,t){Ig(n,t),tt.on&&n===V&&It.send({t:"fx",k:"ult",id:t.id})},shoot(n,t,e,i,s,r,a){let o=n===V?St:V;sr.spawn(n,o,t,e,i,s,r,a,!tt.on||n===V),ee.play("kunai"),tt.on&&n===V&&It.send({t:"fx",k:"kunai",p:[t,e,i],v:[s,r,a]})},shock(n,t,e,i,s,r){Dg(t,e,i,s,r),tt.on&&n===V&&It.send({t:"fx",k:"shock",p:[t,e,i],r:s,big:!!r})},smoke(n){Ng(n),tt.on&&n===V&&It.send({t:"fx",k:"smoke"})},cry(n){Ug(n),tt.on&&n===V&&It.send({t:"fx",k:"cry"})},blink(n,t){he.ghost(n),Og(t,n.pos),tt.on&&n===V&&It.send({t:"fx",k:"blink",p:[t.x,t.y,t.z]})},grab(n,t){let e=n.dir,i=n.pos.x+e.x*.45,s=n.pos.y+1.75,r=n.pos.z+e.z*.45;return ee.play("grab"),tt.on?n!==V?!1:(It.send({t:"grab",p:[i,s,r],y:n.yaw}),!0):(t.grabbedAt(i,s,r,n.yaw),!0)}};Lt.perks=hn;var hg=0;St.onRemoteHold=(n,t,e,i)=>{let s=performance.now();!tt.on||!It||s-hg<50||(hg=s,It.send({t:"hold",p:[n,t,e],y:i}))};function Ig(n,t){De(`${t.name}!`,di(n),!0),ee.play("ult"),ne.cinematic({dur:1.3,yaw:(Math.random()<.5?-1:1)*.9,pitch:.15,dist:1.4,focus:n}),ne.fovKick=-8,ne.addTrauma(.25),he.ring(n.pos.x,n.pos.y+1.1,n.pos.z,2.2,n.mat.color.getHex()),Qr(.3,.35)}function Dg(n,t,e,i,s){he.shock(n,t,e,i,s),he.ring(n,t+.6,e,s?3:1.8),ne.addTrauma(s?.75:.4),ee.play("shock")}function Ng(n){he.puff(n.pos.x,n.pos.y+.3,n.pos.z,1.6,9),he.ring(n.pos.x,n.pos.y+1,n.pos.z,1.4,3816774),ee.play("blink")}function Ug(n){he.ring(n.pos.x,n.pos.y+1.2,n.pos.z,2.4,15906565),he.shock(n.pos.x,n.pos.y,n.pos.z,3,!1),ne.addTrauma(.25),ee.play("ult"),De("War Cry!",di(n))}function Og(n,t){he.ring(n.x,n.y+1,n.z,1.3),he.ring(t.x,t.y+1,t.z,1.3),ee.play("blink")}function Qr(n,t){tt.on||(Lt.slowT=Math.max(Lt.slowT,n),Lt.slowScale=t)}function Eh(n){if(wt.on){wt.ko(n)?(Qr(.9,.2),Lt.hitstop=.15,ne.addTrauma(.7),ne.cinematic({dur:2.2,yaw:1.2,pitch:.1,dist:2.5,focus:V}),ee.play("ko"),De("K.O.!","#d23a2f",!0)):n!==V&&ee.play("thud",1);return}Ht.over||(Ht.over=!0,Ht.t=3.2,n===St?Ht.winsP++:Ht.winsF++,zn(),Qr(.9,.2),Lt.hitstop=.15,ne.addTrauma(.7),ne.cinematic({dur:2.2,yaw:(Math.random()<.5?-1:1)*1.3,pitch:.1,dist:2.5,focus:n}),ee.play("ko"),De(n===St?"K.O.! You win":"K.O.!",di(n===St?V:St),!0),tt.on&&n===V&&It.send({t:"ko"}),t1(n!==V))}function e1(n){if(!(!n||typeof n!="object"))switch(n.t){case"cls":pg(n.c,n.w,n.lv,n.nd,n.eq);break;case"grab":{let t=Array.isArray(n.p)?n.p.map(e=>+e||0):null;t&&V.hittable()&&V.iframes<=0&&!Ht.over&&V.grabbedAt(t[0],t[1],t[2],+n.y||0,.9);break}case"hello":typeof n.c=="string"&&He[n.c]&&pg(n.c,n.w,n.lv,n.nd,n.eq),tt.host&&(It.send({t:"round",n:Ht.n,practice:tt.practice,fair:tt.fair,wins:[0,0]}),Tn());break;case"round":if(!tt.host){tt.practice=!!n.practice,tt.fair=!!n.fair,Ht.n=n.n|0||1;let t=Array.isArray(n.wins)?n.wins:[0,0];Ht.winsP=t[1]|0,Ht.winsF=t[0]|0,zn(),Tn()}break;case"hit":{let t=$e[n.mv];if(!t)break;let e=u=>Number.isFinite(+u)?+u:0,i=e(n.dx),s=e(n.dz),r=e(n.x),a=e(n.y),o=e(n.z),l=Math.hypot(i,s)||1,c="miss";if((!t.grab||V.state==="grabbed")&&(V.hittable()||V.state==="grabbed")&&!Ht.over){let u=tt.practice?0:Math.min(40,Math.max(0,e(n.dmg))),d=og(n.ex);c=V.receive(t,i/l,s/l,u,!tt.practice,d),V.risen&&(V.risen=!1,hn.phoenix(V)),c==="parry"?(Pf(V,r,a,o),V.mods.counter&&(V.counterT=.12,V.counterFoe=St),hn.parried(V,St)):c==="block"?(Lf(r,a,o),hn.blocked(V,St,u)):(V.applyStatus(d,St,!tt.practice),kf(V,t,r,a,o,i/l,s/l,!1),V.brokeGuard&&(De("Guard break!",di(St)),It.send({t:"fx",k:"gbreak"})),V.ko&&Eh(V))}It.send({t:"hitres",id:n.id,res:c});break}case"hold":{let t=Array.isArray(n.p)?n.p.map(e=>+e||0):null;t&&V.state==="grabbed"&&V.grab&&(V.grab.x=t[0],V.grab.y=t[1],V.grab.z=t[2],V.grab.t=Math.max(V.grab.t,.35),V.yaw=(+n.y||0)+Math.PI/2);break}case"st":V.applyStatus(og(n.ex),St,!tt.practice);break;case"hitres":{let t=tt.pending.get(n.id);tt.pending.delete(n.id),t&&n.res==="parry"&&(V.stagger(-t.dx,-t.dz),Pf(St,t.x,t.y,t.z));break}case"fx":if(n.k==="splat"&&Array.isArray(n.n))Cg(St,[+n.n[0]||0,+n.n[1]||0]);else if(n.k==="bounce")kg(St);else if(n.k==="tech")Pg(St);else if(n.k==="break")Lg(St),V.state==="skill"&&V.skill&&(V.skill.broken=!0);else if(n.k==="chase")ee.play("chase");else if(n.k==="down")ee.play("thud",Math.min(1,(+n.v||5)/15)),ne.addTrauma(.1);else if(n.k==="dodge")ee.play("dodge"),De("Dodge!",di(V));else if(n.k==="ult"&&Fi[n.id])Ig(St,Fi[n.id]);else if(n.k==="kunai"&&Array.isArray(n.p)&&Array.isArray(n.v)){let[t,e,i]=n.p.map(o=>+o||0),[s,r,a]=n.v.map(o=>+o||0);sr.spawn(St,V,t,e,i,s,r,a,!1),ee.play("kunai")}else if(n.k==="shock"&&Array.isArray(n.p)){let[t,e,i]=n.p.map(s=>+s||0);Dg(t,e,i,Math.min(6,+n.r||2),!!n.big)}else if(n.k==="blink"&&Array.isArray(n.p)){let[t,e,i]=n.p.map(s=>+s||0);Og({x:t,y:e,z:i},St.pos)}else if(n.k==="gbreak")De("Guard break!",di(V));else if(n.k==="smoke")Ng(St);else if(n.k==="hz"&&n.s&&typeof n.s=="object"&&typeof n.s.k=="string"){let t={};for(let e of vg){let i=n.s[e];typeof i=="number"&&Number.isFinite(i)?t[e]=Math.max(-60,Math.min(60,i)):(typeof i=="string"&&i.length<24||typeof i=="boolean")&&(t[e]=i)}n.s.on==="you"?t.on=V:n.s.on==="me"&&(t.on=St),vo.spawn(St,t,!1)}else if(n.k==="boom"&&Array.isArray(n.p)){let[t,e,i]=n.p.map(s=>+s||0);Xf(V,{k:"ring",look:"fire",x:t,y:e,z:i,r0:.3,R:3,life:.25,mv:"boomBlast"}),he.puff(t,e+.4,i,1.3,6,zt.fire,.7),ee.play("boom",1)}else n.k==="cry"&&Ug(St);break;case"ko":St.ko=!0,Eh(St);break;case"bye":Ih("Your friend left the match.");break;default:break}}function i1(n){!tt.on||!tt.host||tt.practice===n||(tt.practice=n,Ht.n=1,Ht.winsP=Ht.winsF=0,zn(),It.send({t:"round",n:1,practice:n,fair:tt.fair,wins:[0,0]}),Tn())}function n1(n){!tt.on||!tt.host||tt.fair===n||(tt.fair=n,Ht.n=1,Ht.winsP=Ht.winsF=0,zn(),It.send({t:"round",n:1,practice:tt.practice,fair:n,wins:[0,0]}),Tn())}var Mn={tx:0,tz:0,has:!1,wait:1};function s1(n){if(St.state!=="move")return{mx:0,mz:0};if(Mn.wait-=n,!Mn.has){if(Mn.wait>0)return{mx:0,mz:0};Mn.tx=(Math.random()-.5)*28,Mn.tz=(Math.random()-.5)*28,Mn.has=!0}let t=Mn.tx-St.pos.x,e=Mn.tz-St.pos.z,i=Math.hypot(t,e);return i<.8||Mn.wait<-6?(Mn.has=!1,Mn.wait=.8+Math.random()*1.6,{mx:0,mz:0}):{mx:t/i*.55,mz:e/i*.55,jump:Math.random()<n*.35,jumpHeld:!0}}function r1(n){return li?{}:Ut.opp==="fight"?Ht.over?{}:Kr.update(n):Ut.opp==="wander"?s1(n):{}}function bh(n,t,e){if(n.state==="down"||t.state==="down"||n.state==="chase"||t.state==="chase"||Math.abs(n.pos.y-t.pos.y)>1.7)return;let i=n.pos.x-t.pos.x,s=n.pos.z-t.pos.z,r=Math.hypot(i,s),a=.78;if(r>=a)return;r<1e-4?(i=-Math.sin(n.yaw),s=-Math.cos(n.yaw)):(i/=r,s/=r);let o=a-r,l=e?1:t.state==="launched"?.2:n.state==="launched"?.8:.5;n.pos.x+=i*o*l,n.pos.z+=s*o*l,Gi.resolveXZ(n.pos,n.r,n.h),!e&&(t.pos.x-=i*o*(1-l),t.pos.z-=s*o*(1-l),Gi.resolveXZ(t.pos,t.r,t.h))}function zg(){Vf.setPixelRatio(Math.min(devicePixelRatio,Ut.quality==="high"?2:1))}function Fg(){let n=innerWidth,t=innerHeight;Vf.setSize(n,t,!1),jr.aspect=n/t,ne.setAspect(n/t),jr.updateProjectionMatrix()}addEventListener("resize",Fg);zg();Fg();var Df=Ut.opp,Nf=Ut.diff,ug=Ut.foeCls,dg=Ut.match;function Bg(){ne.preset=Bc[Ut.cam]||Bc.normal,ne.shakeOn=Ut.shake==="on",ee.on=Ut.sound==="on",Kr.D=Ms[Ut.diff]||Ms.normal,zg();for(let n of document.querySelectorAll("[data-set]"))n.setAttribute("aria-pressed",String(Ut[n.dataset.set]===n.dataset.val));As()}var en=mt("start"),ui=mt("menu"),$f=mt("go"),Mo=mt("net"),Uf=matchMedia("(pointer: coarse)").matches?"touch":"keys";function Hg(n){document.body.classList.toggle("touch",n==="touch")}Le.onDevice=n=>{n!==Uf&&(Uf=n,Hg(n))};Hg(Uf);function Gg(){tt.on||(Lt.paused=!0),Le.enabled=!1,Le.releaseAll(),ui.hidden=!1}function Zf(){ui.hidden=!0,Lt.paused=!1,Le.enabled=!0,!tt.on&&(Ut.opp!==Df||Ut.diff!==Nf||Ut.foeCls!==ug||Ut.match!==dg)&&(Df=Ut.opp,Nf=Ut.diff,ug=Ut.foeCls,dg=Ut.match,Ht.winsP=Ht.winsF=0,Ht.n=1,zn(),Tn())}$f.addEventListener("click",()=>{ee.unlock(),en.hidden=!0,To(),Lt.paused=!1,Le.enabled=!0,Tn()});mt("wavesBtn").addEventListener("click",()=>{ee.unlock(),en.hidden=!0,Ph()});var xo=mt("pick"),So=mt("over");function Vg(){let n=Rh(),t=wt.run.mods,e={...n.mods};e.dmg+=t.dmg,e.hp+=t.hp,e.def=Math.min(.5,e.def+t.def),e.spd+=t.spd,e.cdr=Math.min(.6,e.cdr+t.cdr),e.ult+=t.ult,e.airDash+=t.airDash,V.setClass(ea(),{...n,mods:e}),Lh()}function Ph(){St.setVisible(!1),Kr.reset(),sr.clear(),he.clearMarks(),kh(),Ht.over=!1,wt.start(),V.foesNear=()=>wt.alive(),V.maxHp=0,Vg(),V.reset(0,0,Math.PI),Je=null,ne.snap(V,wf),go.dmg=0,ze.hits=0,ze.t=0,Es.classList.remove("show"),Rs.p.last=Rs.f.last=-1,xo.hidden=!0,So.hidden=!0,Lt.paused=!1,Lt.slowT=0,Le.enabled=!0,As()}function To(){wt.on&&(wt.stop(),kh(),V.foesNear=null,Je=null,St.setVisible(!0),xo.hidden=!0,So.hidden=!0,As())}function a1(n){Lt.paused=!0,Le.enabled=!1,Le.releaseAll(),mt("pickTitle").textContent=`Wave ${n} clear!`,mt("pickList").innerHTML=wt.choices().map(t=>`<button class="pickBtn" data-pick="${t.id}"><strong>${t.name}</strong><span>${t.desc}</span>${wt.run.picks[t.id]?`<small>Have \xD7${wt.run.picks[t.id]}</small>`:""}</button>`).join(""),mt("pickStats").textContent=`Score ${wt.run.score.toLocaleString()} \xB7 ${wt.run.kills} knocked out \xB7 health ${Math.round(V.hp)}/${V.maxHp}`,xo.hidden=!1}xo.addEventListener("click",n=>{let t=n.target.closest("[data-pick]");if(!t||!wt.on||wt.state!=="pick")return;wt.pick(t.dataset.pick);let e=wt.run.mods.heal;wt.run.mods.heal=0,Vg(),e&&(V.hp=Math.min(V.maxHp,V.hp+V.maxHp*e)),xo.hidden=!0,Lt.paused=!1,Le.enabled=!0,wt.next()});function Wg(){let n=wt.run,t=Ut.cls,e=n.xp;n.xp=0;let i=Mi.entry(t).best||0,s=Mi.setBest(t,n.score);return e>0&&Ag(e,`${wt.wave-(wt.state==="over"||wt.state==="done"?1:0)} waves`),{xp:e,best:Math.max(i,n.score),isBest:s}}function o1(){Lt.paused=!0,Le.enabled=!1,Le.releaseAll();let n=wt.run,t=Wg();mt("ovWave").textContent=wt.wave,mt("ovScore").textContent=n.score.toLocaleString(),mt("ovXp").textContent=`+${t.xp}`,mt("ovXpCls").textContent=`XP for ${ea().name}`,mt("ovBest").textContent=t.isBest&&n.score>0?"New best score for this class!":`Best: ${t.best.toLocaleString()}`,So.hidden=!1}mt("ovAgain").addEventListener("click",()=>{So.hidden=!0,Ph()});mt("ovMenu").addEventListener("click",()=>{So.hidden=!0,To(),V.reset(0,7,Math.PI),en.hidden=!1});mt("quitRun").addEventListener("click",()=>{ui.hidden=!0,wt.on&&(wt.run.xp+=Math.round(wt.run.dmg*.2),Wg()),To(),Lt.paused=!0,Le.enabled=!1,Tn(),en.hidden=!1});mt("gear").addEventListener("click",()=>{ee.unlock(),Gg()});mt("resume").addEventListener("click",Zf);mt("reset").addEventListener("click",()=>{if(wt.on){ui.hidden=!0,Ph();return}Ht.winsP=Ht.winsF=0,Ht.n=1,zn(),Df=Ut.opp,Nf=Ut.diff,ui.hidden=!0,Lt.paused=!1,Le.enabled=!0,Tn()});mt("leave").addEventListener("click",()=>{ui.hidden=!0,Ih("")});ui.addEventListener("click",n=>{let t=n.target.closest("[data-set]");t&&(Ut[t.dataset.set]=t.dataset.val,Hf(),Bg(),t.dataset.set==="cls"&&Uh(t.dataset.val));let e=n.target.closest("[data-wpn]");e&&jf(e.dataset.wpn,e.dataset.val),n.target.closest("#editLayout")&&(ui.hidden=!0,bo.enter());let i=n.target.closest("[data-match]");i&&!i.disabled&&i1(i.dataset.match==="practice");let s=n.target.closest("[data-fair]");s&&!s.disabled&&n1(s.dataset.fair==="on"),n.target.closest("#menuSkills")&&(ui.hidden=!0,ia="menu",na.open(Ut.cls)),n.target===ui&&Zf()});addEventListener("keydown",n=>{if(n.code==="Escape"||n.code==="KeyP"){if(li&&ui.hidden){Kf();return}if(!en.hidden||!Mo.hidden)return;ui.hidden?Gg():Zf()}});var lA=mt("netMsg"),fg=mt("netErr"),Of=mt("codeBox"),l1=mt("code"),ws=mt("hostBtn"),Zr=mt("joinBtn"),ir=mt("codeIn"),zf=mt("startMsg"),ta=0;function wh(n){fg.textContent=n,fg.hidden=!n}function yo(){wh(""),Of.hidden=!0,ws.hidden=!1,ws.disabled=Zr.disabled=ir.disabled=!1,Zr.textContent="Join",ws.textContent="Host a match"}function Xg(){mt("netBody").hidden=!0,mt("netBlocked").hidden=!1}mt("online").addEventListener("click",()=>{ee.unlock(),zf.hidden=!0,yo(),$0()&&Xg(),en.hidden=!0,Mo.hidden=!1});mt("netBack").addEventListener("click",()=>{It&&!tt.on&&(It.close(),It=null),clearTimeout(ta),Mo.hidden=!0,en.hidden=!1});function Yg(){return It&&It.close(),It=new uh,It.on.msg=e1,It.on.snap=n=>{n&&typeof n=="object"&&Array.isArray(n.p)&&Array.isArray(n.c)&&Ah.push(n)},It.on.ready=n=>c1(n==="host"),It.on.close=n=>Ih(n?"Your friend disconnected.":""),It.on.error=n=>{clearTimeout(ta),yo();let t=n&&n.type;if((t==="network"||t==="server-error"||t==="socket-error"||t==="browser-incompatible")&&!/github\.io$/.test(location.hostname)){Xg();return}wh(Z0(n))},It}ws.addEventListener("click",()=>{yo(),ws.disabled=!0,ws.textContent="Getting a code\u2026";let n=Yg();n.on.code=t=>{l1.textContent=t,Of.hidden=!1,ws.hidden=!0,Of.scrollIntoView({block:"nearest"})},n.host()});ir.addEventListener("input",()=>{ir.value=fh(ir.value)});ir.addEventListener("keydown",n=>{n.key==="Enter"&&Zr.click()});Zr.addEventListener("click",()=>{let n=fh(ir.value);if(n.length!==4){wh("Codes are 4 letters.");return}yo(),Zr.disabled=ws.disabled=ir.disabled=!0,Zr.textContent="Joining\u2026",Yg().join(n),clearTimeout(ta),ta=setTimeout(()=>{It&&!It.ready&&(It.close(),It=null,yo(),wh("Couldn't connect. Check the code, or try again. Some networks block direct connections."))},15e3)});function c1(n){clearTimeout(ta),tt.on=!0,tt.host=n,tt.practice=!0,tt.fair=!1,tt.seq=0,tt.pending.clear(),Ht.n=1,Ht.winsP=Ht.winsF=0,Ht.over=!1,zn(),Tg(!n),Mo.hidden=!0,en.hidden=!0,ui.hidden=!0,Lt.paused=!1,Lt.slowT=0,Lt.timeScale=1,Le.enabled=!0,rr(),As(),It.send(Ff("cls")),n||It.send({...Ff("hello"),v:5}),De("Connected!","#15171f",!0)}function Ih(n){clearTimeout(ta);let t=tt.on;if(It){let e=It;It=null,e.close()}tt.on=!1,tt.fair=!1,tt.pending.clear(),Ah.clear(),sr.clear(),kh(),St.puppetMode=!1,St.ghostNet=!1,St.atk=null,!(!t&&!n)&&(Tg(!1),Ht.n=1,Ht.winsP=Ht.winsF=0,Ht.over=!1,zn(),Lt.paused=!0,Le.enabled=!1,Le.releaseAll(),ui.hidden=!0,Mo.hidden=!0,zf.textContent=n,zf.hidden=!n,en.hidden=!1,rr(),As())}addEventListener("pagehide",()=>{It&&It.close()});var Jf=mt("classes");function Dh(){Jf.innerHTML=Pi.map(n=>{let t=Ii(n,nr(n)),e=Object.entries(t.stats).map(([r,a])=>`<span class="stat"><small>${r}</small><i><b style="width:${Math.round(a*100)}%"></b></i></span>`).join(""),i=vs(n),s=i.length?`<div class="seg wpn" role="group" aria-label="${t.name} weapon">${i.map(r=>`<button data-wpn="${n}" data-val="${r}" aria-pressed="${r===t.weapon}">${He[n].weapons[r].name}</button>`).join("")}</div>`:"";return`<div class="clsWrap"><button class="clsCard" data-cls="${n}" aria-pressed="${n===Ut.cls}"><strong>${t.name} <small class="lvl">Lv ${Mi.level(n)}</small></strong><span class="blurb">${t.blurb}</span><span class="stats">${e}</span></button>${s}</div>`}).join("")}var qg=mt("wpnRows");qg.innerHTML=Pi.filter(n=>vs(n).length).map(n=>`<div class="setting"><span>${He[n].name} weapon</span><div class="seg">${vs(n).map(t=>`<button data-wpn="${n}" data-val="${t}">${He[n].weapons[t].name}</button>`).join("")}</div></div>`).join("");function $g(){for(let n of qg.querySelectorAll("[data-wpn]"))n.setAttribute("aria-pressed",String(Ii(n.dataset.wpn,nr(n.dataset.wpn)).weapon===n.dataset.val))}function Nh(){V.setClass(ea(),Rh()),Lh(),qf(),document.body.dataset.pc=Ut.cls,tt.on&&It&&It.send(Ff("cls"))}function Ff(n){let t=Mi.entry(Ut.cls);return{t:n,c:Ut.cls,w:nr()||null,lv:Mi.level(Ut.cls),nd:t.nodes,eq:Rh().abilities.slice(0,2)}}function Uh(n){if(He[n]){Ut.cls=n,Hf();for(let t of Jf.querySelectorAll("[data-cls]"))t.setAttribute("aria-pressed",String(t.dataset.cls===n));for(let t of document.querySelectorAll('[data-set="cls"]'))t.setAttribute("aria-pressed",String(t.dataset.val===n));Nh()}}function jf(n,t){!He[n]||!vs(n).includes(t)||(Ut.wpn={...Ut.wpn,[n]:t},Hf(),Dh(),$g(),n===Ut.cls&&Nh())}function pg(n,t,e,i,s){let r=He[n]?n:"brawler",a=Math.min(20,Math.max(1,Math.floor(+e||1)));$r={c:r,w:typeof t=="string"?t:null,lv:a,nd:Fr(r,i,a),eq:Array.isArray(s)&&s.length===2?s.map(String):null},St.setClass(Ii($r.c,$r.w),Zg()),qf()}function Zg(){let n=$r;return Bi(n.c,Ii(n.c,n.w),{level:n.lv||1,nodes:n.nd||{},eq:n.eq,fair:tt.fair})}Jf.addEventListener("click",n=>{let t=n.target.closest("[data-wpn]");if(t){jf(t.dataset.wpn,t.dataset.val);return}let e=n.target.closest("[data-cls]");e&&Uh(e.dataset.cls)});Dh();$g();Uh(Ut.cls);Lh();var ia="start",na=new mh({progress:Mi,sfx:ee,loadoutOf:n=>Ii(n,nr(n)),onChange:n=>{Dh(),n===Ut.cls&&Nh()},onClose:()=>{ia==="menu"?ui.hidden=!1:en.hidden=!1},onTry:n=>Jg(n),canTry:()=>!tt.on});function Jg(n){let t=es(n);!t||tt.on||(To(),li={node:n,cls:t.cls,from:ia},ui.hidden=!0,en.hidden=!0,na.el.hidden=!0,mt("unlock").hidden=!0,mt("trainName").textContent=t.node.name,mt("trainBar").hidden=!1,document.body.classList.add("training"),document.body.dataset.pc=t.cls,Ht.n=1,Ht.winsP=Ht.winsF=0,zn(),rr(),As(),V.ult=100,Lt.paused=!1,Lt.slowT=0,Le.enabled=!0,De(t.node.name,di(V),!0))}function Kf(){if(!li)return;let n=li;li=null,mt("trainBar").hidden=!0,document.body.classList.remove("training"),document.body.dataset.pc=Ut.cls,Lt.paused=!0,Le.enabled=!1,Le.releaseAll(),rr(),As(),ia=n.from||"start",na.open(n.cls,n.node)}mt("trainBack").addEventListener("click",Kf);Mi.notice&&(mt("notice").hidden=!1,mt("noticeOk").addEventListener("click",()=>{mt("notice").hidden=!0,Mi.seenNotice()}),mt("noticeGo").addEventListener("click",()=>{mt("notice").hidden=!0,Mi.seenNotice(),ee.unlock(),en.hidden=!0,ia="start",na.open(Ut.cls)}));mt("skillsBtn").addEventListener("click",()=>{ee.unlock(),en.hidden=!0,ia="start",na.open(Ut.cls)});bo.onDone=()=>{ui.hidden=!1};mt("ghLink").href=q0;Le.enabled=!1;Bg();rr();zn();$f.disabled=!1;$f.textContent="Versus AI";var Bf=[mt("arrow")];for(let n=0;n<2;n++){let t=Bf[0].cloneNode();t.removeAttribute("id"),t.classList.add("arrow2"),document.body.appendChild(t),Bf.push(t)}var Mh=new L;function h1(n,t){t.chest(Mh).project(jr);let e=Mh.z>1,i=Mh.x,s=Mh.y;e&&(i=-i,s=-s);let r=e||Math.abs(i)>.95||Math.abs(s)>.95;if(n.classList.toggle("show",r),!r)return;let a=Math.atan2(s,i),o=innerWidth/2,l=innerHeight/2,c=Math.min((o-46)/Math.abs(Math.cos(a)||1e-6),(l-46)/Math.abs(Math.sin(a)||1e-6));n.style.transform=`translate(${o+Math.cos(a)*c}px, ${l-Math.sin(a)*c}px) translate(-50%,-50%) rotate(${-a}rad)`}function u1(){let n=wt.on?wt.alive().sort((t,e)=>ns(t)-ns(e)).slice(0,3):[St];Bf.forEach((t,e)=>{n[e]?h1(t,n[e]):t.classList.remove("show")})}var Jr=new Mt(new $i(.17,.34,3),new be({color:15906565}));Jr.rotation.x=Math.PI;Jr.visible=!1;Si.add(Jr);var Yr={n:mt("wvN"),left:mt("wvLeft"),score:mt("wvScore"),mul:mt("wvMul"),last:""};function d1(){let n=wt.run,t=Mg(),e=`${wt.wave}|${wt.left()}|${n.score}|${t.toFixed(1)}|${wt.boss?1:0}`;e!==Yr.last&&(Yr.last=e,Yr.n.textContent=`Wave ${wt.wave}`,Yr.left.textContent=`${wt.left()} left`,Yr.score.textContent=n.score.toLocaleString(),Yr.mul.textContent=t>1.001?`\xD7${t.toFixed(1)}`:"",document.body.classList.toggle("boss",!!wt.boss),wt.boss&&(Eg.textContent="Boss"))}var f1=mt("fps"),mg=performance.now(),Sh=0,Mf=0,gg=!1;function p1(n,t){tt.on&&(Lt.hitstop=Math.min(Lt.hitstop,.06));let e=0;if(Lt.paused?e=0:Lt.hitstop>0?Lt.hitstop-=n:(Lt.slowT>0?(Lt.slowT-=n,Lt.timeScale=Lt.slowScale):Lt.timeScale+=(1-Lt.timeScale)*(1-Math.exp(-5*n)),e=n*Lt.timeScale),tt.on){if(St.puppet(Ah.sample(),n,Gi),e>0){let i=Math.ceil(e/.016666666666666666),s=e/i;for(let r=0;r<i;r++)V.update(s,Gi,St,Lt),bh(V,St,!0)}tt.sendAcc+=n,It&&tt.sendAcc>=1/60&&(tt.sendAcc=0,It.sendSnap(V.snapshot(++tt.seq))),It&&performance.now()-It.lastRecv>6e3&&Ih("Your friend disconnected.")}else if(wt.on){if(WS(n),t.target&&Sg(),e>0){wt.tick(e);let i=wt.activeSlots().map(a=>a.f);he.budget=Math.max(.4,1-.12*Math.max(0,i.length-1));let s=Math.ceil(e/(1/60)),r=e/s;for(let a=0;a<s;a++){V.update(r,Gi,Je,Lt);for(let o of i)o.update(r,Gi,V,Lt);for(let o of i)bh(V,o,!1);for(let o=0;o<i.length;o++)for(let l=o+1;l<i.length;l++)bh(i[o],i[l],!1)}}}else if(e>0){he.budget=1,St.feed(r1(e));let i=Math.ceil(e/(1/60)),s=e/i;for(let r=0;r<i;r++)V.update(s,Gi,St,Lt),St.update(s,Gi,V,Lt),bh(V,St,!1)}if(li&&e>0&&V.state!=="skill"&&(V.cd[0]=Math.min(V.cd[0],.6),V.cd[1]=Math.min(V.cd[1],.6),V.ult<100&&(V.ult=Math.min(100,V.ult+70*e))),e>0){let i=wt.on?wt.alive().some(s=>s.state==="launched"||s.state==="hitstun"):St.state==="launched"||St.state==="hitstun";ze.t>0&&!i&&(ze.t-=e),ze.t<=0&&Es.classList.contains("show")&&Es.classList.remove("show"),!tt.on&&!wt.on&&!_o()&&St.state==="move"&&ze.t<=0&&(St.hp=St.maxHp)}if(sr.update(e,Lt),e>0)for(let i=qr.length-1;i>=0;i--){let s=qr[i];if((s.t-=e)<=0){qr.splice(i,1);try{s.fn()}catch(r){console.error(r)}}}return vo.update(e),e>0&&Ch.update(e,Wf),e}function jg(n){requestAnimationFrame(jg);let t=Math.min(.05,Math.max(0,(n-mg)/1e3));mg=n;let e=Le.poll(t),i=ne.yaw,s=-Math.cos(i)*e.mx+Math.sin(i)*e.my,r=Math.sin(i)*e.mx+Math.cos(i)*e.my;!Lt.paused&&!(Ht.over&&V.ko)&&V.feed({mx:s,mz:r,jump:e.jump,jumpHeld:e.jumpHeld,attack:e.attack,dash:e.dash,guard:e.guard,s1:e.s1,s2:e.s2,ult:e.ult});let a=0,o=!tt.on&&Lt.warp>1?Lt.warp|0:1;for(let u=0;u<o;u++)Lt.bot&&!Lt.paused&&V.feed(Lt.bot(t)),a=p1(t,u===0?e:{});if(Ht.over&&!Lt.paused&&(Ht.t-=t,Ht.t<=0&&(tt.on?tt.host?(Ht.n++,It.send({t:"round",n:Ht.n,practice:tt.practice,fair:tt.fair,wins:[Ht.winsP,Ht.winsF]}),Tn()):Ht.t=.5:(Ht.n++,Tn()))),Rf>0&&(Rf-=t)<=0&&er.classList.remove("pop"),mo&&n/1e3>=mo.at){let u=mo;mo=null,De(u.text,u.color,!0)}Cf>0&&(Cf-=t)<=0&&(De(Rg,"#f2b705",!0),ee.play("ult")),Af>0&&(Af-=t)<=0&&po.classList.remove("show");let l=wt.on?Je:St,c=!Lt.paused&&!!l&&V.canChase(l);if(c!==gg&&(gg=c,$S.classList.toggle("cue",c),ZS.classList.toggle("cue",c),qS.classList.toggle("show",c)),V.trail.update(t),St.trail.update(t),wt.on)for(let u of wt.activeSlots())u.f.trail.update(t);KS(),lg(Rs.p,V),lg(Rs.f,wt.on&&wt.boss||St),he.update(a>0?a:tt.on?t:0,t,jr);let h=St;wt.on?(d1(),Je?h=Je:(wf.pos.set(V.pos.x+Math.sin(ne.yaw)*40,V.pos.y,V.pos.z+Math.cos(ne.yaw)*40),h=wf),Jr.visible=!!Je,Je&&Jr.position.set(Je.pos.x,Je.pos.y+2.45*Je.scale+Math.sin(n/160)*.08,Je.pos.z)):Jr.visible=!1,ne.update(Lt.paused?0:t,V,h,Lt.paused?{camDX:0,camDY:0}:e),u1(),Vf.render(Si,jr),Sh+=t,Mf++,Sh>.5&&(f1.textContent=`${Math.round(Mf/Sh)} fps`,Sh=0,Mf=0)}requestAnimationFrame(jg);window.__sf={startTraining:Jg,endTraining:Kf,get training(){return li},hz:vo,clones:Ch,perks:hn,timers:qr,later:_g,spawnHazard:Xf,MOVES:$e,player:V,foe:St,dummy:St,cam:ne,game:Lt,input:Le,ai:Kr,round:Ht,settings:Ut,online:tt,layout:bo,shots:sr,CLASSES:He,pickWeapon:jf,pickClass:Uh,progress:Mi,skillsUI:na,applyMine:Nh,resetPositions:rr,startRound:Tn,waves:wt,startWaves:Ph,stopWaves:To,cycleTarget:Sg,get target(){return Je},get net(){return It}};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
