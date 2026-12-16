var gg=Object.create;var mh=Object.defineProperty;var xg=Object.getOwnPropertyDescriptor;var _g=Object.getOwnPropertyNames;var yg=Object.getPrototypeOf,vg=Object.prototype.hasOwnProperty;var bg=n=>{throw TypeError(n)};var Sg=(n,t)=>()=>(t||n((t={exports:{}}).exports,t),t.exports),lo=(n,t)=>{for(var e in t)mh(n,e,{get:t[e],enumerable:!0})},Mg=(n,t,e,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of _g(t))!vg.call(n,s)&&s!==e&&mh(n,s,{get:()=>t[s],enumerable:!(i=xg(t,s))||i.enumerable});return n};var Nf=(n,t,e)=>(e=n!=null?gg(yg(n)):{},Mg(t||!n||!n.__esModule?mh(e,"default",{value:n,enumerable:!0}):e,n));var Vr=(n,t,e)=>t.has(n)?bg("Cannot add the same private member more than once"):t instanceof WeakSet?t.add(n):t.set(n,e);var Ad=Sg((gw,Rd)=>{"use strict";var st={};st.generateIdentifier=function(){return Math.random().toString(36).substring(2,12)};st.localCName=st.generateIdentifier();st.splitLines=function(n){return n.trim().split(`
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
`),t};st.parseRtpParameters=function(n){let t={codecs:[],headerExtensions:[],fecMechanisms:[],rtcp:[]},i=st.splitLines(n)[0].split(" ");t.profile=i[2];for(let r=3;r<i.length;r++){let a=i[r],o=st.matchPrefix(n,"a=rtpmap:"+a+" ")[0];if(o){let c=st.parseRtpMap(o),l=st.matchPrefix(n,"a=fmtp:"+a+" ");switch(c.parameters=l.length?st.parseFmtp(l[0]):{},c.rtcpFeedback=st.matchPrefix(n,"a=rtcp-fb:"+a+" ").map(st.parseRtcpFb),t.codecs.push(c),c.name.toUpperCase()){case"RED":case"ULPFEC":t.fecMechanisms.push(c.name.toUpperCase());break;default:break}}}st.matchPrefix(n,"a=extmap:").forEach(r=>{t.headerExtensions.push(st.parseExtmap(r))});let s=st.matchPrefix(n,"a=rtcp-fb:* ").map(st.parseRtcpFb);return t.codecs.forEach(r=>{s.forEach(a=>{r.rtcpFeedback.find(c=>c.type===a.type&&c.parameter===a.parameter)||r.rtcpFeedback.push(a)})}),t};st.writeRtpDescription=function(n,t){let e="";e+="m="+n+" ",e+=t.codecs.length>0?"9":"0",e+=" "+(t.profile||"UDP/TLS/RTP/SAVPF")+" ",e+=t.codecs.map(s=>s.preferredPayloadType!==void 0?s.preferredPayloadType:s.payloadType).join(" ")+`\r
`,e+=`c=IN IP4 0.0.0.0\r
`,e+=`a=rtcp:9 IN IP4 0.0.0.0\r
`,t.codecs.forEach(s=>{e+=st.writeRtpMap(s),e+=st.writeFmtp(s),e+=st.writeRtcpFb(s)});let i=0;return t.codecs.forEach(s=>{s.maxptime>i&&(i=s.maxptime)}),i>0&&(e+="a=maxptime:"+i+`\r
`),t.headerExtensions&&t.headerExtensions.forEach(s=>{e+=st.writeExtmap(s)}),e};st.parseRtpEncodingParameters=function(n){let t=[],e=st.parseRtpParameters(n),i=e.fecMechanisms.indexOf("RED")!==-1,s=e.fecMechanisms.indexOf("ULPFEC")!==-1,r=st.matchPrefix(n,"a=ssrc:").map(h=>st.parseSsrcMedia(h)).filter(h=>h.attribute==="cname"),a=r.length>0&&r[0].ssrc,o,c=st.matchPrefix(n,"a=ssrc-group:FID").map(h=>h.substring(17).split(" ").map(d=>parseInt(d,10)));c.length>0&&c[0].length>1&&c[0][0]===a&&(o=c[0][1]),e.codecs.forEach(h=>{if(h.name.toUpperCase()==="RTX"&&h.parameters.apt){let u={ssrc:a,codecPayloadType:parseInt(h.parameters.apt,10)};a&&o&&(u.rtx={ssrc:o}),t.push(u),i&&(u=JSON.parse(JSON.stringify(u)),u.fec={ssrc:a,mechanism:s?"red+ulpfec":"red"},t.push(u))}}),t.length===0&&a&&t.push({ssrc:a});let l=st.matchPrefix(n,"b=");return l.length&&(l[0].indexOf("b=TIAS:")===0?l=parseInt(l[0].substring(7),10):l[0].indexOf("b=AS:")===0?l=parseInt(l[0].substring(5),10)*1e3*.95-2e3*8:l=void 0,t.forEach(h=>{h.maxBitrate=l})),t};st.parseRtcpParameters=function(n){let t={},e=st.matchPrefix(n,"a=ssrc:").map(r=>st.parseSsrcMedia(r)).filter(r=>r.attribute==="cname")[0];e&&(t.cname=e.value,t.ssrc=e.ssrc);let i=st.matchPrefix(n,"a=rtcp-rsize");t.reducedSize=i.length>0,t.compound=i.length===0;let s=st.matchPrefix(n,"a=rtcp-mux");return t.mux=s.length>0,t};st.writeRtcpParameters=function(n){let t="";return n.reducedSize&&(t+=`a=rtcp-rsize\r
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
`};st.getDirection=function(n,t){let e=st.splitLines(n);for(let i=0;i<e.length;i++)switch(e[i]){case"a=sendrecv":case"a=sendonly":case"a=recvonly":case"a=inactive":return e[i].substring(2);default:}return t?st.getDirection(t):"sendrecv"};st.getKind=function(n){return st.splitLines(n)[0].split(" ")[0].substring(2)};st.isRejected=function(n){return n.split(" ",2)[1]==="0"};st.parseMLine=function(n){let e=st.splitLines(n)[0].substring(2).split(" ");return{kind:e[0],port:parseInt(e[1],10),protocol:e[2],fmt:e.slice(3).join(" ")}};st.parseOLine=function(n){let e=st.matchPrefix(n,"o=")[0].substring(2).split(" ");return{username:e[0],sessionId:e[1],sessionVersion:parseInt(e[2],10),netType:e[3],addressType:e[4],address:e[5]}};st.isValidSDP=function(n){if(typeof n!="string"||n.length===0)return!1;let t=st.splitLines(n);for(let e=0;e<t.length;e++)if(t[e].length<2||t[e].charAt(1)!=="=")return!1;return!0};typeof Rd=="object"&&(Rd.exports=st)});var lp=0,Yh=1,hp=2;var ya=1,up=2,pr=3,rs=0,Ke=1,yi=2,Rs=0,mr=1,qh=2,$h=3,Jh=4,dp=5;var As=100,fp=101,pp=102,mp=103,gp=104,xp=200,_p=201,yp=202,vp=203,Zh=204,Kh=205,bp=206,Sp=207,Mp=208,Tp=209,Ep=210,wp=211,Rp=212,Ap=213,Cp=214,zo=0,Bo=1,Ho=2,nr=3,Go=4,Vo=5,Wo=6,Xo=7,yc=0,Lp=1,Pp=2,yn=0,jh=1,Qh=2,tu=3,eu=4,iu=5,nu=6,su=7;var ru=300,Cs=301,gr=302,vc=303,bc=304,sr=1e3,dn=1001,Yo=1002,$e=1003,Ip=1004;var va=1005;var di=1006,Sc=1007;var Un=1008;var vi=1009,au=1010,ou=1011,xr=1012,Mc=1013,ji=1014,Qi=1015,tn=1016,Tc=1017,Ec=1018,Ls=1020,cu=35902,lu=35899,hu=1021,uu=1022,en=1023,kn=1026,On=1027,du=1028,wc=1029,as=1030,Rc=1031;var Ac=1033,ba=33776,Sa=33777,Ma=33778,Ta=33779,Cc=35840,Lc=35841,Pc=35842,Ic=35843,kc=36196,Dc=37492,Nc=37496,Uc=37488,Oc=37489,Ea=37490,Fc=37491,zc=37808,Bc=37809,Hc=37810,Gc=37811,Vc=37812,Wc=37813,Xc=37814,Yc=37815,qc=37816,$c=37817,Jc=37818,Zc=37819,Kc=37820,jc=37821,Qc=36492,tl=36494,el=36495,il=36283,nl=36284,wa=36285,sl=36286;var Zr=2300,qo=2301,Uo=2302,zh=2303,Bh=2400,Hh=2401,Gh=2402;var kp=3200;var Ra=0,Dp=1,Fn="",hi="srgb",Kr="srgb-linear",jr="linear",fe="srgb";var Oo=7680;var Np=519,Up=512,Op=513,Fp=514,fu=515,zp=516,Bp=517,pu=518,mu=519,Hp=35044;var gu="300 es",Hi=2e3,rr=2001;function Tg(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Eg(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Qr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Gp(){let n=Qr("canvas");return n.style.display="block",n}var Uf={},ar=null;function xu(...n){let t="THREE."+n.shift();ar?ar("log",t,...n):console.log(t,...n)}function Vp(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Bt(...n){n=Vp(n);let t="THREE."+n.shift();if(ar)ar("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Wt(...n){n=Vp(n);let t="THREE."+n.shift();if(ar)ar("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Jr(...n){let t=n.join(" ");t in Uf||(Uf[t]=!0,Bt(...n))}function Wp(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Xp={[zo]:zo,[Ho]:Wo,[Go]:Go,[nr]:Vo,[Bo]:Bo,[Wo]:Ho,[Xo]:Xo,[Vo]:nr},fn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},ti=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Fo=Math.PI/180,$o=180/Math.PI;function Aa(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ti[n&255]+ti[n>>8&255]+ti[n>>16&255]+ti[n>>24&255]+"-"+ti[t&255]+ti[t>>8&255]+"-"+ti[t>>16&15|64]+ti[t>>24&255]+"-"+ti[e&63|128]+ti[e>>8&255]+"-"+ti[e>>16&255]+ti[e>>24&255]+ti[i&255]+ti[i>>8&255]+ti[i>>16&255]+ti[i>>24&255]).toLowerCase()}function oe(n,t,e){return Math.max(t,Math.min(e,n))}function wg(n,t){return(n%t+t)%t}function gh(n,t,e){return(1-e)*n+e*t}function Yp(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function _u(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Rg(n,t){if(t.constructor===Float32Array)return n;let e=_u(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function Ag(n,t){if(t.constructor===Float32Array)return n;let e=_u(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var Mu=class Mu{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(oe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(oe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Mu.prototype.isVector2=!0;var Jt=Mu,pn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let c=i[s+0],l=i[s+1],h=i[s+2],u=i[s+3],d=r[a+0],f=r[a+1],g=r[a+2],y=r[a+3];if(u!==y||c!==d||l!==f||h!==g){let m=c*d+l*f+h*g+u*y;m<0&&(d=-d,f=-f,g=-g,y=-y,m=-m);let p=1-o;if(m<.9995){let _=Math.acos(m),T=Math.sin(_);p=Math.sin(p*_)/T,o=Math.sin(o*_)/T,c=c*p+d*o,l=l*p+f*o,h=h*p+g*o,u=u*p+y*o}else{c=c*p+d*o,l=l*p+f*o,h=h*p+g*o,u=u*p+y*o;let _=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=_,l*=_,h*=_,u*=_}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],c=i[s+1],l=i[s+2],h=i[s+3],u=r[a],d=r[a+1],f=r[a+2],g=r[a+3];return t[e]=o*g+h*u+c*f-l*d,t[e+1]=c*g+h*d+l*u-o*f,t[e+2]=l*g+h*f+o*d-c*u,t[e+3]=h*g-o*u-c*d-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(i/2),h=o(s/2),u=o(r/2),d=c(i/2),f=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"YZX":this._x=d*h*u+l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u-d*f*g;break;case"XZY":this._x=d*h*u-l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u+d*f*g;break;default:Bt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=i+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(a-s)*f}else if(i>o&&i>u){let f=2*Math.sqrt(1+i-o-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+l)/f}else if(o>u){let f=2*Math.sqrt(1+o-i-u);this._w=(r-l)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-i-o);this._w=(a-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(oe(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-i*l,this._z=r*h+a*l+i*c-s*o,this._w=a*h-i*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let c=1-e;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+i*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+i*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Tu=class Tu{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Of.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Of.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*i),h=2*(o*e-r*s),u=2*(r*i-a*e);return this.x=e+c*l+a*u-o*h,this.y=i+c*h+o*l-r*u,this.z=s+c*u+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this.z=oe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this.z=oe(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(oe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-i*c,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return xh.copy(this).projectOnVector(t),this.sub(xh)}reflect(t){return this.sub(xh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(oe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Tu.prototype.isVector3=!0;var k=Tu,xh=new k,Of=new pn,Eu=class Eu{constructor(t,e,i,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,c,l)}set(t,e,i,s,r,a,o,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=i,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],h=i[4],u=i[7],d=i[2],f=i[5],g=i[8],y=s[0],m=s[3],p=s[6],_=s[1],T=s[4],b=s[7],R=s[2],E=s[5],x=s[8];return r[0]=a*y+o*_+c*R,r[3]=a*m+o*T+c*E,r[6]=a*p+o*b+c*x,r[1]=l*y+h*_+u*R,r[4]=l*m+h*T+u*E,r[7]=l*p+h*b+u*x,r[2]=d*y+f*_+g*R,r[5]=d*m+f*T+g*E,r[8]=d*p+f*b+g*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-i*r*h+i*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=h*a-o*l,d=o*c-h*r,f=l*r-a*c,g=e*u+i*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return t[0]=u*y,t[1]=(s*l-h*i)*y,t[2]=(o*i-s*a)*y,t[3]=d*y,t[4]=(h*e-s*c)*y,t[5]=(s*r-o*e)*y,t[6]=f*y,t[7]=(i*c-l*e)*y,t[8]=(a*e-i*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return Jr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(_h.makeScale(t,e)),this}rotate(t){return Jr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(_h.makeRotation(-t)),this}translate(t,e){return Jr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(_h.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Eu.prototype.isMatrix3=!0;var Yt=Eu,_h=new Yt,Ff=new Yt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),zf=new Yt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Cg(){let n={enabled:!0,workingColorSpace:Kr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===fe&&(s.r=In(s.r),s.g=In(s.g),s.b=In(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===fe&&(s.r=ir(s.r),s.g=ir(s.g),s.b=ir(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Fn?jr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Kr]:{primaries:t,whitePoint:i,transfer:jr,toXYZ:Ff,fromXYZ:zf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:hi},outputColorSpaceConfig:{drawingBufferColorSpace:hi}},[hi]:{primaries:t,whitePoint:i,transfer:fe,toXYZ:Ff,fromXYZ:zf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:hi}}}),n}var ne=Cg();function In(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ir(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Vs,Jo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Vs===void 0&&(Vs=Qr("canvas")),Vs.width=t.width,Vs.height=t.height;let s=Vs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Vs}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Qr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=In(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(In(e[i]/255)*255):e[i]=In(e[i]);return{data:e,width:t.width,height:t.height}}else return Bt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Lg=0,or=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Lg++}),this.uuid=Aa(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(yh(s[a].image)):r.push(yh(s[a]))}else r=yh(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function yh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Jo.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Bt("Texture: Unable to serialize Texture."),{})}var Pg=0,vh=new k,fi=class n extends fn{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=dn,s=dn,r=di,a=Un,o=en,c=vi,l=n.DEFAULT_ANISOTROPY,h=Fn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Pg++}),this.uuid=Aa(),this.name="",this.source=new or(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Jt(0,0),this.repeat=new Jt(1,1),this.center=new Jt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Yt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(vh).x}get height(){return this.source.getSize(vh).y}get depth(){return this.source.getSize(vh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Bt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Bt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ru)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case sr:t.x=t.x-Math.floor(t.x);break;case dn:t.x=t.x<0?0:1;break;case Yo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case sr:t.y=t.y-Math.floor(t.y);break;case dn:t.y=t.y<0?0:1;break;case Yo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};fi.DEFAULT_IMAGE=null;fi.DEFAULT_MAPPING=ru;fi.DEFAULT_ANISOTROPY=1;var wu=class wu{constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],g=c[9],y=c[2],m=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-y)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+y)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let T=(l+1)/2,b=(f+1)/2,R=(p+1)/2,E=(h+d)/4,x=(u+y)/4,M=(g+m)/4;return T>b&&T>R?T<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(T),s=E/i,r=x/i):b>R?b<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),i=E/s,r=M/s):R<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),i=x/r,s=M/r),this.set(i,s,r,e),this}let _=Math.sqrt((m-g)*(m-g)+(u-y)*(u-y)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(u-y)/_,this.z=(d-h)/_,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this.z=oe(this.z,t.z,e.z),this.w=oe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this.z=oe(this.z,t,e),this.w=oe(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(oe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};wu.prototype.isVector4=!0;var Te=wu,Zo=class extends fn{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:di,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Te(0,0,t,e),this.scissorTest=!1,this.viewport=new Te(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new fi({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:di,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new or(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ki=class extends Zo{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},ta=class extends fi{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=$e,this.minFilter=$e,this.wrapR=dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ko=class extends fi{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=$e,this.minFilter=$e,this.wrapR=dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var _c=class _c{constructor(t,e,i,s,r,a,o,c,l,h,u,d,f,g,y,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,c,l,h,u,d,f,g,y,m)}set(t,e,i,s,r,a,o,c,l,h,u,d,f,g,y,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=y,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new _c().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/Ws.setFromMatrixColumn(t,0).length(),r=1/Ws.setFromMatrixColumn(t,1).length(),a=1/Ws.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,f=a*u,g=o*h,y=o*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=f+g*l,e[5]=d-y*l,e[9]=-o*c,e[2]=y-d*l,e[6]=g+f*l,e[10]=a*c}else if(t.order==="YXZ"){let d=c*h,f=c*u,g=l*h,y=l*u;e[0]=d+y*o,e[4]=g*o-f,e[8]=a*l,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-g,e[6]=y+d*o,e[10]=a*c}else if(t.order==="ZXY"){let d=c*h,f=c*u,g=l*h,y=l*u;e[0]=d-y*o,e[4]=-a*u,e[8]=g+f*o,e[1]=f+g*o,e[5]=a*h,e[9]=y-d*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let d=a*h,f=a*u,g=o*h,y=o*u;e[0]=c*h,e[4]=g*l-f,e[8]=d*l+y,e[1]=c*u,e[5]=y*l+d,e[9]=f*l-g,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let d=a*c,f=a*l,g=o*c,y=o*l;e[0]=c*h,e[4]=y-d*u,e[8]=g*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=f*u+g,e[10]=d-y*u}else if(t.order==="XZY"){let d=a*c,f=a*l,g=o*c,y=o*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+y,e[5]=a*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=o*h,e[10]=y*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ig,t,kg)}lookAt(t,e,i){let s=this.elements;return Li.subVectors(t,e),Li.lengthSq()===0&&(Li.z=1),Li.normalize(),$n.crossVectors(i,Li),$n.lengthSq()===0&&(Math.abs(i.z)===1?Li.x+=1e-4:Li.z+=1e-4,Li.normalize(),$n.crossVectors(i,Li)),$n.normalize(),ho.crossVectors(Li,$n),s[0]=$n.x,s[4]=ho.x,s[8]=Li.x,s[1]=$n.y,s[5]=ho.y,s[9]=Li.y,s[2]=$n.z,s[6]=ho.z,s[10]=Li.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],h=i[1],u=i[5],d=i[9],f=i[13],g=i[2],y=i[6],m=i[10],p=i[14],_=i[3],T=i[7],b=i[11],R=i[15],E=s[0],x=s[4],M=s[8],P=s[12],A=s[1],D=s[5],U=s[9],G=s[13],L=s[2],V=s[6],X=s[10],B=s[14],nt=s[3],W=s[7],j=s[11],et=s[15];return r[0]=a*E+o*A+c*L+l*nt,r[4]=a*x+o*D+c*V+l*W,r[8]=a*M+o*U+c*X+l*j,r[12]=a*P+o*G+c*B+l*et,r[1]=h*E+u*A+d*L+f*nt,r[5]=h*x+u*D+d*V+f*W,r[9]=h*M+u*U+d*X+f*j,r[13]=h*P+u*G+d*B+f*et,r[2]=g*E+y*A+m*L+p*nt,r[6]=g*x+y*D+m*V+p*W,r[10]=g*M+y*U+m*X+p*j,r[14]=g*P+y*G+m*B+p*et,r[3]=_*E+T*A+b*L+R*nt,r[7]=_*x+T*D+b*V+R*W,r[11]=_*M+T*U+b*X+R*j,r[15]=_*P+T*G+b*B+R*et,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],y=t[7],m=t[11],p=t[15],_=c*f-l*d,T=o*f-l*u,b=o*d-c*u,R=a*f-l*h,E=a*d-c*h,x=a*u-o*h;return e*(y*_-m*T+p*b)-i*(g*_-m*R+p*E)+s*(g*T-y*R+p*x)-r*(g*b-y*E+m*x)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],c=t[2],l=t[6],h=t[10];return e*(a*h-o*l)-i*(r*h-o*c)+s*(r*l-a*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],y=t[13],m=t[14],p=t[15],_=e*o-i*a,T=e*c-s*a,b=e*l-r*a,R=i*c-s*o,E=i*l-r*o,x=s*l-r*c,M=h*y-u*g,P=h*m-d*g,A=h*p-f*g,D=u*m-d*y,U=u*p-f*y,G=d*p-f*m,L=_*G-T*U+b*D+R*A-E*P+x*M;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/L;return t[0]=(o*G-c*U+l*D)*V,t[1]=(s*U-i*G-r*D)*V,t[2]=(y*x-m*E+p*R)*V,t[3]=(d*E-u*x-f*R)*V,t[4]=(c*A-a*G-l*P)*V,t[5]=(e*G-s*A+r*P)*V,t[6]=(m*b-g*x-p*T)*V,t[7]=(h*x-d*b+f*T)*V,t[8]=(a*U-o*A+l*M)*V,t[9]=(i*A-e*U-r*M)*V,t[10]=(g*E-y*b+p*_)*V,t[11]=(u*b-h*E-f*_)*V,t[12]=(o*P-a*D-c*M)*V,t[13]=(e*D-i*P+s*M)*V,t[14]=(y*T-g*R-m*_)*V,t[15]=(h*R-u*T+d*_)*V,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+i,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+i,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,u=o+o,d=r*l,f=r*h,g=r*u,y=a*h,m=a*u,p=o*u,_=c*l,T=c*h,b=c*u,R=i.x,E=i.y,x=i.z;return s[0]=(1-(y+p))*R,s[1]=(f+b)*R,s[2]=(g-T)*R,s[3]=0,s[4]=(f-b)*E,s[5]=(1-(d+p))*E,s[6]=(m+_)*E,s[7]=0,s[8]=(g+T)*x,s[9]=(m-_)*x,s[10]=(1-(d+y))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=Ws.set(s[0],s[1],s[2]).length(),o=Ws.set(s[4],s[5],s[6]).length(),c=Ws.set(s[8],s[9],s[10]).length();r<0&&(a=-a),qi.copy(this);let l=1/a,h=1/o,u=1/c;return qi.elements[0]*=l,qi.elements[1]*=l,qi.elements[2]*=l,qi.elements[4]*=h,qi.elements[5]*=h,qi.elements[6]*=h,qi.elements[8]*=u,qi.elements[9]*=u,qi.elements[10]*=u,e.setFromRotationMatrix(qi),i.x=a,i.y=o,i.z=c,this}makePerspective(t,e,i,s,r,a,o=Hi,c=!1){let l=this.elements,h=2*r/(e-t),u=2*r/(i-s),d=(e+t)/(e-t),f=(i+s)/(i-s),g,y;if(c)g=r/(a-r),y=a*r/(a-r);else if(o===Hi)g=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===rr)g=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=y,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=Hi,c=!1){let l=this.elements,h=2/(e-t),u=2/(i-s),d=-(e+t)/(e-t),f=-(i+s)/(i-s),g,y;if(c)g=1/(a-r),y=a/(a-r);else if(o===Hi)g=-2/(a-r),y=-(a+r)/(a-r);else if(o===rr)g=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=y,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};_c.prototype.isMatrix4=!0;var ye=_c,Ws=new k,qi=new ye,Ig=new k(0,0,0),kg=new k(1,1,1),$n=new k,ho=new k,Li=new k,Bf=new ye,Hf=new pn,Dn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(oe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-oe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(oe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-oe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(oe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-oe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Bt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Bf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Bf,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Hf.setFromEuler(this),this.setFromQuaternion(Hf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Dn.DEFAULT_ORDER="XYZ";var ea=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Dg=0,Gf=new k,Xs=new pn,wn=new ye,uo=new k,Wr=new k,Ng=new k,Ug=new pn,Vf=new k(1,0,0),Wf=new k(0,1,0),Xf=new k(0,0,1),Yf={type:"added"},Og={type:"removed"},Ys={type:"childadded",child:null},bh={type:"childremoved",child:null},Ne=class n extends fn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Dg++}),this.uuid=Aa(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new k,e=new Dn,i=new pn,s=new k(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ye},normalMatrix:{value:new Yt}}),this.matrix=new ye,this.matrixWorld=new ye,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ea,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Xs.setFromAxisAngle(t,e),this.quaternion.multiply(Xs),this}rotateOnWorldAxis(t,e){return Xs.setFromAxisAngle(t,e),this.quaternion.premultiply(Xs),this}rotateX(t){return this.rotateOnAxis(Vf,t)}rotateY(t){return this.rotateOnAxis(Wf,t)}rotateZ(t){return this.rotateOnAxis(Xf,t)}translateOnAxis(t,e){return Gf.copy(t).applyQuaternion(this.quaternion),this.position.add(Gf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Vf,t)}translateY(t){return this.translateOnAxis(Wf,t)}translateZ(t){return this.translateOnAxis(Xf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(wn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?uo.copy(t):uo.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Wr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?wn.lookAt(Wr,uo,this.up):wn.lookAt(uo,Wr,this.up),this.quaternion.setFromRotationMatrix(wn),s&&(wn.extractRotation(s.matrixWorld),Xs.setFromRotationMatrix(wn),this.quaternion.premultiply(Xs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Wt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Yf),Ys.child=t,this.dispatchEvent(Ys),Ys.child=null):Wt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Og),bh.child=t,this.dispatchEvent(bh),bh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),wn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),wn.multiply(t.parent.matrixWorld)),t.applyMatrix4(wn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Yf),Ys.child=t,this.dispatchEvent(Ys),Ys.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wr,t,Ng),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wr,Ug,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),g=a(t.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ne.DEFAULT_UP=new k(0,1,0);Ne.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ne.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ii=class extends Ne{constructor(){super(),this.isGroup=!0,this.type="Group"}},Fg={type:"move"},cr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ii,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ii,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ii,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let y of t.hand.values()){let m=e.getJointPose(y,i),p=this._getHandJoint(l,y);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Fg)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new ii;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},qp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Jn={h:0,s:0,l:0},fo={h:0,s:0,l:0};function Sh(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Gt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=hi){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ne.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=ne.workingColorSpace){return this.r=t,this.g=e,this.b=i,ne.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=ne.workingColorSpace){if(t=wg(t,1),e=oe(e,0,1),i=oe(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Sh(a,r,t+1/3),this.g=Sh(a,r,t),this.b=Sh(a,r,t-1/3)}return ne.colorSpaceToWorking(this,s),this}setStyle(t,e=hi){function i(r){r!==void 0&&parseFloat(r)<1&&Bt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Bt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Bt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=hi){let i=qp[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Bt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=In(t.r),this.g=In(t.g),this.b=In(t.b),this}copyLinearToSRGB(t){return this.r=ir(t.r),this.g=ir(t.g),this.b=ir(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=hi){return ne.workingToColorSpace(ei.copy(this),t),Math.round(oe(ei.r*255,0,255))*65536+Math.round(oe(ei.g*255,0,255))*256+Math.round(oe(ei.b*255,0,255))}getHexString(t=hi){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ne.workingColorSpace){ne.workingToColorSpace(ei.copy(this),e);let i=ei.r,s=ei.g,r=ei.b,a=Math.max(i,s,r),o=Math.min(i,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case i:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-i)/u+2;break;case r:c=(i-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ne.workingColorSpace){return ne.workingToColorSpace(ei.copy(this),e),t.r=ei.r,t.g=ei.g,t.b=ei.b,t}getStyle(t=hi){ne.workingToColorSpace(ei.copy(this),t);let e=ei.r,i=ei.g,s=ei.b;return t!==hi?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Jn),this.setHSL(Jn.h+t,Jn.s+e,Jn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Jn),t.getHSL(fo);let i=gh(Jn.h,fo.h,e),s=gh(Jn.s,fo.s,e),r=gh(Jn.l,fo.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ei=new Gt;Gt.NAMES=qp;var ia=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new Gt(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},na=class extends Ne{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Dn,this.environmentIntensity=1,this.environmentRotation=new Dn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},$i=new k,Rn=new k,Mh=new k,An=new k,qs=new k,$s=new k,qf=new k,Th=new k,Eh=new k,wh=new k,Rh=new Te,Ah=new Te,Ch=new Te,Pn=class n{constructor(t=new k,e=new k,i=new k){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),$i.subVectors(t,e),s.cross($i);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){$i.subVectors(s,e),Rn.subVectors(i,e),Mh.subVectors(t,e);let a=$i.dot($i),o=$i.dot(Rn),c=$i.dot(Mh),l=Rn.dot(Rn),h=Rn.dot(Mh),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-o*h)*d,g=(a*h-o*c)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,An)===null?!1:An.x>=0&&An.y>=0&&An.x+An.y<=1}static getInterpolation(t,e,i,s,r,a,o,c){return this.getBarycoord(t,e,i,s,An)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,An.x),c.addScaledVector(a,An.y),c.addScaledVector(o,An.z),c)}static getInterpolatedAttribute(t,e,i,s,r,a){return Rh.setScalar(0),Ah.setScalar(0),Ch.setScalar(0),Rh.fromBufferAttribute(t,e),Ah.fromBufferAttribute(t,i),Ch.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Rh,r.x),a.addScaledVector(Ah,r.y),a.addScaledVector(Ch,r.z),a}static isFrontFacing(t,e,i,s){return $i.subVectors(i,e),Rn.subVectors(t,e),$i.cross(Rn).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return $i.subVectors(this.c,this.b),Rn.subVectors(this.a,this.b),$i.cross(Rn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;qs.subVectors(s,i),$s.subVectors(r,i),Th.subVectors(t,i);let c=qs.dot(Th),l=$s.dot(Th);if(c<=0&&l<=0)return e.copy(i);Eh.subVectors(t,s);let h=qs.dot(Eh),u=$s.dot(Eh);if(h>=0&&u<=h)return e.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),e.copy(i).addScaledVector(qs,a);wh.subVectors(t,r);let f=qs.dot(wh),g=$s.dot(wh);if(g>=0&&f<=g)return e.copy(r);let y=f*l-c*g;if(y<=0&&l>=0&&g<=0)return o=l/(l-g),e.copy(i).addScaledVector($s,o);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return qf.subVectors(r,s),o=(u-h)/(u-h+(f-g)),e.copy(s).addScaledVector(qf,o);let p=1/(m+y+d);return a=y*p,o=d*p,e.copy(i).addScaledVector(qs,a).addScaledVector($s,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Qn=class{constructor(t=new k(1/0,1/0,1/0),e=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Ji.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Ji.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Ji.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Ji):Ji.fromBufferAttribute(r,a),Ji.applyMatrix4(t.matrixWorld),this.expandByPoint(Ji);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),po.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),po.copy(i.boundingBox)),po.applyMatrix4(t.matrixWorld),this.union(po)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ji),Ji.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Xr),mo.subVectors(this.max,Xr),Js.subVectors(t.a,Xr),Zs.subVectors(t.b,Xr),Ks.subVectors(t.c,Xr),Zn.subVectors(Zs,Js),Kn.subVectors(Ks,Zs),_s.subVectors(Js,Ks);let e=[0,-Zn.z,Zn.y,0,-Kn.z,Kn.y,0,-_s.z,_s.y,Zn.z,0,-Zn.x,Kn.z,0,-Kn.x,_s.z,0,-_s.x,-Zn.y,Zn.x,0,-Kn.y,Kn.x,0,-_s.y,_s.x,0];return!Lh(e,Js,Zs,Ks,mo)||(e=[1,0,0,0,1,0,0,0,1],!Lh(e,Js,Zs,Ks,mo))?!1:(go.crossVectors(Zn,Kn),e=[go.x,go.y,go.z],Lh(e,Js,Zs,Ks,mo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ji).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ji).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Cn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Cn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Cn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Cn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Cn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Cn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Cn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Cn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Cn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Cn=[new k,new k,new k,new k,new k,new k,new k,new k],Ji=new k,po=new Qn,Js=new k,Zs=new k,Ks=new k,Zn=new k,Kn=new k,_s=new k,Xr=new k,mo=new k,go=new k,ys=new k;function Lh(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){ys.fromArray(n,r);let o=s.x*Math.abs(ys.x)+s.y*Math.abs(ys.y)+s.z*Math.abs(ys.z),c=t.dot(ys),l=e.dot(ys),h=i.dot(ys);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var De=new k,xo=new Jt,zg=0,Ii=class extends fn{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:zg++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Hp,this.updateRanges=[],this.gpuType=Qi,this.version=0,this._normalizationScale=t!==void 0?_u(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)xo.fromBufferAttribute(this,e),xo.applyMatrix3(t),this.setXY(e,xo.x,xo.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)De.fromBufferAttribute(this,e),De.applyMatrix3(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)De.fromBufferAttribute(this,e),De.applyMatrix4(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)De.fromBufferAttribute(this,e),De.applyNormalMatrix(t),this.setXYZ(e,De.x,De.y,De.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)De.fromBufferAttribute(this,e),De.transformDirection(t),this.setXYZ(e,De.x,De.y,De.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Rg(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Ag(t,this.array)}};var sa=class extends Ii{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var ra=class extends Ii{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var se=class extends Ii{constructor(t,e,i){super(new Float32Array(t),e,i)}},Bg=new Qn,Yr=new k,Ph=new k,Ss=class{constructor(t=new k,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Bg.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Yr.subVectors(t,this.center);let e=Yr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Yr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ph.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Yr.copy(t.center).add(Ph)),this.expandByPoint(Yr.copy(t.center).sub(Ph))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Hg=0,Bi=new ye,Ih=new Ne,js=new k,Pi=new Qn,qr=new Qn,qe=new k,we=class n extends fn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Hg++}),this.uuid=Aa(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Tg(t)?ra:sa)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Yt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Bi.makeRotationFromQuaternion(t),this.applyMatrix4(Bi),this}rotateX(t){return Bi.makeRotationX(t),this.applyMatrix4(Bi),this}rotateY(t){return Bi.makeRotationY(t),this.applyMatrix4(Bi),this}rotateZ(t){return Bi.makeRotationZ(t),this.applyMatrix4(Bi),this}translate(t,e,i){return Bi.makeTranslation(t,e,i),this.applyMatrix4(Bi),this}scale(t,e,i){return Bi.makeScale(t,e,i),this.applyMatrix4(Bi),this}lookAt(t){return Ih.lookAt(t),Ih.updateMatrix(),this.applyMatrix4(Ih.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(js).negate(),this.translate(js.x,js.y,js.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new se(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Bt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Qn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Wt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Pi.setFromBufferAttribute(r),this.morphTargetsRelative?(qe.addVectors(this.boundingBox.min,Pi.min),this.boundingBox.expandByPoint(qe),qe.addVectors(this.boundingBox.max,Pi.max),this.boundingBox.expandByPoint(qe)):(this.boundingBox.expandByPoint(Pi.min),this.boundingBox.expandByPoint(Pi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Wt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ss);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Wt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){let i=this.boundingSphere.center;if(Pi.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];qr.setFromBufferAttribute(o),this.morphTargetsRelative?(qe.addVectors(Pi.min,qr.min),Pi.expandByPoint(qe),qe.addVectors(Pi.max,qr.max),Pi.expandByPoint(qe)):(Pi.expandByPoint(qr.min),Pi.expandByPoint(qr.max))}Pi.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)qe.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(qe));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)qe.fromBufferAttribute(o,l),c&&(js.fromBufferAttribute(t,l),qe.add(js)),s=Math.max(s,i.distanceToSquared(qe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Wt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Wt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Ii(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(i.count);for(let P=0;P<i.count;P++)o[P]=new k,c[P]=new k;let h=new k,u=new k,d=new k,f=new Jt,g=new Jt,y=new Jt,m=new k,p=new k;function _(P,A,D){l[P]=l[A]=l[D]=1,h.fromBufferAttribute(i,P),u.fromBufferAttribute(i,A),d.fromBufferAttribute(i,D),f.fromBufferAttribute(r,P),g.fromBufferAttribute(r,A),y.fromBufferAttribute(r,D),u.sub(h),d.sub(h),g.sub(f),y.sub(f);let U=1/(g.x*y.y-y.x*g.y);isFinite(U)&&(m.copy(u).multiplyScalar(y.y).addScaledVector(d,-g.y).multiplyScalar(U),p.copy(d).multiplyScalar(g.x).addScaledVector(u,-y.x).multiplyScalar(U),o[P].add(m),o[A].add(m),o[D].add(m),c[P].add(p),c[A].add(p),c[D].add(p))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let P=0,A=T.length;P<A;++P){let D=T[P],U=D.start,G=D.count;for(let L=U,V=U+G;L<V;L+=3)_(t.getX(L+0),t.getX(L+1),t.getX(L+2))}let b=new k,R=new k,E=new k,x=new k;function M(P){E.fromBufferAttribute(s,P),x.copy(E);let A=o[P];b.copy(A),b.sub(E.multiplyScalar(E.dot(A))).normalize(),R.crossVectors(x,A);let U=R.dot(c[P])<0?-1:1;a.setXYZW(P,b.x,b.y,b.z,U)}for(let P=0,A=i.count;P<A;++P)l[P]&&M(P);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Ii(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new k,r=new k,a=new k,o=new k,c=new k,l=new k,h=new k,u=new k;if(t)for(let d=0,f=t.count;d<f;d+=3){let g=t.getX(d+0),y=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,y),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,g),c.fromBufferAttribute(i,y),l.fromBufferAttribute(i,m),o.add(h),c.add(h),l.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(y,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)qe.fromBufferAttribute(t,e),qe.normalize(),t.setXYZ(e,qe.x,qe.y,qe.z)}toNonIndexed(){function t(o,c){let l=o.array,h=o.itemSize,u=o.normalized,d=new l.constructor(c.length*h),f=0,g=0;for(let y=0,m=c.length;y<m;y++){o.isInterleavedBufferAttribute?f=c[y]*o.data.stride+o.offset:f=c[y]*h;for(let p=0;p<h;p++)d[g++]=l[f++]}return new Ii(d,h,u)}if(this.index===null)return Bt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,i);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=t(d,i);c.push(f)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var kh=new k,Gg=new k,Vg=new Yt,Zi=class{constructor(t=new k(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=kh.subVectors(i,e).cross(Gg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(kh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Vg.getNormalMatrix(t),s=this.coplanarPoint(kh).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Wg=0,mn=class extends fn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Wg++}),this.uuid=Aa(),this.name="",this.type="Material",this.blending=mr,this.side=rs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Zh,this.blendDst=Kh,this.blendEquation=As,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Gt(0,0,0),this.blendAlpha=0,this.depthFunc=nr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Np,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Oo,this.stencilZFail=Oo,this.stencilZPass=Oo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Bt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Bt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Gt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Zi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Jt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Jt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Ln=new k,Dh=new k,_o=new k,yo=new k,aa=class{constructor(t=new k,e=new k(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ln)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ln.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ln.copy(this.origin).addScaledVector(this.direction,e),Ln.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Dh.copy(t).add(e).multiplyScalar(.5),_o.copy(e).sub(t).normalize(),yo.copy(this.origin).sub(Dh);let r=t.distanceTo(e)*.5,a=-this.direction.dot(_o),o=yo.dot(this.direction),c=-yo.dot(_o),l=yo.lengthSq(),h=Math.abs(1-a*a),u,d,f,g;if(h>0)if(u=a*c-o,d=a*o-c,g=r*h,u>=0)if(d>=-g)if(d<=g){let y=1/h;u*=y,d*=y,f=u*(u+a*d+2*o)+d*(a*u+d+2*c)+l}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Dh).addScaledVector(_o,d),f}intersectSphere(t,e){if(t.radius<0)return null;Ln.subVectors(t.center,this.origin);let i=Ln.dot(this.direction),s=Ln.dot(Ln)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(i=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(i=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),i>c||o>s)||((o>i||i!==i)&&(i=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Ln)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,u=t.x-a.x,d=t.y-a.y,f=t.z-a.z,g=e.x-a.x,y=e.y-a.y,m=e.z-a.z,p=i.x-a.x,_=i.y-a.y,T=i.z-a.z,b=Math.abs(c),R=Math.abs(l),E=Math.abs(h),x,M,P,A,D,U,G,L,V,X,B,nt;if(b>=R&&b>=E?(P=c,U=u,V=g,nt=p,c>=0?(x=l,M=h,A=d,D=f,G=y,L=m,X=_,B=T):(x=h,M=l,A=f,D=d,G=m,L=y,X=T,B=_)):R>=E?(P=l,U=d,V=y,nt=_,l>=0?(x=h,M=c,A=f,D=u,G=m,L=g,X=T,B=p):(x=c,M=h,A=u,D=f,G=g,L=m,X=p,B=T)):(P=h,U=f,V=m,nt=T,h>=0?(x=c,M=l,A=u,D=d,G=g,L=y,X=p,B=_):(x=l,M=c,A=d,D=u,G=y,L=g,X=_,B=p)),P===0)return null;let W=x/P,j=M/P,et=1/P,Mt=A-W*U,Ht=D-j*U,q=G-W*V,mt=L-j*V,St=X-W*nt,kt=B-j*nt,gt=St*mt-kt*q,Xt=Mt*kt-Ht*St,be=q*Ht-mt*Mt;if(s){if(gt<0||Xt<0||be<0)return null}else if((gt<0||Xt<0||be<0)&&(gt>0||Xt>0||be>0))return null;let Ut=gt+Xt+be;if(Ut===0)return null;let le=et*(gt*U+Xt*V+be*nt);return(Ut>0?le<0:le>0)?null:this.at(le/Ut,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ue=class extends mn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Dn,this.combine=yc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},$f=new ye,vs=new aa,vo=new Ss,Jf=new k,bo=new k,So=new k,Mo=new k,Nh=new k,To=new k,Zf=new k,Eo=new k,jt=class extends Ne{constructor(t=new we,e=new Ue){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){To.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],u=r[c];h!==0&&(Nh.fromBufferAttribute(u,t),a?To.addScaledVector(Nh,h):To.addScaledVector(Nh.sub(e),h))}e.add(To)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),vo.copy(i.boundingSphere),vo.applyMatrix4(r),vs.copy(t.ray).recast(t.near),!(vo.containsPoint(vs.origin)===!1&&(vs.intersectSphere(vo,Jf)===null||vs.origin.distanceToSquared(Jf)>(t.far-t.near)**2))&&($f.copy(r).invert(),vs.copy(t.ray).applyMatrix4($f),!(i.boundingBox!==null&&vs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,vs)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,y=d.length;g<y;g++){let m=d[g],p=a[m.materialIndex],_=Math.max(m.start,f.start),T=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let b=_,R=T;b<R;b+=3){let E=o.getX(b),x=o.getX(b+1),M=o.getX(b+2);s=wo(this,p,t,i,l,h,u,E,x,M),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),y=Math.min(o.count,f.start+f.count);for(let m=g,p=y;m<p;m+=3){let _=o.getX(m),T=o.getX(m+1),b=o.getX(m+2);s=wo(this,a,t,i,l,h,u,_,T,b),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,y=d.length;g<y;g++){let m=d[g],p=a[m.materialIndex],_=Math.max(m.start,f.start),T=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let b=_,R=T;b<R;b+=3){let E=b,x=b+1,M=b+2;s=wo(this,p,t,i,l,h,u,E,x,M),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),y=Math.min(c.count,f.start+f.count);for(let m=g,p=y;m<p;m+=3){let _=m,T=m+1,b=m+2;s=wo(this,a,t,i,l,h,u,_,T,b),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Xg(n,t,e,i,s,r,a,o){let c;if(t.side===Ke?c=i.intersectTriangle(a,r,s,!0,o):c=i.intersectTriangle(s,r,a,t.side===rs,o),c===null)return null;Eo.copy(o),Eo.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(Eo);return l<e.near||l>e.far?null:{distance:l,point:Eo.clone(),object:n}}function wo(n,t,e,i,s,r,a,o,c,l){n.getVertexPosition(o,bo),n.getVertexPosition(c,So),n.getVertexPosition(l,Mo);let h=Xg(n,t,e,i,bo,So,Mo,Zf);if(h){let u=new k;Pn.getBarycoord(Zf,bo,So,Mo,u),s&&(h.uv=Pn.getInterpolatedAttribute(s,o,c,l,u,new Jt)),r&&(h.uv1=Pn.getInterpolatedAttribute(r,o,c,l,u,new Jt)),a&&(h.normal=Pn.getInterpolatedAttribute(a,o,c,l,u,new k),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new k,materialIndex:0};Pn.getNormal(bo,So,Mo,d.normal),h.face=d,h.barycoord=u}return h}var jo=class extends fi{constructor(t=null,e=1,i=1,s,r,a,o,c,l=$e,h=$e,u,d){super(null,a,o,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var bs=new Ss,Yg=new Jt(.5,.5),Ro=new k,ts=class{constructor(t=new Zi,e=new Zi,i=new Zi,s=new Zi,r=new Zi,a=new Zi){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Hi,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],u=r[5],d=r[6],f=r[7],g=r[8],y=r[9],m=r[10],p=r[11],_=r[12],T=r[13],b=r[14],R=r[15];if(s[0].setComponents(l-a,f-h,p-g,R-_).normalize(),s[1].setComponents(l+a,f+h,p+g,R+_).normalize(),s[2].setComponents(l+o,f+u,p+y,R+T).normalize(),s[3].setComponents(l-o,f-u,p-y,R-T).normalize(),i)s[4].setComponents(c,d,m,b).normalize(),s[5].setComponents(l-c,f-d,p-m,R-b).normalize();else if(s[4].setComponents(l-c,f-d,p-m,R-b).normalize(),e===Hi)s[5].setComponents(l+c,f+d,p+m,R+b).normalize();else if(e===rr)s[5].setComponents(c,d,m,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),bs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),bs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(bs)}intersectsSprite(t){bs.center.set(0,0,0);let e=Yg.distanceTo(t.center);return bs.radius=.7071067811865476+e,bs.applyMatrix4(t.matrixWorld),this.intersectsSphere(bs)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Ro.x=s.normal.x>0?t.max.x:t.min.x,Ro.y=s.normal.y>0?t.max.y:t.min.y,Ro.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ro)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Kf=new ye,Qo=class n{constructor(){this.coordinateSystem=Hi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Kf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new ts),i[s].setFromProjectionMatrix(Kf,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ts),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var lr=class extends mn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Gt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},tc=new k,ec=new k,jf=new ye,$r=new aa,Ao=new Ss,Uh=new k,Qf=new k,Ms=class extends Ne{constructor(t=new we,e=new lr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)tc.fromBufferAttribute(e,s-1),ec.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=tc.distanceTo(ec);t.setAttribute("lineDistance",new se(i,1))}else Bt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ao.copy(i.boundingSphere),Ao.applyMatrix4(s),Ao.radius+=r,t.ray.intersectsSphere(Ao)===!1)return;jf.copy(s).invert(),$r.copy(t.ray).applyMatrix4(jf);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){let f=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let y=f,m=g-1;y<m;y+=l){let p=h.getX(y),_=h.getX(y+1),T=Co(this,t,$r,c,p,_,y);T&&e.push(T)}if(this.isLineLoop){let y=h.getX(g-1),m=h.getX(f),p=Co(this,t,$r,c,y,m,g-1);p&&e.push(p)}}else{let f=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let y=f,m=g-1;y<m;y+=l){let p=Co(this,t,$r,c,y,y+1,y);p&&e.push(p)}if(this.isLineLoop){let y=Co(this,t,$r,c,g-1,f,g-1);y&&e.push(y)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Co(n,t,e,i,s,r,a){let o=n.geometry.attributes.position;if(tc.fromBufferAttribute(o,s),ec.fromBufferAttribute(o,r),e.distanceSqToSegment(tc,ec,Uh,Qf)>i)return;Uh.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(Uh);if(!(l<t.near||l>t.far))return{distance:l,point:Qf.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}var tp=new k,ep=new k,oa=class extends Ms{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)tp.fromBufferAttribute(e,s),ep.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+tp.distanceTo(ep);t.setAttribute("lineDistance",new se(i,1))}else Bt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var ca=class extends fi{constructor(t=[],e=Cs,i,s,r,a,o,c,l,h){super(t,e,i,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ts=class extends fi{constructor(t,e,i,s,r,a,o,c,l){super(t,e,i,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Nn=class extends fi{constructor(t,e,i=ji,s,r,a,o=$e,c=$e,l,h=kn,u=1){if(h!==kn&&h!==On)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,a,o,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new or(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},la=class extends Nn{constructor(t,e=ji,i=Cs,s,r,a=$e,o=$e,c,l=kn){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,i,s,r,a,o,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ha=class extends fi{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ni=class n extends we{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,i,e,t,a,r,0),g("z","y","x",1,-1,i,e,-t,a,r,1),g("x","z","y",1,1,t,i,e,s,a,2),g("x","z","y",1,-1,t,i,-e,s,a,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new se(l,3)),this.setAttribute("normal",new se(h,3)),this.setAttribute("uv",new se(u,2));function g(y,m,p,_,T,b,R,E,x,M,P){let A=b/x,D=R/M,U=b/2,G=R/2,L=E/2,V=x+1,X=M+1,B=0,nt=0,W=new k;for(let j=0;j<X;j++){let et=j*D-G;for(let Mt=0;Mt<V;Mt++){let Ht=Mt*A-U;W[y]=Ht*_,W[m]=et*T,W[p]=L,l.push(W.x,W.y,W.z),W[y]=0,W[m]=0,W[p]=E>0?1:-1,h.push(W.x,W.y,W.z),u.push(Mt/x),u.push(1-j/M),B+=1}}for(let j=0;j<M;j++)for(let et=0;et<x;et++){let Mt=d+et+V*j,Ht=d+et+V*(j+1),q=d+(et+1)+V*(j+1),mt=d+(et+1)+V*j;c.push(Mt,Ht,mt),c.push(Ht,q,mt),nt+=6}o.addGroup(f,nt,P),f+=nt,d+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},gn=class n extends we{constructor(t=1,e=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:i,radialSegments:s,heightSegments:r},e=Math.max(0,e),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],c=[],l=[],h=e/2,u=Math.PI/2*t,d=e,f=2*u+d,g=i*2+r,y=s+1,m=new k,p=new k;for(let _=0;_<=g;_++){let T=0,b=0,R=0,E=0;if(_<=i){let P=_/i,A=P*Math.PI/2;b=-h-t*Math.cos(A),R=t*Math.sin(A),E=-t*Math.cos(A),T=P*u}else if(_<=i+r){let P=(_-i)/r;b=-h+P*e,R=t,E=0,T=u+P*d}else{let P=(_-i-r)/i,A=P*Math.PI/2;b=h+t*Math.sin(A),R=t*Math.cos(A),E=t*Math.sin(A),T=u+d+P*u}let x=Math.max(0,Math.min(1,T/f)),M=0;_===0?M=.5/s:_===g&&(M=-.5/s);for(let P=0;P<=s;P++){let A=P/s,D=A*Math.PI*2,U=Math.sin(D),G=Math.cos(D);p.x=-R*G,p.y=b,p.z=R*U,o.push(p.x,p.y,p.z),m.set(-R*G,E,R*U),m.normalize(),c.push(m.x,m.y,m.z),l.push(A+M,x)}if(_>0){let P=(_-1)*y;for(let A=0;A<s;A++){let D=P+A,U=P+A+1,G=_*y+A,L=_*y+A+1;a.push(D,U,G),a.push(U,L,G)}}}this.setIndex(a),this.setAttribute("position",new se(o,3)),this.setAttribute("normal",new se(c,3)),this.setAttribute("uv",new se(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},ua=class n extends we{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],c=[],l=new k,h=new Jt;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=i+u/e*s;l.x=t*Math.cos(f),l.y=t*Math.sin(f),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new se(a,3)),this.setAttribute("normal",new se(o,3)),this.setAttribute("uv",new se(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},es=class n extends we{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],g=0,y=[],m=i/2,p=0;_(),a===!1&&(t>0&&T(!0),e>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new se(u,3)),this.setAttribute("normal",new se(d,3)),this.setAttribute("uv",new se(f,2));function _(){let b=new k,R=new k,E=0,x=(e-t)/i;for(let M=0;M<=r;M++){let P=[],A=M/r,D=A*(e-t)+t;for(let U=0;U<=s;U++){let G=U/s,L=G*c+o,V=Math.sin(L),X=Math.cos(L);R.x=D*V,R.y=-A*i+m,R.z=D*X,u.push(R.x,R.y,R.z),b.set(V,x,X).normalize(),d.push(b.x,b.y,b.z),f.push(G,1-A),P.push(g++)}y.push(P)}for(let M=0;M<s;M++)for(let P=0;P<r;P++){let A=y[P][M],D=y[P+1][M],U=y[P+1][M+1],G=y[P][M+1];(t>0||P!==0)&&(h.push(A,D,G),E+=3),(e>0||P!==r-1)&&(h.push(D,U,G),E+=3)}l.addGroup(p,E,0),p+=E}function T(b){let R=g,E=new Jt,x=new k,M=0,P=b===!0?t:e,A=b===!0?1:-1;for(let U=1;U<=s;U++)u.push(0,m*A,0),d.push(0,A,0),f.push(.5,.5),g++;let D=g;for(let U=0;U<=s;U++){let L=U/s*c+o,V=Math.cos(L),X=Math.sin(L);x.x=P*X,x.y=m*A,x.z=P*V,u.push(x.x,x.y,x.z),d.push(0,A,0),E.x=V*.5+.5,E.y=X*.5*A+.5,f.push(E.x,E.y),g++}for(let U=0;U<s;U++){let G=R+U,L=D+U;b===!0?h.push(L,L+1,G):h.push(L+1,L,G),M+=3}l.addGroup(p,M,b===!0?1:2),p+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Es=class n extends es{constructor(t=1,e=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ic=class n extends we{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],a=[];o(s),l(i),h(),this.setAttribute("position",new se(r,3)),this.setAttribute("normal",new se(r.slice(),3)),this.setAttribute("uv",new se(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let T=new k,b=new k,R=new k;for(let E=0;E<e.length;E+=3)f(e[E+0],T),f(e[E+1],b),f(e[E+2],R),c(T,b,R,_)}function c(_,T,b,R){let E=R+1,x=[];for(let M=0;M<=E;M++){x[M]=[];let P=_.clone().lerp(b,M/E),A=T.clone().lerp(b,M/E),D=E-M;for(let U=0;U<=D;U++)U===0&&M===E?x[M][U]=P:x[M][U]=P.clone().lerp(A,U/D)}for(let M=0;M<E;M++)for(let P=0;P<2*(E-M)-1;P++){let A=Math.floor(P/2);P%2===0?(d(x[M][A+1]),d(x[M+1][A]),d(x[M][A])):(d(x[M][A+1]),d(x[M+1][A+1]),d(x[M+1][A]))}}function l(_){let T=new k;for(let b=0;b<r.length;b+=3)T.x=r[b+0],T.y=r[b+1],T.z=r[b+2],T.normalize().multiplyScalar(_),r[b+0]=T.x,r[b+1]=T.y,r[b+2]=T.z}function h(){let _=new k;for(let T=0;T<r.length;T+=3){_.x=r[T+0],_.y=r[T+1],_.z=r[T+2];let b=m(_)/2/Math.PI+.5,R=p(_)/Math.PI+.5;a.push(b,1-R)}g(),u()}function u(){for(let _=0;_<a.length;_+=6){let T=a[_+0],b=a[_+2],R=a[_+4],E=Math.max(T,b,R),x=Math.min(T,b,R);E>.9&&x<.1&&(T<.2&&(a[_+0]+=1),b<.2&&(a[_+2]+=1),R<.2&&(a[_+4]+=1))}}function d(_){r.push(_.x,_.y,_.z)}function f(_,T){let b=_*3;T.x=t[b+0],T.y=t[b+1],T.z=t[b+2]}function g(){let _=new k,T=new k,b=new k,R=new k,E=new Jt,x=new Jt,M=new Jt;for(let P=0,A=0;P<r.length;P+=9,A+=6){_.set(r[P+0],r[P+1],r[P+2]),T.set(r[P+3],r[P+4],r[P+5]),b.set(r[P+6],r[P+7],r[P+8]),E.set(a[A+0],a[A+1]),x.set(a[A+2],a[A+3]),M.set(a[A+4],a[A+5]),R.copy(_).add(T).add(b).divideScalar(3);let D=m(R);y(E,A+0,_,D),y(x,A+2,T,D),y(M,A+4,b,D)}}function y(_,T,b,R){R<0&&_.x===1&&(a[T]=_.x-1),b.x===0&&b.z===0&&(a[T]=R/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}};var Lo=new k,Po=new k,Oh=new k,Io=new Pn,da=class extends we{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let s=Math.pow(10,4),r=Math.cos(Fo*e),a=t.getIndex(),o=t.getAttribute("position"),c=a?a.count:o.count,l=[0,0,0],h=["a","b","c"],u=new Array(3),d=new Map,f=[];for(let g=0;g<c;g+=3){a?(l[0]=a.getX(g),l[1]=a.getX(g+1),l[2]=a.getX(g+2)):(l[0]=g,l[1]=g+1,l[2]=g+2);let{a:y,b:m,c:p}=Io;if(y.fromBufferAttribute(o,l[0]),m.fromBufferAttribute(o,l[1]),p.fromBufferAttribute(o,l[2]),Io.getNormal(Oh),u[0]=`${Math.round(y.x*s)},${Math.round(y.y*s)},${Math.round(y.z*s)}`,u[1]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,u[2]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let _=0;_<3;_++){let T=(_+1)%3,b=u[_],R=u[T],E=Io[h[_]],x=Io[h[T]],M=`${b}_${R}`,P=`${R}_${b}`,A=d.get(P);A?(Oh.dot(A.normal)<=r&&(f.push(E.x,E.y,E.z),f.push(x.x,x.y,x.z)),d.set(P,null)):d.has(M)||d.set(M,{index0:l[_],index1:l[T],normal:Oh.clone()})}}for(let g of d.values())if(g){let{index0:y,index1:m}=g;Lo.fromBufferAttribute(o,y),Po.fromBufferAttribute(o,m),f.push(Lo.x,Lo.y,Lo.z),f.push(Po.x,Po.y,Po.z)}this.setAttribute("position",new se(f,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};var hr=class n extends ic{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var xn=class n extends we{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),c=Math.floor(s),l=o+1,h=c+1,u=t/o,d=e/c,f=[],g=[],y=[],m=[];for(let p=0;p<h;p++){let _=p*d-a;for(let T=0;T<l;T++){let b=T*u-r;g.push(b,-_,0),y.push(0,0,1),m.push(T/o),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let _=0;_<o;_++){let T=_+l*p,b=_+l*(p+1),R=_+1+l*(p+1),E=_+1+l*p;f.push(T,b,E),f.push(b,R,E)}this.setIndex(f),this.setAttribute("position",new se(g,3)),this.setAttribute("normal",new se(y,3)),this.setAttribute("uv",new se(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},ur=class n extends we{constructor(t=.5,e=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],c=[],l=[],h=[],u=t,d=(e-t)/s,f=new k,g=new Jt;for(let y=0;y<=s;y++){for(let m=0;m<=i;m++){let p=r+m/i*a;f.x=u*Math.cos(p),f.y=u*Math.sin(p),c.push(f.x,f.y,f.z),l.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,h.push(g.x,g.y)}u+=d}for(let y=0;y<s;y++){let m=y*(i+1);for(let p=0;p<i;p++){let _=p+m,T=_,b=_+i+1,R=_+i+2,E=_+1;o.push(T,b,E),o.push(b,R,E)}}this.setIndex(o),this.setAttribute("position",new se(c,3)),this.setAttribute("normal",new se(l,3)),this.setAttribute("uv",new se(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Ki=class n extends we{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let c=Math.min(a+o,Math.PI),l=0,h=[],u=new k,d=new k,f=[],g=[],y=[],m=[];for(let p=0;p<=i;p++){let _=[],T=p/i,b=a+T*o,R=t*Math.cos(b),E=Math.sqrt(t*t-R*R),x=0;p===0&&a===0?x=.5/e:p===i&&c===Math.PI&&(x=-.5/e);for(let M=0;M<=e;M++){let P=M/e,A=s+P*r;u.x=-E*Math.cos(A),u.y=R,u.z=E*Math.sin(A),g.push(u.x,u.y,u.z),d.copy(u).normalize(),y.push(d.x,d.y,d.z),m.push(P+x,1-T),_.push(l++)}h.push(_)}for(let p=0;p<i;p++)for(let _=0;_<e;_++){let T=h[p][_+1],b=h[p][_],R=h[p+1][_],E=h[p+1][_+1];(p!==0||a>0)&&f.push(T,b,E),(p!==i-1||c<Math.PI)&&f.push(b,R,E)}this.setIndex(f),this.setAttribute("position",new se(g,3)),this.setAttribute("normal",new se(y,3)),this.setAttribute("uv",new se(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ws=class n extends we{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let c=[],l=[],h=[],u=[],d=new k,f=new k,g=new k;for(let y=0;y<=i;y++){let m=a+y/i*o;for(let p=0;p<=s;p++){let _=p/s*r;f.x=(t+e*Math.cos(m))*Math.cos(_),f.y=(t+e*Math.cos(m))*Math.sin(_),f.z=e*Math.sin(m),l.push(f.x,f.y,f.z),d.x=t*Math.cos(_),d.y=t*Math.sin(_),g.subVectors(f,d).normalize(),h.push(g.x,g.y,g.z),u.push(p/s),u.push(y/i)}}for(let y=1;y<=i;y++)for(let m=1;m<=s;m++){let p=(s+1)*y+m-1,_=(s+1)*(y-1)+m-1,T=(s+1)*(y-1)+m,b=(s+1)*y+m;c.push(p,_,b),c.push(_,T,b)}this.setIndex(c),this.setAttribute("position",new se(l,3)),this.setAttribute("normal",new se(h,3)),this.setAttribute("uv",new se(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Ps(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(ip(s))s.isRenderTargetTexture?(Bt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(ip(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function si(n){let t={};for(let e=0;e<n.length;e++){let i=Ps(n[e]);for(let s in i)t[s]=i[s]}return t}function ip(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function qg(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function yu(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ne.workingColorSpace}var $p={clone:Ps,merge:si},$g=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Jg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,_n=class extends mn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=$g,this.fragmentShader=Jg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ps(t.uniforms),this.uniformsGroups=qg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new Gt().setHex(s.value);break;case"v2":this.uniforms[i].value=new Jt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new k().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Te().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Yt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new ye().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},nc=class extends _n{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Gi=class extends mn{constructor(t){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Gt(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ra,this.normalScale=new Jt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.gradientMap=t.gradientMap,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var dr=class extends mn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ra,this.normalScale=new Jt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Dn,this.combine=yc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},sc=class extends mn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=kp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},rc=class extends mn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Qs(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function ko(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var is=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];i:{t:{let a;e:{n:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break i}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ac=class extends is{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Bh,endingEnd:Bh}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Hh:r=t,o=2*e-i;break;case Gh:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Hh:a=t,c=2*i-e;break;case Gh:a=1,c=i+s[1]-s[0];break;default:a=t-1,c=e}let l=(i-e)*.5,h=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(i-e)/(s-e),y=g*g,m=y*g,p=-d*m+2*d*y-d*g,_=(1+d)*m+(-1.5-2*d)*y+(-.5+d)*g+1,T=(-1-f)*m+(1.5+f)*y+.5*g,b=f*m-f*y;for(let R=0;R!==o;++R)r[R]=p*a[h+R]+_*a[l+R]+T*a[c+R]+b*a[u+R];return r}},oc=class extends is{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=(i-e)/(s-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[l+d]*u+a[c+d]*h;return r}},cc=class extends is{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},lc=class extends is{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let g=(i-e)/(s-e),y=1-g;for(let m=0;m!==o;++m)r[m]=a[l+m]*y+a[c+m]*g;return r}let d=o*2,f=t-1;for(let g=0;g!==o;++g){let y=a[l+g],m=a[c+g],p=f*d+g*2,_=u[p],T=u[p+1],b=t*d+g*2,R=h[b],E=h[b+1],x=Kg(i,e,_,R,s);r[g]=Jp(x,y,T,E,m)}return r}};function Jp(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function Zg(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function Kg(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let o=Jp(r,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;let c=Zg(r,t,e,i,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var Di=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Qs(e,this.TimeBufferType),this.values=Qs(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Qs(t.times,Array),values:Qs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),ko(t.settings)&&(i.settings={inTangents:Qs(t.settings.inTangents,Array),outTangents:Qs(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new cc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new oc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ac(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new lc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Zr:e=this.InterpolantFactoryMethodDiscrete;break;case qo:e=this.InterpolantFactoryMethodLinear;break;case Uo:e=this.InterpolantFactoryMethodSmooth;break;case zh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Bt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Zr;case this.InterpolantFactoryMethodLinear:return qo;case this.InterpolantFactoryMethodSmooth:return Uo;case this.InterpolantFactoryMethodBezier:return zh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;ko(this.settings)&&(np(this.settings.inTangents,t),np(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;ko(this.settings)&&(sp(this.settings.inTangents,t),sp(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Wt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Wt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){Wt("KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){Wt("KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&Eg(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){Wt("KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Uo,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],h=t[o+1];if(l!==h&&(o!==1||l!==t[0]))if(s)c=!0;else{let u=o*i,d=u-i,f=u+i;for(let g=0;g!==i;++g){let y=e[u+g];if(y!==e[d+g]||y!==e[f+g]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let u=o*i,d=a*i;for(let f=0;f!==i;++f)e[d+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,c=a*i,l=0;l!==i;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,ko(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function np(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function sp(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}Di.prototype.ValueTypeName="";Di.prototype.TimeBufferType=Float32Array;Di.prototype.ValueBufferType=Float32Array;Di.prototype.DefaultInterpolation=qo;var ns=class extends Di{constructor(t,e,i){super(t,e,i)}};ns.prototype.ValueTypeName="bool";ns.prototype.ValueBufferType=Array;ns.prototype.DefaultInterpolation=Zr;ns.prototype.InterpolantFactoryMethodLinear=void 0;ns.prototype.InterpolantFactoryMethodSmooth=void 0;var hc=class extends Di{constructor(t,e,i,s){super(t,e,i,s)}};hc.prototype.ValueTypeName="color";var uc=class extends Di{constructor(t,e,i,s){super(t,e,i,s)}};uc.prototype.ValueTypeName="number";var dc=class extends is{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-e)/(s-e),l=t*o;for(let h=l+o;l!==h;l+=4)pn.slerpFlat(r,0,a,l-o,a,l,c);return r}},fa=class extends Di{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new dc(this.times,this.values,this.getValueSize(),t)}};fa.prototype.ValueTypeName="quaternion";fa.prototype.InterpolantFactoryMethodSmooth=void 0;var ss=class extends Di{constructor(t,e,i){super(t,e,i)}};ss.prototype.ValueTypeName="string";ss.prototype.ValueBufferType=Array;ss.prototype.DefaultInterpolation=Zr;ss.prototype.InterpolantFactoryMethodLinear=void 0;ss.prototype.InterpolantFactoryMethodSmooth=void 0;var fc=class extends Di{constructor(t,e,i,s){super(t,e,i,s)}};fc.prototype.ValueTypeName="vector";var pc=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],g=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Zp=new pc,mc=class{constructor(t){this.manager=t!==void 0?t:Zp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};mc.DEFAULT_MATERIAL_NAME="__DEFAULT";var pa=class extends Ne{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Gt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},ma=class extends pa{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ne.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Gt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Fh=new ye,rp=new k,ap=new k,gc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Jt(512,512),this.mapType=vi,this.map=null,this.mapPass=null,this.matrix=new ye,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ts,this._frameExtents=new Jt(1,1),this._viewportCount=1,this._viewports=[new Te(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;rp.setFromMatrixPosition(t.matrixWorld),e.position.copy(rp),ap.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ap),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){Fh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Fh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===rr||t.reversedDepth?e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),e.multiply(Fh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Do=new k,No=new pn,un=new k,ga=class extends Ne{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ye,this.projectionMatrix=new ye,this.projectionMatrixInverse=new ye,this.coordinateSystem=Hi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Do,No,un),un.x===1&&un.y===1&&un.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Do,No,un.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(Do,No,un),un.x===1&&un.y===1&&un.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Do,No,un.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},jn=new k,op=new Jt,cp=new Jt,ui=class extends ga{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=$o*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Fo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return $o*2*Math.atan(Math.tan(Fo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){jn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(jn.x,jn.y).multiplyScalar(-t/jn.z),jn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(jn.x,jn.y).multiplyScalar(-t/jn.z)}getViewSize(t,e){return this.getViewBounds(t,op,cp),e.subVectors(cp,op)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Fo*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*i/l,s*=a.width/c,i*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var xa=class extends ga{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Vh=class extends gc{constructor(){super(new xa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},_a=class extends pa{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ne.DEFAULT_UP),this.updateMatrix(),this.target=new Ne,this.shadow=new Vh}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var tr=-90,er=1,fr=class extends Ne{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ui(tr,er,t,e);s.layers=this.layers,this.add(s);let r=new ui(tr,er,t,e);r.layers=this.layers,this.add(r);let a=new ui(tr,er,t,e);a.layers=this.layers,this.add(a);let o=new ui(tr,er,t,e);o.layers=this.layers,this.add(o);let c=new ui(tr,er,t,e);c.layers=this.layers,this.add(c);let l=new ui(tr,er,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===Hi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===rr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let y=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(i,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),i.texture.mipmapsAutoUpdate=y,t.setRenderTarget(i,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},xc=class extends ui{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var vu="\\[\\]\\.:\\/",jg=new RegExp("["+vu+"]","g"),bu="[^"+vu+"]",Qg="[^"+vu.replace("\\.","")+"]",tx=/((?:WC+[\/:])*)/.source.replace("WC",bu),ex=/(WCOD+)?/.source.replace("WCOD",Qg),ix=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",bu),nx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",bu),sx=new RegExp("^"+tx+ex+ix+nx+"$"),rx=["material","materials","bones","map"],Wh=class{constructor(t,e,i){let s=i||_e.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},_e=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(jg,"")}static parseTrackName(t){let e=sx.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);rx.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=i(o.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Bt("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){Wt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Wt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Wt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Wt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Wt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Wt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){Wt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;Wt("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Wt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Wt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};_e.Composite=Wh;_e.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};_e.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};_e.prototype.GetterByBindingType=[_e.prototype._getValue_direct,_e.prototype._getValue_array,_e.prototype._getValue_arrayElement,_e.prototype._getValue_toArray];_e.prototype.SetterByBindingTypeAndVersioning=[[_e.prototype._setValue_direct,_e.prototype._setValue_direct_setNeedsUpdate,_e.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_array,_e.prototype._setValue_array_setNeedsUpdate,_e.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_arrayElement,_e.prototype._setValue_arrayElement_setNeedsUpdate,_e.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_fromArray,_e.prototype._setValue_fromArray_setNeedsUpdate,_e.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var gM=new Float32Array(1);var Ru=class Ru{constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};Ru.prototype.isMatrix2=!0;var Xh=Ru;function Su(n,t,e,i){let s=ax(i);switch(e){case hu:return n*t;case du:return n*t/s.components*s.byteLength;case wc:return n*t/s.components*s.byteLength;case as:return n*t*2/s.components*s.byteLength;case Rc:return n*t*2/s.components*s.byteLength;case uu:return n*t*3/s.components*s.byteLength;case en:return n*t*4/s.components*s.byteLength;case Ac:return n*t*4/s.components*s.byteLength;case ba:case Sa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ma:case Ta:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Lc:case Ic:return Math.max(n,16)*Math.max(t,8)/4;case Cc:case Pc:return Math.max(n,8)*Math.max(t,8)/2;case kc:case Dc:case Uc:case Oc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Nc:case Ea:case Fc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case zc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Bc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Hc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Gc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Vc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Wc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Xc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Yc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case qc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case $c:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Jc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Zc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Kc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case jc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Qc:case tl:case el:return Math.ceil(n/4)*Math.ceil(t/4)*16;case il:case nl:return Math.ceil(n/4)*Math.ceil(t/4)*8;case wa:case sl:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ax(n){switch(n){case vi:case au:return{byteLength:1,components:1};case xr:case ou:case tn:return{byteLength:2,components:1};case Tc:case Ec:return{byteLength:2,components:4};case ji:case Mc:case Qi:return{byteLength:4,components:1};case cu:case lu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Bt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function _m(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function cx(n){let t=new WeakMap;function e(o,c){let l=o.array,h=o.usage,u=l.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,l,h),o.onUploadCallback();let f;if(l instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=n.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=n.SHORT;else if(l instanceof Uint32Array)f=n.UNSIGNED_INT;else if(l instanceof Int32Array)f=n.INT;else if(l instanceof Int8Array)f=n.BYTE;else if(l instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,c,l){let h=c.array,u=c.updateRanges;if(n.bindBuffer(l,o),u.length===0)n.bufferSubData(l,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],y=u[f];y.start<=g.start+g.count+1?g.count=Math.max(g.count,y.start+y.count-g.start):(++d,u[d]=y)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let y=u[f];n.bufferSubData(l,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(n.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var lx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,hx=`#ifdef USE_ALPHAHASH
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
#endif`,ux=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,dx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,fx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,px=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,mx=`#ifdef USE_AOMAP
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
#endif`,gx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,xx=`#ifdef USE_BATCHING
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
#endif`,_x=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,yx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,vx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Sx=`#ifdef USE_IRIDESCENCE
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
#endif`,Mx=`#ifdef USE_BUMPMAP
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
#endif`,Tx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ex=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,wx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Rx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ax=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Cx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Lx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Px=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Ix=`#define PI 3.141592653589793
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
} // validated`,kx=`vec3 transformedNormal = objectNormal;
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
#endif`,Dx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Nx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ux=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ox=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Fx="gl_FragColor = linearToOutputTexel( gl_FragColor );",zx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Bx=`#ifdef USE_ENVMAP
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
#endif`,Hx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Gx=`#ifdef USE_ENVMAP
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
#endif`,Vx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Wx=`#ifdef USE_ENVMAP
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
#endif`,Xx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Yx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,qx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,$x=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Jx=`#ifdef USE_GRADIENTMAP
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
}`,Zx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Kx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,jx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Qx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,t_=`#ifdef USE_ENVMAP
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
#endif`,e_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,i_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,n_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,s_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,r_=`PhysicalMaterial material;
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
#endif`,a_=`uniform sampler2D dfgLUT;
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
}`,o_=`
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
#endif`,c_=`#if defined( RE_IndirectDiffuse )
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
#endif`,l_=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,h_=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,u_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,d_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,f_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,p_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,m_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,g_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,x_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,__=`#if defined( USE_POINTS_UV )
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
#endif`,y_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,v_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,b_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,S_=`#if defined( USE_MORPHCOLORS )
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
#endif`,M_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,T_=`#ifdef USE_MORPHTARGETS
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
#endif`,E_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,w_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,R_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,A_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,C_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,L_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,P_=`#ifdef USE_NORMALMAP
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
#endif`,I_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,k_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,D_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,N_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,U_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,O_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,F_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,z_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,B_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,H_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,G_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,V_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,W_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,X_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Y_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,q_=`float getShadowMask() {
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
}`,$_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,J_=`#ifdef USE_SKINNING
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
#endif`,Z_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,K_=`#ifdef USE_SKINNING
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
#endif`,j_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Q_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ty=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ey=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,iy=`#ifdef USE_TRANSMISSION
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
#endif`,ny=`#ifdef USE_TRANSMISSION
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
#endif`,sy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ry=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ay=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,oy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,cy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ly=`uniform sampler2D t2D;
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
}`,hy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,uy=`uniform float backgroundBlurriness;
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
}`,dy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,py=`#include <common>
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
}`,my=`#if DEPTH_PACKING == 3200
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
}`,gy=`#define DISTANCE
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
}`,xy=`#define DISTANCE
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
}`,_y=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,yy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vy=`uniform float scale;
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
}`,by=`uniform vec3 diffuse;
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
}`,Sy=`#include <common>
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
}`,My=`uniform vec3 diffuse;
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
}`,Ty=`#define LAMBERT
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
}`,Ey=`#define LAMBERT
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
}`,wy=`#define MATCAP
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
}`,Ry=`#define MATCAP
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
}`,Ay=`#define NORMAL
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
}`,Cy=`#define NORMAL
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
}`,Ly=`#define PHONG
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
}`,Py=`#define PHONG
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
}`,Iy=`#define STANDARD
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
}`,ky=`#define STANDARD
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
}`,Dy=`#define TOON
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
}`,Ny=`#define TOON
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
}`,Uy=`uniform float size;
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
}`,Oy=`uniform vec3 diffuse;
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
}`,Fy=`#include <common>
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
}`,zy=`uniform vec3 color;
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
}`,By=`uniform float rotation;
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
}`,Hy=`uniform vec3 diffuse;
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
}`,Qt={alphahash_fragment:lx,alphahash_pars_fragment:hx,alphamap_fragment:ux,alphamap_pars_fragment:dx,alphatest_fragment:fx,alphatest_pars_fragment:px,aomap_fragment:mx,aomap_pars_fragment:gx,batching_pars_vertex:xx,batching_vertex:_x,begin_vertex:yx,beginnormal_vertex:vx,bsdfs:bx,iridescence_fragment:Sx,bumpmap_pars_fragment:Mx,clipping_planes_fragment:Tx,clipping_planes_pars_fragment:Ex,clipping_planes_pars_vertex:wx,clipping_planes_vertex:Rx,color_fragment:Ax,color_pars_fragment:Cx,color_pars_vertex:Lx,color_vertex:Px,common:Ix,defaultnormal_vertex:kx,displacementmap_pars_vertex:Dx,displacementmap_vertex:Nx,emissivemap_fragment:Ux,emissivemap_pars_fragment:Ox,colorspace_fragment:Fx,colorspace_pars_fragment:zx,envmap_fragment:Bx,envmap_common_pars_fragment:Hx,envmap_pars_fragment:Gx,envmap_pars_vertex:Vx,envmap_physical_pars_fragment:t_,envmap_vertex:Wx,fog_vertex:Xx,fog_pars_vertex:Yx,fog_fragment:qx,fog_pars_fragment:$x,gradientmap_pars_fragment:Jx,lightmap_pars_fragment:Zx,lights_lambert_fragment:Kx,lights_lambert_pars_fragment:jx,lights_pars_begin:Qx,lights_toon_fragment:e_,lights_toon_pars_fragment:i_,lights_phong_fragment:n_,lights_phong_pars_fragment:s_,lights_physical_fragment:r_,lights_physical_pars_fragment:a_,lights_fragment_begin:o_,lights_fragment_maps:c_,lights_fragment_end:l_,lightprobes_pars_fragment:h_,logdepthbuf_fragment:u_,logdepthbuf_pars_fragment:d_,logdepthbuf_pars_vertex:f_,logdepthbuf_vertex:p_,map_fragment:m_,map_pars_fragment:g_,map_particle_fragment:x_,map_particle_pars_fragment:__,metalnessmap_fragment:y_,metalnessmap_pars_fragment:v_,morphinstance_vertex:b_,morphcolor_vertex:S_,morphnormal_vertex:M_,morphtarget_pars_vertex:T_,morphtarget_vertex:E_,normal_fragment_begin:w_,normal_fragment_maps:R_,normal_pars_fragment:A_,normal_pars_vertex:C_,normal_vertex:L_,normalmap_pars_fragment:P_,clearcoat_normal_fragment_begin:I_,clearcoat_normal_fragment_maps:k_,clearcoat_pars_fragment:D_,iridescence_pars_fragment:N_,opaque_fragment:U_,packing:O_,premultiplied_alpha_fragment:F_,project_vertex:z_,dithering_fragment:B_,dithering_pars_fragment:H_,roughnessmap_fragment:G_,roughnessmap_pars_fragment:V_,shadowmap_pars_fragment:W_,shadowmap_pars_vertex:X_,shadowmap_vertex:Y_,shadowmask_pars_fragment:q_,skinbase_vertex:$_,skinning_pars_vertex:J_,skinning_vertex:Z_,skinnormal_vertex:K_,specularmap_fragment:j_,specularmap_pars_fragment:Q_,tonemapping_fragment:ty,tonemapping_pars_fragment:ey,transmission_fragment:iy,transmission_pars_fragment:ny,uv_pars_fragment:sy,uv_pars_vertex:ry,uv_vertex:ay,worldpos_vertex:oy,background_vert:cy,background_frag:ly,backgroundCube_vert:hy,backgroundCube_frag:uy,cube_vert:dy,cube_frag:fy,depth_vert:py,depth_frag:my,distance_vert:gy,distance_frag:xy,equirect_vert:_y,equirect_frag:yy,linedashed_vert:vy,linedashed_frag:by,meshbasic_vert:Sy,meshbasic_frag:My,meshlambert_vert:Ty,meshlambert_frag:Ey,meshmatcap_vert:wy,meshmatcap_frag:Ry,meshnormal_vert:Ay,meshnormal_frag:Cy,meshphong_vert:Ly,meshphong_frag:Py,meshphysical_vert:Iy,meshphysical_frag:ky,meshtoon_vert:Dy,meshtoon_frag:Ny,points_vert:Uy,points_frag:Oy,shadow_vert:Fy,shadow_frag:zy,sprite_vert:By,sprite_frag:Hy},yt={common:{diffuse:{value:new Gt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Yt}},envmap:{envMap:{value:null},envMapRotation:{value:new Yt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Yt},normalScale:{value:new Jt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Gt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Gt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0},uvTransform:{value:new Yt}},sprite:{diffuse:{value:new Gt(16777215)},opacity:{value:1},center:{value:new Jt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}}},bn={basic:{uniforms:si([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.fog]),vertexShader:Qt.meshbasic_vert,fragmentShader:Qt.meshbasic_frag},lambert:{uniforms:si([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new Gt(0)},envMapIntensity:{value:1}}]),vertexShader:Qt.meshlambert_vert,fragmentShader:Qt.meshlambert_frag},phong:{uniforms:si([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new Gt(0)},specular:{value:new Gt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphong_vert,fragmentShader:Qt.meshphong_frag},standard:{uniforms:si([yt.common,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.roughnessmap,yt.metalnessmap,yt.fog,yt.lights,{emissive:{value:new Gt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag},toon:{uniforms:si([yt.common,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.gradientmap,yt.fog,yt.lights,{emissive:{value:new Gt(0)}}]),vertexShader:Qt.meshtoon_vert,fragmentShader:Qt.meshtoon_frag},matcap:{uniforms:si([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,{matcap:{value:null}}]),vertexShader:Qt.meshmatcap_vert,fragmentShader:Qt.meshmatcap_frag},points:{uniforms:si([yt.points,yt.fog]),vertexShader:Qt.points_vert,fragmentShader:Qt.points_frag},dashed:{uniforms:si([yt.common,yt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qt.linedashed_vert,fragmentShader:Qt.linedashed_frag},depth:{uniforms:si([yt.common,yt.displacementmap]),vertexShader:Qt.depth_vert,fragmentShader:Qt.depth_frag},normal:{uniforms:si([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,{opacity:{value:1}}]),vertexShader:Qt.meshnormal_vert,fragmentShader:Qt.meshnormal_frag},sprite:{uniforms:si([yt.sprite,yt.fog]),vertexShader:Qt.sprite_vert,fragmentShader:Qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qt.background_vert,fragmentShader:Qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Yt}},vertexShader:Qt.backgroundCube_vert,fragmentShader:Qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qt.cube_vert,fragmentShader:Qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qt.equirect_vert,fragmentShader:Qt.equirect_frag},distance:{uniforms:si([yt.common,yt.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qt.distance_vert,fragmentShader:Qt.distance_frag},shadow:{uniforms:si([yt.lights,yt.fog,{color:{value:new Gt(0)},opacity:{value:1}}]),vertexShader:Qt.shadow_vert,fragmentShader:Qt.shadow_frag}};bn.physical={uniforms:si([bn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Yt},clearcoatNormalScale:{value:new Jt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Yt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Yt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Yt},sheen:{value:0},sheenColor:{value:new Gt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Yt},transmissionSamplerSize:{value:new Jt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Yt},attenuationDistance:{value:0},attenuationColor:{value:new Gt(0)},specularColor:{value:new Gt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Yt},anisotropyVector:{value:new Jt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Yt}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag};var rl={r:0,b:0,g:0},Gy=new ye,ym=new Yt;ym.set(-1,0,0,0,1,0,0,0,1);function Vy(n,t,e,i,s,r){let a=new Gt(0),o=s===!0?0:1,c,l,h=null,u=0,d=null;function f(_){let T=_.isScene===!0?_.background:null;if(T&&T.isTexture){let b=_.backgroundBlurriness>0;T=t.get(T,b)}return T}function g(_){let T=!1,b=f(_);b===null?m(a,o):b&&b.isColor&&(m(b,1),T=!0);let R=n.xr.getEnvironmentBlendMode();R==="additive"?e.buffers.color.setClear(0,0,0,1,r):R==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||T)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function y(_,T){let b=f(T);b&&b.isCubeTexture?(l===void 0&&(l=new jt(new ni(1,1,1),new _n({name:"BackgroundCubeMaterial",uniforms:Ps(bn.backgroundCube.uniforms),vertexShader:bn.backgroundCube.vertexShader,fragmentShader:bn.backgroundCube.fragmentShader,side:Ke,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(R,E,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=b,l.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Gy.makeRotationFromEuler(T.backgroundRotation)).transpose(),b.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(ym),l.material.toneMapped=ne.getTransfer(b.colorSpace)!==fe,(h!==b||u!==b.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,h=b,u=b.version,d=n.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null)):b&&b.isTexture&&(c===void 0&&(c=new jt(new xn(2,2),new _n({name:"BackgroundMaterial",uniforms:Ps(bn.background.uniforms),vertexShader:bn.background.vertexShader,fragmentShader:bn.background.fragmentShader,side:rs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=b,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.toneMapped=ne.getTransfer(b.colorSpace)!==fe,b.matrixAutoUpdate===!0&&b.updateMatrix(),c.material.uniforms.uvTransform.value.copy(b.matrix),(h!==b||u!==b.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,h=b,u=b.version,d=n.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function m(_,T){_.getRGB(rl,yu(n)),e.buffers.color.setClear(rl.r,rl.g,rl.b,T,r)}function p(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,T=1){a.set(_),o=T,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(_){o=_,m(a,o)},render:g,addToRenderList:y,dispose:p}}function Wy(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function o(D,U,G,L,V){let X=!1,B=u(D,L,G,U);r!==B&&(r=B,l(r.object)),X=f(D,L,G,V),X&&g(D,L,G,V),V!==null&&t.update(V,n.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,b(D,U,G,L),V!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function c(){return n.createVertexArray()}function l(D){return n.bindVertexArray(D)}function h(D){return n.deleteVertexArray(D)}function u(D,U,G,L){let V=L.wireframe===!0,X=i[U.id];X===void 0&&(X={},i[U.id]=X);let B=D.isInstancedMesh===!0?D.id:0,nt=X[B];nt===void 0&&(nt={},X[B]=nt);let W=nt[G.id];W===void 0&&(W={},nt[G.id]=W);let j=W[V];return j===void 0&&(j=d(c()),W[V]=j),j}function d(D){let U=[],G=[],L=[];for(let V=0;V<e;V++)U[V]=0,G[V]=0,L[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:G,attributeDivisors:L,object:D,attributes:{},index:null}}function f(D,U,G,L){let V=r.attributes,X=U.attributes,B=0,nt=G.getAttributes();for(let W in nt)if(nt[W].location>=0){let et=V[W],Mt=X[W];if(Mt===void 0&&(W==="instanceMatrix"&&D.instanceMatrix&&(Mt=D.instanceMatrix),W==="instanceColor"&&D.instanceColor&&(Mt=D.instanceColor)),et===void 0||et.attribute!==Mt||Mt&&et.data!==Mt.data)return!0;B++}return r.attributesNum!==B||r.index!==L}function g(D,U,G,L){let V={},X=U.attributes,B=0,nt=G.getAttributes();for(let W in nt)if(nt[W].location>=0){let et=X[W];et===void 0&&(W==="instanceMatrix"&&D.instanceMatrix&&(et=D.instanceMatrix),W==="instanceColor"&&D.instanceColor&&(et=D.instanceColor));let Mt={};Mt.attribute=et,et&&et.data&&(Mt.data=et.data),V[W]=Mt,B++}r.attributes=V,r.attributesNum=B,r.index=L}function y(){let D=r.newAttributes;for(let U=0,G=D.length;U<G;U++)D[U]=0}function m(D){p(D,0)}function p(D,U){let G=r.newAttributes,L=r.enabledAttributes,V=r.attributeDivisors;G[D]=1,L[D]===0&&(n.enableVertexAttribArray(D),L[D]=1),V[D]!==U&&(n.vertexAttribDivisor(D,U),V[D]=U)}function _(){let D=r.newAttributes,U=r.enabledAttributes;for(let G=0,L=U.length;G<L;G++)U[G]!==D[G]&&(n.disableVertexAttribArray(G),U[G]=0)}function T(D,U,G,L,V,X,B){B===!0?n.vertexAttribIPointer(D,U,G,V,X):n.vertexAttribPointer(D,U,G,L,V,X)}function b(D,U,G,L){y();let V=L.attributes,X=G.getAttributes(),B=U.defaultAttributeValues;for(let nt in X){let W=X[nt];if(W.location>=0){let j=V[nt];if(j===void 0&&(nt==="instanceMatrix"&&D.instanceMatrix&&(j=D.instanceMatrix),nt==="instanceColor"&&D.instanceColor&&(j=D.instanceColor)),j!==void 0){let et=j.normalized,Mt=j.itemSize,Ht=t.get(j);if(Ht===void 0)continue;let q=Ht.buffer,mt=Ht.type,St=Ht.bytesPerElement,kt=mt===n.INT||mt===n.UNSIGNED_INT||j.gpuType===Mc;if(j.isInterleavedBufferAttribute){let gt=j.data,Xt=gt.isInterleavedBuffer===!0?gt.stride:gt.itemSize,be=j.offset;if(gt.isInstancedInterleavedBuffer||gt.isInstancedBufferAttribute){for(let Ut=0;Ut<W.locationSize;Ut++)p(W.location+Ut,gt.meshPerAttribute);D.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=gt.meshPerAttribute*gt.count)}else for(let Ut=0;Ut<W.locationSize;Ut++)m(W.location+Ut);n.bindBuffer(n.ARRAY_BUFFER,q);for(let Ut=0;Ut<W.locationSize;Ut++)T(W.location+Ut,Mt/W.locationSize,mt,et,Xt*St,(be+Mt/W.locationSize*Ut)*St,kt)}else{if(j.isInstancedBufferAttribute){for(let gt=0;gt<W.locationSize;gt++)p(W.location+gt,j.meshPerAttribute);D.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let gt=0;gt<W.locationSize;gt++)m(W.location+gt);n.bindBuffer(n.ARRAY_BUFFER,q);for(let gt=0;gt<W.locationSize;gt++)T(W.location+gt,Mt/W.locationSize,mt,et,Mt*St,Mt/W.locationSize*gt*St,kt)}}else if(B!==void 0){let et=B[nt];if(et!==void 0)switch(et.length){case 2:n.vertexAttrib2fv(W.location,et);break;case 3:n.vertexAttrib3fv(W.location,et);break;case 4:n.vertexAttrib4fv(W.location,et);break;default:n.vertexAttrib1fv(W.location,et)}}}}_()}function R(){P();for(let D in i){let U=i[D];for(let G in U){let L=U[G];for(let V in L){let X=L[V];for(let B in X)h(X[B].object),delete X[B];delete L[V]}}delete i[D]}}function E(D){if(i[D.id]===void 0)return;let U=i[D.id];for(let G in U){let L=U[G];for(let V in L){let X=L[V];for(let B in X)h(X[B].object),delete X[B];delete L[V]}}delete i[D.id]}function x(D){for(let U in i){let G=i[U];for(let L in G){let V=G[L];if(V[D.id]===void 0)continue;let X=V[D.id];for(let B in X)h(X[B].object),delete X[B];delete V[D.id]}}}function M(D){for(let U in i){let G=i[U],L=D.isInstancedMesh===!0?D.id:0,V=G[L];if(V!==void 0){for(let X in V){let B=V[X];for(let nt in B)h(B[nt].object),delete B[nt];delete V[X]}delete G[L],Object.keys(G).length===0&&delete i[U]}}}function P(){A(),a=!0,r!==s&&(r=s,l(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:A,dispose:R,releaseStatesOfGeometry:E,releaseStatesOfObject:M,releaseStatesOfProgram:x,initAttributes:y,enableAttribute:m,disableUnusedAttributes:_}}function Xy(n,t,e){let i;function s(c){i=c}function r(c,l){n.drawArrays(i,c,l),e.update(l,i,1)}function a(c,l,h){h!==0&&(n.drawArraysInstanced(i,c,l,h),e.update(l,i,h))}function o(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,h);let d=0;for(let f=0;f<h;f++)d+=l[f];e.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Yy(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==en&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let M=x===tn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==vi&&x!==Qi&&!M&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(Bt("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Bt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Bt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),T=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),R=n.getParameter(n.MAX_SAMPLES),E=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:_,maxVaryings:T,maxFragmentUniforms:b,maxSamples:R,samples:E}}function qy(n){let t=this,e=null,i=0,s=!1,r=!1,a=new Zi,o=new Yt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,y=u.clipIntersection,m=u.clipShadows,p=n.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let _=r?0:i,T=_*4,b=p.clippingState||null;c.value=b,b=h(g,d,T,f);for(let R=0;R!==T;++R)b[R]=e[R];p.clippingState=b,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,f,g){let y=u!==null?u.length:0,m=null;if(y!==0){if(m=c.value,g!==!0||m===null){let p=f+y*4,_=d.matrixWorldInverse;o.getNormalMatrix(_),(m===null||m.length<p)&&(m=new Float32Array(p));for(let T=0,b=f;T!==y;++T,b+=4)a.copy(u[T]).applyMatrix4(_,o),a.normal.toArray(m,b),m[b+3]=a.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,m}}var Pa=class extends ki{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new ca(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ni(5,5,5),r=new _n({name:"CubemapFromEquirect",uniforms:Ps(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ke,blending:Rs});r.uniforms.tEquirect.value=e;let a=new jt(s,r),o=e.minFilter;return e.minFilter===Un&&(e.minFilter=di),new fr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},Kp=256,$y=3,Jy=20,vm=256,bm=16,Zy=3,Ky=new k,jy=new Gt,ol=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new fr(1,10,null),this._boxMesh=new jt(new ni(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=Ky}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=c.autoClear,d=c.autoClearColor,f=c.autoClearDepth,g=c.autoClearStencil,y=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,y===null&&(t.background=c.getClearColor(jy));let m=new fr(i,s,h);return m.position.copy(o),m.update(c,t),c.autoClear=u,c.autoClearColor=d,c.autoClearDepth=f,c.autoClearStencil=g,t.background=y,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=tm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Qp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Kp,Yp(t))}_fromTexture(t,e){t.mapping===Cs||t.mapping===gr?this._setSize(t.image.length===0?Kp:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=jp(t,!1,!1),i=Math.log2(t)-$y;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=jp(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Cs||t.mapping===gr?(this._cubemapMaterial===null&&(this._cubemapMaterial=tm()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Qp()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Qy(),this._integrationMaterial=tv());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/bm);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-Zy)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let c=o>0?Math.log2(e)+.5*Math.log2(6/(vm*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=ev());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,i),s.envMap.value=t.texture,this._renderCube(r,0,i)}};function jp(n,t,e){return new Pa(n,{minFilter:Un,generateMipmaps:t,type:tn,colorSpace:Kr,depthBuffer:e})}function Ia(n,t,e){return new _n({name:n,uniforms:t,vertexShader:Qt.cube_vert,fragmentShader:e,side:Ke,blending:Rs,depthTest:!1,depthWrite:!1})}function Qy(){return Ia("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${vm}u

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
	`)}function tv(){return Ia("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:bm}},`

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
	`)}function ev(){return Ia("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Jy}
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
	`)}function Qp(){return Ia("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function tm(){return Ia("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function iv(n){let t=new WeakMap,e=new WeakMap,i=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===vc||f===bc)if(t.has(d)){let g=t.get(d).texture;return o(g,d.mapping)}else{let g=d.image;if(g&&g.height>0){let y=new Pa(g.height);return y.fromEquirectangularTexture(n,d),t.set(d,y),d.addEventListener("dispose",l),o(y.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,g=f===vc||f===bc,y=f===Cs||f===gr;if(g||y){let m=e.get(d),p=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==p)return i===null&&(i=new ol(n)),m=g?i.fromEquirectangular(d,m):i.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{let _=d.image;return g&&_&&_.height>0||y&&_&&c(_)?(i===null&&(i=new ol(n)),m=g?i.fromEquirectangular(d):i.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function o(d,f){return f===vc?d.mapping=Cs:f===bc&&(d.mapping=gr),d}function c(d){let f=0,g=6;for(let y=0;y<g;y++)d[y]!==void 0&&f++;return f===g}function l(d){let f=d.target;f.removeEventListener("dispose",l);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function nv(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Jr("WebGLRenderer: "+i+" extension not supported."),s}}}function sv(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){c(g.target)}function c(g){g.index!==null&&t.remove(g.index);for(let m in g.attributes)t.remove(g.attributes[m]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let y=r.get(g);y&&(t.remove(y),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function l(g,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),e.memory.geometries++),y}function h(g){let y=g.attributes;for(let m in y)t.update(y[m],n.ARRAY_BUFFER)}function u(g){let y=g.index,m=g.attributes.position,p=0;if(m===void 0)return;let _=y!==null?y.array.length:m.array.length/3-1,T=m.count>=65535?ra:sa,b=new T(Math.ceil(_/3)*6,1),R=b.array;if(y!==null){let x=y.array;p=y.version;for(let M=0,P=0;M<_;M+=3){let A=x[M+0],D=x[M+1],U=x[M+2];R[P++]=A,R[P++]=D,R[P++]=D,R[P++]=U,R[P++]=U,R[P++]=A}}else{p=m.version;for(let x=0,M=0;x<_;x+=3){let P=x+0,A=x+1,D=x+2;R[M++]=P,R[M++]=A,R[M++]=A,R[M++]=D,R[M++]=D,R[M++]=P}}b.version=p;let E=r.get(g);E&&t.remove(E),r.set(g,b)}function d(g){let y=r.get(g);if(y){let m=g.index;m!==null&&y.version<m.version&&u(g)}else u(g);return r.get(g)}function f(){for(let g in s){let y=s[g].deref();y!==void 0&&c(y)}}return{get:l,update:h,getWireframeAttribute:d,dispose:f}}function rv(n,t,e){let i;function s(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function c(u,d){n.drawElements(i,d,r,u*a),e.update(d,i,1)}function l(u,d,f){f!==0&&(n.drawElementsInstanced(i,d,r,u*a,f),e.update(d,i,f))}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,f);let y=0;for(let m=0;m<f;m++)y+=d[m];e.update(y,i,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function av(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:Wt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function ov(n,t,e){let i=new WeakMap,s=new Te;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==u){let P=function(){x.dispose(),i.delete(o),o.removeEventListener("dispose",P)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],T=0;f===!0&&(T=1),g===!0&&(T=2),y===!0&&(T=3);let b=o.attributes.position.count*T,R=1;b>t.maxTextureSize&&(R=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let E=new Float32Array(b*R*4*u),x=new ta(E,b,R,u);x.type=Qi,x.needsUpdate=!0;let M=T*4;for(let A=0;A<u;A++){let D=m[A],U=p[A],G=_[A],L=b*R*4*A;for(let V=0;V<D.count;V++){let X=V*M;f===!0&&(s.fromBufferAttribute(D,V),E[L+X+0]=s.x,E[L+X+1]=s.y,E[L+X+2]=s.z,E[L+X+3]=0),g===!0&&(s.fromBufferAttribute(U,V),E[L+X+4]=s.x,E[L+X+5]=s.y,E[L+X+6]=s.z,E[L+X+7]=0),y===!0&&(s.fromBufferAttribute(G,V),E[L+X+8]=s.x,E[L+X+9]=s.y,E[L+X+10]=s.z,E[L+X+11]=G.itemSize===4?s.w:1)}}d={count:u,texture:x,size:new Jt(b,R)},i.set(o,d),o.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let f=0;for(let y=0;y<l.length;y++)f+=l[y];let g=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function cv(n,t,e,i,s){let r=new WeakMap;function a(l){let h=s.render.frame,u=l.geometry,d=t.get(l,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var lv={[jh]:"LINEAR_TONE_MAPPING",[Qh]:"REINHARD_TONE_MAPPING",[tu]:"CINEON_TONE_MAPPING",[eu]:"ACES_FILMIC_TONE_MAPPING",[nu]:"AGX_TONE_MAPPING",[su]:"NEUTRAL_TONE_MAPPING",[iu]:"CUSTOM_TONE_MAPPING"};function hv(n,t,e,i,s,r){let a=new ki(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,h=new we;h.setAttribute("position",new se([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new se([0,2,0,0,2,0],2));let u=new nc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new jt(h,u),f=new xa(-1,1,1,-1,0,1),g=null,y=null,m=!1,p,_=null,T=[],b=!1;this.setSize=function(R,E){a.setSize(R,E),o!==null&&o.setSize(R,E),c!==null&&c.setSize(R,E);for(let x=0;x<T.length;x++){let M=T[x];M.setSize&&M.setSize(R,E)}},this.setEffects=function(R){T=R,b=T.length>0&&T[0].isRenderPass===!0;let E=a.width,x=a.height;T.length>0&&o===null&&(o=new ki(E,x,{type:tn,depthBuffer:!1,stencilBuffer:!1}),c=new ki(E,x,{type:tn,depthBuffer:!1,stencilBuffer:!1}));let M=s===!0&&T.some(P=>P.needsDepthTexture===!0);M!==(a.depthTexture!==null)&&(M===!0&&l===null&&(l=new Nn(E,x),r===!0&&(l.format=On,l.type=Ls)),a.dispose(),a.depthTexture=M?l:null,a.resolveDepthBuffer=M,a.storeMultisampledDepthBuffer=M);for(let P=0;P<T.length;P++){let A=T[P];A.setSize&&A.setSize(E,x),M&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(l)}},this.begin=function(R,E){if(m||R.toneMapping===yn&&T.length===0)return!1;if(_=E,E!==null){let x=E.width,M=E.height;(a.width!==x||a.height!==M)&&this.setSize(x,M)}return b===!1&&R.setRenderTarget(a),p=R.toneMapping,R.toneMapping=yn,!0},this.hasRenderPass=function(){return b},this.end=function(R,E){R.toneMapping=p,m=!0;let x=a,M=o;for(let P=0;P<T.length;P++){let A=T[P];A.enabled!==!1&&(A.render(R,M,x,E),A.needsSwap!==!1&&(x=M,M=M===o?c:o))}if(g!==R.outputColorSpace||y!==R.toneMapping){g=R.outputColorSpace,y=R.toneMapping,u.defines={},ne.getTransfer(g)===fe&&(u.defines.SRGB_TRANSFER="");let P=lv[y];P&&(u.defines[P]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=x.texture,R.setRenderTarget(_),R.render(d,f),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var Sm=new fi,Mm=new Nn(1,1),Tm=new la(1),Em=new ta,wm=new Ko,Rm=new ca,em=[],im=[],nm=new Float32Array(16),sm=new Float32Array(9),rm=new Float32Array(4);function yr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=em[s];if(r===void 0&&(r=new Float32Array(s),em[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function Ve(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function We(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function ll(n,t){let e=im[t];e===void 0&&(e=new Int32Array(t),im[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function uv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function dv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;n.uniform2fv(this.addr,t),We(e,t)}}function fv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ve(e,t))return;n.uniform3fv(this.addr,t),We(e,t)}}function pv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;n.uniform4fv(this.addr,t),We(e,t)}}function mv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ve(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),We(e,t)}else{if(Ve(e,i))return;rm.set(i),n.uniformMatrix2fv(this.addr,!1,rm),We(e,i)}}function gv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ve(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),We(e,t)}else{if(Ve(e,i))return;sm.set(i),n.uniformMatrix3fv(this.addr,!1,sm),We(e,i)}}function xv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ve(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),We(e,t)}else{if(Ve(e,i))return;nm.set(i),n.uniformMatrix4fv(this.addr,!1,nm),We(e,i)}}function _v(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function yv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;n.uniform2iv(this.addr,t),We(e,t)}}function vv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ve(e,t))return;n.uniform3iv(this.addr,t),We(e,t)}}function bv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;n.uniform4iv(this.addr,t),We(e,t)}}function Sv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Mv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;n.uniform2uiv(this.addr,t),We(e,t)}}function Tv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ve(e,t))return;n.uniform3uiv(this.addr,t),We(e,t)}}function Ev(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;n.uniform4uiv(this.addr,t),We(e,t)}}function hl(n){return n.version===0&&(n.compareFunction=mu,n.needsUpdate=!0),n}function wv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=hl(Mm):r=Sm,e.setTexture2D(t||r,s)}function Rv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||wm,s)}function Av(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=hl(Tm):r=Rm,e.setTextureCube(t||r,s)}function Cv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Em,s)}function Lv(n){switch(n){case 5126:return uv;case 35664:return dv;case 35665:return fv;case 35666:return pv;case 35674:return mv;case 35675:return gv;case 35676:return xv;case 5124:case 35670:return _v;case 35667:case 35671:return yv;case 35668:case 35672:return vv;case 35669:case 35673:return bv;case 5125:return Sv;case 36294:return Mv;case 36295:return Tv;case 36296:return Ev;case 35678:case 36198:case 36298:case 36306:case 35682:return wv;case 35679:case 36299:case 36307:return Rv;case 35680:case 36300:case 36308:case 36293:return Av;case 36289:case 36303:case 36311:case 36292:return Cv}}function Pv(n,t){n.uniform1fv(this.addr,t)}function Iv(n,t){let e=yr(t,this.size,2);n.uniform2fv(this.addr,e)}function kv(n,t){let e=yr(t,this.size,3);n.uniform3fv(this.addr,e)}function Dv(n,t){let e=yr(t,this.size,4);n.uniform4fv(this.addr,e)}function Nv(n,t){let e=yr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Uv(n,t){let e=yr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Ov(n,t){let e=yr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Fv(n,t){n.uniform1iv(this.addr,t)}function zv(n,t){n.uniform2iv(this.addr,t)}function Bv(n,t){n.uniform3iv(this.addr,t)}function Hv(n,t){n.uniform4iv(this.addr,t)}function Gv(n,t){n.uniform1uiv(this.addr,t)}function Vv(n,t){n.uniform2uiv(this.addr,t)}function Wv(n,t){n.uniform3uiv(this.addr,t)}function Xv(n,t){n.uniform4uiv(this.addr,t)}function Yv(n,t,e){let i=this.cache,s=t.length,r=ll(e,s);Ve(i,r)||(n.uniform1iv(this.addr,r),We(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=hl(Mm):a=Sm;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function qv(n,t,e){let i=this.cache,s=t.length,r=ll(e,s);Ve(i,r)||(n.uniform1iv(this.addr,r),We(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||wm,r[a])}function $v(n,t,e){let i=this.cache,s=t.length,r=ll(e,s);Ve(i,r)||(n.uniform1iv(this.addr,r),We(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=hl(Tm):a=Rm;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Jv(n,t,e){let i=this.cache,s=t.length,r=ll(e,s);Ve(i,r)||(n.uniform1iv(this.addr,r),We(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Em,r[a])}function Zv(n){switch(n){case 5126:return Pv;case 35664:return Iv;case 35665:return kv;case 35666:return Dv;case 35674:return Nv;case 35675:return Uv;case 35676:return Ov;case 5124:case 35670:return Fv;case 35667:case 35671:return zv;case 35668:case 35672:return Bv;case 35669:case 35673:return Hv;case 5125:return Gv;case 36294:return Vv;case 36295:return Wv;case 36296:return Xv;case 35678:case 36198:case 36298:case 36306:case 35682:return Yv;case 35679:case 36299:case 36307:return qv;case 35680:case 36300:case 36308:case 36293:return $v;case 36289:case 36303:case 36311:case 36292:return Jv}}var Lu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Lv(e.type)}},Pu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Zv(e.type)}},Iu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},Au=/(\w+)(\])?(\[|\.)?/g;function am(n,t){n.seq.push(t),n.map[t.id]=t}function Kv(n,t,e){let i=n.name,s=i.length;for(Au.lastIndex=0;;){let r=Au.exec(i),a=Au.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){am(e,l===void 0?new Lu(o,n,t):new Pu(o,n,t));break}else{let u=e.map[o];u===void 0&&(u=new Iu(o),am(e,u)),e=u}}}var _r=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),c=t.getUniformLocation(e,o.name);Kv(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function om(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var jv=37297,Qv=0;function tb(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var cm=new Yt;function eb(n){ne._getMatrix(cm,ne.workingColorSpace,n);let t=`mat3( ${cm.elements.map(e=>e.toFixed(4))} )`;switch(ne.getTransfer(n)){case jr:return[t,"LinearTransferOETF"];case fe:return[t,"sRGBTransferOETF"];default:return Bt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function lm(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+tb(n.getShaderSource(t),o)}else return r}function ib(n,t){let e=eb(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var nb={[jh]:"Linear",[Qh]:"Reinhard",[tu]:"Cineon",[eu]:"ACESFilmic",[nu]:"AgX",[su]:"Neutral",[iu]:"Custom"};function sb(n,t){let e=nb[t];return e===void 0?(Bt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var al=new k;function rb(){ne.getLuminanceCoefficients(al);let n=al.x.toFixed(4),t=al.y.toFixed(4),e=al.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ab(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(La).join(`
`)}function ob(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function cb(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function La(n){return n!==""}function hm(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function um(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var lb=/^[ \t]*#include +<([\w\d./]+)>/gm;function ku(n){return n.replace(lb,hb)}function hb(n,t){let e=Qt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return ku(e)}var ub=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function dm(n){return n.replace(ub,db)}function db(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function fm(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var fb={[ya]:"SHADOWMAP_TYPE_PCF",[pr]:"SHADOWMAP_TYPE_VSM"};function pb(n){return fb[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var mb={[gr]:"ENVMAP_MODE_REFRACTION"};function gb(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":mb[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var xb={[yc]:"ENVMAP_BLENDING_MULTIPLY",[Lp]:"ENVMAP_BLENDING_MIX",[Pp]:"ENVMAP_BLENDING_ADD"};function _b(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":xb[n.combine]||"ENVMAP_BLENDING_NONE"}function yb(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=pb(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=gb(e),u=_b(e),d=ab(e),f=ob(r),g=s.createProgram(),y,m,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(La).join(`
`),y.length>0&&(y+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(La).join(`
`),m.length>0&&(m+=`
`)):(y=[fm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(La).join(`
`),m=[fm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==yn?"#define TONE_MAPPING":"",e.toneMapping!==yn?Qt.tonemapping_pars_fragment:"",e.toneMapping!==yn?sb("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Qt.colorspace_pars_fragment,ib("linearToOutputTexel",e.outputColorSpace),rb(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(La).join(`
`)),a=ku(a),a=hm(a,e),a=um(a,e),o=ku(o),o=hm(o,e),o=um(o,e),a=dm(a),o=dm(o),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,y=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,m=["#define varying in",e.glslVersion===gu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===gu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=p+y+a,T=p+m+o,b=om(s,s.VERTEX_SHADER,_),R=om(s,s.FRAGMENT_SHADER,T);s.attachShader(g,b),s.attachShader(g,R),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function E(A){if(n.debug.checkShaderErrors){let D=s.getProgramInfoLog(g)||"",U=s.getShaderInfoLog(b)||"",G=s.getShaderInfoLog(R)||"",L=D.trim(),V=U.trim(),X=G.trim(),B=!0,nt=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(B=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,b,R);else{let W=lm(s,b,"vertex"),j=lm(s,R,"fragment");Wt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+L+`
`+W+`
`+j)}else L!==""?Bt("WebGLProgram: Program Info Log:",L):(V===""||X==="")&&(nt=!1);nt&&(A.diagnostics={runnable:B,programLog:L,vertexShader:{log:V,prefix:y},fragmentShader:{log:X,prefix:m}})}s.deleteShader(b),s.deleteShader(R),x=new _r(s,g),M=cb(s,g)}let x;this.getUniforms=function(){return x===void 0&&E(this),x};let M;this.getAttributes=function(){return M===void 0&&E(this),M};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(g,jv)),P},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Qv++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=b,this.fragmentShader=R,this}var vb=0,Du=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Nu(t),e.set(t,i)),i}},Nu=class{constructor(t){this.id=vb++,this.code=t,this.usedTimes=0}};function bb(n){return n===as||n===Ea||n===wa}function Sb(n,t,e,i,s,r){let a=new ea,o=new Du,c=new Set,l=[],h=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return c.add(x),x===0?"uv":`uv${x}`}function g(x,M,P,A,D,U){let G=A.fog,L=D.geometry,V=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?A.environment:null,X=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,B=t.get(x.envMap||V,X),nt=d[x.type],W=i.precision;x.precision!==null&&(W=i.getMaxPrecision(x.precision),W!==x.precision&&Bt("WebGLProgram.getParameters:",x.precision,"not supported, using",W,"instead."));let j=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,et=j!==void 0?j.length:0,Mt=0;L.morphAttributes.position!==void 0&&(Mt=1),L.morphAttributes.normal!==void 0&&(Mt=2),L.morphAttributes.color!==void 0&&(Mt=3);let Ht,q,mt,St;if(nt){let _t=bn[nt];Ht=_t.vertexShader,q=_t.fragmentShader}else{Ht=x.vertexShader,q=x.fragmentShader;let _t=o.getVertexShaderStage(x),pe=o.getFragmentShaderStage(x);o.update(x,_t,pe),mt=_t.id,St=pe.id}let kt=n.getRenderTarget(),gt=n.state.buffers.depth.getReversed(),Xt=D.isInstancedMesh===!0,be=D.isBatchedMesh===!0,Ut=!!x.map,le=!!x.matcap,ae=!!B,te=ae&&B.isPMREMTexture===!0,He=!!x.aoMap,Le=!!x.lightMap,Je=!!x.bumpMap&&x.wireframe===!1,me=!!x.normalMap,Ci=!!x.displacementMap,Ie=!!x.emissiveMap,xi=!!x.metalnessMap,_i=!!x.roughnessMap,ci=x.anisotropy>0,N=x.clearcoat>0,zi=x.diffuseRoughness>0,Se=x.dispersion>0,Me=x.retroreflectivity>0,xt=x.iridescence>0,Ge=x.sheen>0,zt=x.transmission>0,qt=ci&&!!x.anisotropyMap,w=N&&!!x.clearcoatMap,v=N&&!!x.clearcoatNormalMap,F=N&&!!x.clearcoatRoughnessMap,rt=zi&&!!x.diffuseRoughnessMap,K=xt&&!!x.iridescenceMap,ct=xt&&!!x.iridescenceThicknessMap,ft=Ge&&!!x.sheenColorMap,$=Ge&&!!x.sheenRoughnessMap,J=!!x.specularMap,ht=!!x.specularColorMap,C=!!x.specularIntensityMap,Z=zt&&!!x.transmissionMap,Y=zt&&!!x.thicknessMap,ut=!!x.gradientMap,ot=!!x.alphaMap,lt=x.alphaTest>0,Pt=!!x.alphaHash,Kt=!!x.extensions,at=yn;x.toneMapped&&(kt===null||kt.isXRRenderTarget===!0)&&(at=n.toneMapping);let Nt=te?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,Zt={shaderID:nt,shaderType:x.type,shaderName:x.name,vertexShader:Ht,fragmentShader:q,defines:x.defines,customVertexShaderID:mt,customFragmentShaderID:St,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:W,batching:be,batchingColor:be&&D._colorsTexture!==null,instancing:Xt,instancingColor:Xt&&D.instanceColor!==null,instancingMorph:Xt&&D.morphTexture!==null,outputColorSpace:kt===null?n.outputColorSpace:kt.isXRRenderTarget===!0?kt.texture.colorSpace:ne.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Ut,matcap:le,envMap:ae,envMapMode:ae&&B.mapping,envMapPMREM:te,envMapMaxLod:te?Nt.length-1:null,envMapSize:te?Nt[0].width:null,aoMap:He,lightMap:Le,bumpMap:Je,normalMap:me,displacementMap:Ci,emissiveMap:Ie,normalMapObjectSpace:me&&x.normalMapType===Dp,normalMapTangentSpace:me&&x.normalMapType===Ra,packedNormalMap:me&&x.normalMapType===Ra&&bb(x.normalMap.format),metalnessMap:xi,roughnessMap:_i,anisotropy:ci,anisotropyMap:qt,clearcoat:N,clearcoatMap:w,clearcoatNormalMap:v,clearcoatRoughnessMap:F,diffuseRoughness:zi,diffuseRoughnessMap:rt,dispersion:Se,retroreflection:Me,iridescence:xt,iridescenceMap:K,iridescenceThicknessMap:ct,sheen:Ge,sheenColorMap:ft,sheenRoughnessMap:$,specularMap:J,specularColorMap:ht,specularIntensityMap:C,transmission:zt,transmissionMap:Z,thicknessMap:Y,gradientMap:ut,opaque:x.transparent===!1&&x.blending===mr&&x.alphaToCoverage===!1,alphaMap:ot,alphaTest:lt,alphaHash:Pt,combine:x.combine,mapUv:Ut&&f(x.map.channel),aoMapUv:He&&f(x.aoMap.channel),lightMapUv:Le&&f(x.lightMap.channel),bumpMapUv:Je&&f(x.bumpMap.channel),normalMapUv:me&&f(x.normalMap.channel),displacementMapUv:Ci&&f(x.displacementMap.channel),emissiveMapUv:Ie&&f(x.emissiveMap.channel),metalnessMapUv:xi&&f(x.metalnessMap.channel),roughnessMapUv:_i&&f(x.roughnessMap.channel),anisotropyMapUv:qt&&f(x.anisotropyMap.channel),clearcoatMapUv:w&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:v&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:F&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:rt&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:K&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:ct&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:ft&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:$&&f(x.sheenRoughnessMap.channel),specularMapUv:J&&f(x.specularMap.channel),specularColorMapUv:ht&&f(x.specularColorMap.channel),specularIntensityMapUv:C&&f(x.specularIntensityMap.channel),transmissionMapUv:Z&&f(x.transmissionMap.channel),thicknessMapUv:Y&&f(x.thicknessMap.channel),alphaMapUv:ot&&f(x.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(me||ci),vertexNormals:!!L.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!L.attributes.uv&&(Ut||ot),fog:!!G,useFog:x.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||L.attributes.normal===void 0&&me===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:gt,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:et,morphTextureStride:Mt,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:U.filter(_t=>_t.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:at,decodeVideoTexture:Ut&&x.map.isVideoTexture===!0&&ne.getTransfer(x.map.colorSpace)===fe,decodeVideoTextureEmissive:Ie&&x.emissiveMap.isVideoTexture===!0&&ne.getTransfer(x.emissiveMap.colorSpace)===fe,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===yi,flipSided:x.side===Ke,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Kt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Kt&&x.extensions.multiDraw===!0||be)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Zt.vertexUv1s=c.has(1),Zt.vertexUv2s=c.has(2),Zt.vertexUv3s=c.has(3),c.clear(),Zt}function y(x){let M=[];if(x.shaderID?M.push(x.shaderID):(M.push(x.customVertexShaderID),M.push(x.customFragmentShaderID)),x.defines!==void 0)for(let P in x.defines)M.push(P),M.push(x.defines[P]);return x.isRawShaderMaterial===!1&&(m(M,x),p(M,x),M.push(n.outputColorSpace)),M.push(x.customProgramCacheKey),M.join()}function m(x,M){x.push(M.precision),x.push(M.outputColorSpace),x.push(M.envMapMode),x.push(M.envMapPMREM),x.push(M.envMapMaxLod),x.push(M.envMapSize),x.push(M.mapUv),x.push(M.alphaMapUv),x.push(M.lightMapUv),x.push(M.aoMapUv),x.push(M.bumpMapUv),x.push(M.normalMapUv),x.push(M.displacementMapUv),x.push(M.emissiveMapUv),x.push(M.metalnessMapUv),x.push(M.roughnessMapUv),x.push(M.anisotropyMapUv),x.push(M.clearcoatMapUv),x.push(M.clearcoatNormalMapUv),x.push(M.clearcoatRoughnessMapUv),x.push(M.diffuseRoughnessMapUv),x.push(M.iridescenceMapUv),x.push(M.iridescenceThicknessMapUv),x.push(M.sheenColorMapUv),x.push(M.sheenRoughnessMapUv),x.push(M.specularMapUv),x.push(M.specularColorMapUv),x.push(M.specularIntensityMapUv),x.push(M.transmissionMapUv),x.push(M.thicknessMapUv),x.push(M.combine),x.push(M.fogExp2),x.push(M.sizeAttenuation),x.push(M.morphTargetsCount),x.push(M.numSunLights),x.push(M.numDirLights),x.push(M.numPointLights),x.push(M.numSpotLights),x.push(M.numSpotLightMaps),x.push(M.numHemiLights),x.push(M.numRectAreaLights),x.push(M.numSunLightShadows),x.push(M.numDirLightShadows),x.push(M.numPointLightShadows),x.push(M.numSpotLightShadows),x.push(M.numSpotLightShadowsWithMaps),x.push(M.numLightProbes),x.push(M.numLightProbeGrids),x.push(M.shadowMapType),x.push(M.toneMapping),x.push(M.numClippingPlanes),x.push(M.numClipIntersection),x.push(M.depthPacking)}function p(x,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function _(x){let M=d[x.type],P;if(M){let A=bn[M];P=$p.clone(A.uniforms)}else P=x.uniforms;return P}function T(x,M){let P=h.get(M);return P!==void 0?++P.usedTimes:(P=new yb(n,M,x,s),l.push(P),h.set(M,P)),P}function b(x){if(--x.usedTimes===0){let M=l.indexOf(x);l[M]=l[l.length-1],l.pop(),h.delete(x.cacheKey),x.destroy()}}function R(x){o.remove(x)}function E(){o.dispose()}return{getParameters:g,getProgramCacheKey:y,getUniforms:_,acquireProgram:T,releaseProgram:b,releaseShaderCache:R,programs:l,dispose:E}}function Mb(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,c){n.get(a)[o]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function Tb(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function pm(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function mm(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,g,y,m,p){let _=n[t];return _===void 0?(_={id:d.id,object:d,geometry:f,material:g,materialVariant:a(d),groupOrder:y,renderOrder:d.renderOrder,z:m,group:p},n[t]=_):(_.id=d.id,_.object=d,_.geometry=f,_.material=g,_.materialVariant=a(d),_.groupOrder=y,_.renderOrder=d.renderOrder,_.z=m,_.group=p),t++,_}function c(d,f,g,y,m,p,_){_.reversedDepth===!0&&(m=-m);let T=o(d,f,g,y,m,p);g.transmission>0?i.push(T):g.transparent===!0?s.push(T):e.push(T)}function l(d,f,g,y,m,p){let _=o(d,f,g,y,m,p);g.transmission>0?i.unshift(_):g.transparent===!0?s.unshift(_):e.unshift(_)}function h(d,f){e.length>1&&e.sort(d||Tb),i.length>1&&i.sort(f||pm),s.length>1&&s.sort(f||pm)}function u(){for(let d=t,f=n.length;d<f;d++){let g=n[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:c,unshift:l,finish:u,sort:h}}function Eb(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new mm,n.set(i,[a])):s>=r.length?(a=new mm,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function wb(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new k,color:new Gt};break;case"SpotLight":e={position:new k,direction:new k,color:new Gt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new k,color:new Gt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new k,skyColor:new Gt,groundColor:new Gt};break;case"RectAreaLight":e={color:new Gt,position:new k,halfWidth:new k,halfHeight:new k};break}return n[t.id]=e,e}}}function Rb(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Ab=0;function Cb(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Lb(n){let t=new wb,e=Rb(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new k);let s=new k,r=new ye,a=new ye;function o(l){let h=0,u=0,d=0;for(let U=0;U<9;U++)i.probe[U].set(0,0,0);let f=0,g=0,y=0,m=0,p=0,_=0,T=0,b=0,R=0,E=0,x=0,M=0,P=0,A=0;l.sort(Cb);for(let U=0,G=l.length;U<G;U++){let L=l[U],V=L.color,X=L.intensity,B=L.distance,nt=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===as?nt=L.shadow.map.texture:nt=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=V.r*X,u+=V.g*X,d+=V.b*X;else if(L.isLightProbe){for(let W=0;W<9;W++)i.probe[W].addScaledVector(L.sh.coefficients[W],X);A++}else if(L.isSunLight){let W=t.get(L);if(W.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let j=L.shadow,et=e.get(L);et.shadowIntensity=j.intensity,et.shadowBias=j.bias,et.shadowNormalBias=j.normalBias,et.shadowRadius=j.radius,et.shadowMapSize.copy(j.mapSize).multiply(j.getFrameExtents()),i.sunShadow[g]=et,i.sunShadowMap[g]=nt;let Mt=j.getViewportCount();for(let Ht=0;Ht<Mt;Ht++)i.sunShadowMatrix[y+Ht]=j.getMatrix(Ht),i.sunShadowCascade[y+Ht]=j._cascadeData[Ht];y+=Mt,g++}i.sun[f]=W,f++}else if(L.isDirectionalLight){let W=t.get(L);if(W.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let j=L.shadow,et=e.get(L);et.shadowIntensity=j.intensity,et.shadowBias=j.bias,et.shadowNormalBias=j.normalBias,et.shadowRadius=j.radius,et.shadowMapSize=j.mapSize,i.directionalShadow[m]=et,i.directionalShadowMap[m]=nt,i.directionalShadowMatrix[m]=L.shadow.matrix,R++}i.directional[m]=W,m++}else if(L.isSpotLight){let W=t.get(L);W.position.setFromMatrixPosition(L.matrixWorld),W.color.copy(V).multiplyScalar(X),W.distance=B,W.coneCos=Math.cos(L.angle),W.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),W.decay=L.decay,i.spot[_]=W;let j=L.shadow;if(L.map&&(i.spotLightMap[M]=L.map,M++,j.updateMatrices(L),L.castShadow&&P++),i.spotLightMatrix[_]=j.matrix,L.castShadow){let et=e.get(L);et.shadowIntensity=j.intensity,et.shadowBias=j.bias,et.shadowNormalBias=j.normalBias,et.shadowRadius=j.radius,et.shadowMapSize=j.mapSize,i.spotShadow[_]=et,i.spotShadowMap[_]=nt,x++}_++}else if(L.isRectAreaLight){let W=t.get(L);W.color.copy(V).multiplyScalar(X),W.halfWidth.set(L.width*.5,0,0),W.halfHeight.set(0,L.height*.5,0),i.rectArea[T]=W,T++}else if(L.isPointLight){let W=t.get(L);if(W.color.copy(L.color).multiplyScalar(L.intensity),W.distance=L.distance,W.decay=L.decay,L.castShadow){let j=L.shadow,et=e.get(L);et.shadowIntensity=j.intensity,et.shadowBias=j.bias,et.shadowNormalBias=j.normalBias,et.shadowRadius=j.radius,et.shadowMapSize=j.mapSize,et.shadowCameraNear=j.camera.near,et.shadowCameraFar=j.camera.far,i.pointShadow[p]=et,i.pointShadowMap[p]=nt,i.pointShadowMatrix[p]=L.shadow.matrix,E++}i.point[p]=W,p++}else if(L.isHemisphereLight){let W=t.get(L);W.skyColor.copy(L.color).multiplyScalar(X),W.groundColor.copy(L.groundColor).multiplyScalar(X),i.hemi[b]=W,b++}}T>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=yt.LTC_FLOAT_1,i.rectAreaLTC2=yt.LTC_FLOAT_2):(i.rectAreaLTC1=yt.LTC_HALF_1,i.rectAreaLTC2=yt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let D=i.hash;(D.sunLength!==f||D.directionalLength!==m||D.pointLength!==p||D.spotLength!==_||D.rectAreaLength!==T||D.hemiLength!==b||D.numSunShadows!==g||D.numDirectionalShadows!==R||D.numPointShadows!==E||D.numSpotShadows!==x||D.numSpotMaps!==M||D.numLightProbes!==A)&&(i.sun.length=f,i.directional.length=m,i.spot.length=_,i.rectArea.length=T,i.point.length=p,i.hemi.length=b,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=R,i.directionalShadowMap.length=R,i.directionalShadowMatrix.length=R,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+M-P,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=P,i.numLightProbes=A,D.sunLength=f,D.directionalLength=m,D.pointLength=p,D.spotLength=_,D.rectAreaLength=T,D.hemiLength=b,D.numSunShadows=g,D.numDirectionalShadows=R,D.numPointShadows=E,D.numSpotShadows=x,D.numSpotMaps=M,D.numLightProbes=A,i.version=Ab++)}function c(l,h){let u=0,d=0,f=0,g=0,y=0,m=0,p=h.matrixWorldInverse;for(let _=0,T=l.length;_<T;_++){let b=l[_];if(b.isSunLight){let R=i.sun[u];R.direction.setFromMatrixPosition(b.matrixWorld),R.direction.transformDirection(p),u++}else if(b.isDirectionalLight){let R=i.directional[d];R.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(p),d++}else if(b.isSpotLight){let R=i.spot[g];R.position.setFromMatrixPosition(b.matrixWorld),R.position.applyMatrix4(p),R.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(p),g++}else if(b.isRectAreaLight){let R=i.rectArea[y];R.position.setFromMatrixPosition(b.matrixWorld),R.position.applyMatrix4(p),a.identity(),r.copy(b.matrixWorld),r.premultiply(p),a.extractRotation(r),R.halfWidth.set(b.width*.5,0,0),R.halfHeight.set(0,b.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),y++}else if(b.isPointLight){let R=i.point[f];R.position.setFromMatrixPosition(b.matrixWorld),R.position.applyMatrix4(p),f++}else if(b.isHemisphereLight){let R=i.hemi[m];R.direction.setFromMatrixPosition(b.matrixWorld),R.direction.transformDirection(p),m++}}}return{setup:o,setupView:c,state:i}}function gm(n){let t=new Lb(n),e=[],i=[],s=[];function r(u){h.camera=u,e.length=0,i.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){i.push(u)}function c(){t.setup(e),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function l(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function Pb(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new gm(n),t.set(s,[o])):r>=a.length?(o=new gm(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var Ib=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,kb=`uniform sampler2D shadow_pass;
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
}`,Db=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],Nb=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],xm=new ye,Ca=new k,Cu=new k;function Ub(n,t,e){let i=new ts,s=new Jt,r=new Jt,a=new Te,o=new sc,c=new rc,l={},h=e.maxTextureSize,u={[rs]:Ke,[Ke]:rs,[yi]:yi},d=new _n({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Jt},radius:{value:4}},vertexShader:Ib,fragmentShader:kb}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new we;g.setAttribute("position",new Ii(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new jt(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ya;let p=this.type;this.render=function(E,x,M){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;this.type===up&&(Bt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ya);let P=n.getRenderTarget(),A=n.getActiveCubeFace(),D=n.getActiveMipmapLevel(),U=n.state;U.setBlending(Rs),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let G=p!==this.type;G&&x.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(V=>V.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,V=E.length;L<V;L++){let X=E[L],B=X.shadow;if(B===void 0){Bt("WebGLShadowMap:",X,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let nt=B.getFrameExtents();s.multiply(nt),r.copy(B.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/nt.x),s.x=r.x*nt.x,B.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/nt.y),s.y=r.y*nt.y,B.mapSize.y=r.y));let W=n.state.buffers.depth.getReversed();if(B.camera._reversedDepth=W,B.map===null||G===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===pr){if(X.isPointLight){Bt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new ki(s.x,s.y,{format:as,type:tn,minFilter:di,magFilter:di,generateMipmaps:!1}),B.map.texture.name=X.name+".shadowMap",B.map.depthTexture=new Nn(s.x,s.y,Qi),B.map.depthTexture.name=X.name+".shadowMapDepth",B.map.depthTexture.format=kn,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=$e,B.map.depthTexture.magFilter=$e}else X.isPointLight?(B.map=new Pa(s.x),B.map.depthTexture=new la(s.x,ji)):(B.map=new ki(s.x,s.y),B.map.depthTexture=new Nn(s.x,s.y,ji)),B.map.depthTexture.name=X.name+".shadowMap",B.map.depthTexture.format=kn,this.type===ya?(B.map.depthTexture.compareFunction=W?pu:fu,B.map.depthTexture.minFilter=di,B.map.depthTexture.magFilter=di):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=$e,B.map.depthTexture.magFilter=$e);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y)&&B.map.setSize(s.x,s.y);let j=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();X.isPointLight!==!0&&B.updateMatrices(X,M);let et=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:M.layers;for(let Mt=0;Mt<j;Mt++){let Ht=B.getCamera(Mt);if(X.isPointLight){let q=B.camera,mt=B.matrix,St=X.distance||q.far;St!==q.far&&(q.far=St,q.updateProjectionMatrix()),Ca.setFromMatrixPosition(X.matrixWorld),q.position.copy(Ca),Cu.copy(q.position),Cu.add(Db[Mt]),q.up.copy(Nb[Mt]),q.lookAt(Cu),q.updateMatrixWorld(),mt.makeTranslation(-Ca.x,-Ca.y,-Ca.z),xm.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),B._frustum.setFromProjectionMatrix(xm,q.coordinateSystem,q.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)n.setRenderTarget(B.map,Mt),n.clear();else{Mt===0&&(n.setRenderTarget(B.map),n.clear());let q=B.getViewport(Mt);a.set(r.x*q.x,r.y*q.y,r.x*q.z,r.y*q.w),U.viewport(a)}i=B.getFrustum(Mt),b(x,M,Ht,X,et,this.type)}B.isPointLightShadow!==!0&&this.type===pr&&_(B,M),B.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(P,A,D)};function _(E,x){let M=t.update(y);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null?E.mapPass=new ki(s.x,s.y,{format:as,type:tn}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),d.uniforms.shadow_pass.value=E.map.depthTexture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(x,null,M,d,y,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(x,null,M,f,y,null)}function T(E,x,M,P){let A=null,D=M.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(D!==void 0)A=D;else if(A=M.isPointLight===!0?c:o,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let U=A.uuid,G=x.uuid,L=l[U];L===void 0&&(L={},l[U]=L);let V=L[G];V===void 0&&(V=A.clone(),L[G]=V,x.addEventListener("dispose",R)),A=V}if(A.visible=x.visible,A.wireframe=x.wireframe,P===pr?A.side=x.shadowSide!==null?x.shadowSide:x.side:A.side=x.shadowSide!==null?x.shadowSide:u[x.side],A.alphaMap=x.alphaMap,A.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,A.map=x.map,A.clipShadows=x.clipShadows,A.clippingPlanes=x.clippingPlanes,A.clipIntersection=x.clipIntersection,A.displacementMap=x.displacementMap,A.displacementScale=x.displacementScale,A.displacementBias=x.displacementBias,A.wireframeLinewidth=x.wireframeLinewidth,A.linewidth=x.linewidth,M.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let U=n.properties.get(A);U.light=M}return A}function b(E,x,M,P,A,D){if(E.visible===!1)return;if(E.layers.test(A)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&D===pr)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,E.matrixWorld);let L=t.update(E),V=E.material;if(Array.isArray(V)){let X=L.groups;for(let B=0,nt=X.length;B<nt;B++){let W=X[B],j=V[W.materialIndex];if(j&&j.visible){let et=T(E,j,P,D);E.onBeforeShadow(n,E,x,M,L,et,W),n.renderBufferDirect(M,null,L,et,E,W),E.onAfterShadow(n,E,x,M,L,et,W)}}}else if(V.visible){let X=T(E,V,P,D);E.onBeforeShadow(n,E,x,M,L,X,null),n.renderBufferDirect(M,null,L,X,E,null),E.onAfterShadow(n,E,x,M,L,X,null)}}let G=E.children;for(let L=0,V=G.length;L<V;L++)b(G[L],x,M,P,A,D)}function R(E){E.target.removeEventListener("dispose",R);for(let M in l){let P=l[M],A=E.target.uuid;A in P&&(P[A].dispose(),delete P[A])}}}function Ob(n,t){function e(){let C=!1,Z=new Te,Y=null,ut=new Te(0,0,0,0);return{setMask:function(ot){Y!==ot&&!C&&(n.colorMask(ot,ot,ot,ot),Y=ot)},setLocked:function(ot){C=ot},setClear:function(ot,lt,Pt,Kt,at){at===!0&&(ot*=Kt,lt*=Kt,Pt*=Kt),Z.set(ot,lt,Pt,Kt),ut.equals(Z)===!1&&(n.clearColor(ot,lt,Pt,Kt),ut.copy(Z))},reset:function(){C=!1,Y=null,ut.set(-1,0,0,0)}}}function i(){let C=!1,Z=!1,Y=null,ut=null,ot=null;return{setReversed:function(lt){if(Z!==lt){let Pt=t.get("EXT_clip_control");lt?Pt.clipControlEXT(Pt.LOWER_LEFT_EXT,Pt.ZERO_TO_ONE_EXT):Pt.clipControlEXT(Pt.LOWER_LEFT_EXT,Pt.NEGATIVE_ONE_TO_ONE_EXT),Z=lt;let Kt=ot;ot=null,this.setClear(Kt)}},getReversed:function(){return Z},setTest:function(lt){lt?gt(n.DEPTH_TEST):Xt(n.DEPTH_TEST)},setMask:function(lt){Y!==lt&&!C&&(n.depthMask(lt),Y=lt)},setFunc:function(lt){if(Z&&(lt=Xp[lt]),ut!==lt){switch(lt){case zo:n.depthFunc(n.NEVER);break;case Bo:n.depthFunc(n.ALWAYS);break;case Ho:n.depthFunc(n.LESS);break;case nr:n.depthFunc(n.LEQUAL);break;case Go:n.depthFunc(n.EQUAL);break;case Vo:n.depthFunc(n.GEQUAL);break;case Wo:n.depthFunc(n.GREATER);break;case Xo:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ut=lt}},setLocked:function(lt){C=lt},setClear:function(lt){ot!==lt&&(ot=lt,Z&&(lt=1-lt),n.clearDepth(lt))},reset:function(){C=!1,Y=null,ut=null,ot=null,Z=!1}}}function s(){let C=!1,Z=null,Y=null,ut=null,ot=null,lt=null,Pt=null,Kt=null,at=null;return{setTest:function(Nt){C||(Nt?gt(n.STENCIL_TEST):Xt(n.STENCIL_TEST))},setMask:function(Nt){Z!==Nt&&!C&&(n.stencilMask(Nt),Z=Nt)},setFunc:function(Nt,Zt,_t){(Y!==Nt||ut!==Zt||ot!==_t)&&(n.stencilFunc(Nt,Zt,_t),Y=Nt,ut=Zt,ot=_t)},setOp:function(Nt,Zt,_t){(lt!==Nt||Pt!==Zt||Kt!==_t)&&(n.stencilOp(Nt,Zt,_t),lt=Nt,Pt=Zt,Kt=_t)},setLocked:function(Nt){C=Nt},setClear:function(Nt){at!==Nt&&(n.clearStencil(Nt),at=Nt)},reset:function(){C=!1,Z=null,Y=null,ut=null,ot=null,lt=null,Pt=null,Kt=null,at=null}}}let r=new e,a=new i,o=new s,c={},l=new WeakMap,h={},u={},d={},f=new WeakMap,g=[],y=null,m=!1,p=null,_=null,T=null,b=null,R=null,E=null,x=null,M=new Gt(0,0,0),P=0,A=!1,D=null,U=null,G=null,L=null,V=null,X=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,nt=0,W=n.getParameter(n.VERSION);W.indexOf("WebGL")!==-1?(nt=parseFloat(/^WebGL (\d)/.exec(W)[1]),B=nt>=1):W.indexOf("OpenGL ES")!==-1&&(nt=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),B=nt>=2);let j=null,et={},Mt=n.getParameter(n.SCISSOR_BOX),Ht=n.getParameter(n.VIEWPORT),q=new Te().fromArray(Mt),mt=new Te().fromArray(Ht);function St(C,Z,Y,ut){let ot=new Uint8Array(4),lt=n.createTexture();n.bindTexture(C,lt),n.texParameteri(C,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(C,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Pt=0;Pt<Y;Pt++)C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY?n.texImage3D(Z,0,n.RGBA,1,1,ut,0,n.RGBA,n.UNSIGNED_BYTE,ot):n.texImage2D(Z+Pt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ot);return lt}let kt={};kt[n.TEXTURE_2D]=St(n.TEXTURE_2D,n.TEXTURE_2D,1),kt[n.TEXTURE_CUBE_MAP]=St(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),kt[n.TEXTURE_2D_ARRAY]=St(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),kt[n.TEXTURE_3D]=St(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),gt(n.DEPTH_TEST),a.setFunc(nr),Je(!1),me(Yh),gt(n.CULL_FACE),He(Rs);function gt(C){h[C]!==!0&&(n.enable(C),h[C]=!0)}function Xt(C){h[C]!==!1&&(n.disable(C),h[C]=!1)}function be(C,Z){return d[C]!==Z?(n.bindFramebuffer(C,Z),d[C]=Z,C===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=Z),C===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=Z),!0):!1}function Ut(C,Z){let Y=g,ut=!1;if(C){Y=f.get(Z),Y===void 0&&(Y=[],f.set(Z,Y));let ot=C.textures;if(Y.length!==ot.length||Y[0]!==n.COLOR_ATTACHMENT0){for(let lt=0,Pt=ot.length;lt<Pt;lt++)Y[lt]=n.COLOR_ATTACHMENT0+lt;Y.length=ot.length,ut=!0}}else Y[0]!==n.BACK&&(Y[0]=n.BACK,ut=!0);ut&&n.drawBuffers(Y)}function le(C){return y!==C?(n.useProgram(C),y=C,!0):!1}let ae={[As]:n.FUNC_ADD,[fp]:n.FUNC_SUBTRACT,[pp]:n.FUNC_REVERSE_SUBTRACT};ae[mp]=n.MIN,ae[gp]=n.MAX;let te={[xp]:n.ZERO,[_p]:n.ONE,[yp]:n.SRC_COLOR,[Zh]:n.SRC_ALPHA,[Ep]:n.SRC_ALPHA_SATURATE,[Mp]:n.DST_COLOR,[bp]:n.DST_ALPHA,[vp]:n.ONE_MINUS_SRC_COLOR,[Kh]:n.ONE_MINUS_SRC_ALPHA,[Tp]:n.ONE_MINUS_DST_COLOR,[Sp]:n.ONE_MINUS_DST_ALPHA,[wp]:n.CONSTANT_COLOR,[Rp]:n.ONE_MINUS_CONSTANT_COLOR,[Ap]:n.CONSTANT_ALPHA,[Cp]:n.ONE_MINUS_CONSTANT_ALPHA};function He(C,Z,Y,ut,ot,lt,Pt,Kt,at,Nt){if(C===Rs){m===!0&&(Xt(n.BLEND),m=!1);return}if(m===!1&&(gt(n.BLEND),m=!0),C!==dp){if(C!==p||Nt!==A){if((_!==As||R!==As)&&(n.blendEquation(n.FUNC_ADD),_=As,R=As),Nt)switch(C){case mr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case qh:n.blendFunc(n.ONE,n.ONE);break;case $h:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Jh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Wt("WebGLState: Invalid blending: ",C);break}else switch(C){case mr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case qh:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case $h:Wt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Jh:Wt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Wt("WebGLState: Invalid blending: ",C);break}T=null,b=null,E=null,x=null,M.set(0,0,0),P=0,p=C,A=Nt}return}ot=ot||Z,lt=lt||Y,Pt=Pt||ut,(Z!==_||ot!==R)&&(n.blendEquationSeparate(ae[Z],ae[ot]),_=Z,R=ot),(Y!==T||ut!==b||lt!==E||Pt!==x)&&(n.blendFuncSeparate(te[Y],te[ut],te[lt],te[Pt]),T=Y,b=ut,E=lt,x=Pt),(Kt.equals(M)===!1||at!==P)&&(n.blendColor(Kt.r,Kt.g,Kt.b,at),M.copy(Kt),P=at),p=C,A=!1}function Le(C,Z){C.side===yi?Xt(n.CULL_FACE):gt(n.CULL_FACE);let Y=C.side===Ke;Z&&(Y=!Y),Je(Y),C.blending===mr&&C.transparent===!1?He(Rs):He(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),a.setFunc(C.depthFunc),a.setTest(C.depthTest),a.setMask(C.depthWrite),r.setMask(C.colorWrite);let ut=C.stencilWrite;o.setTest(ut),ut&&(o.setMask(C.stencilWriteMask),o.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),o.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),Ie(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?gt(n.SAMPLE_ALPHA_TO_COVERAGE):Xt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Je(C){D!==C&&(C?n.frontFace(n.CW):n.frontFace(n.CCW),D=C)}function me(C){C!==lp?(gt(n.CULL_FACE),C!==U&&(C===Yh?n.cullFace(n.BACK):C===hp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Xt(n.CULL_FACE),U=C}function Ci(C){C!==G&&(B&&n.lineWidth(C),G=C)}function Ie(C,Z,Y){C?(gt(n.POLYGON_OFFSET_FILL),(L!==Z||V!==Y)&&(L=Z,V=Y,a.getReversed()&&(Z=-Z,Y=-Y),n.polygonOffset(Z,Y))):Xt(n.POLYGON_OFFSET_FILL)}function xi(C){C?gt(n.SCISSOR_TEST):Xt(n.SCISSOR_TEST)}function _i(C){C===void 0&&(C=n.TEXTURE0+X-1),j!==C&&(n.activeTexture(C),j=C)}function ci(C,Z,Y){Y===void 0&&(j===null?Y=n.TEXTURE0+X-1:Y=j);let ut=et[Y];ut===void 0&&(ut={type:void 0,texture:void 0},et[Y]=ut),(ut.type!==C||ut.texture!==Z)&&(j!==Y&&(n.activeTexture(Y),j=Y),n.bindTexture(C,Z||kt[C]),ut.type=C,ut.texture=Z)}function N(){let C=et[j];C!==void 0&&C.type!==void 0&&(n.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function zi(){try{n.compressedTexImage2D(...arguments)}catch(C){Wt("WebGLState:",C)}}function Se(){try{n.compressedTexImage3D(...arguments)}catch(C){Wt("WebGLState:",C)}}function Me(){try{n.texSubImage2D(...arguments)}catch(C){Wt("WebGLState:",C)}}function xt(){try{n.texSubImage3D(...arguments)}catch(C){Wt("WebGLState:",C)}}function Ge(){try{n.compressedTexSubImage2D(...arguments)}catch(C){Wt("WebGLState:",C)}}function zt(){try{n.compressedTexSubImage3D(...arguments)}catch(C){Wt("WebGLState:",C)}}function qt(){try{n.texStorage2D(...arguments)}catch(C){Wt("WebGLState:",C)}}function w(){try{n.texStorage3D(...arguments)}catch(C){Wt("WebGLState:",C)}}function v(){try{n.texImage2D(...arguments)}catch(C){Wt("WebGLState:",C)}}function F(){try{n.texImage3D(...arguments)}catch(C){Wt("WebGLState:",C)}}function rt(C){return u[C]!==void 0?u[C]:n.getParameter(C)}function K(C,Z){u[C]!==Z&&(n.pixelStorei(C,Z),u[C]=Z)}function ct(C){q.equals(C)===!1&&(n.scissor(C.x,C.y,C.z,C.w),q.copy(C))}function ft(C){mt.equals(C)===!1&&(n.viewport(C.x,C.y,C.z,C.w),mt.copy(C))}function $(C,Z){let Y=l.get(Z);Y===void 0&&(Y=new WeakMap,l.set(Z,Y));let ut=Y.get(C);ut===void 0&&(ut=n.getUniformBlockIndex(Z,C.name),n.uniformBlockBinding(Z,ut,ut),Y.set(C,ut))}function J(C,Z,Y){let ot=l.get(Z).get(C);c[ot]!==Y&&(n.bindBufferBase(n.UNIFORM_BUFFER,ot,Y),c[ot]=Y)}function ht(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},u={},j=null,et={},d={},c={},f=new WeakMap,g=[],y=null,m=!1,p=null,_=null,T=null,b=null,R=null,E=null,x=null,M=new Gt(0,0,0),P=0,A=!1,D=null,U=null,G=null,L=null,V=null,q.set(0,0,n.canvas.width,n.canvas.height),mt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:gt,disable:Xt,bindFramebuffer:be,drawBuffers:Ut,useProgram:le,setBlending:He,setMaterial:Le,setFlipSided:Je,setCullFace:me,setLineWidth:Ci,setPolygonOffset:Ie,setScissorTest:xi,activeTexture:_i,bindTexture:ci,unbindTexture:N,compressedTexImage2D:zi,compressedTexImage3D:Se,texImage2D:v,texImage3D:F,pixelStorei:K,getParameter:rt,updateUBOMapping:$,uniformBlockBinding:J,texStorage2D:qt,texStorage3D:w,texSubImage2D:Me,texSubImage3D:xt,compressedTexSubImage2D:Ge,compressedTexSubImage3D:zt,scissor:ct,viewport:ft,reset:ht}}function Fb(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Jt,h=new WeakMap,u=new Set,d,f=new WeakMap,g=new Set,y=new FinalizationRegistry(w=>g.delete(w)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(w,v){return m?new OffscreenCanvas(w,v):Qr("canvas")}function _(w,v,F){let rt=1,K=qt(w);if((K.width>F||K.height>F)&&(rt=F/Math.max(K.width,K.height)),rt<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let ct=Math.floor(rt*K.width),ft=Math.floor(rt*K.height);d===void 0&&(d=p(ct,ft));let $=v?p(ct,ft):d;return $.width=ct,$.height=ft,$.getContext("2d").drawImage(w,0,0,ct,ft),Bt("WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+ct+"x"+ft+")."),$}else return"data"in w&&Bt("WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),w;return w}function T(w){return w.generateMipmaps}function b(w){n.generateMipmap(w)}function R(w){return w.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?n.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function E(w,v,F,rt,K,ct=!1){if(w!==null){if(n[w]!==void 0)return n[w];Bt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let ft;rt&&(ft=t.get("EXT_texture_norm16"),ft||Bt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=v;if(v===n.RED&&(F===n.FLOAT&&($=n.R32F),F===n.HALF_FLOAT&&($=n.R16F),F===n.UNSIGNED_BYTE&&($=n.R8),F===n.UNSIGNED_SHORT&&ft&&($=ft.R16_EXT),F===n.SHORT&&ft&&($=ft.R16_SNORM_EXT)),v===n.RED_INTEGER&&(F===n.UNSIGNED_BYTE&&($=n.R8UI),F===n.UNSIGNED_SHORT&&($=n.R16UI),F===n.UNSIGNED_INT&&($=n.R32UI),F===n.BYTE&&($=n.R8I),F===n.SHORT&&($=n.R16I),F===n.INT&&($=n.R32I)),v===n.RG&&(F===n.FLOAT&&($=n.RG32F),F===n.HALF_FLOAT&&($=n.RG16F),F===n.UNSIGNED_BYTE&&($=n.RG8),F===n.UNSIGNED_SHORT&&ft&&($=ft.RG16_EXT),F===n.SHORT&&ft&&($=ft.RG16_SNORM_EXT)),v===n.RG_INTEGER&&(F===n.UNSIGNED_BYTE&&($=n.RG8UI),F===n.UNSIGNED_SHORT&&($=n.RG16UI),F===n.UNSIGNED_INT&&($=n.RG32UI),F===n.BYTE&&($=n.RG8I),F===n.SHORT&&($=n.RG16I),F===n.INT&&($=n.RG32I)),v===n.RGB_INTEGER&&(F===n.UNSIGNED_BYTE&&($=n.RGB8UI),F===n.UNSIGNED_SHORT&&($=n.RGB16UI),F===n.UNSIGNED_INT&&($=n.RGB32UI),F===n.BYTE&&($=n.RGB8I),F===n.SHORT&&($=n.RGB16I),F===n.INT&&($=n.RGB32I)),v===n.RGBA_INTEGER&&(F===n.UNSIGNED_BYTE&&($=n.RGBA8UI),F===n.UNSIGNED_SHORT&&($=n.RGBA16UI),F===n.UNSIGNED_INT&&($=n.RGBA32UI),F===n.BYTE&&($=n.RGBA8I),F===n.SHORT&&($=n.RGBA16I),F===n.INT&&($=n.RGBA32I)),v===n.RGB&&(F===n.UNSIGNED_SHORT&&ft&&($=ft.RGB16_EXT),F===n.SHORT&&ft&&($=ft.RGB16_SNORM_EXT),F===n.UNSIGNED_INT_5_9_9_9_REV&&($=n.RGB9_E5),F===n.UNSIGNED_INT_10F_11F_11F_REV&&($=n.R11F_G11F_B10F)),v===n.RGBA){let J=ct?jr:ne.getTransfer(K);F===n.FLOAT&&($=n.RGBA32F),F===n.HALF_FLOAT&&($=n.RGBA16F),F===n.UNSIGNED_BYTE&&($=J===fe?n.SRGB8_ALPHA8:n.RGBA8),F===n.UNSIGNED_SHORT&&ft&&($=ft.RGBA16_EXT),F===n.SHORT&&ft&&($=ft.RGBA16_SNORM_EXT),F===n.UNSIGNED_SHORT_4_4_4_4&&($=n.RGBA4),F===n.UNSIGNED_SHORT_5_5_5_1&&($=n.RGB5_A1)}return($===n.R16F||$===n.R32F||$===n.RG16F||$===n.RG32F||$===n.RGBA16F||$===n.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function x(w,v){let F;return w?v===null||v===ji||v===Ls?F=n.DEPTH24_STENCIL8:v===Qi?F=n.DEPTH32F_STENCIL8:v===xr&&(F=n.DEPTH24_STENCIL8,Bt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===ji||v===Ls?F=n.DEPTH_COMPONENT24:v===Qi?F=n.DEPTH_COMPONENT32F:v===xr&&(F=n.DEPTH_COMPONENT16),F}function M(w,v){return T(w)===!0||w.isFramebufferTexture&&w.minFilter!==$e&&w.minFilter!==di?Math.log2(Math.max(v.width,v.height))+1:w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?v.mipmaps.length:1}function P(w){let v=new WeakRef(w);i.get(w).__ref=v,g.add(v),y.register(w,v,v)}function A(w){let v=i.get(w).__ref;v!==void 0&&(g.delete(v),y.unregister(v))}function D(w){G(w.target)}function U(w){L(w.target)}function G(w){w.removeEventListener("dispose",D),A(w),X(w),w.isVideoTexture&&h.delete(w),w.isHTMLTexture&&u.delete(w)}function L(w){w.removeEventListener("dispose",U),A(w),nt(w)}function V(){for(let w of g){let v=w.deref();v!==void 0&&(v.isRenderTarget===!0?L(v):G(v))}g.clear(),u.clear()}function X(w){let v=i.get(w);if(v.__webglInit===void 0)return;let F=w.source,rt=f.get(F);if(rt){let K=rt[v.__cacheKey];K.usedTimes--,K.usedTimes===0&&B(w),Object.keys(rt).length===0&&f.delete(F)}i.remove(w)}function B(w){let v=i.get(w);n.deleteTexture(v.__webglTexture);let F=w.source,rt=f.get(F);delete rt[v.__cacheKey],a.memory.textures--}function nt(w){let v=i.get(w);v.__depthDisposeCallback&&v.__depthDisposeCallback();let F=w.depthTexture;if(F&&F.renderTarget===w&&G(F),w.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(v.__webglFramebuffer[K]))for(let ct=0;ct<v.__webglFramebuffer[K].length;ct++)n.deleteFramebuffer(v.__webglFramebuffer[K][ct]);else n.deleteFramebuffer(v.__webglFramebuffer[K]);v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer[K])}else{if(Array.isArray(v.__webglFramebuffer))for(let K=0;K<v.__webglFramebuffer.length;K++)n.deleteFramebuffer(v.__webglFramebuffer[K]);else n.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&n.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let K=0;K<v.__webglColorRenderbuffer.length;K++)v.__webglColorRenderbuffer[K]&&n.deleteRenderbuffer(v.__webglColorRenderbuffer[K]);v.__webglDepthRenderbuffer&&n.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let rt=w.textures;for(let K=0,ct=rt.length;K<ct;K++){let ft=i.get(rt[K]);ft.__webglTexture&&(n.deleteTexture(ft.__webglTexture),a.memory.textures--),i.remove(rt[K])}i.remove(w)}let W=0;function j(){W=0}function et(){return W}function Mt(w){W=w}function Ht(){let w=W;return w>=s.maxTextures&&Bt("WebGLTextures: Trying to use "+(w+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,w}function q(w){let v=[];return v.push(w.wrapS),v.push(w.wrapT),v.push(w.wrapR||0),v.push(w.magFilter),v.push(w.minFilter),v.push(w.anisotropy),v.push(w.internalFormat),v.push(w.format),v.push(w.type),v.push(w.generateMipmaps),v.push(w.mipmapsAutoUpdate),v.push(w.premultiplyAlpha),v.push(w.flipY),v.push(w.unpackAlignment),v.push(w.colorSpace),v.join()}function mt(w,v){let F=i.get(w);if(w.isVideoTexture&&Ge(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&F.__version!==w.version){let rt=w.image;if(rt===null)Bt("WebGLRenderer: Texture marked for update but no image data found.");else if(rt.complete===!1)Bt("WebGLRenderer: Texture marked for update but image is incomplete");else{Le(F,w,v);return}}else w.isExternalTexture&&(F.__webglTexture=w.sourceTexture?w.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,F.__webglTexture,n.TEXTURE0+v)}function St(w,v){let F=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&F.__version!==w.version){Le(F,w,v);return}else w.isExternalTexture&&(F.__webglTexture=w.sourceTexture?w.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,F.__webglTexture,n.TEXTURE0+v)}function kt(w,v){let F=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&F.__version!==w.version){Le(F,w,v);return}e.bindTexture(n.TEXTURE_3D,F.__webglTexture,n.TEXTURE0+v)}function gt(w,v){let F=i.get(w);if(w.version>0&&F.__version!==w.version){Je(F,w,v);return}e.bindTexture(n.TEXTURE_CUBE_MAP,F.__webglTexture,n.TEXTURE0+v)}let Xt={[sr]:n.REPEAT,[dn]:n.CLAMP_TO_EDGE,[Yo]:n.MIRRORED_REPEAT},be={[$e]:n.NEAREST,[Ip]:n.NEAREST_MIPMAP_NEAREST,[va]:n.NEAREST_MIPMAP_LINEAR,[di]:n.LINEAR,[Sc]:n.LINEAR_MIPMAP_NEAREST,[Un]:n.LINEAR_MIPMAP_LINEAR},Ut={[Up]:n.NEVER,[mu]:n.ALWAYS,[Op]:n.LESS,[fu]:n.LEQUAL,[Fp]:n.EQUAL,[pu]:n.GEQUAL,[zp]:n.GREATER,[Bp]:n.NOTEQUAL};function le(w,v){if(v.type===Qi&&t.has("OES_texture_float_linear")===!1&&(v.magFilter===di||v.magFilter===Sc||v.magFilter===va||v.magFilter===Un||v.minFilter===di||v.minFilter===Sc||v.minFilter===va||v.minFilter===Un)&&Bt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(w,n.TEXTURE_WRAP_S,Xt[v.wrapS]),n.texParameteri(w,n.TEXTURE_WRAP_T,Xt[v.wrapT]),(w===n.TEXTURE_3D||w===n.TEXTURE_2D_ARRAY)&&n.texParameteri(w,n.TEXTURE_WRAP_R,Xt[v.wrapR]),n.texParameteri(w,n.TEXTURE_MAG_FILTER,be[v.magFilter]),n.texParameteri(w,n.TEXTURE_MIN_FILTER,be[v.minFilter]),v.compareFunction&&(n.texParameteri(w,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(w,n.TEXTURE_COMPARE_FUNC,Ut[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===$e||v.minFilter!==va&&v.minFilter!==Un||v.type===Qi&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||i.get(v).__currentAnisotropy){let F=t.get("EXT_texture_filter_anisotropic");n.texParameterf(w,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy}}}function ae(w,v){let F=!1;w.__webglInit===void 0&&(w.__webglInit=!0,v.addEventListener("dispose",D),P(v));let rt=v.source,K=f.get(rt);K===void 0&&(K={},f.set(rt,K));let ct=q(v);if(ct!==w.__cacheKey){K[ct]===void 0&&(K[ct]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,F=!0),K[ct].usedTimes++;let ft=K[w.__cacheKey];ft!==void 0&&(K[w.__cacheKey].usedTimes--,ft.usedTimes===0&&B(v)),w.__cacheKey=ct,w.__webglTexture=K[ct].texture}return F}function te(w,v,F){return Math.floor(Math.floor(w/F)/v)}function He(w,v,F,rt){let ct=w.updateRanges;if(ct.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,v.width,v.height,F,rt,v.data);else{ct.sort((C,Z)=>C.start-Z.start);let ft=0;for(let C=1;C<ct.length;C++){let Z=ct[ft],Y=ct[C],ut=Z.start+Z.count,ot=te(Y.start,v.width,4),lt=te(Z.start,v.width,4);Y.start<=ut+1&&ot===lt&&te(Y.start+Y.count-1,v.width,4)===ot?Z.count=Math.max(Z.count,Y.start+Y.count-Z.start):(++ft,ct[ft]=Y)}ct.length=ft+1;let $=e.getParameter(n.UNPACK_ROW_LENGTH),J=e.getParameter(n.UNPACK_SKIP_PIXELS),ht=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,v.width);for(let C=0,Z=ct.length;C<Z;C++){let Y=ct[C],ut=Math.floor(Y.start/4),ot=Math.ceil(Y.count/4),lt=ut%v.width,Pt=Math.floor(ut/v.width),Kt=ot,at=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,lt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Pt),e.texSubImage2D(n.TEXTURE_2D,0,lt,Pt,Kt,at,F,rt,v.data)}w.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,$),e.pixelStorei(n.UNPACK_SKIP_PIXELS,J),e.pixelStorei(n.UNPACK_SKIP_ROWS,ht)}}function Le(w,v,F){let rt=n.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(rt=n.TEXTURE_2D_ARRAY),v.isData3DTexture&&(rt=n.TEXTURE_3D);let K=ae(w,v),ct=v.source;e.bindTexture(rt,w.__webglTexture,n.TEXTURE0+F);let ft=i.get(ct);if(ct.version!==ft.__version||K===!0){if(e.activeTexture(n.TEXTURE0+F),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let at=ne.getPrimaries(ne.workingColorSpace),Nt=v.colorSpace===Fn?null:ne.getPrimaries(v.colorSpace),Zt=v.colorSpace===Fn||at===Nt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Zt)}e.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment);let J=_(v.image,!1,s.maxTextureSize);J=zt(v,J);let ht=r.convert(v.format,v.colorSpace),C=r.convert(v.type),Z=E(v.internalFormat,ht,C,v.normalized,v.colorSpace,v.isVideoTexture);le(rt,v);let Y,ut=v.mipmaps,ot=v.isVideoTexture!==!0,lt=ft.__version===void 0||K===!0,Pt=ct.dataReady,Kt=M(v,J);if(v.isDepthTexture)Z=x(v.format===On,v.type),lt&&(ot?e.texStorage2D(n.TEXTURE_2D,1,Z,J.width,J.height):e.texImage2D(n.TEXTURE_2D,0,Z,J.width,J.height,0,ht,C,null));else if(v.isDataTexture)if(ut.length>0){ot&&lt&&e.texStorage2D(n.TEXTURE_2D,Kt,Z,ut[0].width,ut[0].height);for(let at=0,Nt=ut.length;at<Nt;at++)Y=ut[at],ot?Pt&&e.texSubImage2D(n.TEXTURE_2D,at,0,0,Y.width,Y.height,ht,C,Y.data):e.texImage2D(n.TEXTURE_2D,at,Z,Y.width,Y.height,0,ht,C,Y.data);v.generateMipmaps=!1}else ot?(lt&&e.texStorage2D(n.TEXTURE_2D,Kt,Z,J.width,J.height),Pt&&He(v,J,ht,C)):e.texImage2D(n.TEXTURE_2D,0,Z,J.width,J.height,0,ht,C,J.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){ot&&lt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Kt,Z,ut[0].width,ut[0].height,J.depth);for(let at=0,Nt=ut.length;at<Nt;at++)if(Y=ut[at],v.format!==en)if(ht!==null)if(ot){if(Pt)if(v.layerUpdates.size>0){let Zt=Su(Y.width,Y.height,v.format,v.type);for(let _t of v.layerUpdates){let pe=Y.data.subarray(_t*Zt/Y.data.BYTES_PER_ELEMENT,(_t+1)*Zt/Y.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,at,0,0,_t,Y.width,Y.height,1,ht,pe)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,at,0,0,0,Y.width,Y.height,J.depth,ht,Y.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,at,Z,Y.width,Y.height,J.depth,0,Y.data,0,0);else Bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ot?Pt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,at,0,0,0,Y.width,Y.height,J.depth,ht,C,Y.data):e.texImage3D(n.TEXTURE_2D_ARRAY,at,Z,Y.width,Y.height,J.depth,0,ht,C,Y.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{ot&&lt&&e.texStorage2D(n.TEXTURE_2D,Kt,Z,ut[0].width,ut[0].height);for(let at=0,Nt=ut.length;at<Nt;at++)Y=ut[at],v.format!==en?ht!==null?ot?Pt&&e.compressedTexSubImage2D(n.TEXTURE_2D,at,0,0,Y.width,Y.height,ht,Y.data):e.compressedTexImage2D(n.TEXTURE_2D,at,Z,Y.width,Y.height,0,Y.data):Bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ot?Pt&&e.texSubImage2D(n.TEXTURE_2D,at,0,0,Y.width,Y.height,ht,C,Y.data):e.texImage2D(n.TEXTURE_2D,at,Z,Y.width,Y.height,0,ht,C,Y.data)}else if(v.isDataArrayTexture)if(ot){if(lt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Kt,Z,J.width,J.height,J.depth),Pt)if(v.layerUpdates.size>0){let at=Su(J.width,J.height,v.format,v.type);for(let Nt of v.layerUpdates){let Zt=J.data.subarray(Nt*at/J.data.BYTES_PER_ELEMENT,(Nt+1)*at/J.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Nt,J.width,J.height,1,ht,C,Zt)}v.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,ht,C,J.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Z,J.width,J.height,J.depth,0,ht,C,J.data);else if(v.isData3DTexture)ot?(lt&&e.texStorage3D(n.TEXTURE_3D,Kt,Z,J.width,J.height,J.depth),Pt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,ht,C,J.data)):e.texImage3D(n.TEXTURE_3D,0,Z,J.width,J.height,J.depth,0,ht,C,J.data);else if(v.isFramebufferTexture){if(lt)if(ot)e.texStorage2D(n.TEXTURE_2D,Kt,Z,J.width,J.height);else{let at=J.width,Nt=J.height;for(let Zt=0;Zt<Kt;Zt++)e.texImage2D(n.TEXTURE_2D,Zt,Z,at,Nt,0,ht,C,null),at>>=1,Nt>>=1}}else if(v.isHTMLTexture){if("texElementImage2D"in n){let at=n.canvas;if(at.hasAttribute("layoutsubtree")||at.setAttribute("layoutsubtree","true"),J.parentNode!==at){at.appendChild(J),u.add(v),at.onpaint=Nt=>{let Zt=Nt.changedElements;for(let _t of u)Zt.includes(_t.image)&&(_t.needsUpdate=!0)},at.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,J);else{let Zt=n.RGBA,_t=n.RGBA,pe=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Zt,_t,pe,J)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ut.length>0){if(ot&&lt){let at=qt(ut[0]);e.texStorage2D(n.TEXTURE_2D,Kt,Z,at.width,at.height)}for(let at=0,Nt=ut.length;at<Nt;at++)Y=ut[at],ot?Pt&&e.texSubImage2D(n.TEXTURE_2D,at,0,0,ht,C,Y):e.texImage2D(n.TEXTURE_2D,at,Z,ht,C,Y);v.generateMipmaps=!1}else if(ot){if(lt){let at=qt(J);e.texStorage2D(n.TEXTURE_2D,Kt,Z,at.width,at.height)}Pt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,ht,C,J)}else e.texImage2D(n.TEXTURE_2D,0,Z,ht,C,J);T(v)&&v.mipmapsAutoUpdate===!0&&b(rt),ft.__version=ct.version,v.onUpdate&&v.onUpdate(v)}w.__version=v.version}function Je(w,v,F){if(v.image.length!==6)return;let rt=ae(w,v),K=v.source;e.bindTexture(n.TEXTURE_CUBE_MAP,w.__webglTexture,n.TEXTURE0+F);let ct=i.get(K);if(K.version!==ct.__version||rt===!0){e.activeTexture(n.TEXTURE0+F);let ft=ne.getPrimaries(ne.workingColorSpace),$=v.colorSpace===Fn?null:ne.getPrimaries(v.colorSpace),J=v.colorSpace===Fn||ft===$?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let ht=v.isCompressedTexture||v.image[0].isCompressedTexture,C=v.image[0]&&v.image[0].isDataTexture,Z=[];for(let _t=0;_t<6;_t++)!ht&&!C?Z[_t]=_(v.image[_t],!0,s.maxCubemapSize):Z[_t]=C?v.image[_t].image:v.image[_t],Z[_t]=zt(v,Z[_t]);let Y=Z[0],ut=r.convert(v.format,v.colorSpace),ot=r.convert(v.type),lt=E(v.internalFormat,ut,ot,v.normalized,v.colorSpace),Pt=v.isVideoTexture!==!0,Kt=ct.__version===void 0||rt===!0,at=K.dataReady,Nt=M(v,Y);le(n.TEXTURE_CUBE_MAP,v);let Zt;if(v.isDepthTexture){if(lt=x(v.format===On,v.type),Kt)if(Pt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,lt,Y.width,Y.height);else for(let _t=0;_t<6;_t++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,lt,Y.width,Y.height,0,ut,ot,null)}else if(ht){Pt&&Kt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Nt,lt,Y.width,Y.height);for(let _t=0;_t<6;_t++){Zt=Z[_t].mipmaps;for(let pe=0;pe<Zt.length;pe++){let Xe=Zt[pe];v.format!==en?ut!==null?Pt?at&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,pe,0,0,Xe.width,Xe.height,ut,Xe.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,pe,lt,Xe.width,Xe.height,0,Xe.data):Bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Pt?at&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,pe,0,0,Xe.width,Xe.height,ut,ot,Xe.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,pe,lt,Xe.width,Xe.height,0,ut,ot,Xe.data)}}}else{if(Zt=v.mipmaps,Pt&&Kt){Zt.length>0&&Nt++;let _t=qt(Z[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Nt,lt,_t.width,_t.height)}for(let _t=0;_t<6;_t++)if(C){Pt?at&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,Z[_t].width,Z[_t].height,ut,ot,Z[_t].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,lt,Z[_t].width,Z[_t].height,0,ut,ot,Z[_t].data);for(let pe=0;pe<Zt.length;pe++){let Yn=Zt[pe].image[_t].image;Pt?at&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,pe+1,0,0,Yn.width,Yn.height,ut,ot,Yn.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,pe+1,lt,Yn.width,Yn.height,0,ut,ot,Yn.data)}}else{Pt?at&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,ut,ot,Z[_t]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,lt,ut,ot,Z[_t]);for(let pe=0;pe<Zt.length;pe++){let Xe=Zt[pe];Pt?at&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,pe+1,0,0,ut,ot,Xe.image[_t]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,pe+1,lt,ut,ot,Xe.image[_t])}}}T(v)&&v.mipmapsAutoUpdate===!0&&b(n.TEXTURE_CUBE_MAP),ct.__version=K.version,v.onUpdate&&v.onUpdate(v)}w.__version=v.version}function me(w,v,F,rt,K,ct){let ft=r.convert(F.format,F.colorSpace),$=r.convert(F.type),J=E(F.internalFormat,ft,$,F.normalized,F.colorSpace),ht=i.get(v),C=i.get(F);if(C.__renderTarget=v,!ht.__hasExternalTextures){let Z=Math.max(1,v.width>>ct),Y=Math.max(1,v.height>>ct);K===n.TEXTURE_3D||K===n.TEXTURE_2D_ARRAY?e.texImage3D(K,ct,J,Z,Y,v.depth,0,ft,$,null):e.texImage2D(K,ct,J,Z,Y,0,ft,$,null)}e.bindFramebuffer(n.FRAMEBUFFER,w),xt(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,rt,K,C.__webglTexture,0,Me(v)):(K===n.TEXTURE_2D||K>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,rt,K,C.__webglTexture,ct),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Ci(w,v,F){if(n.bindRenderbuffer(n.RENDERBUFFER,w),v.depthBuffer){let rt=v.depthTexture,K=rt&&rt.isDepthTexture?rt.type:null,ct=x(v.stencilBuffer,K),ft=v.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;xt(v)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Me(v),ct,v.width,v.height):F?n.renderbufferStorageMultisample(n.RENDERBUFFER,Me(v),ct,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,ct,v.width,v.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ft,n.RENDERBUFFER,w)}else{let rt=v.textures;for(let K=0;K<rt.length;K++){let ct=rt[K],ft=r.convert(ct.format,ct.colorSpace),$=r.convert(ct.type),J=E(ct.internalFormat,ft,$,ct.normalized,ct.colorSpace);xt(v)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Me(v),J,v.width,v.height):F?n.renderbufferStorageMultisample(n.RENDERBUFFER,Me(v),J,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,J,v.width,v.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ie(w,v,F){let rt=v.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,w),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let K=i.get(v.depthTexture);K.__renderTarget=v;let ct=rt?v.depthTexture.image[0]:v.depthTexture.image;(!K.__webglTexture||ct.width!==v.width||ct.height!==v.height)&&(ct.width=v.width,ct.height=v.height,v.depthTexture.needsUpdate=!0),rt?gt(v.depthTexture,0):mt(v.depthTexture,0);let ft=K.__webglTexture,$=Me(v),J=rt?n.TEXTURE_CUBE_MAP_POSITIVE_X+F:n.TEXTURE_2D,ht=v.depthTexture.format===On?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(v.depthTexture.format===kn)xt(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ht,J,ft,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,ht,J,ft,0);else if(v.depthTexture.format===On)xt(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ht,J,ft,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,ht,J,ft,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function xi(w){let v=i.get(w),F=w.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==w.depthTexture){let rt=w.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),rt){let K=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,rt.removeEventListener("dispose",K)};rt.addEventListener("dispose",K),v.__depthDisposeCallback=K}v.__boundDepthTexture=rt}if(w.depthTexture&&!v.__autoAllocateDepthBuffer)if(F)for(let rt=0;rt<6;rt++)Ie(v.__webglFramebuffer[rt],w,rt);else w.texture.mipmaps.length>0?Ie(v.__webglFramebuffer[0],w,0):Ie(v.__webglFramebuffer,w,0);else if(F){v.__webglDepthbuffer=[];for(let rt=0;rt<6;rt++)if(e.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[rt]),v.__webglDepthbuffer[rt]===void 0)v.__webglDepthbuffer[rt]=n.createRenderbuffer(),Ci(v.__webglDepthbuffer[rt],w,!1);else{let K=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ct=v.__webglDepthbuffer[rt];n.bindRenderbuffer(n.RENDERBUFFER,ct),n.framebufferRenderbuffer(n.FRAMEBUFFER,K,n.RENDERBUFFER,ct)}}else if(w.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=n.createRenderbuffer(),Ci(v.__webglDepthbuffer,w,!1);else{let K=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ct=v.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ct),n.framebufferRenderbuffer(n.FRAMEBUFFER,K,n.RENDERBUFFER,ct)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function _i(w,v,F){let rt=i.get(w);v!==void 0&&me(rt.__webglFramebuffer,w,w.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),F!==void 0&&xi(w)}function ci(w){let v=w.texture,F=i.get(w),rt=i.get(v);w.addEventListener("dispose",U),P(w);let K=w.textures,ct=w.isWebGLCubeRenderTarget===!0,ft=K.length>1;if(ft||(rt.__webglTexture===void 0&&(rt.__webglTexture=n.createTexture()),rt.__version=v.version,a.memory.textures++),ct){F.__webglFramebuffer=[];for(let $=0;$<6;$++)if(v.mipmaps.length>0){F.__webglFramebuffer[$]=[];for(let J=0;J<v.mipmaps.length;J++)F.__webglFramebuffer[$][J]=n.createFramebuffer()}else F.__webglFramebuffer[$]=n.createFramebuffer()}else{if(v.mipmaps.length>0){F.__webglFramebuffer=[];for(let $=0;$<v.mipmaps.length;$++)F.__webglFramebuffer[$]=n.createFramebuffer()}else F.__webglFramebuffer=n.createFramebuffer();if(ft)for(let $=0,J=K.length;$<J;$++){let ht=i.get(K[$]);ht.__webglTexture===void 0&&(ht.__webglTexture=n.createTexture(),a.memory.textures++)}if(w.samples>0&&xt(w)===!1){F.__webglMultisampledFramebuffer=n.createFramebuffer(),F.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let $=0;$<K.length;$++){let J=K[$];F.__webglColorRenderbuffer[$]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,F.__webglColorRenderbuffer[$]);let ht=r.convert(J.format,J.colorSpace),C=r.convert(J.type),Z=E(J.internalFormat,ht,C,J.normalized,J.colorSpace,w.isXRRenderTarget===!0),Y=Me(w);n.renderbufferStorageMultisample(n.RENDERBUFFER,Y,Z,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+$,n.RENDERBUFFER,F.__webglColorRenderbuffer[$])}n.bindRenderbuffer(n.RENDERBUFFER,null),w.depthBuffer&&(F.__webglDepthRenderbuffer=n.createRenderbuffer(),Ci(F.__webglDepthRenderbuffer,w,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ct){e.bindTexture(n.TEXTURE_CUBE_MAP,rt.__webglTexture),le(n.TEXTURE_CUBE_MAP,v);for(let $=0;$<6;$++)if(v.mipmaps.length>0)for(let J=0;J<v.mipmaps.length;J++)me(F.__webglFramebuffer[$][J],w,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+$,J);else me(F.__webglFramebuffer[$],w,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);T(v)?b(n.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}else if(ft){for(let $=0,J=K.length;$<J;$++){let ht=K[$],C=i.get(ht),Z=n.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(Z=w.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Z,C.__webglTexture),le(Z,ht),me(F.__webglFramebuffer,w,ht,n.COLOR_ATTACHMENT0+$,Z,0),T(ht)&&b(Z)}e.unbindTexture()}else{let $=n.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&($=w.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture($,rt.__webglTexture),le($,v),v.mipmaps.length>0)for(let J=0;J<v.mipmaps.length;J++)me(F.__webglFramebuffer[J],w,v,n.COLOR_ATTACHMENT0,$,J);else me(F.__webglFramebuffer,w,v,n.COLOR_ATTACHMENT0,$,0);T(v)?b($):v.mipmaps.length>0&&n.texParameteri($,n.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}w.depthBuffer&&xi(w)}function N(w){let v=w.textures;for(let F=0,rt=v.length;F<rt;F++){let K=v[F];if(T(K)&&K.mipmapsAutoUpdate===!0){let ct=R(w),ft=i.get(K).__webglTexture;e.bindTexture(ct,ft),b(ct),e.unbindTexture()}}}let zi=[];function Se(w){if(w.samples>0){if(xt(w)===!1){let v=w.textures,F=w.width,rt=w.height,K=n.COLOR_BUFFER_BIT,ct=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ft=i.get(w),$=v.length>1;if($)for(let ht=0;ht<v.length;ht++)e.bindFramebuffer(n.FRAMEBUFFER,ft.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ht,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,ft.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ht,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,ft.__webglMultisampledFramebuffer),w.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ft.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ft.__webglFramebuffer);for(let ht=0;ht<v.length;ht++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(K|=n.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(K|=n.STENCIL_BUFFER_BIT)),$){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ft.__webglColorRenderbuffer[ht]);let C=i.get(v[ht]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,C,0)}n.blitFramebuffer(0,0,F,rt,0,0,F,rt,K,n.NEAREST),c===!0&&(zi.length=0,zi.push(n.COLOR_ATTACHMENT0+ht),w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&zi.push(ct),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,zi))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),$)for(let ht=0;ht<v.length;ht++){e.bindFramebuffer(n.FRAMEBUFFER,ft.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ht,n.RENDERBUFFER,ft.__webglColorRenderbuffer[ht]);let C=i.get(v[ht]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,ft.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ht,n.TEXTURE_2D,C,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ft.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&c){let v=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[v])}}}function Me(w){return Math.min(s.maxSamples,w.samples)}function xt(w){let v=i.get(w);return w.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Ge(w){let v=a.render.frame;h.get(w)!==v&&(h.set(w,v),w.update())}function zt(w,v){let F=w.colorSpace,rt=w.format,K=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||F!==Kr&&F!==Fn&&(ne.getTransfer(F)===fe?(rt!==en||K!==vi)&&Bt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Wt("WebGLTextures: Unsupported texture color space:",F)),v}function qt(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(l.width=w.naturalWidth||w.width,l.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(l.width=w.displayWidth,l.height=w.displayHeight):(l.width=w.width,l.height=w.height),l}this.allocateTextureUnit=Ht,this.resetTextureUnits=j,this.getTextureUnits=et,this.setTextureUnits=Mt,this.setTexture2D=mt,this.setTexture2DArray=St,this.setTexture3D=kt,this.setTextureCube=gt,this.rebindTextures=_i,this.setupRenderTarget=ci,this.updateRenderTargetMipmap=N,this.updateMultisampleRenderTarget=Se,this.setupDepthRenderbuffer=xi,this.setupFrameBufferTexture=me,this.useMultisampledRTT=xt,this.dispose=V}function zb(n,t){function e(i,s=Fn){let r,a=ne.getTransfer(s);if(i===vi)return n.UNSIGNED_BYTE;if(i===Tc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ec)return n.UNSIGNED_SHORT_5_5_5_1;if(i===cu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===lu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===au)return n.BYTE;if(i===ou)return n.SHORT;if(i===xr)return n.UNSIGNED_SHORT;if(i===Mc)return n.INT;if(i===ji)return n.UNSIGNED_INT;if(i===Qi)return n.FLOAT;if(i===tn)return n.HALF_FLOAT;if(i===hu)return n.ALPHA;if(i===uu)return n.RGB;if(i===en)return n.RGBA;if(i===kn)return n.DEPTH_COMPONENT;if(i===On)return n.DEPTH_STENCIL;if(i===du)return n.RED;if(i===wc)return n.RED_INTEGER;if(i===as)return n.RG;if(i===Rc)return n.RG_INTEGER;if(i===Ac)return n.RGBA_INTEGER;if(i===ba||i===Sa||i===Ma||i===Ta)if(a===fe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ba)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ba)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Sa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ma)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ta)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Cc||i===Lc||i===Pc||i===Ic)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Cc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Lc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Pc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ic)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===kc||i===Dc||i===Nc||i===Uc||i===Oc||i===Ea||i===Fc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===kc||i===Dc)return a===fe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Nc)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Uc)return r.COMPRESSED_R11_EAC;if(i===Oc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Ea)return r.COMPRESSED_RG11_EAC;if(i===Fc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===zc||i===Bc||i===Hc||i===Gc||i===Vc||i===Wc||i===Xc||i===Yc||i===qc||i===$c||i===Jc||i===Zc||i===Kc||i===jc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===zc)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Bc)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Hc)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Gc)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Vc)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Wc)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Xc)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Yc)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===qc)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===$c)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Jc)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Zc)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Kc)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===jc)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Qc||i===tl||i===el)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Qc)return a===fe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===tl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===el)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===il||i===nl||i===wa||i===sl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===il)return r.COMPRESSED_RED_RGTC1_EXT;if(i===nl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===wa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===sl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ls?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Bb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Hb=`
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

}`,Uu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new ha(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new _n({vertexShader:Bb,fragmentShader:Hb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new jt(new xn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ou=class extends fn{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,g=null,y=typeof XRWebGLBinding<"u",m=new Uu,p={},_=e.getContextAttributes(),T=null,b=null,R=[],E=[],x=new Jt,M=null,P=null,A=new ui;A.viewport=new Te;let D=new ui;D.viewport=new Te;let U=[A,D],G=new xc,L=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let mt=R[q];return mt===void 0&&(mt=new cr,R[q]=mt),mt.getTargetRaySpace()},this.getControllerGrip=function(q){let mt=R[q];return mt===void 0&&(mt=new cr,R[q]=mt),mt.getGripSpace()},this.getHand=function(q){let mt=R[q];return mt===void 0&&(mt=new cr,R[q]=mt),mt.getHandSpace()};function X(q){let mt=E.indexOf(q.inputSource);if(mt===-1)return;let St=R[mt];St!==void 0&&(St.update(q.inputSource,q.frame,l||a),St.dispatchEvent({type:q.type,data:q.inputSource}))}function B(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",nt);for(let q=0;q<R.length;q++){let mt=E[q];mt!==null&&(E[q]=null,R[q].disconnect(mt))}L=null,V=null,m.reset();for(let q in p)delete p[q];if(t.setRenderTarget(T),f=null,d=null,u=null,s=null,b=null,Ht.stop(),i.isPresenting=!1,t.setPixelRatio(M),t.setSize(x.width,x.height,!1),P!==null){let q=P.camera;q.fov=P.fov,q.zoom=P.zoom,q.updateProjectionMatrix(),P=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,i.isPresenting===!0&&Bt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,i.isPresenting===!0&&Bt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(q){l=q},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&y&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(T=t.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",B),s.addEventListener("inputsourceschange",nt),_.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(x),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let St=null,kt=null,gt=null;_.depth&&(gt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,St=_.stencil?On:kn,kt=_.stencil?Ls:ji);let Xt={colorFormat:e.RGBA8,depthFormat:gt,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Xt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),b=new ki(d.textureWidth,d.textureHeight,{format:en,type:vi,depthTexture:new Nn(d.textureWidth,d.textureHeight,kt,void 0,void 0,void 0,void 0,void 0,void 0,St),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let St={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,St),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new ki(f.framebufferWidth,f.framebufferHeight,{format:en,type:vi,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Ht.setContext(s),Ht.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function nt(q){for(let mt=0;mt<q.removed.length;mt++){let St=q.removed[mt],kt=E.indexOf(St);kt>=0&&(E[kt]=null,R[kt].disconnect(St))}for(let mt=0;mt<q.added.length;mt++){let St=q.added[mt],kt=E.indexOf(St);if(kt===-1){for(let Xt=0;Xt<R.length;Xt++)if(Xt>=E.length){E.push(St),kt=Xt;break}else if(E[Xt]===null){E[Xt]=St,kt=Xt;break}if(kt===-1)break}let gt=R[kt];gt&&gt.connect(St)}}function W(q,mt){mt===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(mt.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let mt=q.near,St=q.far;m.texture!==null&&(m.depthNear>0&&(mt=m.depthNear),m.depthFar>0&&(St=m.depthFar)),G.near=D.near=A.near=mt,G.far=D.far=A.far=St,(L!==G.near||V!==G.far)&&(s.updateRenderState({depthNear:G.near,depthFar:G.far}),L=G.near,V=G.far),G.layers.mask=q.layers.mask|6,A.layers.mask=G.layers.mask&-5,D.layers.mask=G.layers.mask&-3;let kt=q.parent,gt=G.cameras;W(G,kt);for(let Xt=0;Xt<gt.length;Xt++)W(gt[Xt],kt);G.projectionMatrix.copy(A.projectionMatrix),G.projectionMatrixInverse.copy(A.projectionMatrixInverse),P===null&&q.isPerspectiveCamera&&(P={camera:q,fov:q.fov,zoom:q.zoom}),j(q,G,kt)};function j(q,mt,St){St===null?q.matrix.copy(mt.matrixWorld):(q.matrix.copy(St.matrixWorld),q.matrix.invert(),q.matrix.multiply(mt.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(mt.projectionMatrix),q.projectionMatrixInverse.copy(mt.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=$o*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return G},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(q){c=q,d!==null&&(d.fixedFoveation=q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=q)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(G)},this.getCameraTexture=function(q){return p[q]};let et=null;function Mt(q,mt){if(h=mt.getViewerPose(l||a),g=mt,h!==null){let St=h.views;f!==null&&(t.setRenderTargetFramebuffer(b,f.framebuffer),t.setRenderTarget(b));let kt=!1;St.length!==G.cameras.length&&(G.cameras.length=0,kt=!0);for(let Ut=0;Ut<St.length;Ut++){let le=St[Ut],ae=null;if(f!==null)ae=f.getViewport(le);else{let He=u.getViewSubImage(d,le);ae=He.viewport,Ut===0&&(t.setRenderTargetTextures(b,He.colorTexture,He.depthStencilTexture),t.setRenderTarget(b))}let te=U[Ut];te===void 0&&(te=new ui,te.layers.enable(Ut),te.viewport=new Te,U[Ut]=te),te.matrix.fromArray(le.transform.matrix),te.matrix.decompose(te.position,te.quaternion,te.scale),te.projectionMatrix.fromArray(le.projectionMatrix),te.projectionMatrixInverse.copy(te.projectionMatrix).invert(),te.viewport.set(ae.x,ae.y,ae.width,ae.height),Ut===0&&(G.matrix.copy(te.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale)),kt===!0&&G.cameras.push(te)}let gt=s.enabledFeatures;if(gt&&gt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){u=i.getBinding();let Ut=u.getDepthInformation(St[0]);Ut&&Ut.isValid&&Ut.texture&&m.init(Ut,s.renderState)}if(gt&&gt.includes("camera-access")&&y){t.state.unbindTexture(),u=i.getBinding();for(let Ut=0;Ut<St.length;Ut++){let le=St[Ut].camera;if(le){let ae=p[le];ae||(ae=new ha,p[le]=ae);let te=u.getCameraImage(le);ae.sourceTexture=te}}}}for(let St=0;St<R.length;St++){let kt=E[St],gt=R[St];kt!==null&&gt!==void 0&&gt.update(kt,mt,l||a)}et&&et(q,mt),mt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:mt}),g=null}let Ht=new _m;Ht.setAnimationLoop(Mt),this.setAnimationLoop=function(q){et=q},this.dispose=function(){}}},Gb=new ye,Am=new Yt;Am.set(-1,0,0,0,1,0,0,0,1);function Vb(n,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,yu(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,_,T,b){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,b)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),y(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?c(m,p,_,T):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Ke&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Ke&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let _=t.get(p),T=_.envMap,b=_.envMapRotation;T&&(m.envMap.value=T,m.envMapRotation.value.setFromMatrix4(Gb.makeRotationFromEuler(b)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Am),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,_,T){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*_,m.scale.value=T*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,_){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ke&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function y(m,p){let _=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Wb(n,t,e,i){let s={},r={};function a(_,T){let b=T.program;i.uniformBlockBinding(_,b,s[_.id])}function o(_,T){let b=s[_.id];b===void 0&&(g(_),b=c(_),s[_.id]=b,_.addEventListener("dispose",m));let R=T.program;i.updateUBOMapping(_,R);let E=t.render.frame;r[_.id]!==E&&(l(_),r[_.id]=E)}function c(_){let T=n.createBuffer(),b=_.__size,R=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,T),n.bufferData(n.UNIFORM_BUFFER,b,R),n.bindBuffer(n.UNIFORM_BUFFER,null),T}function l(_){let T=s[_.id],b=_.uniforms,R=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,T);for(let E=0,x=b.length;E<x;E++){let M=b[E];if(Array.isArray(M))for(let P=0,A=M.length;P<A;P++)h(M[P],E,P,R);else h(M,E,0,R)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(_,T,b,R){if(d(_,T,b,R)===!0){let E=_.__offset,x=_.value;if(Array.isArray(x)){let M=0;for(let P=0;P<x.length;P++){let A=x[P],D=y(A,!0);u(A,_.__data,M),M+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,_.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,E,_.__data)}}function u(_,T,b){typeof _=="number"||typeof _=="boolean"?T[b]=_:_.isMatrix3?(T[b]=_.elements[0],T[b+1]=_.elements[1],T[b+2]=_.elements[2],T[b+3]=0,T[b+4]=_.elements[3],T[b+5]=_.elements[4],T[b+6]=_.elements[5],T[b+7]=0,T[b+8]=_.elements[6],T[b+9]=_.elements[7],T[b+10]=_.elements[8],T[b+11]=0):ArrayBuffer.isView(_)?T.set(_.subarray(0,T.length-b),b):_.toArray(T,b)}function d(_,T,b,R){let E=_.value,x=T+"_"+b;if(Array.isArray(E)){R[x]===void 0&&(R[x]=[]);let M=R[x],P=!1;for(let A=0;A<E.length;A++)f(E[A],M,A)===!0&&(P=!0);return P}return f(E,R,x)}function f(_,T,b){if(T[b]===void 0)return typeof _=="number"||typeof _=="boolean"?T[b]=_:ArrayBuffer.isView(_)?T[b]=_.slice():T[b]=_.clone(),!0;{let R=T[b];if(typeof _=="number"||typeof _=="boolean"){if(R!==_)return T[b]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(R.equals(_)===!1)return R.copy(_),!0}}return!1}function g(_){let T=_.uniforms,b=0,R=16;for(let x=0,M=T.length;x<M;x++){let P=Array.isArray(T[x])?T[x]:[T[x]];for(let A=0,D=P.length;A<D;A++){let U=P[A],G=Array.isArray(U.value)?U.value:[U.value],L=Array.isArray(T[x])||Array.isArray(U.value),V=b;for(let B=0,nt=G.length;B<nt;B++){let W=G[B],j=y(W,L),et=b%R,Mt=et%j.boundary,Ht=et+Mt;b+=Mt,Ht!==0&&R-Ht<j.storage&&(b+=R-Ht),B===0&&(V=b),b+=j.storage}let X=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new X((b-V)/Float32Array.BYTES_PER_ELEMENT),U.__offset=V}}let E=b%R;return E>0&&(b+=R-E),_.__size=b,_.__cache={},this}function y(_,T){let b={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(b.boundary=4,b.storage=4):_.isVector2?(b.boundary=8,b.storage=8):_.isVector3||_.isColor?(b.boundary=16,b.storage=12):_.isVector4?(b.boundary=16,b.storage=16):_.isMatrix3?(b.boundary=16,b.storage=48):_.isMatrix4?(b.boundary=16,b.storage=64):_.isTexture?Bt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(b.boundary=16,b.storage=_.byteLength):Bt("WebGLRenderer: Unsupported uniform value type.",_),T===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function m(_){let T=_.target;T.removeEventListener("dispose",m),n.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function p(){for(let _ in s)n.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:p}}var Xb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),vn=null;function Yb(){return vn===null&&(vn=new jo(Xb,16,16,as,tn),vn.name="DFG_LUT",vn.minFilter=di,vn.magFilter=di,vn.wrapS=dn,vn.wrapT=dn,vn.generateMipmaps=!1,vn.needsUpdate=!0),vn}var cl=class{constructor(t={}){let{canvas:e=Gp(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=vi}=t;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;let y=f,m=new Set([Ac,Rc,wc]),p=new Set([vi,ji,xr,Ls,Tc,Ec]),_=new Uint32Array(4),T=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[]},R=null,E=null,x=[],M=[],P=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=yn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,D=!1,U=null,G=null,L=null,V=null;this._outputColorSpace=hi;let X=0,B=0,nt=null,W=-1,j=null,et=new Te,Mt=new Te,Ht=null,q=new Gt(0),mt=0,St=e.width,kt=e.height,gt=1,Xt=null,be=null,Ut=new Te(0,0,St,kt),le=new Te(0,0,St,kt),ae=!1,te=new ts,He=new Qo,Le=!1,Je=!1,me=new ye,Ci=new k,Ie=new Te,xi={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},_i=!1;function ci(){return nt===null?gt:1}let N=i;function zi(S,I){return e.getContext(S,I)}let Se,Me,xt,Ge,zt,qt,w,v,F,rt,K,ct,ft,$,J,ht,C,Z,Y,ut,ot,lt,Pt;try{let S={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Nt,!1),e.addEventListener("webglcontextrestored",Zt,!1),e.addEventListener("webglcontextcreationerror",_t,!1),N===null){let I="webgl2";if(N=zi(I,S),N===null)throw zi(I)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Kt()}catch(S){throw e.removeEventListener("webglcontextlost",Nt,!1),e.removeEventListener("webglcontextrestored",Zt,!1),e.removeEventListener("webglcontextcreationerror",_t,!1),Wt("WebGLRenderer: "+S.message),S}function Kt(){Se=new nv(N),Se.init(),ot=new zb(N,Se),Me=new Yy(N,Se,t,ot),xt=new Ob(N,Se),Me.reversedDepthBuffer&&d&&xt.buffers.depth.setReversed(!0),G=N.createFramebuffer(),L=N.createFramebuffer(),V=N.createFramebuffer(),Ge=new av(N),zt=new Mb,qt=new Fb(N,Se,xt,zt,Me,ot,Ge),w=new iv(A),v=new cx(N),lt=new Wy(N,v),F=new sv(N,v,Ge,lt),rt=new cv(N,F,v,lt,Ge),Z=new ov(N,Me,qt),J=new qy(zt),K=new Sb(A,w,Se,Me,lt,J),ct=new Vb(A,zt),ft=new Eb,$=new Pb(Se),C=new Vy(A,w,xt,rt,g,c),ht=new Ub(A,rt,Me),Pt=new Wb(N,Ge,Me,xt),Y=new Xy(N,Se,Ge),ut=new rv(N,Se,Ge),Ge.programs=K.programs,A.capabilities=Me,A.extensions=Se,A.properties=zt,A.renderLists=ft,A.shadowMap=ht,A.state=xt,A.info=Ge}y!==vi&&(P=new hv(y,e.width,e.height,o,s,r));let at=new Ou(A,N);this.xr=at,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let S=Se.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=Se.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return gt},this.setPixelRatio=function(S){S!==void 0&&(gt=S,this.setSize(St,kt,!1))},this.getSize=function(S){return S.set(St,kt)},this.setSize=function(S,I,H=!0){if(at.isPresenting){Bt("WebGLRenderer: Can't change size while VR device is presenting.");return}St=S,kt=I,e.width=Math.floor(S*gt),e.height=Math.floor(I*gt),H===!0&&(e.style.width=S+"px",e.style.height=I+"px"),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,S,I)},this.getDrawingBufferSize=function(S){return S.set(St*gt,kt*gt).floor()},this.setDrawingBufferSize=function(S,I,H){St=S,kt=I,gt=H,e.width=Math.floor(S*H),e.height=Math.floor(I*H),this.setViewport(0,0,S,I)},this.setEffects=function(S){if(y===vi){Wt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let I=0;I<S.length;I++)if(S[I].isOutputPass===!0){Bt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(et)},this.getViewport=function(S){return S.copy(Ut)},this.setViewport=function(S,I,H,O){S.isVector4?Ut.set(S.x,S.y,S.z,S.w):Ut.set(S,I,H,O),xt.viewport(et.copy(Ut).multiplyScalar(ci()).round())},this.getScissor=function(S){return S.copy(le)},this.setScissor=function(S,I,H,O){S.isVector4?le.set(S.x,S.y,S.z,S.w):le.set(S,I,H,O),xt.scissor(Mt.copy(le).multiplyScalar(ci()).round())},this.getScissorTest=function(){return ae},this.setScissorTest=function(S){xt.setScissorTest(ae=S)},this.setOpaqueSort=function(S){Xt=S},this.setTransparentSort=function(S){be=S},this.getClearColor=function(S){return S.copy(C.getClearColor())},this.setClearColor=function(){C.setClearColor(...arguments)},this.getClearAlpha=function(){return C.getClearAlpha()},this.setClearAlpha=function(){C.setClearAlpha(...arguments)},this.clear=function(S=!0,I=!0,H=!0){let O=0;if(S){let z=!1;if(nt!==null){let pt=nt.texture.format;z=m.has(pt)}if(z){let pt=nt.texture.type,Tt=p.has(pt),dt=C.getClearColor(),vt=C.getClearAlpha(),Lt=dt.r,$t=dt.g,ee=dt.b;Tt?(_[0]=Lt,_[1]=$t,_[2]=ee,_[3]=vt,N.clearBufferuiv(N.COLOR,0,_)):(T[0]=Lt,T[1]=$t,T[2]=ee,T[3]=vt,N.clearBufferiv(N.COLOR,0,T))}else O|=N.COLOR_BUFFER_BIT}I&&(O|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),H&&(O|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O!==0&&N.clear(O)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),U=S},this.dispose=function(){e.removeEventListener("webglcontextlost",Nt,!1),e.removeEventListener("webglcontextrestored",Zt,!1),e.removeEventListener("webglcontextcreationerror",_t,!1),C.dispose(),ft.dispose(),$.dispose(),qt.dispose(),zt.dispose(),w.dispose(),rt.dispose(),F.dispose(),lt.dispose(),Pt.dispose(),K.dispose(),at.dispose(),at.removeEventListener("sessionstart",Ef),at.removeEventListener("sessionend",wf),ms.stop()};function Nt(S){S.preventDefault(),xu("WebGLRenderer: Context Lost."),D=!0}function Zt(){xu("WebGLRenderer: Context Restored."),D=!1;let S=Ge.autoReset,I=ht.enabled,H=ht.autoUpdate,O=ht.needsUpdate,z=ht.type;Kt(),Ge.autoReset=S,ht.enabled=I,ht.autoUpdate=H,ht.needsUpdate=O,ht.type=z}function _t(S){Wt("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function pe(S){let I=S.target;I.removeEventListener("dispose",pe),Xe(I)}function Xe(S){Yn(S),zt.remove(S)}function Yn(S){let I=zt.get(S).programs;I!==void 0&&(I.forEach(function(H){K.releaseProgram(H)}),S.isShaderMaterial&&K.releaseShaderCache(S))}this.renderBufferDirect=function(S,I,H,O,z,pt){I===null&&(I=xi);let Tt=z.isMesh&&z.matrixWorld.determinantAffine()<0,dt=fg(S,I,H,O,z);xt.setMaterial(O,Tt);let vt=H.index,Lt=1;if(O.wireframe===!0){if(vt=F.getWireframeAttribute(H),vt===void 0)return;Lt=2}let $t=H.drawRange,ee=H.attributes.position,Et=$t.start*Lt,ie=($t.start+$t.count)*Lt;pt!==null&&(Et=Math.max(Et,pt.start*Lt),ie=Math.min(ie,(pt.start+pt.count)*Lt)),vt!==null?(Et=Math.max(Et,0),ie=Math.min(ie,vt.count)):ee!=null&&(Et=Math.max(Et,0),ie=Math.min(ie,ee.count));let ke=ie-Et;if(ke<0||ke===1/0)return;lt.setup(z,O,dt,H,vt);let xe,ge=Y;if(vt!==null&&(xe=v.get(vt),ge=ut,ge.setIndex(xe)),z.isMesh)O.wireframe===!0?(xt.setLineWidth(O.wireframeLinewidth*ci()),ge.setMode(N.LINES)):ge.setMode(N.TRIANGLES);else if(z.isLine){let je=O.linewidth;je===void 0&&(je=1),xt.setLineWidth(je*ci()),z.isLineSegments?ge.setMode(N.LINES):z.isLineLoop?ge.setMode(N.LINE_LOOP):ge.setMode(N.LINE_STRIP)}else z.isPoints?ge.setMode(N.POINTS):z.isSprite&&ge.setMode(N.TRIANGLES);if(z.isBatchedMesh)if(Se.get("WEBGL_multi_draw"))ge.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let je=z._multiDrawStarts,wt=z._multiDrawCounts,li=z._multiDrawCount,de=vt?v.get(vt).bytesPerElement:1,gs=zt.get(O).currentProgram.getUniforms();for(let Qe=0;Qe<li;Qe++)gs.setValue(N,"_gl_DrawID",Qe),ge.render(je[Qe]/de,wt[Qe])}else if(z.isInstancedMesh)ge.renderInstances(Et,ke,z.count);else if(H.isInstancedBufferGeometry){let je=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,wt=Math.min(H.instanceCount,je);ge.renderInstances(Et,ke,wt)}else ge.render(Et,ke)};function Tf(S,I,H,O){U!==null&&S.isNodeMaterial&&U.setObject(O,S),Le===!0&&J.setState(S,H,!1),S.transparent===!0&&S.side===yi&&S.forceSinglePass===!1?(S.side=Ke,S.needsUpdate=!0,Gr(S,I,O),S.side=rs,S.needsUpdate=!0,Gr(S,I,O),S.side=yi):Gr(S,I,O)}this.compile=function(S,I,H=null){H===null&&(H=S),U!==null&&U.renderStart(S,I,H),E=$.get(H),E.init(I),M.push(E),H.traverseVisible(function(z){z.isLight&&z.layers.test(I.layers)&&(E.pushLight(z),z.castShadow&&E.pushShadow(z))}),S!==H&&S.traverseVisible(function(z){z.isLight&&z.layers.test(I.layers)&&(E.pushLight(z),z.castShadow&&E.pushShadow(z))}),E.setupLights(),U!==null&&U.updateLights(E.state.lightsArray),Je=this.localClippingEnabled,Le=J.init(this.clippingPlanes,Je),Le===!0&&J.setGlobalState(this.clippingPlanes,I),U!==null&&ht.render(E.state.shadowsArray,H,I);let O=new Set;return S.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let pt=z.material;if(pt)if(Array.isArray(pt))for(let Tt=0;Tt<pt.length;Tt++){let dt=pt[Tt];Tf(dt,H,I,z),O.add(dt)}else Tf(pt,H,I,z),O.add(pt)}),E=M.pop(),U!==null&&U.renderEnd(),O},this.compileAsync=function(S,I,H=null){let O=this.compile(S,I,H);return new Promise(z=>{function pt(){if(O.forEach(function(Tt){let vt=zt.get(Tt).currentProgram;(vt===void 0||vt.isReady())&&O.delete(Tt)}),O.size===0){z(S);return}setTimeout(pt,10)}Se.get("KHR_parallel_shader_compile")!==null?pt():setTimeout(pt,10)})};let fh=null;function ug(S){fh&&fh(S)}function Ef(){ms.stop()}function wf(){ms.start()}let ms=new _m;ms.setAnimationLoop(ug),typeof self<"u"&&ms.setContext(self),this.setAnimationLoop=function(S){fh=S,at.setAnimationLoop(S),S===null?ms.stop():ms.start()},at.addEventListener("sessionstart",Ef),at.addEventListener("sessionend",wf),this.render=function(S,I){if(I!==void 0&&I.isCamera!==!0){Wt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;U!==null&&U.renderStart(S,I);let H=at.enabled===!0&&at.isPresenting===!0,O=P!==null&&(nt===null||H)&&P.begin(A,nt);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),at.enabled===!0&&at.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(at.cameraAutoUpdate===!0&&at.updateCamera(I),I=at.getCamera()),S.isScene===!0&&S.onBeforeRender(A,S,I,nt),E=$.get(S,M.length),E.init(I),E.state.textureUnits=qt.getTextureUnits(),M.push(E),me.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),I.isArrayCamera?He.setFromArrayCamera(I):te.setFromProjectionMatrix(me,Hi,I.reversedDepth),Je=this.localClippingEnabled,Le=J.init(this.clippingPlanes,Je),R=ft.get(S,x.length),R.init(),x.push(R),this.info.render.frame++,at.enabled===!0&&at.isPresenting===!0){let Tt=A.xr.getDepthSensingMesh();Tt!==null&&ph(Tt,I,-1/0,A.sortObjects)}ph(S,I,0,A.sortObjects),R.finish(),U!==null&&U.updateLights(E.state.lightsArray),A.sortObjects===!0&&R.sort(Xt,be),_i=at.enabled===!1||at.isPresenting===!1||at.hasDepthSensing()===!1,_i&&C.addToRenderList(R,S),this.info.autoReset===!0&&this.info.reset(),Le===!0&&J.beginShadows();let z=E.state.shadowsArray;if(ht.render(z,S,I),Le===!0&&J.endShadows(),(O&&P.hasRenderPass())===!1){let Tt=R.opaque,dt=R.transmissive;if(E.setupLights(),I.isArrayCamera){let vt=I.cameras;if(dt.length>0)for(let Lt=0,$t=vt.length;Lt<$t;Lt++){let ee=vt[Lt];Af(Tt,dt,S,ee)}_i&&C.render(S);for(let Lt=0,$t=vt.length;Lt<$t;Lt++){let ee=vt[Lt];Rf(R,S,ee,ee.viewport)}}else dt.length>0&&Af(Tt,dt,S,I),_i&&C.render(S),Rf(R,S,I)}nt!==null&&B===0&&(qt.updateMultisampleRenderTarget(nt),qt.updateRenderTargetMipmap(nt)),O&&P.end(A),S.isScene===!0&&S.onAfterRender(A,S,I),lt.resetDefaultState(),W=-1,j=null,M.pop(),M.length>0?(E=M[M.length-1],qt.setTextureUnits(E.state.textureUnits),Le===!0&&J.setGlobalState(A.clippingPlanes,E.state.camera)):E=null,x.pop(),x.length>0?R=x[x.length-1]:R=null,U!==null&&U.renderEnd()};function ph(S,I,H,O){if(S.visible===!1)return;if(S.layers.test(I.layers)){if(S.isGroup)H=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(I);else if(S.isLight)E.pushLight(S),S.castShadow&&E.pushShadow(S);else if(S.isSprite){let Tt=I.isArrayCamera?He:te;if(!S.frustumCulled||S.intersectsFrustum(Tt)){O&&Ie.setFromMatrixPosition(S.matrixWorld).applyMatrix4(me);let dt=rt.update(S),vt=S.material;vt.visible&&R.push(S,dt,vt,H,Ie.z,null,I)}}else if(S.isMesh||S.isLine||S.isPoints){let Tt=I.isArrayCamera?He:te;if(!S.frustumCulled||S.intersectsFrustum(Tt)){let dt=rt.update(S),vt=S.material;if(O&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Ie.copy(S.boundingSphere.center)):(dt.boundingSphere===null&&dt.computeBoundingSphere(),Ie.copy(dt.boundingSphere.center)),Ie.applyMatrix4(S.matrixWorld).applyMatrix4(me)),Array.isArray(vt)){let Lt=dt.groups;for(let $t=0,ee=Lt.length;$t<ee;$t++){let Et=Lt[$t],ie=vt[Et.materialIndex];ie&&ie.visible&&R.push(S,dt,ie,H,Ie.z,Et,I)}}else vt.visible&&R.push(S,dt,vt,H,Ie.z,null,I)}}}let pt=S.children;for(let Tt=0,dt=pt.length;Tt<dt;Tt++)ph(pt[Tt],I,H,O)}function Rf(S,I,H,O){let{opaque:z,transmissive:pt,transparent:Tt}=S;E.setupLightsView(H),Le===!0&&J.setGlobalState(A.clippingPlanes,H),O&&xt.viewport(et.copy(O)),z.length>0&&oo(z,I,H),pt.length>0&&oo(pt,I,H),Tt.length>0&&oo(Tt,I,H),xt.buffers.depth.setTest(!0),xt.buffers.depth.setMask(!0),xt.buffers.color.setMask(!0),xt.setPolygonOffset(!1)}function Af(S,I,H,O){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[O.id]===void 0){let Et=Se.has("EXT_color_buffer_half_float")||Se.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[O.id]=new ki(1,1,{generateMipmaps:!0,type:Et?tn:vi,minFilter:Un,samples:Math.max(4,Me.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ne.workingColorSpace})}let pt=E.state.transmissionRenderTarget[O.id],Tt=O.viewport||et;pt.setSize(Tt.z*A.transmissionResolutionScale,Tt.w*A.transmissionResolutionScale);let dt=A.getRenderTarget(),vt=A.getActiveCubeFace(),Lt=A.getActiveMipmapLevel();A.setRenderTarget(pt),A.getClearColor(q),mt=A.getClearAlpha(),mt<1&&A.setClearColor(16777215,.5),A.clear(),_i&&C.render(H);let $t=A.toneMapping;A.toneMapping=yn;let ee=O.viewport;if(O.viewport!==void 0&&(O.viewport=void 0),E.setupLightsView(O),Le===!0&&J.setGlobalState(A.clippingPlanes,O),oo(S,H,O),qt.updateMultisampleRenderTarget(pt),qt.updateRenderTargetMipmap(pt),Se.has("WEBGL_multisampled_render_to_texture")===!1){let Et=!1;for(let ie=0,ke=I.length;ie<ke;ie++){let xe=I[ie],{object:ge,geometry:je,material:wt,group:li}=xe;if(wt.side===yi&&ge.layers.test(O.layers)){let de=wt.side;wt.side=Ke,wt.needsUpdate=!0,Cf(ge,H,O,je,wt,li),wt.side=de,wt.needsUpdate=!0,Et=!0}}Et===!0&&(qt.updateMultisampleRenderTarget(pt),qt.updateRenderTargetMipmap(pt))}A.setRenderTarget(dt,vt,Lt),A.setClearColor(q,mt),ee!==void 0&&(O.viewport=ee),A.toneMapping=$t}function oo(S,I,H){let O=I.isScene===!0?I.overrideMaterial:null;for(let z=0,pt=S.length;z<pt;z++){let Tt=S[z],{object:dt,geometry:vt,group:Lt}=Tt,$t=Tt.material;$t.allowOverride===!0&&O!==null&&($t=O),dt.layers.test(H.layers)&&Cf(dt,I,H,vt,$t,Lt)}}function Cf(S,I,H,O,z,pt){U!==null&&z.isNodeMaterial&&U.setObject(S,z),S.onBeforeRender(A,I,H,O,z,pt),S.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),z.onBeforeRender(A,I,H,O,S,pt),z.transparent===!0&&z.side===yi&&z.forceSinglePass===!1?(z.side=Ke,z.needsUpdate=!0,A.renderBufferDirect(H,I,O,z,S,pt),z.side=rs,z.needsUpdate=!0,A.renderBufferDirect(H,I,O,z,S,pt),z.side=yi):A.renderBufferDirect(H,I,O,z,S,pt),S.onAfterRender(A,I,H,O,z,pt)}function Lf(S){let I=0;for(let H of S)H.texture!==null&&I++;return I}function Gr(S,I,H){I.isScene!==!0&&(I=xi);let O=zt.get(S),z=E.state.lights,pt=E.state.shadowsArray,Tt=z.state.version,dt=K.getParameters(S,z.state,pt,I,H,E.state.lightProbeGridArray),vt=K.getProgramCacheKey(dt),Lt=O.programs;O.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?I.environment:null,O.fog=I.fog;let $t=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;O.envMap=w.get(S.envMap||O.environment,$t),O.envMapRotation=O.environment!==null&&S.envMap===null?I.environmentRotation:S.envMapRotation,Lt===void 0&&(S.addEventListener("dispose",pe),Lt=new Map,O.programs=Lt,O.programVariants=new Map);let ee=Lt.get(vt);if(ee!==void 0){if(O.currentProgram===ee&&O.lightsStateVersion===Tt)return If(S,dt),ee}else dt.uniforms=K.getUniforms(S),U!==null&&S.isNodeMaterial&&U.build(S,H,dt),S.onBeforeCompile(dt,A),ee=K.acquireProgram(dt,vt),Lt.set(vt,ee),O.uniforms=dt.uniforms;let Et=O.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Et.clippingPlanes=J.uniform),If(S,dt),O.needsLights=mg(S),O.lightsStateVersion=Tt,O.needsLights&&(Et.ambientLightColor.value=z.state.ambient,Et.lightProbe.value=z.state.probe,Et.sunLights.value=z.state.sun,Et.sunLightShadows.value=z.state.sunShadow,Et.directionalLights.value=z.state.directional,Et.directionalLightShadows.value=z.state.directionalShadow,Et.spotLights.value=z.state.spot,Et.spotLightShadows.value=z.state.spotShadow,Et.rectAreaLights.value=z.state.rectArea,Et.ltc_1.value=z.state.rectAreaLTC1,Et.ltc_2.value=z.state.rectAreaLTC2,Et.pointLights.value=z.state.point,Et.pointLightShadows.value=z.state.pointShadow,Et.hemisphereLights.value=z.state.hemi,Et.sunShadowMatrix.value=z.state.sunShadowMatrix,Et.sunShadowCascade.value=z.state.sunShadowCascade,Et.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Et.spotLightMatrix.value=z.state.spotLightMatrix,Et.spotLightMap.value=z.state.spotLightMap,Et.pointShadowMatrix.value=z.state.pointShadowMatrix),O.numLightProbeGrids=Lf(E.state.lightProbeGridArray),O.currentProgram=ee,O.uniformsList=null,ee}function dg(S,I,H,O,z){let pt=zt.get(S),Tt=pt.currentProgram.id+","+O+","+z,dt=pt.programVariants.get(Tt);return dt===void 0?(dt=Gr(S,I,H),pt.programVariants.set(Tt,dt)):(pt.currentProgram=dt,pt.uniformsList=null,pt.outputColorSpace=O,pt.toneMapping=z),dt}function Pf(S){if(S.uniformsList===null){let I=S.currentProgram.getUniforms();S.uniformsList=_r.seqWithValue(I.seq,S.uniforms)}return S.uniformsList}function If(S,I){let H=zt.get(S);H.outputColorSpace=I.outputColorSpace,H.batching=I.batching,H.batchingColor=I.batchingColor,H.instancing=I.instancing,H.instancingColor=I.instancingColor,H.instancingMorph=I.instancingMorph,H.skinning=I.skinning,H.morphTargets=I.morphTargets,H.morphNormals=I.morphNormals,H.morphColors=I.morphColors,H.morphTargetsCount=I.morphTargetsCount,H.numClippingPlanes=I.numClippingPlanes,H.numIntersection=I.numClipIntersection,H.vertexAlphas=I.vertexAlphas,H.vertexTangents=I.vertexTangents,H.toneMapping=I.toneMapping}function fg(S,I,H,O,z){I.isScene!==!0&&(I=xi),qt.resetTextureUnits();let pt=I.fog,Tt=O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial?I.environment:null,dt=nt===null?A.outputColorSpace:nt.isXRRenderTarget===!0?nt.texture.colorSpace:ne.workingColorSpace,vt=O.isMeshStandardMaterial||O.isMeshLambertMaterial&&!O.envMap||O.isMeshPhongMaterial&&!O.envMap,Lt=w.get(O.envMap||Tt,vt),$t=O.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,ee=!!H.attributes.tangent&&(!!O.normalMap||O.anisotropy>0),Et=!!H.morphAttributes.position,ie=!!H.morphAttributes.normal,ke=!!H.morphAttributes.color,xe=yn;O.toneMapped&&(nt===null||nt.isXRRenderTarget===!0)&&(xe=A.toneMapping);let ge=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,je=ge!==void 0?ge.length:0,wt=zt.get(O),li=E.state.lights;if(Le===!0&&(Je===!0||S!==j)){let Ee=S===j&&O.id===W;J.setState(O,S,Ee)}let de=!1,gs=!1;O.version===wt.__version?wt.needsLights&&wt.lightsStateVersion!==li.state.version||z.isBatchedMesh&&wt.batching===!1||!z.isBatchedMesh&&wt.batching===!0||z.isBatchedMesh&&wt.batchingColor===!0&&z._colorsTexture===null||z.isBatchedMesh&&wt.batchingColor===!1&&z._colorsTexture!==null||z.isInstancedMesh&&wt.instancing===!1||!z.isInstancedMesh&&wt.instancing===!0||z.isSkinnedMesh&&wt.skinning===!1||!z.isSkinnedMesh&&wt.skinning===!0||z.isInstancedMesh&&wt.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&wt.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&wt.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&wt.instancingMorph===!1&&z.morphTexture!==null||wt.envMap!==Lt||O.fog===!0&&wt.fog!==pt||wt.numClippingPlanes!==void 0&&(wt.numClippingPlanes!==J.numPlanes||wt.numIntersection!==J.numIntersection)||wt.vertexAlphas!==$t||wt.vertexTangents!==ee||wt.morphTargets!==Et||wt.morphNormals!==ie||wt.morphColors!==ke||wt.morphTargetsCount!==je||wt.numLightProbeGrids!==Lf(E.state.lightProbeGridArray)?de=!0:(wt.outputColorSpace!==dt||wt.toneMapping!==xe)&&(gs=!0):(de=!0,wt.__version=O.version);let Qe=wt.currentProgram;(de===!0||gs===!0)&&(Qe=gs===!0?dg(O,I,z,dt,xe):Gr(O,I,z),U&&O.isNodeMaterial&&U.onUpdateProgram(O,Qe,wt));let co=!1,qn=!1,xs=!1,he=Qe.getUniforms(),Ze=wt.uniforms;if(xt.useProgram(Qe.program)&&(co=!0,qn=!0,xs=!0),O.id!==W&&(W=O.id,qn=!0),co||j!==S){xt.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),he.setValue(N,"projectionMatrix",S.projectionMatrix),he.setValue(N,"viewMatrix",S.matrixWorldInverse);let Ye=he.map.cameraPosition;Ye!==void 0&&Ye.setValue(N,Ci.setFromMatrixPosition(S.matrixWorld)),Me.logarithmicDepthBuffer&&he.setValue(N,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(O.isMeshPhongMaterial||O.isMeshToonMaterial||O.isMeshLambertMaterial||O.isMeshBasicMaterial||O.isMeshStandardMaterial||O.isShaderMaterial)&&he.setValue(N,"isOrthographic",S.isOrthographicCamera===!0),j!==S&&(j=S,qn=!0,xs=!0)}if(wt.needsLights&&(li.state.sunShadowMap.length>0&&he.setValue(N,"sunShadowMap",li.state.sunShadowMap,qt),li.state.directionalShadowMap.length>0&&he.setValue(N,"directionalShadowMap",li.state.directionalShadowMap,qt),li.state.spotShadowMap.length>0&&he.setValue(N,"spotShadowMap",li.state.spotShadowMap,qt),li.state.pointShadowMap.length>0&&he.setValue(N,"pointShadowMap",li.state.pointShadowMap,qt)),z.isSkinnedMesh){he.setOptional(N,z,"bindMatrix"),he.setOptional(N,z,"bindMatrixInverse");let Ee=z.skeleton;Ee&&(Ee.boneTexture===null&&Ee.computeBoneTexture(),he.setValue(N,"boneTexture",Ee.boneTexture,qt))}z.isBatchedMesh&&(he.setOptional(N,z,"batchingTexture"),he.setValue(N,"batchingTexture",z._matricesTexture,qt),he.setOptional(N,z,"batchingIdTexture"),he.setValue(N,"batchingIdTexture",z._indirectTexture,qt),he.setOptional(N,z,"batchingColorTexture"),z._colorsTexture!==null&&he.setValue(N,"batchingColorTexture",z._colorsTexture,qt));let Yi=H.morphAttributes;if((Yi.position!==void 0||Yi.normal!==void 0||Yi.color!==void 0)&&Z.update(z,H,Qe),(qn||wt.receiveShadow!==z.receiveShadow)&&(wt.receiveShadow=z.receiveShadow,he.setValue(N,"receiveShadow",z.receiveShadow)),(O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial)&&O.envMap===null&&I.environment!==null&&(Ze.envMapIntensity.value=I.environmentIntensity),Ze.dfgLUT!==void 0&&(Ze.dfgLUT.value=Yb()),qn){if(he.setValue(N,"toneMappingExposure",A.toneMappingExposure),wt.needsLights&&pg(Ze,xs),pt&&O.fog===!0&&ct.refreshFogUniforms(Ze,pt),ct.refreshMaterialUniforms(Ze,O,gt,kt,E.state.transmissionRenderTarget[S.id]),wt.needsLights&&wt.numLightProbeGrids>0){let Ee=b,Ye=0;for(let En of E.state.lightProbeGridArray)En.texture!==null&&(Ee.textures[Ye]=En.texture,Ee.min[Ye]=En.boundingBox.min,Ee.max[Ye]=En.boundingBox.max,Ee.resolution[Ye]=En.resolution,Ye++);for(let En in Ee)Ee[En].length=Ye;Ze.probesSH.value=Ee.textures,Ze.probesMin.value=Ee.min,Ze.probesMax.value=Ee.max,Ze.probesResolution.value=Ee.resolution}_r.upload(N,Pf(wt),Ze,qt)}if(O.isShaderMaterial&&O.uniformsNeedUpdate===!0&&(_r.upload(N,Pf(wt),Ze,qt),O.uniformsNeedUpdate=!1),O.isSpriteMaterial&&he.setValue(N,"center",z.center),he.setValue(N,"modelViewMatrix",z.modelViewMatrix),he.setValue(N,"normalMatrix",z.normalMatrix),he.setValue(N,"modelMatrix",z.matrixWorld),O.uniformsGroups!==void 0){let Ee=O.uniformsGroups;for(let Ye=0,En=Ee.length;Ye<En;Ye++){let Df=Ee[Ye];Pt.update(Df,Qe),Pt.bind(Df,Qe)}}return Qe}function pg(S,I){S.ambientLightColor.needsUpdate=I,S.lightProbe.needsUpdate=I,S.sunLights.needsUpdate=I,S.sunLightShadows.needsUpdate=I,S.directionalLights.needsUpdate=I,S.directionalLightShadows.needsUpdate=I,S.pointLights.needsUpdate=I,S.pointLightShadows.needsUpdate=I,S.spotLights.needsUpdate=I,S.spotLightShadows.needsUpdate=I,S.rectAreaLights.needsUpdate=I,S.hemisphereLights.needsUpdate=I}function mg(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return nt},this.setRenderTargetTextures=function(S,I,H){let O=zt.get(S);O.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,O.__autoAllocateDepthBuffer===!1&&(O.__useRenderToTexture=!1),zt.get(S.texture).__webglTexture=I,zt.get(S.depthTexture).__webglTexture=O.__autoAllocateDepthBuffer?void 0:H,O.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,I){let H=zt.get(S);H.__webglFramebuffer=I,H.__useDefaultFramebuffer=I===void 0},this.setRenderTarget=function(S,I=0,H=0){nt=S,X=I,B=H;let O=null,z=!1,pt=!1;if(S){let dt=zt.get(S);if(dt.__useDefaultFramebuffer!==void 0){xt.bindFramebuffer(N.FRAMEBUFFER,dt.__webglFramebuffer),et.copy(S.viewport),Mt.copy(S.scissor),Ht=S.scissorTest,xt.viewport(et),xt.scissor(Mt),xt.setScissorTest(Ht),W=-1;return}else if(dt.__webglFramebuffer===void 0)qt.setupRenderTarget(S);else if(dt.__hasExternalTextures)qt.rebindTextures(S,zt.get(S.texture).__webglTexture,zt.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let $t=S.depthTexture;if(dt.__boundDepthTexture!==$t){if($t!==null&&zt.has($t)&&(S.width!==$t.image.width||S.height!==$t.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");qt.setupDepthRenderbuffer(S)}}let vt=S.texture;(vt.isData3DTexture||vt.isDataArrayTexture||vt.isCompressedArrayTexture)&&(pt=!0);let Lt=zt.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Lt[I])?O=Lt[I][H]:O=Lt[I],z=!0):S.samples>0&&qt.useMultisampledRTT(S)===!1?O=zt.get(S).__webglMultisampledFramebuffer:Array.isArray(Lt)?O=Lt[H]:O=Lt,et.copy(S.viewport),Mt.copy(S.scissor),Ht=S.scissorTest}else et.copy(Ut).multiplyScalar(gt).floor(),Mt.copy(le).multiplyScalar(gt).floor(),Ht=ae;if(H!==0&&(O=G),xt.bindFramebuffer(N.FRAMEBUFFER,O)&&xt.drawBuffers(S,O),xt.viewport(et),xt.scissor(Mt),xt.setScissorTest(Ht),z){let dt=zt.get(S.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+I,dt.__webglTexture,H)}else if(pt){let dt=I;for(let vt=0;vt<S.textures.length;vt++){let Lt=zt.get(S.textures[vt]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+vt,Lt.__webglTexture,H,dt)}}else if(S!==null&&H!==0){let dt=zt.get(S.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,dt.__webglTexture,H)}W=-1};function kf(S){let I=zt.get(S);return(I.__readFormat!==S.format||I.__readType!==S.type)&&(I.__readFormat=S.format,I.__readType=S.type,I.__formatReadable=Me.textureFormatReadable(S.format),I.__typeReadable=Me.textureTypeReadable(S.type)),I}this.readRenderTargetPixels=function(S,I,H,O,z,pt,Tt,dt=0){if(!(S&&S.isWebGLRenderTarget)){Wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let vt=zt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Tt!==void 0&&(vt=vt[Tt],Array.isArray(vt)&&(vt=vt[0])),vt){xt.bindFramebuffer(N.FRAMEBUFFER,vt);try{let Lt=S.textures[dt],$t=Lt.format,ee=Lt.type;S.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+dt);let Et=kf(Lt);if(Et.__formatReadable===!1){Wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Et.__typeReadable===!1){Wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=S.width-O&&H>=0&&H<=S.height-z&&N.readPixels(I,H,O,z,ot.convert($t),ot.convert(ee),pt)}finally{let Lt=nt!==null?zt.get(nt).__webglFramebuffer:null;xt.bindFramebuffer(N.FRAMEBUFFER,Lt)}}},this.readRenderTargetPixelsAsync=async function(S,I,H,O,z,pt,Tt,dt=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let vt=zt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Tt!==void 0&&(vt=vt[Tt],Array.isArray(vt)&&(vt=vt[0])),vt)if(I>=0&&I<=S.width-O&&H>=0&&H<=S.height-z){xt.bindFramebuffer(N.FRAMEBUFFER,vt);let Lt=S.textures[dt],$t=Lt.format,ee=Lt.type;S.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+dt);let Et=kf(Lt);if(Et.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Et.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ie=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,ie),N.bufferData(N.PIXEL_PACK_BUFFER,pt.byteLength,N.STREAM_READ),N.readPixels(I,H,O,z,ot.convert($t),ot.convert(ee),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null);let ke=nt!==null?zt.get(nt).__webglFramebuffer:null;xt.bindFramebuffer(N.FRAMEBUFFER,ke);let xe=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Wp(N,xe,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,ie),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,pt),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(ie),N.deleteSync(xe),pt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,I=null,H=0){let O=Math.pow(2,-H),z=Math.floor(S.image.width*O),pt=Math.floor(S.image.height*O),Tt=I!==null?I.x:0,dt=I!==null?I.y:0;qt.setTexture2D(S,0),N.copyTexSubImage2D(N.TEXTURE_2D,H,0,0,Tt,dt,z,pt),xt.unbindTexture()},this.copyTextureToTexture=function(S,I,H=null,O=null,z=0,pt=0){let Tt,dt,vt,Lt,$t,ee,Et,ie,ke,xe=S.isCompressedTexture?S.mipmaps[pt]:S.image;if(H!==null)Tt=H.max.x-H.min.x,dt=H.max.y-H.min.y,vt=H.isBox3?H.max.z-H.min.z:1,Lt=H.min.x,$t=H.min.y,ee=H.isBox3?H.min.z:0;else{let he=Math.pow(2,-z);Tt=Math.floor(xe.width*he),dt=Math.floor(xe.height*he),S.isDataArrayTexture?vt=xe.depth:S.isData3DTexture?vt=Math.floor(xe.depth*he):vt=1,Lt=0,$t=0,ee=0}O!==null?(Et=O.x,ie=O.y,ke=O.z):(Et=0,ie=0,ke=0);let ge=ot.convert(I.format),je=ot.convert(I.type),wt;I.isData3DTexture?(qt.setTexture3D(I,0),wt=N.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(qt.setTexture2DArray(I,0),wt=N.TEXTURE_2D_ARRAY):(qt.setTexture2D(I,0),wt=N.TEXTURE_2D),xt.activeTexture(N.TEXTURE0),xt.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,I.flipY),xt.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),xt.pixelStorei(N.UNPACK_ALIGNMENT,I.unpackAlignment);let li=xt.getParameter(N.UNPACK_ROW_LENGTH),de=xt.getParameter(N.UNPACK_IMAGE_HEIGHT),gs=xt.getParameter(N.UNPACK_SKIP_PIXELS),Qe=xt.getParameter(N.UNPACK_SKIP_ROWS),co=xt.getParameter(N.UNPACK_SKIP_IMAGES);xt.pixelStorei(N.UNPACK_ROW_LENGTH,xe.width),xt.pixelStorei(N.UNPACK_IMAGE_HEIGHT,xe.height),xt.pixelStorei(N.UNPACK_SKIP_PIXELS,Lt),xt.pixelStorei(N.UNPACK_SKIP_ROWS,$t),xt.pixelStorei(N.UNPACK_SKIP_IMAGES,ee);let qn=S.isDataArrayTexture||S.isData3DTexture,xs=I.isDataArrayTexture||I.isData3DTexture;if(S.isDepthTexture){let he=zt.get(S),Ze=zt.get(I),Yi=zt.get(he.__renderTarget),Ee=zt.get(Ze.__renderTarget);xt.bindFramebuffer(N.READ_FRAMEBUFFER,Yi.__webglFramebuffer),xt.bindFramebuffer(N.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer);for(let Ye=0;Ye<vt;Ye++)qn&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,zt.get(S).__webglTexture,z,ee+Ye),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,zt.get(I).__webglTexture,pt,ke+Ye)),N.blitFramebuffer(Lt,$t,Lt+Tt,$t+dt,Et,ie,Et+Tt,ie+dt,N.DEPTH_BUFFER_BIT,N.NEAREST);xt.bindFramebuffer(N.READ_FRAMEBUFFER,null),xt.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(z!==0||S.isRenderTargetTexture||zt.has(S)){let he=zt.get(S),Ze=zt.get(I);xt.bindFramebuffer(N.READ_FRAMEBUFFER,L),xt.bindFramebuffer(N.DRAW_FRAMEBUFFER,V);for(let Yi=0;Yi<vt;Yi++)qn?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,he.__webglTexture,z,ee+Yi):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,he.__webglTexture,z),xs?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ze.__webglTexture,pt,ke+Yi):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Ze.__webglTexture,pt),z!==0?N.blitFramebuffer(Lt,$t,Lt+Tt,$t+dt,Et,ie,Et+Tt,ie+dt,N.COLOR_BUFFER_BIT,N.NEAREST):xs?N.copyTexSubImage3D(wt,pt,Et,ie,ke+Yi,Lt,$t,Tt,dt):N.copyTexSubImage2D(wt,pt,Et,ie,Lt,$t,Tt,dt);xt.bindFramebuffer(N.READ_FRAMEBUFFER,null),xt.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else xs?S.isDataTexture||S.isData3DTexture?N.texSubImage3D(wt,pt,Et,ie,ke,Tt,dt,vt,ge,je,xe.data):I.isCompressedArrayTexture?N.compressedTexSubImage3D(wt,pt,Et,ie,ke,Tt,dt,vt,ge,xe.data):N.texSubImage3D(wt,pt,Et,ie,ke,Tt,dt,vt,ge,je,xe):S.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,pt,Et,ie,Tt,dt,ge,je,xe.data):S.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,pt,Et,ie,xe.width,xe.height,ge,xe.data):N.texSubImage2D(N.TEXTURE_2D,pt,Et,ie,Tt,dt,ge,je,xe);xt.pixelStorei(N.UNPACK_ROW_LENGTH,li),xt.pixelStorei(N.UNPACK_IMAGE_HEIGHT,de),xt.pixelStorei(N.UNPACK_SKIP_PIXELS,gs),xt.pixelStorei(N.UNPACK_SKIP_ROWS,Qe),xt.pixelStorei(N.UNPACK_SKIP_IMAGES,co),pt===0&&I.generateMipmaps===!0&&I.mipmapsAutoUpdate===!0&&N.generateMipmap(wt),xt.unbindTexture()},this.initRenderTarget=function(S){zt.get(S).__webglFramebuffer===void 0&&qt.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?qt.setTextureCube(S,0):S.isData3DTexture?qt.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?qt.setTexture2DArray(S,0):qt.setTexture2D(S,0),xt.unbindTexture()},this.resetState=function(){X=0,B=0,nt=null,xt.reset(),lt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Hi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ne._getDrawingBufferColorSpace(t),e.unpackColorSpace=ne._getUnpackColorSpace()}};var Vi=20,ul=6,qb=[[-10,-6,5,5,1.6],[-13.5,-12.5,4,4,3],[-2,-17,16,6,4.4],[11,-9.6,2.4,2.4,7],[11,-4.4,2.4,2.4,7],[9,10,8,5,1.4],[10.5,11,3,2.5,2.8],[-6,9,2,2,1.2]],dl=(n,t,e)=>n<t?t:n>e?e:n,fl=class{constructor(){this.half=Vi,this.boxes=qb.map(([t,e,i,s,r])=>({minX:t-i/2,maxX:t+i/2,minZ:e-s/2,maxZ:e+s/2,minY:0,maxY:r}))}groundAt(t,e,i,s){let r=0;for(let a of this.boxes)a.maxY<=s+.06&&a.maxY>r&&Fu(t,e,i,a)&&(r=a.maxY);return r}resolveXZ(t,e,i){let s=null;this.hitBox=null;for(let o of this.boxes){if(t.y>=o.maxY-.05||t.y+i<=o.minY)continue;let c=dl(t.x,o.minX,o.maxX),l=dl(t.z,o.minZ,o.maxZ),h=t.x-c,u=t.z-l,d=h*h+u*u;if(!(d>=e*e)){if(d>1e-8){let f=Math.sqrt(d);h/=f,u/=f,t.x=c+h*e,t.z=l+u*e,s=[h,u]}else{let f=t.x-o.minX,g=o.maxX-t.x,y=t.z-o.minZ,m=o.maxZ-t.z,p=Math.min(f,g,y,m);p===f?(t.x=o.minX-e,s=[-1,0]):p===g?(t.x=o.maxX+e,s=[1,0]):p===y?(t.z=o.minZ-e,s=[0,-1]):(t.z=o.maxZ+e,s=[0,1])}this.hitBox=o}}let r=this.half-e,a=s;return t.x<-r&&(t.x=-r,s=[1,0]),t.x>r&&(t.x=r,s=[-1,0]),t.z<-r&&(t.z=-r,s=[0,1]),t.z>r&&(t.z=r,s=[0,-1]),s!==a&&(this.hitBox=null),s}supportAt(t,e,i){if(i<=.01)return!0;for(let s of this.boxes)if(Math.abs(s.maxY-i)<.02&&Fu(t,e,.05,s))return!0;return!1}landing(t,e,i,s,r){let a=r<=0?0:-1;for(let o of this.boxes)s>=o.maxY-.001&&r<o.maxY&&Fu(t,e,i,o)&&o.maxY>a&&(a=o.maxY);return a}raycast(t,e,i){let s=i;for(let a of this.boxes){let o=$b(t,e,a);o>=0&&o<s&&(s=o)}let r=this.half-.3;return e.x>1e-6&&(s=Math.min(s,(r-t.x)/e.x)),e.x<-1e-6&&(s=Math.min(s,(-r-t.x)/e.x)),e.z>1e-6&&(s=Math.min(s,(r-t.z)/e.z)),e.z<-1e-6&&(s=Math.min(s,(-r-t.z)/e.z)),e.y<-1e-6&&(s=Math.min(s,(.35-t.y)/e.y)),Math.max(0,s)}};function Fu(n,t,e,i){let s=dl(n,i.minX,i.maxX),r=dl(t,i.minZ,i.maxZ),a=n-s,o=t-r;return a*a+o*o<e*e}function $b(n,t,e){let i=-1/0,s=1/0;for(let[r,a,o,c]of[[n.x,t.x,e.minX,e.maxX],[n.y,t.y,e.minY,e.maxY],[n.z,t.z,e.minZ,e.maxZ]]){if(Math.abs(a)<1e-8){if(r<o||r>c)return-1;continue}let l=(o-r)/a,h=(c-r)/a;if(l>h&&([l,h]=[h,l]),i=Math.max(i,l),s=Math.min(s,h),i>s)return-1}return i>=0?i:-1}function Cm(n,t,e,i,s){let r=document.createElement("canvas");r.width=r.height=n;let a=r.getContext("2d");a.fillStyle=e,a.fillRect(0,0,n,n);let o=n/t;for(let l=0;l<=t;l++){let h=l%5===0;a.strokeStyle=h?s:i,a.lineWidth=h?2.2:1;let u=Math.round(l*o)+.5;a.beginPath(),a.moveTo(u,0),a.lineTo(u,n),a.stroke(),a.beginPath(),a.moveTo(0,u),a.lineTo(n,u),a.stroke()}let c=new Ts(r);return c.colorSpace=hi,c.anisotropy=8,c}function Lm(n,t){let i=new ii,s=Cm(2048,40,"#f6f2e8","rgba(70,110,170,0.22)","rgba(70,110,170,0.5)"),r=new jt(new xn(Vi*2,Vi*2),new dr({map:s}));r.rotation.x=-Math.PI/2,i.add(r);let a=new dr({color:15130576}),o=new lr({color:1776932});for(let u=0;u<4;u++){let d=new jt(new xn(Vi*2,ul),a),f=u*Math.PI/2;d.position.set(Math.sin(f)*-Vi,ul/2,Math.cos(f)*-Vi),d.rotation.y=f,i.add(d);for(let g of[.02,ul]){let y=new we().setFromPoints([new k(-Vi,g,0),new k(Vi,g,0)]),m=new Ms(y,o);m.position.copy(d.position).setY(0),m.rotation.y=f,m.translateZ(.01),i.add(m)}}for(let[u,d]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let f=new we().setFromPoints([new k(u*Vi,0,d*Vi),new k(u*Vi,ul,d*Vi)]);i.add(new Ms(f,o))}let c=new Gi({color:16513264}),l=Cm(256,4,"#fbf8f0","rgba(27,29,36,0.10)","rgba(27,29,36,0.10)");l.wrapS=l.wrapT=sr;let h=new Gi({color:16777215,map:l});for(let u of t.boxes){let d=u.maxX-u.minX,f=u.maxY-u.minY,g=u.maxZ-u.minZ,y=new ni(d,f,g),m=h.clone();m.map=l.clone(),m.map.repeat.set(d/2,g/2),m.map.needsUpdate=!0;let p=new jt(y,[c,c,m,c,c,c]);p.position.set((u.minX+u.maxX)/2,f/2,(u.minZ+u.maxZ)/2),i.add(p);let _=new oa(new da(y),o);_.position.copy(p.position),_.scale.setScalar(1.002),i.add(_)}return n.add(i),i}var zn=Math.PI*2,Re=(n,t,e)=>n<t?t:n>e?e:n,Sn=n=>(n=(n+Math.PI)%zn,n<0&&(n+=zn),n-Math.PI),pl=(n,t)=>1-Math.exp(-n*t),ka=n=>n*n*(3-2*n),Pm=["bodyY","pitch","roll","spin","torsoX","twist","headX","aLx","aLz","eL","aRx","aRz","eR","lLx","lLz","kL","lRx","lRz","kR"],It=Object.fromEntries(Pm.map((n,t)=>[n,t])),Jb={bodyY:.95,pitch:0,roll:0,spin:0,torsoX:0,twist:0,headX:0,aLx:0,aLz:.15,eL:-.3,aRx:0,aRz:.15,eR:-.3,lLx:0,lLz:.06,kL:.05,lRx:0,lRz:.06,kR:.05},tt=n=>Float32Array.from(Pm,t=>t in n?n[t]:Jb[t]),Im=n=>{let t=n.slice(),e=(i,s)=>{t[It[i]]=n[It[s]],t[It[s]]=n[It[i]]};return e("aLx","aRx"),e("aLz","aRz"),e("eL","eR"),e("lLx","lRx"),e("lLz","lRz"),e("kL","kR"),t[It.twist]=-n[It.twist],t[It.roll]=-n[It.roll],t[It.spin]=-n[It.spin],t},ve={guard:tt({bodyY:.9,pitch:.08,twist:-.35,torsoX:.06,headX:-.06,aLx:-1,aLz:.3,eL:-1.9,aRx:-.6,aRz:.35,eR:-2.2,lLx:-.35,lLz:.1,kL:.35,lRx:.3,lRz:.12,kR:.35}),rise:tt({bodyY:.98,pitch:.05,aLx:-2.3,aLz:.5,eL:-.5,aRx:-1.7,aRz:.6,eR:-.8,lLx:-1.1,kL:1.6,lRx:-.2,kR:.9}),fall:tt({bodyY:.95,pitch:.1,aLx:-.4,aLz:1.2,eL:-.6,aRx:-.2,aRz:1.1,eR:-.5,lLx:-.5,kL:.6,lRx:.3,kR:.8}),tuck:tt({bodyY:1.05,torsoX:.3,aLx:-1.3,aLz:.3,eL:-1.4,aRx:-1.3,aRz:.3,eR:-1.4,lLx:-1.9,kL:2.3,lRx:-1.8,kR:2.3}),wall:tt({bodyY:.95,pitch:-.15,aLx:-2,aLz:.9,eL:-.6,aRx:-.6,aRz:1,eR:-.9,lLx:-.9,kL:1.3,lRx:.1,kR:.4,headX:-.2}),dash:tt({bodyY:.85,pitch:.6,headX:-.45,aLx:1.2,aLz:.35,eL:-.2,aRx:1.1,aRz:.35,eR:-.2,lLx:-1,kL:1.1,lRx:.9,kR:.5}),land:tt({bodyY:.62,pitch:.3,aLx:-.5,aLz:.5,eL:-1.2,aRx:-.4,aRz:.5,eR:-1.2,lLx:-.9,lLz:.2,kL:1.6,lRx:-.5,lRz:.2,kR:1.4}),hit:tt({bodyY:.9,pitch:-.35,torsoX:-.25,headX:-.5,aLx:.5,aLz:.8,eL:-.6,aRx:.3,aRz:.9,eR:-.4,lLx:-.3,kL:.4,lRx:.35,kR:.3}),launched:tt({bodyY:.95,headX:-.5,aLx:-2.6,aLz:1,eL:-.3,aRx:-2.2,aRz:1.2,eR:-.6,lLx:-.6,lLz:.4,kL:.8,lRx:.3,lRz:.4,kR:1}),block:tt({bodyY:.84,pitch:.14,twist:-.2,torsoX:.1,headX:.08,aLx:-1.5,aLz:-.35,eL:-2.1,aRx:-1.35,aRz:-.25,eR:-2.2,lLx:-.45,lLz:.14,kL:.6,lRx:.35,lRz:.16,kR:.55}),mantle:tt({bodyY:.72,pitch:.55,headX:-.4,aLx:-.9,aLz:.3,eL:-.3,aRx:-.9,aRz:.3,eR:-.3,lLx:-1.4,kL:2,lRx:-.4,kR:1.5}),stagger:tt({bodyY:.88,pitch:-.55,torsoX:-.3,headX:-.6,aLx:.9,aLz:1.1,eL:-.4,aRx:.6,aRz:1.2,eR:-.3,lLx:-.5,kL:.5,lRx:.4,kR:.4}),blade:tt({bodyY:.88,pitch:.1,twist:-.3,torsoX:.06,headX:-.06,aLx:-.9,aLz:.35,eL:-1.9,aRx:-1,aRz:.35,eR:-.9,lLx:-.45,lLz:.14,kL:.45,lRx:.35,lRz:.14,kR:.4}),karate:tt({bodyY:.84,pitch:.1,twist:-.45,torsoX:.06,headX:-.06,aLx:-1.25,aLz:.3,eL:-.9,aRx:-.7,aRz:.3,eR:-2.1,lLx:-.55,lLz:.14,kL:.6,lRx:.45,lRz:.14,kR:.5}),knight:tt({bodyY:.88,pitch:.1,twist:-.25,torsoX:.06,headX:-.04,aLx:-1.2,aLz:-.1,eL:-1.6,aRx:-.7,aRz:.45,eR:-1,lLx:-.4,lLz:.14,kL:.4,lRx:.35,lRz:.14,kR:.35}),held:tt({bodyY:.95,pitch:-1.45,headX:-.4,aLx:-2.4,aLz:.9,eL:-.4,aRx:-2.6,aRz:.8,eR:-.6,lLx:-.4,lLz:.3,kL:.9,lRx:.2,lRz:.3,kR:1.1}),down:tt({bodyY:.22,pitch:-1.5,headX:.3,aLx:-2.7,aLz:.5,eL:-.2,aRx:-2.9,aRz:.7,eR:-.4,lLx:-.1,lLz:.2,kL:.2,lRx:.05,lRz:.15,kR:.5})};var Wi={lLx:-.4,lLz:.12,kL:.45,lRx:.35,lRz:.14,kR:.4},br={lLx:-1.2,kL:1.6,lRx:-.4,kR:1.2},Xi={aLx:-1.2,aLz:-.1,eL:-1.6},Ni={jab:{t:[.05,.07,.17],dmg:4,reach:1.05,h:1.4,r:.6,kb:[2.5,0],stun:.32,lunge:7,next:"cross",shake:.2,wind:tt({bodyY:.9,pitch:.08,twist:-.25,aLx:-.9,aLz:.3,eL:-2.3,aRx:-.6,aRz:.35,eR:-2.2,lLx:-.35,lLz:.1,kL:.35,lRx:.3,lRz:.12,kR:.35}),strike:tt({bodyY:.88,pitch:.15,twist:-.7,headX:-.1,aLx:-1.6,aLz:.65,eL:-.05,aRx:-.7,aRz:.4,eR:-2.2,lLx:-.5,lLz:.1,kL:.45,lRx:.4,lRz:.12,kR:.3})},cross:{t:[.06,.08,.2],dmg:5,reach:1.15,h:1.4,r:.6,kb:[3.5,0],stun:.36,lunge:7,next:"kick",shake:.25,wind:tt({bodyY:.88,pitch:.05,twist:-.6,aLx:-1,aLz:.3,eL:-1.9,aRx:-.5,aRz:.4,eR:-2.3,lLx:-.4,lLz:.1,kL:.4,lRx:.35,lRz:.12,kR:.4}),strike:tt({bodyY:.86,pitch:.2,twist:.85,headX:-.15,aLx:-1,aLz:.3,eL:-2,aRx:-1.6,aRz:.75,eR:-.05,lLx:-.55,lLz:.1,kL:.5,lRx:.5,lRz:.12,kR:.15})},kick:{t:[.13,.1,.34],dmg:9,reach:1.35,h:1.15,r:.75,kb:[5,12.5],launch:!0,lunge:6,shake:.5,spin:!0,wind:tt({bodyY:.92,pitch:-.05,aLx:-.8,aLz:.6,eL:-1.8,aRx:-.3,aRz:.8,eR:-1.6,lLx:-.1,lLz:.08,kL:.3,lRx:-.6,lRz:1,kR:2}),strike:tt({bodyY:.95,roll:-.45,spin:Math.PI/2,aLx:-.4,aLz:1.2,eL:-1,aRx:.3,aRz:.9,eR:-.8,lLx:.05,lLz:.25,kL:.2,lRx:-.15,lRz:1.5,kR:.05,headX:.1})},airKick:{t:[.05,.12,.2],dmg:6,reach:1.15,h:.8,r:.75,kb:[3,7.5],air:!0,bounce:7.5,lunge:6,shake:.25,wind:tt({bodyY:1,pitch:-.1,lLx:-1.6,kL:2,lRx:-.3,kR:1.2,aLx:-.8,aLz:.6,eL:-1.5,aRx:-.6,aRz:.6,eR:-1.5}),strike:tt({bodyY:1,pitch:-.35,headX:.2,lLx:-1.75,kL:0,lRx:.2,kR:1.6,aLx:.6,aLz:.7,eL:-.6,aRx:.8,aRz:.6,eR:-.4})},airSlam:{t:[.1,.1,.25],dmg:8,reach:1,h:.5,r:.85,kb:[5,-22],air:!0,launch:!0,slam:!0,bounce:5,lunge:5,shake:.55,wind:tt({bodyY:1,pitch:-.5,lRx:-2.6,kR:.2,lLx:.2,kL:.8,aLx:-.5,aLz:1,aRx:-.5,aRz:1}),strike:tt({bodyY:.95,pitch:.35,lRx:-.9,kR:0,lLx:.4,kL:1,aLx:.5,aLz:.9,eL:-.4,aRx:.5,aRz:.9,eR:-.4})},dashKick:{t:[.04,.14,.3],dmg:10,reach:1.3,h:1,r:.8,kb:[17,6],launch:!0,lunge:16,shake:.55,wind:ve.dash,strike:tt({bodyY:1,pitch:-.45,headX:.35,lLx:-1.55,kL:0,lRx:-.6,kR:2,aLx:1,aLz:.5,eL:-.3,aRx:-1.4,aRz:.5,eR:-1.5})},nslash1:{t:[.05,.07,.16],dmg:4,reach:1.35,h:1.25,r:.7,kb:[2.5,0],stun:.3,lunge:8,next:"nslash2",shake:.2,blade:!0,wind:tt({bodyY:.88,pitch:.1,twist:-.5,aLx:-.9,aLz:.4,eL:-1.8,aRx:-1.3,aRz:1.2,eR:-.6,...Wi}),strike:tt({bodyY:.86,pitch:.18,twist:.6,aLx:-.6,aLz:.6,eL:-1.5,aRx:-1.45,aRz:-.7,eR:-.1,...Wi})},nslash2:{t:[.05,.07,.18],dmg:4,reach:1.35,h:1.25,r:.7,kb:[3,0],stun:.32,lunge:8,next:"nslash3",shake:.22,blade:!0,wind:tt({bodyY:.86,pitch:.12,twist:.6,aLx:-.7,aLz:.5,eL:-1.6,aRx:-1.5,aRz:-.9,eR:-.5,...Wi}),strike:tt({bodyY:.86,pitch:.18,twist:-.6,aLx:-.8,aLz:.4,eL:-1.8,aRx:-1.45,aRz:1.1,eR:-.05,...Wi})},nslash3:{t:[.1,.09,.32],dmg:8,reach:1.45,h:1.2,r:.8,kb:[4,12.5],launch:!0,lunge:7,shake:.5,blade:!0,wind:tt({bodyY:.74,pitch:.35,twist:-.3,aLx:-.5,aLz:.6,eL:-1.2,aRx:.5,aRz:.5,eR:-.4,lLx:-.8,lLz:.14,kL:1.3,lRx:.4,lRz:.14,kR:.9}),strike:tt({bodyY:1,pitch:-.25,twist:.3,headX:-.3,aLx:.4,aLz:.8,eL:-.6,aRx:-2.9,aRz:.15,eR:-.05,lLx:-.3,lLz:.1,kL:.2,lRx:.3,lRz:.1,kR:.3})},nAir1:{t:[.05,.11,.18],dmg:5,reach:1.3,h:.95,r:.8,kb:[3,7.5],air:!0,bounce:7.5,lunge:6,shake:.25,blade:!0,wind:tt({bodyY:1,pitch:-.1,twist:-.4,aLx:-.8,aLz:.6,eL:-1.5,aRx:-1.2,aRz:1.2,eR:-.6,...br}),strike:tt({bodyY:1,pitch:.1,twist:.5,aLx:-.5,aLz:.8,eL:-1.2,aRx:-1.3,aRz:-.8,eR:-.1,...br})},nAirSlam:{t:[.09,.1,.25],dmg:7,reach:1.15,h:.6,r:.9,kb:[5,-22],air:!0,launch:!0,slam:!0,bounce:5,lunge:5,shake:.55,blade:!0,wind:tt({bodyY:1,pitch:-.35,aLx:-.6,aLz:.9,eL:-.8,aRx:-3,aRz:.2,eR:-.3,...br}),strike:tt({bodyY:.95,pitch:.5,aLx:.4,aLz:.9,eL:-.4,aRx:-.6,aRz:.1,eR:-.05,lLx:-.6,kL:.9,lRx:.2,kR:1.2})},nDash:{t:[.04,.13,.28],dmg:9,reach:1.45,h:1.15,r:.85,kb:[14,5],launch:!0,lunge:17,shake:.5,blade:!0,wind:tt({bodyY:.85,pitch:.55,headX:-.45,aLx:1,aLz:.4,eL:-.2,aRx:.9,aRz:.6,eR:-.3,lLx:-1,kL:1.1,lRx:.9,kR:.5}),strike:tt({bodyY:.85,pitch:.5,headX:-.4,twist:.6,aLx:1,aLz:.5,eL:-.2,aRx:-1.4,aRz:-.9,eR:0,lLx:-1,kL:1,lRx:.9,kR:.4})},kar1:{t:[.04,.06,.15],dmg:3,reach:1.05,h:1.45,r:.6,kb:[2,0],stun:.32,lunge:8,next:"kar2",shake:.16,hs:.05,wind:tt({bodyY:.86,pitch:.05,twist:.2,aLx:-1,aLz:.25,eL:-2,aRx:-2.5,aRz:.9,eR:-1.9,...Wi}),strike:tt({bodyY:.84,pitch:.2,twist:.6,headX:-.1,aLx:-1,aLz:.25,eL:-2,aRx:-1.25,aRz:.55,eR:-.12,...Wi})},kar2:{t:[.04,.06,.15],dmg:3,reach:1.1,h:1.5,r:.6,kb:[2,0],stun:.32,lunge:8,next:"kar3",shake:.16,hs:.05,wind:tt({bodyY:.86,pitch:.08,twist:.45,aLx:-1.3,aLz:-.45,eL:-2.4,aRx:-.8,aRz:.3,eR:-2.1,...Wi}),strike:tt({bodyY:.85,pitch:.15,twist:-.55,aLx:-1.55,aLz:.95,eL:-.08,aRx:-.8,aRz:.3,eR:-2.1,...Wi})},kar3:{t:[.045,.07,.16],dmg:4,reach:1.25,h:.95,r:.66,kb:[3,0],stun:.34,lunge:8,next:"kar4",shake:.2,hs:.055,wind:tt({bodyY:.9,pitch:-.05,twist:-.2,aLx:-1.1,aLz:.3,eL:-1.9,aRx:-.8,aRz:.35,eR:-2,lLx:.1,lLz:.1,kL:.3,lRx:-1.5,lRz:.1,kR:2.1}),strike:tt({bodyY:.94,pitch:-.25,twist:-.1,headX:.1,aLx:-1,aLz:.45,eL:-1.8,aRx:-.4,aRz:.55,eR:-1.5,lLx:.15,lLz:.1,kL:.3,lRx:-1.45,lRz:.05,kR:.05})},kar4:{t:[.055,.08,.18],dmg:4,reach:1.3,h:1.35,r:.72,kb:[3.5,0],stun:.4,lunge:8,next:"kar5",shake:.24,spin:!0,hs:.055,wind:tt({bodyY:.9,pitch:-.05,aLx:-.8,aLz:.6,eL:-1.8,aRx:-.3,aRz:.8,eR:-1.6,lLx:-.1,lLz:.08,kL:.3,lRx:-.9,lRz:1,kR:2}),strike:tt({bodyY:.98,roll:-.55,spin:Math.PI/2,aLx:-.4,aLz:1.2,eL:-1,aRx:.3,aRz:.9,eR:-.8,lLx:.05,lLz:.25,kL:.2,lRx:-.55,lRz:1.4,kR:.65,headX:.1})},kar5:{t:[.06,.09,.3],dmg:5,reach:1.4,h:1.15,r:.78,kb:[5,12.5],launch:!0,lunge:9,shake:.5,wind:tt({bodyY:1.02,pitch:.1,spin:1,aLx:-1.2,aLz:.5,eL:-1.6,aRx:-.9,aRz:.5,eR:-1.8,lLx:-1.3,lLz:.1,kL:2,lRx:-.9,lRz:.6,kR:2.1}),strike:tt({bodyY:1.15,roll:-.45,spin:Math.PI/2,headX:.1,aLx:-.3,aLz:1.1,eL:-.9,aRx:.5,aRz:.8,eR:-.6,lLx:-1.4,lLz:.15,kL:2,lRx:-.1,lRz:1.5,kR:.02})},kaAir:{t:[.035,.08,.15],dmg:3,reach:1.1,h:.85,r:.72,kb:[2.5,7],air:!0,bounce:7,lunge:6,shake:.2,hs:.05,wind:tt({bodyY:1,pitch:-.1,lLx:-1.6,kL:2,lRx:-.3,kR:1.2,aLx:-.8,aLz:.6,eL:-1.5,aRx:-.6,aRz:.6,eR:-1.5}),strike:tt({bodyY:1,pitch:-.3,headX:.2,lLx:-1.6,kL:0,lRx:.1,kR:1.7,aLx:.5,aLz:.7,eL:-.6,aRx:.7,aRz:.6,eR:-.5})},kaAxe:{t:[.07,.1,.22],dmg:6,reach:1,h:.5,r:.85,kb:[5,-22],air:!0,launch:!0,slam:!0,bounce:5,lunge:5,shake:.5,wind:tt({bodyY:1,pitch:-.5,lRx:-2.8,kR:.05,lLx:.2,kL:.8,aLx:-.5,aLz:1,aRx:-.5,aRz:1}),strike:tt({bodyY:.95,pitch:.35,lRx:-.9,kR:0,lLx:.4,kL:1,aLx:.5,aLz:.9,eL:-.4,aRx:.5,aRz:.9,eR:-.4})},kaDash:{t:[.035,.14,.26],dmg:8,reach:1.3,h:1.1,r:.8,kb:[15,6],launch:!0,lunge:17,shake:.5,wind:ve.dash,strike:tt({bodyY:1.1,pitch:-.4,headX:.35,lLx:-1.55,kL:0,lRx:-.7,kR:2.1,aLx:1,aLz:.5,eL:-.3,aRx:-1.4,aRz:.5,eR:-1.6})},kslash1:{t:[.1,.09,.25],dmg:6,reach:1.6,h:1.25,r:.78,kb:[3,0],stun:.38,lunge:6,next:"kslash2",shake:.3,blade:!0,wind:tt({bodyY:.88,pitch:0,twist:-.3,...Xi,aRx:-2.7,aRz:.6,eR:-.7,...Wi}),strike:tt({bodyY:.84,pitch:.3,twist:.4,...Xi,aRx:-.9,aRz:-.4,eR:-.1,...Wi})},kslash2:{t:[.11,.1,.27],dmg:7,reach:1.65,h:1.25,r:.8,kb:[4,0],stun:.4,lunge:6,next:"kslash3",shake:.32,blade:!0,wind:tt({bodyY:.86,pitch:.1,twist:.5,...Xi,aRx:-1.4,aRz:-.9,eR:-.5,...Wi}),strike:tt({bodyY:.86,pitch:.18,twist:-.6,...Xi,aRx:-1.45,aRz:1.2,eR:-.05,...Wi})},kslash3:{t:[.16,.11,.4],dmg:11,reach:1.7,h:1.2,r:.85,kb:[5,12],launch:!0,lunge:6,shake:.6,blade:!0,wind:tt({bodyY:.7,pitch:.4,twist:-.35,...Xi,aRx:.6,aRz:.5,eR:-.4,lLx:-.9,lLz:.16,kL:1.4,lRx:.45,lRz:.16,kR:1}),strike:tt({bodyY:1,pitch:-.25,twist:.35,headX:-.3,...Xi,aRx:-2.9,aRz:.15,eR:-.05,lLx:-.35,lLz:.12,kL:.2,lRx:.3,lRz:.12,kR:.3})},kAir1:{t:[.07,.11,.22],dmg:7,reach:1.45,h:.9,r:.85,kb:[3,7],air:!0,bounce:7,lunge:5,shake:.32,blade:!0,wind:tt({bodyY:1,pitch:-.2,...Xi,aRx:-2.8,aRz:.3,eR:-.6,...br}),strike:tt({bodyY:1,pitch:.3,...Xi,aRx:-.8,aRz:0,eR:-.1,...br})},kAirSlam:{t:[.12,.1,.3],dmg:10,reach:1.25,h:.6,r:.95,kb:[5,-23],air:!0,launch:!0,slam:!0,bounce:5,lunge:4,shake:.65,blade:!0,wind:tt({bodyY:1,pitch:-.4,...Xi,aRx:-3,aRz:.2,eR:-.3,...br}),strike:tt({bodyY:.95,pitch:.55,...Xi,aRx:-.5,aRz:.1,eR:-.05,lLx:-.6,kL:.9,lRx:.2,kR:1.2})},kDash:{t:[.05,.14,.34],dmg:11,reach:1.6,h:1.2,r:.8,kb:[17,6],launch:!0,lunge:15,shake:.6,blade:!0,wind:tt({bodyY:.86,pitch:.3,twist:-.6,...Xi,aRx:.4,aRz:.3,eR:-1.6,lLx:-1,kL:1.1,lRx:.9,kR:.5}),strike:tt({bodyY:.86,pitch:.35,twist:.5,...Xi,aRx:-1.6,aRz:.2,eR:0,lLx:-1.1,kL:.9,lRx:.9,kR:.3})},rush:{dmg:3,kb:[1.2,0],stun:.42,shake:.15,r:.7},rushEnd:{dmg:12,kb:[3,15],launch:!0,shake:.7,r:.8},pound:{dmg:8,kb:[6,11],launch:!0,shake:.55,r:2.6},throw:{dmg:10,kb:[15,7],launch:!0,unblockable:!0,grab:!0,shake:.5,r:1},kunai:{dmg:3,kb:[1.5,0],stun:.18,light:!0,shake:.08,r:.35},cut:{dmg:4,kb:[.4,0],stun:.5,shake:.2,r:1,blade:!0},cutEnd:{dmg:12,kb:[4,14],launch:!0,shake:.7,r:1.2,blade:!0},strike:{dmg:2.5,kb:[.6,0],stun:.5,shake:.12,r:1,hs:.03},strikeEnd:{dmg:11,kb:[7,13],launch:!0,shake:.7,r:1.2},bash:{dmg:7,kb:[15,4],launch:!0,guardBreak:!0,shake:.5,r:.8},whirl:{dmg:3,kb:[3,2],stun:.36,shake:.15,r:2.1,blade:!0},whirlEnd:{dmg:6,kb:[9,6],launch:!0,shake:.45,r:2.2,blade:!0},judgment:{dmg:20,kb:[6,15],launch:!0,shake:.85,r:4.5},shoulder:{dmg:9,kb:[14,6],launch:!0,shake:.5,r:.8},suplexSlam:{dmg:12,kb:[-3,-20],launch:!0,slam:!0,unblockable:!0,grab:!0,shake:.7,r:1},hookPull:{dmg:3,kb:[-13,7],launch:!0,shake:.25,r:.6},lance:{dmg:12,kb:[16,8],launch:!0,guardBreak:!0,shake:.6,r:.85,blade:!0}};Ni.riposte={...Ni.kslash2,t:[.03,.08,.2],dmg:8,kb:[9,9],launch:!0,lunge:10,shake:.45,next:null,stun:void 0};for(let n in Ni)Ni[n].name=n;var km=(n,t)=>Math.hypot(n,t)||1e-4,Si=(n,t)=>{let e=t.pos.x-n.pos.x,i=t.pos.z-n.pos.z;return{dx:e,dz:i,d:km(e,i),dy:t.pos.y-n.pos.y}},nn={lLx:-.45,lLz:.14,kL:.6,lRx:.35,lRz:.16,kR:.55},Da={bodyY:.6,lLx:-1,lLz:.2,kL:1.7,lRx:-.5,lRz:.2,kR:1.5},Dm=(n,t)=>!n||(n.puppetMode?!!t.broken:n.state!=="grabbed");function Nm(n,t,e,i){let s=n.dir;if(i.t<.16?(n.vel.x=s.x*6,n.vel.z=s.z*6):n.friction(1/60,12),i.t>.07&&t){let r=Si(n,t),a=t.state==="attack"&&t.atk&&t.atk.ph===1;if(r.d<1.45+n.mods.grabR&&Math.abs(r.dy)<1.2&&t.hittable()&&t.iframes<=0&&!a&&e.grab(n,t))return i.ht=i.t,n.vel.set(0,0,0),e.sfx("block"),!0}return i.t>.3&&(i.phase="miss",i.ht=i.t),!1}var bi={hop:tt({bodyY:1,pitch:-.15,aLx:-2.9,aLz:.3,eL:-.5,aRx:-2.9,aRz:.3,eR:-.5,lLx:-1.5,kL:2,lRx:-1.2,kR:1.9}),dive:tt({bodyY:.95,pitch:.5,aLx:-2.2,aLz:.2,eL:-.2,aRx:-2.2,aRz:.2,eR:-.2,lLx:-.6,kL:1,lRx:-.3,kR:1.2}),slam:tt({...Da,pitch:.85,headX:-.5,aLx:-.7,aLz:.2,eL:-.1,aRx:-.7,aRz:.2,eR:-.1}),reach:tt({bodyY:.86,pitch:.35,aLx:-1.5,aLz:-.15,eL:-.25,aRx:-1.5,aRz:-.15,eR:-.25,...nn}),lift:tt({bodyY:.92,pitch:-.25,headX:-.4,aLx:-2.95,aLz:.2,eL:-.4,aRx:-2.95,aRz:.2,eR:-.4,...nn}),toss:tt({bodyY:.84,pitch:.45,aLx:-1.1,aLz:.3,eL:-.1,aRx:-1.1,aRz:.3,eR:-.1,lLx:-.7,kL:.7,lRx:.5,kR:.3}),punchL:tt({bodyY:.86,pitch:.2,twist:-.6,aLx:-1.6,aLz:.55,eL:-.05,aRx:-.9,aRz:.4,eR:-2.1,...nn}),punchR:tt({bodyY:.86,pitch:.2,twist:.7,aLx:-.9,aLz:.4,eL:-2.1,aRx:-1.6,aRz:.6,eR:-.05,...nn}),upWind:tt({...Da,bodyY:.68,pitch:.3,twist:.5,aLx:-.9,aLz:.4,eL:-2,aRx:.4,aRz:.3,eR:-1.6}),upper:tt({bodyY:1.05,pitch:-.3,twist:-.4,headX:-.4,aLx:-.6,aLz:.6,eL:-1.4,aRx:-3,aRz:.1,eR:-.2,lLx:-.3,kL:.2,lRx:.4,kR:.4}),sprint:tt({bodyY:.85,pitch:.55,headX:-.45,aLx:-1,aLz:.3,eL:-1.9,aRx:-.8,aRz:.3,eR:-2,lLx:-1,kL:1.1,lRx:.9,kR:.5})},Zb={id:"pound",name:"Ground Pound",label:"Pound",cd:4,start(n,t,e,i){n.face(t,4),n.grounded?(i.phase="hop",n.vel.set(n.vel.x*.3,9.5,n.vel.z*.3),n.grounded=!1,n.pos.y+=.02):i.phase="dive",e.sfx("jump")},update(n,t,e,i){if(i.phase==="hop"&&(i.t>.24||n.vel.y<1.5)&&(i.phase="dive"),i.phase==="dive"){let s=n.dir;n.vel.set(s.x*3,-26,s.z*3),i.grav=0}return i.phase==="recover"?i.t-i.rt>.28:i.t>1.6},land(n,t,e){e.phase="recover",e.rt=e.t,e.grav=1,n.vel.set(0,0,0);let i=2.6*(1+n.mods.poundR);t.shock(n,n.pos.x,n.pos.y,n.pos.z,i);for(let s of n.foesNear?n.foesNear():[n.foeRef]){if(!s)continue;let r=Si(n,s);r.d<i&&r.dy>-.6&&r.dy<1.8&&n.hitDirect(s,t,"pound")}},pose(n,t){return t.phase==="hop"?{p:bi.hop,rate:20}:t.phase==="dive"?{p:bi.dive,rate:26}:{p:bi.slam,rate:30}},aiWhen:(n,t,e,i)=>e<2.4&&Math.abs(i)<1.2},Kb={id:"grab",name:"Grab",label:"Grab",cd:7,start(n,t,e,i){n.face(t,3),i.phase="reach"},update(n,t,e,i){let s=n.dir;if(i.phase==="reach")Nm(n,t,e,i)&&(i.phase="hold");else if(i.phase==="hold"){if(n.vel.set(0,0,0),Dm(t,i))return i.phase="miss",i.ht=i.t,!1;t&&t.state==="grabbed"&&t.holdAt(n.pos.x+s.x*.45,n.pos.y+1.75,n.pos.z+s.z*.45,n.yaw),i.t-i.ht>.38&&(i.phase="toss",i.ht=i.t,t&&n.hitDirect(t,e,"throw",!0))}else{if(i.phase==="toss")return i.t-i.ht>.28;if(i.phase==="miss")return i.t-i.ht>.25}return!1},pose(n,t){return t.phase==="hold"?{p:bi.lift,rate:16}:t.phase==="toss"?{p:bi.toss,rate:30}:{p:bi.reach,rate:28}},aiWhen:(n,t,e)=>e<1.8&&(t.state==="guard"||t.state==="blockstun"||Math.random()<.3)},jb={id:"rage",name:"Rage Rush",label:"Rage",ult:!0,start(n,t,e,i){let s=n.face(t,10);i.phase=s>1.6&&s<10?"run":"flurry",i.n=0,i.ft=0,n.invuln=3,e.onUlt(n,this)},update(n,t,e,i,s){if(i.phase==="run"){if(!t)return i.phase="flurry",i.ft=i.t,!1;let r=Si(n,t);return n.yaw=Math.atan2(r.dx,r.dz),n.vel.set(r.dx/r.d*22,n.vel.y,r.dz/r.d*22),(r.d<1.4||i.t>.4)&&(i.phase="flurry",i.ft=i.t,n.vel.x=n.vel.z=0),!1}if(i.phase==="flurry"){let r=n.dir;if(n.vel.x=r.x*1.6,n.vel.z=r.z*1.6,i.t-i.ft>=i.n*.075+.05){i.n++;let a=t?Si(n,t):null;a&&a.d<2.1&&Math.abs(a.dy)<1.6?(n.yaw=Math.atan2(a.dx,a.dz),n.hitDirect(t,e,"rush")):e.sfx("swing",.5),i.n>=7&&(i.phase="upper",i.ut=i.t)}return!1}if(i.phase==="upper"){if(n.vel.x=n.vel.z=0,!i.hitDone&&i.t-i.ut>.13){i.hitDone=!0;let r=t?Si(n,t):null;r&&r.d<2.2&&Math.abs(r.dy)<1.8&&n.hitDirect(t,e,"rushEnd")}return i.t-i.ut>.5}return!0},end(n){n.invuln=0},pose(n,t){return t.phase==="run"?{p:bi.sprint,rate:26}:t.phase==="flurry"?{p:t.n%2?bi.punchR:bi.punchL,rate:60}:{p:t.t-t.ut<.13?bi.upWind:bi.upper,rate:40}},aiWhen:(n,t,e)=>e<6},Bn={throwWind:tt({bodyY:.9,pitch:.05,twist:-.5,aLx:-1.2,aLz:.4,eL:-1.4,aRx:-2.6,aRz:.5,eR:-1.4,...nn}),throw:tt({bodyY:.88,pitch:.2,twist:.6,aLx:-.4,aLz:.7,eL:-1,aRx:-1.6,aRz:.15,eR:-.05,...nn}),crouch:tt({...Da,bodyY:.66,pitch:.45,aLx:.5,aLz:.5,eL:-.4,aRx:-.9,aRz:.5,eR:-.8}),zip:tt({bodyY:.9,pitch:.75,headX:-.5,twist:.5,aLx:1.1,aLz:.5,eL:-.2,aRx:-1.4,aRz:-.8,eR:0,lLx:-1.1,kL:1.3,lRx:.9,kR:.6}),finWind:tt({bodyY:.8,pitch:.2,twist:-.6,aLx:-.6,aLz:.6,eL:-1.2,aRx:-1.4,aRz:1.3,eR:-.4,...nn}),fin:tt({bodyY:.9,pitch:-.2,twist:.5,headX:-.3,aLx:.3,aLz:.8,eL:-.6,aRx:-2.9,aRz:-.2,eR:0,lLx:-.4,kL:.3,lRx:.4,kR:.3})},Qb={id:"kunai",name:"Kunai",label:"Kunai",cd:4,start(n,t,e,i){n.face(t,30),n.grounded||(n.vel.y=Math.max(n.vel.y,2),i.grav=.3),n.vel.x*=.3,n.vel.z*=.3},update(n,t,e,i){if(!i.thrown&&i.t>.08){i.thrown=!0;let s=n.dir,r=n.pos.x+s.x*.5,a=n.pos.y+1.45,o=n.pos.z+s.z*.5,c=r+s.x*20,l=a,h=o+s.z*20;t&&!t.ko&&Si(n,t).d<30&&(c=t.pos.x,l=t.pos.y+1.1,h=t.pos.z);let u=c-r,d=l-a,f=h-o,g=Math.hypot(u,d,f)||1,y=3+(n.mods.kunaiN|0);for(let m=0;m<y;m++){let p=(m-(y-1)/2)*.09,_=Math.cos(p),T=Math.sin(p),b=(u*_+f*T)/g,R=(-u*T+f*_)/g;e.shoot(n,r,a,o,b*30,d/g*30,R*30)}e.sfx("swing",.8)}return i.t>.3},pose(n,t){return{p:t.t<.08?Bn.throwWind:Bn.throw,rate:40}},aiWhen:(n,t,e)=>e>3.5&&e<16},tS={id:"step",name:"Shadow Step",label:"Step",cd:7,cdMod:"stepCd",start(n,t,e,i){let s=n.world,r=n.pos.clone(),a=new k,o=!1;if(t&&!t.ko){let l=Si(n,t);if(Math.hypot(l.d,l.dy)<10){o=!0;let h=Math.sin(t.yaw),u=Math.cos(t.yaw);a.set(t.pos.x-h*1.3,t.pos.y,t.pos.z-u*1.3)}}if(!o){let l=n.dir;a.copy(n.pos);for(let h=0;h<12;h++)a.x+=l.x*.5,a.z+=l.z*.5,s.resolveXZ(a,n.r,n.h)}s.resolveXZ(a,n.r,n.h);let c=s.groundAt(a.x,a.z,n.r*.6,a.y+.05);a.y<c&&(a.y=c),n.pos.copy(a),n.vel.set(0,0,0),n.grounded=a.y-c<.05,n.grounded||(i.grav=.2),t&&(n.yaw=Math.atan2(t.pos.x-n.pos.x,t.pos.z-n.pos.z)),n.iframes=.25,n.mods.ambush&&(n.ambushT=1.5),e.blink(n,r)},update(n,t,e,i){return i.t>.14},pose(){return{p:Bn.crouch,rate:40}},aiWhen:(n,t,e)=>e>2.5&&e<10||e<3&&(t.state==="guard"||t.state==="blockstun")},eS={id:"cuts",name:"Thousand Cuts",label:"Cuts",ult:!0,start(n,t,e,i){let s=t?Si(n,t):null;i.ok=s&&Math.hypot(s.d,s.dy)<14&&t.hittable(),i.n=0,i.zt=0,i.phase=i.ok?"zip":"done",n.invuln=3,i.grav=0,i.ghost=!0,i.trail=!0,e.onUlt(n,this),i.ok&&this.newZip(n,t,i)},newZip(n,t,e){let i=Math.random()*zn,s=t.pos.y+.2+Math.random()*.9;e.ax=t.pos.x+Math.cos(i)*2.7,e.az=t.pos.z+Math.sin(i)*2.7,e.ay=s,e.bx=t.pos.x-Math.cos(i)*2.7,e.bz=t.pos.z-Math.sin(i)*2.7,e.by=s+(Math.random()-.5)*.6,e.zt=e.t,e.hit=!1,n.pos.set(e.ax,e.ay,e.az),n.grounded=!1,n.yaw=Math.atan2(e.bx-e.ax,e.bz-e.az)},update(n,t,e,i){if(i.phase==="done")return i.t>.2;if(i.phase==="zip"){let s=Re((i.t-i.zt)/.1,0,1);if(n.pos.set(i.ax+(i.bx-i.ax)*s,i.ay+(i.by-i.ay)*s,i.az+(i.bz-i.az)*s),n.vel.set((i.bx-i.ax)/.1,0,(i.bz-i.az)/.1),!i.hit&&s>.45&&(i.hit=!0,n.hitDirect(t,e,"cut")),s>=1)if(i.n++,i.n>=5){i.phase="final",i.ft=i.t;let r=t.pos.x-n.pos.x,a=t.pos.z-n.pos.z,o=km(r,a);n.pos.set(t.pos.x-r/o*1.2,t.pos.y,t.pos.z-a/o*1.2),n.world.resolveXZ(n.pos,n.r,n.h),n.yaw=Math.atan2(t.pos.x-n.pos.x,t.pos.z-n.pos.z),n.vel.set(0,0,0),i.ghost=!1}else this.newZip(n,t,i);return!1}return i.phase==="final"&&(n.vel.set(0,0,0),!i.fin&&i.t-i.ft>.16&&(i.fin=!0,n.hitDirect(t,e,"cutEnd")),i.t-i.ft>.5)},end(n,t){n.invuln=0,t.phase!=="done"&&n.vel.set(0,0,0)},pose(n,t){return t.phase==="zip"?{p:Bn.zip,rate:50}:t.phase==="final"?{p:t.t-t.ft<.16?Bn.finWind:Bn.fin,rate:40}:{p:Bn.crouch,rate:30}},aiWhen:(n,t,e)=>e<11},zu={pL:tt({bodyY:.86,pitch:.2,twist:-.6,aLx:-1.6,aLz:.55,eL:-.05,aRx:-.9,aRz:.4,eR:-2.1,...nn}),pR:tt({bodyY:.86,pitch:.2,twist:.7,aLx:-.9,aLz:.4,eL:-2.1,aRx:-1.6,aRz:.6,eR:-.05,...nn}),kF:tt({bodyY:.94,pitch:-.25,aLx:-1,aLz:.45,eL:-1.8,aRx:-.4,aRz:.55,eR:-1.5,lLx:.15,lLz:.1,kL:.3,lRx:-1.5,lRz:.05,kR:.05}),kH:tt({bodyY:.94,pitch:-.2,roll:.3,aLx:-.5,aLz:.9,eL:-1.2,aRx:-.9,aRz:.4,eR:-1.9,lLx:-1.2,lLz:.9,kL:.3,lRx:.2,lRz:.1,kR:.4}),finWind:tt({...Da,bodyY:.7,pitch:.3,aLx:-1.1,aLz:.4,eL:-1.8,aRx:-.6,aRz:.4,eR:-2}),fin:tt({bodyY:1.15,roll:-.45,spin:Math.PI/2,headX:.1,aLx:-.3,aLz:1.1,eL:-.9,aRx:.5,aRz:.8,eR:-.6,lLx:-1.4,lLz:.15,kL:2,lRx:-.1,lRz:1.5,kR:.02})},Bu=["pL","pR","kF","pL","kH","pR","kF","kH"],iS={id:"strikes",name:"Thousand Strikes",label:"Strikes",ult:!0,start(n,t,e,i){let s=t?Si(n,t):null;if(i.ok=s&&Math.hypot(s.d,s.dy)<14&&t.hittable(),i.n=0,i.phase=i.ok?"in":"done",n.invuln=3,i.grav=0,e.onUlt(n,this),!i.ok)return;let r=n.pos.clone(),a=Math.max(.001,s.d);n.pos.set(t.pos.x-s.dx/a*1.1,t.pos.y,t.pos.z-s.dz/a*1.1),n.world.resolveXZ(n.pos,n.r,n.h),n.yaw=Math.atan2(t.pos.x-n.pos.x,t.pos.z-n.pos.z),n.vel.set(0,0,0),n.grounded=n.pos.y<.05,e.blink(n,r),i.next=.08},update(n,t,e,i){if(i.phase==="done")return i.t>.2;let s=Si(n,t);if(s.d>1.3||Math.abs(s.dy)>.3){let r=Math.max(.001,s.d);n.pos.set(t.pos.x-s.dx/r*1.1,t.pos.y,t.pos.z-s.dz/r*1.1),n.world.resolveXZ(n.pos,n.r,n.h)}return n.yaw=Math.atan2(t.pos.x-n.pos.x,t.pos.z-n.pos.z),n.vel.set(0,0,0),i.phase==="in"&&i.t>=i.next?(n.hitDirect(t,e,"strike"),i.n++,i.next=i.t+.06,i.n>=Bu.length&&(i.phase="wind",i.ft=i.t),!1):(i.phase==="wind"&&i.t-i.ft>.12&&(i.phase="fin",n.hitDirect(t,e,"strikeEnd")),i.phase==="fin"?(i.grav=1,i.t-i.ft>.42):i.t>2)},end(n){n.invuln=0},pose(n,t){return t.phase==="in"?{p:zu[Bu[Math.max(0,t.n-1)%Bu.length]],rate:60}:t.phase==="wind"?{p:zu.finWind,rate:40}:t.phase==="fin"?{p:zu.fin,rate:45}:{p:Bn.crouch,rate:30}},aiWhen:(n,t,e)=>e<11},Sr={bash:tt({bodyY:.84,pitch:.45,headX:-.35,twist:-.4,aLx:-1.55,aLz:-.25,eL:-.35,aRx:.5,aRz:.4,eR:-.6,lLx:-1,kL:1,lRx:.8,kR:.4}),whirl:tt({bodyY:.86,pitch:.05,aLx:-1.5,aLz:1.25,eL:-.3,aRx:-1.5,aRz:1.3,eR:-.02,...nn}),leap:tt({bodyY:1,pitch:-.25,headX:-.3,aLx:-2.9,aLz:.1,eL:-.3,aRx:-2.95,aRz:.05,eR:-.2,lLx:-1.3,kL:1.8,lRx:-.3,kR:1.2}),smash:tt({...Da,bodyY:.62,pitch:.7,headX:-.4,aLx:-.7,aLz:.3,eL:-.3,aRx:-.6,aRz:.05,eR:-.02})},nS={id:"bash",name:"Shield Bash",label:"Bash",cd:4,start(n,t,e,i){n.face(t,9),i.phase="charge",e.sfx("dash")},update(n,t,e,i){let s=n.dir;return i.phase==="charge"?(n.vel.x=s.x*18,n.vel.z=s.z*18,t&&n.strikeSphere(t,e,"bash",1,1.15,.85)&&(i.phase="recover",i.rt=i.t,n.vel.x*=.15,n.vel.z*=.15),i.phase==="charge"&&i.t>.32&&(i.phase="recover",i.rt=i.t),!1):(n.friction(1/60,10),i.t-i.rt>.28)},pose(){return{p:Sr.bash,rate:30}},aiWhen:(n,t,e)=>e>2&&e<8||(t.state==="guard"||t.state==="blockstun")&&e<3},sS={id:"whirl",name:"Whirlwind",label:"Spin",cd:7,start(n,t,e,i){n.armor=!0,i.next=.1,i.hits=0,i.trail=!0,e.sfx("swing",1)},update(n,t,e,i){if(n.vel.x=n.move.x*4,n.vel.z=n.move.z*4,i.t>=i.next&&t){let r=i.t>=.86;i.next+=.18;let a=Si(n,t);a.d<(r?2.2:2.1)&&a.dy>-.8&&a.dy<1.8?n.hitDirect(t,e,r?"whirlEnd":"whirl"):e.sfx("swing",.7),r&&(i.next=99)}return i.t>1},end(n){n.armor=!1},pose(n,t){return{p:Sr.whirl,rate:30,spin:t.t*17}},aiWhen:(n,t,e)=>e<2.3},rS={id:"judgment",name:"Judgment",label:"Judge",ult:!0,start(n,t,e,i){n.invuln=3;let s=n.pos.x+n.dir.x*6,r=n.pos.z+n.dir.z*6;if(t&&!t.ko){let c=Si(n,t);c.d<14&&(s=t.pos.x,r=t.pos.z,n.yaw=Math.atan2(c.dx,c.dz))}let a=15,o=.85;n.vel.set((s-n.pos.x)/o*.5,a,(r-n.pos.z)/o*.5),n.grounded=!1,n.pos.y+=.02,i.phase="leap",e.onUlt(n,this),e.sfx("jump2")},update(n,t,e,i){if(i.phase==="leap"&&n.vel.y<0&&(i.phase="hang",i.ht=i.t,i.grav=0,n.vel.set(0,0,0)),i.phase==="hang"&&(n.vel.set(0,0,0),t&&(n.yaw=Math.atan2(t.pos.x-n.pos.x,t.pos.z-n.pos.z)),i.t-i.ht>.16&&(i.phase="slam",i.trail=!0)),i.phase==="slam"){let s=0,r=0;t&&!t.ko&&(s=Re((t.pos.x-n.pos.x)*3,-10,10),r=Re((t.pos.z-n.pos.z)*3,-10,10)),n.vel.set(s,-32,r)}return i.phase==="recover"?i.t-i.rt>.45:i.t>2.5},land(n,t,e){if(e.phase==="leap")return;e.phase="recover",e.rt=e.t,e.grav=1,e.trail=!1,n.vel.set(0,0,0);let i=4.5*(1+n.mods.judgR);t.shock(n,n.pos.x,n.pos.y,n.pos.z,i,!0);for(let s of n.foesNear?n.foesNear():[n.foeRef]){if(!s)continue;let r=Si(n,s);r.d<i&&r.dy>-1&&r.dy<2.5&&n.hitDirect(s,t,"judgment")}},end(n){n.invuln=0},pose(n,t){return t.phase==="leap"||t.phase==="hang"?{p:Sr.leap,rate:18}:t.phase==="slam"?{p:Sr.smash,rate:26}:{p:Sr.smash,rate:20}},aiWhen:(n,t,e)=>e<12},Mr={shoulder:tt({bodyY:.82,pitch:.6,twist:-.7,headX:-.5,aLx:-.6,aLz:-.2,eL:-2.2,aRx:.3,aRz:.3,eR:-1.2,lLx:-1.1,kL:1.2,lRx:.9,kR:.5}),arch:tt({bodyY:.9,pitch:-1.1,headX:-.6,aLx:-2.9,aLz:.2,eL:-.3,aRx:-2.9,aRz:.2,eR:-.3,lLx:.3,kL:.9,lRx:.3,kR:.9}),hookThrow:tt({bodyY:.9,pitch:.05,twist:-.3,aLx:-.8,aLz:.4,eL:-1.5,aRx:-2.2,aRz:.1,eR:-.05,...nn}),hookZip:tt({bodyY:.95,pitch:-.2,headX:-.2,aRx:-2.6,aRz:.1,eR:-.05,aLx:.4,aLz:.5,eL:-.6,lLx:-.9,kL:1.4,lRx:-.2,kR:.9}),lance:tt({bodyY:.84,pitch:.45,headX:-.35,twist:.5,aLx:-1.4,aLz:-.2,eL:-1.5,aRx:-1.55,aRz:.05,eR:-.02,lLx:-1,kL:1,lRx:.8,kR:.4}),cry:tt({bodyY:.9,pitch:-.2,headX:-.5,aLx:-2.6,aLz:.6,eL:-.3,aRx:-2.8,aRz:.4,eR:-.2,lLx:-.5,lLz:.2,kL:.5,lRx:.4,lRz:.2,kR:.4})};function Um(n,t,e,i,s,r,a,o){let c=n.dir;if(i.phase==="run"){if(n.vel.x=c.x*r,n.vel.z=c.z*r,i.t>.04){for(let l of n.foesNear?n.foesNear():[t])if(l&&n.strikeSphere(l,e,s,o,1.2,.85)){i.phase="recover",i.rt=i.t,n.vel.x*=.12,n.vel.z*=.12;break}}return i.phase==="run"&&i.t>a&&(i.phase="recover",i.rt=i.t),!1}return n.friction(1/60,10),i.t-i.rt>.3}var aS={id:"charge",name:"Shoulder Charge",label:"Charge",cd:6,start(n,t,e,i){n.face(t,10),i.phase="run",n.armor=!0,e.sfx("dash")},update(n,t,e,i){return Um(n,t,e,i,"shoulder",20,.45,.95)},end(n){n.armor=!1},pose(n,t){return{p:t.phase==="run"?Mr.shoulder:bi.toss,rate:30}},aiWhen:(n,t,e)=>e>2.5&&e<9},oS={id:"suplex",name:"Suplex",label:"Suplex",cd:8,start(n,t,e,i){n.face(t,3),i.phase="reach"},update(n,t,e,i){let s=n.dir;if(i.phase==="reach")Nm(n,t,e,i)&&(i.phase="lift");else if(i.phase==="lift"){if(n.vel.set(0,0,0),Dm(t,i))return i.phase="miss",i.ht=i.t,!1;t&&t.state==="grabbed"&&t.holdAt(n.pos.x+s.x*.15,n.pos.y+2.25,n.pos.z+s.z*.15,n.yaw),i.t-i.ht>.32&&(i.phase="slam",i.ht=i.t,t&&(t.holdAt(n.pos.x-s.x*.9,n.pos.y+1.2,n.pos.z-s.z*.9,n.yaw),n.hitDirect(t,e,"suplexSlam",!0)),e.shock(n,n.pos.x-s.x*1.1,n.pos.y,n.pos.z-s.z*1.1,1.6))}else{if(i.phase==="slam")return i.t-i.ht>.4;if(i.phase==="miss")return i.t-i.ht>.25}return!1},pose(n,t){return t.phase==="lift"?{p:bi.lift,rate:16}:t.phase==="slam"?{p:Mr.arch,rate:26}:{p:bi.reach,rate:28}},aiWhen:(n,t,e)=>e<1.8&&(t.state==="guard"||t.state==="blockstun"||Math.random()<.3)},cS={id:"smoke",name:"Smoke Bomb",label:"Smoke",cd:9,start(n,t,e,i){n.hidden=1.8,n.iframes=.45,n.mods.ambush&&(n.ambushT=2.2);let s=n.dir;n.vel.set(-s.x*7,n.grounded?0:Math.max(n.vel.y,2),-s.z*7),e.smoke(n)},update(n,t,e,i){return n.friction(1/60,8),i.t>.22},pose(){return{p:Bn.crouch,rate:40}},aiWhen:(n,t,e)=>e<3&&(t.state==="attack"||t.state==="skill")||n.hp<n.maxHp*.35&&e<6};function lS(n){let t=n.world;if(!t)return null;let e=n.move.x,i=n.move.z,s=Math.hypot(e,i);if(s<.2){let h=n.dir;e=h.x,i=h.z,s=1}e/=s,i/=s;let r=n.pos.x,a=n.pos.y+1.2,o=n.pos.z,c=null,l=1/0;for(let h of t.boxes){if(h.maxY<n.pos.y+.4)continue;let u=Re(r+e*4,h.minX+.35,h.maxX-.35),d=Re(o+i*4,h.minZ+.35,h.maxZ-.35),f=u-r,g=d-o,y=Math.hypot(f,g)||.001,m=Math.hypot(y,h.maxY-a);if(m>17)continue;let p=(f*e+g*i)/y;if(p<.35&&y>1.5)continue;let _=m*(2-p);_<l&&(l=_,c={x:u,y:h.maxY,z:d,top:!0})}if(!c){let h=t.half-.6,u=1/0;e>.01&&(u=Math.min(u,(h-r)/e)),e<-.01&&(u=Math.min(u,(-h-r)/e)),i>.01&&(u=Math.min(u,(h-o)/i)),i<-.01&&(u=Math.min(u,(-h-o)/i)),u>1.5&&u<16&&(c={x:r+e*u,y:Math.min(5.2,n.pos.y+3.5),z:o+i*u,top:!1})}return c}var hS={id:"grapple",name:"Grappling Hook",label:"Hook",cd:5,start(n,t,e,i){i.grav=.3,n.vel.x*=.3,n.vel.z*=.3;let s=null,r=1/0;for(let o of n.foesNear?n.foesNear():[t]){if(!o||!o.hittable())continue;let c=Si(n,o),l=n.dir,h=(c.dx*l.x+c.dz*l.z)/c.d,u=Math.hypot(c.d,c.dy);u<13&&c.d>2&&(h>.3||c.d<8)&&u<r&&(r=u,s=o)}if(s){i.phase="pull",i.target=s,n.yaw=Math.atan2(s.pos.x-n.pos.x,s.pos.z-n.pos.z),n.ropeTo=s.chest(new k),e.sfx("kunai");return}let a=lS(n);if(!a){i.phase="miss";let o=n.abil.indexOf(this);o>=0&&o<2&&(n.cd[o]=Math.min(n.cd[o],.8));return}i.phase="shoot",i.a=a,i.sx=n.pos.x,i.sy=n.pos.y,i.sz=n.pos.z,i.ty=a.top?a.y+.15:a.y,i.dur=Re(Math.hypot(a.x-i.sx,i.ty-i.sy,a.z-i.sz)/26,.18,.7),n.yaw=Math.atan2(a.x-n.pos.x,a.z-n.pos.z),n.ropeTo=new k(a.x,a.y,a.z),e.sfx("kunai")},update(n,t,e,i){if(i.phase==="miss")return n.ropeTo=null,i.t>.15;if(i.phase==="pull"){let o=i.target;return o&&o.chest(n.ropeTo),!i.hit&&i.t>.1&&(i.hit=!0,o&&n.hitDirect(o,e,"hookPull")),i.t>.32?(n.ropeTo=null,!0):!1}if(i.phase==="shoot")return i.t>.08&&(i.phase="zip",i.zt=i.t,i.noPhys=!0,i.ghost=!0,n.grounded=!1,e.sfx("chase")),!1;let s=Re((i.t-i.zt)/i.dur,0,1),r=s*s*(3-2*s),a=i.a;return n.pos.set(i.sx+(a.x-i.sx)*r,i.sy+(i.ty-i.sy)*r+Math.sin(Math.PI*s)*.9,i.sz+(a.z-i.sz)*r),n.vel.set((a.x-i.sx)/i.dur,0,(a.z-i.sz)/i.dur),s>=1?(n.ropeTo=null,i.noPhys=!1,i.ghost=!1,a.top?(n.pos.set(a.x,a.y,a.z),n.vel.set(0,0,0),n.grounded=!0,n.resetAir()):(n.vel.set(0,5,0),n.wallT=.2),!0):!1},end(n){n.ropeTo=null},pose(n,t){return{p:t.phase==="zip"?Mr.hookZip:Mr.hookThrow,rate:32}},aiWhen:(n,t,e)=>e>4&&e<12},uS={id:"lance",name:"Lance Charge",label:"Lance",cd:8,start(n,t,e,i){n.face(t,14),i.phase="run",n.armor=!0,i.trail=!0,e.sfx("dash")},update(n,t,e,i){return Um(n,t,e,i,"lance",21,.6,1.4)},end(n){n.armor=!1},pose(n,t){return{p:t.phase==="run"?Mr.lance:Sr.bash,rate:30}},aiWhen:(n,t,e)=>e>3&&e<12},dS={id:"cry",name:"War Cry",label:"Cry",cd:12,start(n,t,e,i){n.buffT=5,n.vel.x*=.2,n.vel.z*=.2,e.cry(n)},update(n,t,e,i){return i.t>.45},pose(){return{p:Mr.cry,rate:26}},aiWhen:(n,t,e)=>e<7&&n.buffT<=0},Mn={pound:Zb,grab:Kb,rage:jb,kunai:Qb,step:tS,cuts:eS,strikes:iS,bash:nS,whirl:sS,judgment:rS,charge:aS,suplex:oS,smoke:cS,grapple:hS,lance:uS,cry:dS},ml=class{constructor(t,e){this.world=e;let i=new Es(.055,.42,6);i.rotateX(Math.PI/2);let s=new Ue({color:1382175});this.list=Array.from({length:24},()=>{let r=new jt(i,s);return r.visible=!1,t.add(r),{m:r,v:new k,life:0,owner:null,target:null,live:!1}}),this.i=0,this.tmp=new k}spawn(t,e,i,s,r,a,o,c,l){let h=this.list[this.i];this.i=(this.i+1)%this.list.length,h.m.position.set(i,s,r),h.v.set(a,o,c),h.life=1.2,h.owner=t,h.target=e,h.live=l,h.dodged=!1,h.m.visible=!0,h.m.lookAt(this.tmp.set(i+a,s+o,r+c))}update(t,e){if(t<=0)return;let i=this.world,s=Ni.kunai;for(let r of this.list){if(r.life<=0)continue;r.life-=t;let a=r.m.position;a.addScaledVector(r.v,t);let o=i.half-.1,c=r.life<=0||a.y<.05||Math.abs(a.x)>o||Math.abs(a.z)>o;if(!c){for(let l of i.boxes)if(a.x>l.minX&&a.x<l.maxX&&a.z>l.minZ&&a.z<l.maxZ&&a.y<l.maxY){c=!0;break}}if(!c&&r.live){let l=r.owner&&r.owner.foesNear?r.owner.foesNear():[r.target];for(let h of l)if(!(!h||!h.hittable()||h.hurtDist(a.x,a.y,a.z)>=s.r+.42*h.scale)){if(h.iframes>0){r.dodged||(r.dodged=!0,e.onDodge?.(h,r.owner));continue}e.onHit(r.owner,h,s,a.x,a.y,a.z),c=!0;break}}c&&(r.life=0,r.m.visible=!1)}}clear(){for(let t of this.list)t.life=0,t.m.visible=!1}};var Oe={brawler:{id:"brawler",name:"Brawler",blurb:"Fists, kicks and throws. Tough and straightforward.",hp:110,speed:1,jump:1,airDashes:1,wallClimbs:1,chip:1,parry:.16,moves:{ground:"jab",air:["airKick","airKick","airSlam"],dash:"dashKick"},abilities:["pound","grab","rage"],gear:"fists",idle:"guard",stats:{Health:.75,Speed:.65,Power:.7,Range:.4}},ninja:{id:"ninja",name:"Ninja",blurb:"Fast and fragile, with kunai and teleports.",hp:85,speed:1.15,jump:1.05,airDashes:2,wallClimbs:2,chip:1,parry:.16,weapon:"karate",weapons:{karate:{name:"Karate",level:1,blurb:"Quick chops and kicks in long 5-hit chains, kunai and teleports. Fragile.",moves:{ground:"kar1",air:["kaAir","kaAir","kaAir","kaAxe"],dash:"kaDash"},abilities:["kunai","step","strikes"],gear:"karate",idle:"karate",stats:{Health:.45,Speed:1,Power:.5,Range:.45}},katana:{name:"Katana",level:1,blurb:"Fast katana combos with extra reach, kunai and teleports. Fragile.",moves:{ground:"nslash1",air:["nAir1","nAir1","nAirSlam"],dash:"nDash"},abilities:["kunai","step","cuts"],gear:"katana",idle:"blade",stats:{Health:.45,Speed:1,Power:.55,Range:.75}}}},knight:{id:"knight",name:"Knight",blurb:"Sword and shield. Slow, heavy hits and the best guard.",hp:125,speed:.9,jump:.9,airDashes:1,wallClimbs:1,chip:0,parry:.22,moves:{ground:"kslash1",air:["kAir1","kAir1","kAirSlam"],dash:"kDash"},abilities:["bash","whirl","judgment"],gear:"sword",idle:"knight",stats:{Health:1,Speed:.45,Power:1,Range:.85}}},Mi=Object.keys(Oe),os=n=>Object.keys(Oe[n]&&Oe[n].weapons||{});function Ti(n,t){let e=Oe[n]||Oe.brawler;if(!e.weapons)return{...e,weapon:null,weaponName:null,key:e.id};let i=e.weapons[t]?t:e.weapon,s=e.weapons[i];return{...e,...s,id:e.id,name:e.name,weapon:i,weaponName:s.name,key:`${e.id}:${i}`}}var Om=n=>n.abilities.map(t=>Mn[t]);var gl={dmg:0,hp:0,def:0,spd:0,cdr:0,ult:0,parry:0,dodge:0,airDash:0,climbs:0,poundR:0,grabR:0,throwDmg:0,stepCd:0,kunaiN:0,judgR:0,regen:0,heavyArmor:0,counter:0,ambush:0,execute:0,momentum:0,chargeArmor:0},fS={dmg:.25,hp:.25,def:.2,spd:.15,cdr:.3,ult:.5,parry:.08,dodge:.08,stepCd:.4},pS=.006,mS=.006,Ei=n=>`${Math.round(n*100)}%`,Hn={brawler:[{id:"power",name:"Power",nodes:[{id:"b_heavy",name:"Heavy Hands",tier:1,max:3,kind:"stat",mods:{dmg:.04},desc:n=>`+${Ei(.04*n)} damage`},{id:"b_quake",name:"Shockwave",tier:2,max:1,kind:"upg",mods:{poundR:.4},desc:()=>"Ground Pound blasts 40% wider"},{id:"b_fuel",name:"Rage Fuel",tier:3,max:3,kind:"stat",mods:{ult:.12},desc:n=>`Ultimate charges ${Ei(.12*n)} faster`},{id:"b_charge",name:"Shoulder Charge",tier:4,max:1,kind:"active",ability:"charge",desc:()=>"New skill: barrel forward shoulder-first, shrugging off light hits, and launch whoever you hit"}]},{id:"iron",name:"Iron",nodes:[{id:"b_skin",name:"Thick Skin",tier:1,max:3,kind:"stat",mods:{hp:.05},desc:n=>`+${Ei(.05*n)} health`},{id:"b_unstop",name:"Unstoppable",tier:2,max:1,kind:"mech",mods:{heavyArmor:1},desc:()=>"Light hits can't interrupt your launching attacks"},{id:"b_hard",name:"Hardened",tier:3,max:3,kind:"stat",mods:{def:.04},desc:n=>`Take ${Ei(.04*n)} less damage`},{id:"b_wind",name:"Second Wind",tier:4,max:1,kind:"mech",mods:{regen:2.5},desc:()=>"Slowly recover health while guarding"}]},{id:"grap",name:"Grappler",nodes:[{id:"b_arms",name:"Long Arms",tier:1,max:3,kind:"stat",mods:{grabR:.15},desc:n=>`Grabs reach ${(.15*n).toFixed(2)} further`},{id:"b_slam",name:"Body Slam",tier:2,max:1,kind:"upg",mods:{throwDmg:.35},desc:()=>"Throws do 35% more damage"},{id:"b_grip",name:"Iron Grip",tier:3,max:2,kind:"stat",mods:{cdr:.06},desc:n=>`Skills recharge ${Ei(.06*n)} faster`},{id:"b_suplex",name:"Suplex",tier:4,max:1,kind:"active",ability:"suplex",desc:()=>"New skill: grab them (beats guard), lift and slam them down so they bounce"}]}],ninja:[{id:"shadow",name:"Shadow",nodes:[{id:"n_quick",name:"Quick Shadows",tier:1,max:3,kind:"stat",mods:{stepCd:.1},desc:n=>`Shadow Step recharges ${Ei(.1*n)} faster`},{id:"n_ghost",name:"Ghost Dodge",tier:2,max:1,kind:"mech",mods:{dodge:.06},desc:()=>"Dash dodges last longer"},{id:"n_ambush",name:"Ambush",tier:3,max:1,kind:"mech",mods:{ambush:1},desc:()=>"Your first hit after Shadow Step or Smoke Bomb does +40% damage"},{id:"n_smoke",name:"Smoke Bomb",tier:4,max:1,kind:"active",ability:"smoke",desc:()=>"New skill: vanish in smoke, dodge everything for a moment, and make Red lose track of you"}]},{id:"wind",name:"Wind",nodes:[{id:"n_feet",name:"Swift Feet",tier:1,max:3,kind:"stat",mods:{spd:.04},desc:n=>`+${Ei(.04*n)} run speed`},{id:"n_dash3",name:"Third Dash",tier:2,max:1,kind:"mech",mods:{airDash:1},desc:()=>"One more air dash per jump"},{id:"n_walls",name:"Wall Runner",tier:3,max:2,kind:"stat",mods:{climbs:1},desc:n=>`+${n} wall run${n>1?"s":""} per jump`},{id:"n_hook",name:"Grappling Hook",tier:4,max:1,kind:"active",ability:"grapple",desc:()=>"New skill: zip to a ledge or wall you face, or yank a nearby enemy to you"}]},{id:"strike",name:"Strike",nodes:[{id:"n_sharp",name:"Sharp Strikes",tier:1,max:3,kind:"stat",mods:{dmg:.04},desc:n=>`+${Ei(.04*n)} damage`},{id:"n_fan",name:"Kunai Fan",tier:2,max:1,kind:"upg",mods:{kunaiN:2},desc:()=>"Throw 5 kunai instead of 3"},{id:"n_focus",name:"Focus",tier:3,max:3,kind:"stat",mods:{ult:.12},desc:n=>`Ultimate charges ${Ei(.12*n)} faster`},{id:"n_exec",name:"Execute",tier:4,max:1,kind:"mech",mods:{execute:1},desc:()=>"+25% damage to enemies under 30% health"}]}],knight:[{id:"bulwark",name:"Bulwark",nodes:[{id:"k_steady",name:"Steady Guard",tier:1,max:3,kind:"stat",mods:{parry:.025},desc:n=>`Parry window +${Math.round(25*n)} ms`},{id:"k_riposte",name:"Riposte",tier:2,max:1,kind:"mech",mods:{counter:1},desc:()=>"After a parry, strike back automatically"},{id:"k_plate",name:"Plate Armor",tier:3,max:3,kind:"stat",mods:{def:.04},desc:n=>`Take ${Ei(.04*n)} less damage`},{id:"k_cry",name:"War Cry",tier:4,max:1,kind:"active",ability:"cry",desc:()=>"New skill: a battle shout. For 5 seconds, +25% damage and light hits can't interrupt you"}]},{id:"crusader",name:"Crusader",nodes:[{id:"k_blade",name:"Heavy Blade",tier:1,max:3,kind:"stat",mods:{dmg:.04},desc:n=>`+${Ei(.04*n)} damage`},{id:"k_wrath",name:"Holy Wrath",tier:2,max:1,kind:"upg",mods:{judgR:.35},desc:()=>"Judgment's shockwave is 35% wider"},{id:"k_zeal",name:"Zeal",tier:3,max:3,kind:"stat",mods:{ult:.12},desc:n=>`Ultimate charges ${Ei(.12*n)} faster`},{id:"k_moment",name:"Momentum",tier:4,max:1,kind:"mech",mods:{momentum:1},desc:()=>"Each hit in a combo does 4% more damage, up to +20%"}]},{id:"vanguard",name:"Vanguard",nodes:[{id:"k_march",name:"Forced March",tier:1,max:3,kind:"stat",mods:{spd:.04},desc:n=>`+${Ei(.04*n)} run speed`},{id:"k_charger",name:"Charger",tier:2,max:1,kind:"mech",mods:{chargeArmor:1},desc:()=>"Light hits can't interrupt your dash attack, Shield Bash or Lance Charge"},{id:"k_endure",name:"Endurance",tier:3,max:3,kind:"stat",mods:{hp:.05},desc:n=>`+${Ei(.05*n)} health`},{id:"k_lance",name:"Lance Charge",tier:4,max:1,kind:"active",ability:"lance",desc:()=>"New skill: a long charge, sword first, that breaks guard and launches"}]}]},Na={};for(let[n,t]of Object.entries(Hn))for(let e of t)for(let i of e.nodes)Na[i.id]={node:i,branch:e,cls:n};var Gu=n=>Na[n],Hu=n=>80+50*(n-1);function Vu(n){let t=1,e=Math.max(0,n|0);for(;t<20&&e>=Hu(t);)e-=Hu(t),t++;return{level:t,into:e,need:t<20?Hu(t):0}}var xl=n=>Object.values(n).reduce((t,e)=>t+(e|0),0),Fm=(n,t,e,i)=>Hn[n].find(r=>r.id===t).nodes.filter(r=>r.tier<e).reduce((r,a)=>r+(i[a.id]|0),0);function Is(n,t,e,i){let s=Na[t];if(!s||s.cls!==n)return{ok:!1,why:"Not part of this class"};let r=e[t]|0,a=s.node,o=i-xl(e),c=a.tier-1,h=Fm(n,s.branch.id,a.tier,e)>=c,u=h&&r<a.max&&o>0,d="";r>=a.max?d="Maxed":h?o<=0&&(d="No points left. Level up to earn more"):d=`Needs ${c} point${c>1?"s":""} in earlier ${s.branch.name} skills`;let f=r>0;if(f){let g={...e,[t]:r-1};for(let y of s.branch.nodes)if((g[y.id]|0)>0&&y.tier>a.tier&&Fm(n,s.branch.id,y.tier,g)<y.tier-1){f=!1;break}}return{ok:!0,rank:r,max:a.max,unlocked:h,canBuy:u,canRefund:f,why:d,left:o}}function Wu(n,t,e,i){let s=Is(n,t,e,i);return s.canBuy?{...e,[t]:s.rank+1}:e}function zm(n,t,e,i){let s=Is(n,t,e,i);if(!s.canRefund)return e;let r={...e,[t]:s.rank-1};return r[t]||delete r[t],r}function Tr(n,t,e){let i={};if(!Hn[n]||!t||typeof t!="object")return i;let s=[];for(let a of Hn[n])for(let o of a.nodes){let c=Math.min(o.max,Math.max(0,Math.floor(+t[o.id]||0)));for(let l=0;l<c;l++)s.push(o)}s.sort((a,o)=>a.tier-o.tier);let r=!0;for(;r;){r=!1;for(let a=0;a<s.length;a++){let o=s[a];if(!o)continue;Is(n,o.id,i,e).canBuy&&(i[o.id]=(i[o.id]|0)+1,s[a]=null,r=!0)}}return i}function Bm(n,t,e){let i=[n[0],n[1]];for(let s of Hn[t]||[])for(let r of s.nodes)r.kind==="active"&&(e[r.id]|0)>0&&i.push(r.ability);return i}function sn(n,t,{level:e=1,nodes:i={},eq:s=null,fair:r=!1}={}){let a={...gl},o=Math.min(20,Math.max(1,e|0)),c=Tr(n,i,o);if(!r){a.dmg+=pS*(o-1),a.hp+=mS*(o-1);for(let[f,g]of Object.entries(c)){let y=Na[f].node;if(y.mods)for(let[m,p]of Object.entries(y.mods))a[m]+=p*g}for(let[f,g]of Object.entries(fS))a[f]=Math.min(g,a[f])}let l=t.abilities.slice(0,2),h=Bm(l,n,c),u=l[0],d=l[1];return Array.isArray(s)&&s.length===2&&h.includes(s[0])&&h.includes(s[1])&&s[0]!==s[1]&&([u,d]=s),{level:o,nodes:c,mods:a,abilities:[u,d,t.abilities[2]],avail:h,fair:!!r}}function _l(n,t){let e={},i=Hn[n].flatMap(r=>r.nodes),s=Hn[n][Math.random()*3|0].id;for(let r=0;r<200&&xl(e)<t;r++){let a=i.filter(l=>Is(n,l.id,e,t).canBuy);if(!a.length)break;let o=a.filter(l=>Na[l.id].branch.id===s),c=o.length&&Math.random()<.65?o:a;e=Wu(n,c[Math.random()*c.length|0].id,e,t)}return e}var Ae={maxSpeed:8.5,accelGround:70,accelAir:42,jump:12.5,doubleJump:11.5,wallJumpUp:12.5,wallJumpOut:8,wallClimb:9.5,wallSlide:3.2,gravity:34,fallMult:1.3,maxFall:30,dashSpeed:24,dashTime:.16,dashCooldown:.42,dodgeTime:.15,guardSpeed:3.2,chaseSpeed:34,chaseWindow:.75},Hm=["s1","s2","ult"],gS={hitstun:1,blockstun:1,launched:1,down:1,getup:1,grabbed:1},Gm=new Gt(1382175),xS=new Gt(15906565),_S=new Gt(16774358),Vm={},Ui=(n,t)=>Vm[n]||(Vm[n]=t()),Er=.03,Xm=new Ue({color:1382175,side:Ke}),Xu=new Gi({color:14672874}),Ua=new Gi({color:2764086}),yS=new Gi({color:15854816});function vS(){let n=document.createElement("canvas");n.width=n.height=64;let t=n.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);return e.addColorStop(0,"rgba(20,22,30,1)"),e.addColorStop(.6,"rgba(20,22,30,0.55)"),e.addColorStop(1,"rgba(20,22,30,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),new Ts(n)}var Yu=null;function cs(n,t,e,i,s){let r=new ii;return r.add(new jt(Ui(e,i),Xm),new jt(Ui(n,t),s)),r}var ks=class{constructor(t,{color:e,accent:i,cls:s}){this.pos=new k,this.vel=new k,this.yaw=0,this.r=.4,this.h=2,this.maxHp=100,this.hp=100,this.ko=!1,this.grounded=!0,this.coyote=0,this.airJumps=1,this.airDashes=1,this.airAtks=0,this.state="move",this.st=0,this.buf={jump:0,attack:0,dash:0,s1:0,s2:0,ult:0},this.jumpHeld=!1,this.jumpCut=!0,this.move={x:0,z:0},this.guardHeld=!1,this.guardT=9,this.blockstun=0,this.dashCd=0,this.jumpT=9,this.iframes=0,this.invuln=0,this.armor=!1,this.wallT=0,this.wallN=[0,0],this.wallLock=0,this.climbs=1,this.lastWallN=null,this.sameWall=0,this.climbT=0,this.slideT=0,this.flipT=-1,this.tumble=0,this.tumbleV=0,this.splatted=!1,this.bounces=0,this.atk=null,this.lunge=0,this.hitstun=0,this.parried=!1,this.chaseT=0,this.chaseTarget=null,this.mantle=null,this.skill=null,this.cd=[0,0],this.ult=0,this.grab=null,this.brokeGuard=!1,this.comboHits=0,this.lastHitT=9,this.flash=0,this.landT=0,this.runP=0,this.ghostT=0,this.time=Math.random()*10,this.trailOn=!1,this.trail=null,this.puppetMode=!1,this.foeFace=!0,this.world=null,this.foeRef=null,this.mods={...gl},this.level=1,this.cdMax=[1,1],this.hidden=0,this.buffT=0,this.ambushT=0,this.counterT=0,this.counterFoe=null,this.fadeA=1,this.local=!1,this.ropeTo=null,this.scale=1,this.safeT=0,this.tellT=0,this.noBreak=!1,this.cur=ve.guard.slice(),this.tgt=ve.guard.slice(),this.build(t,e,i),this.setClass(s||Oe.brawler)}build(t,e,i){let s=new Gi({color:e}),r=new Gi({color:i});this.mat=s,this.inkMat=Xm.clone(),this.meshes=[];let a=(p,_,T,b=!1)=>{let R=Ui(`c${_}_${T}`,()=>new gn(T,_,4,10)),E=Ui(`o${_}_${T}`,()=>new gn(T+Er,_,4,10)),x=new jt(R,s),M=new jt(E,this.inkMat);return x.position.y=M.position.y=b?_/2:-_/2,p.add(M,x),this.meshes.push(x),x},o=(p,_,T,b=0)=>{let R=new ii;return R.position.set(_,T,b),p.add(R),R};this.joint=o;let c=this.root=new ii,l=this.body=o(c,0,.95);l.rotation.order="YXZ";let h=this.torso=o(l,0,0);a(h,.5,.085,!0);let u=this.neck=o(h,0,.58),d=Ui("head",()=>new Ki(.22,18,14)),f=Ui("headO",()=>new Ki(.22+Er,18,14)),g=new jt(d,s);g.position.y=.24;let y=new jt(f,this.inkMat);y.position.y=.24,u.add(y,g),this.meshes.push(g),this.band=new ii,u.add(this.band);let m=new jt(Ui("band",()=>new ws(.215,.035,6,20)),r);m.position.y=.29,m.rotation.x=Math.PI/2-.12,this.band.add(m),this.tails=[];for(let p of[-1,1]){let _=o(this.band,p*.05,.3,-.2),T=new jt(Ui("tail",()=>new gn(.03,.34,2,6)),r);T.position.y=-.17,_.add(T),_.userData.side=p,_.userData.mesh=T,this.tails.push(_)}this.armL=o(h,.17,.5),a(this.armL,.36,.07),this.elbL=o(this.armL,0,-.36),a(this.elbL,.34,.065),this.armR=o(h,-.17,.5),a(this.armR,.36,.07),this.elbR=o(this.armR,0,-.36),a(this.elbR,.34,.065),this.handL=o(this.elbL,0,-.36),this.handR=o(this.elbR,0,-.36),this.legL=o(l,.11,0),a(this.legL,.44,.08),this.kneeL=o(this.legL,0,-.44),a(this.kneeL,.44,.075),this.legR=o(l,-.11,0),a(this.legR,.44,.08),this.kneeR=o(this.legR,0,-.44),a(this.kneeR,.44,.075),this.gear=new ii,this.gearParts=[],t.add(c),Yu=Yu||vS(),this.shadow=new jt(Ui("shadow",()=>new xn(1.5,1.5)),new Ue({map:Yu,transparent:!0,depthWrite:!1,opacity:.4})),this.shadow.rotation.x=-Math.PI/2,this.shadow.renderOrder=1,t.add(this.shadow),this.rope=new jt(Ui("rope",()=>new es(.025,.025,1,5)),new Ue({color:1382175})),this.rope.visible=!1,t.add(this.rope)}setFade(t){this.fadeA=t,this.root.traverse(e=>{if(!e.isMesh)return;if(e.material!==this.mat&&e.material!==this.inkMat&&!e.userData.own){if(t>=1)return;e.material=e.material.clone(),e.userData.own=!0}let i=e.material;i.transparent!==t<1&&(i.transparent=t<1,i.needsUpdate=!0),i.opacity=t,i.depthWrite=t>=1}),this.shadow.visible=t>=.3}setVisible(t){this.root.visible=t,this.shadow.visible=t,t||(this.rope.visible=!1,this.ropeTo=null,this.trail&&this.trail.cut())}setScale(t){this.scale=t,this.root.scale.setScalar(t),this.r=.4*t,this.h=2*t}buildGear(t){for(let r of this.gearParts)r.parent&&r.parent.remove(r);this.gearParts=[],this.bladeBase=this.bladeTip=null;let e=(r,a)=>(r.add(a),this.gearParts.push(a),a),i=(r,a)=>{for(let o of[this.handL,this.handR]){let c=cs(`hand${r}`,()=>new Ki(r,12,10),`handO${r}`,()=>new Ki(r+Er,12,10),a);e(o,c)}},s=(r,a,o,c)=>{let l=new ii;l.rotation.x=c;let h=cs(`hdl${r}`,()=>new gn(.028,.18,2,6),`hdlO${r}`,()=>new gn(.028+Er,.18,2,6),Ua);h.position.y=0;let u=cs(`crs${o}`,()=>new ni(o,.04,.07),`crsO${o}`,()=>new ni(o+.05,.09,.12),Ua);u.position.y=-.12;let d=cs(`bld${r}_${a}`,()=>new ni(.03,r,a),`bldO${r}_${a}`,()=>new ni(.075,r+.05,a+.05),Xu);d.position.y=-.14-r/2,l.add(h,u,d),this.bladeBase=new Ne,this.bladeBase.position.y=-.2,l.add(this.bladeBase),this.bladeTip=new Ne,this.bladeTip.position.y=-.14-r,l.add(this.bladeTip),e(this.handR,l)};this.band.visible=!0,this.fadeA=-1;for(let r of this.tails)r.userData.mesh.scale.set(1,1,1),r.userData.mesh.position.y=-.17;if(t==="fists"&&i(.105,yS),t==="katana"){i(.07,this.mat),s(.88,.07,.14,-.35);for(let r of this.tails)r.userData.mesh.scale.set(1,1.9,1),r.userData.mesh.position.y=-.17*1.9}if(t==="karate"){i(.075,this.mat);for(let a of this.tails)a.userData.mesh.scale.set(1,1.9,1),a.userData.mesh.position.y=-.17*1.9;let r=cs("belt",()=>new ws(.1,.032,6,18),"beltO",()=>new ws(.1,.032+Er,6,18),Ua);r.rotation.x=Math.PI/2,r.position.y=.05,e(this.torso,r);for(let a of[-1,1]){let o=new jt(Ui("beltEnd",()=>new gn(.022,.16,2,6)),Ua);o.position.set(a*.045,-.04,.12),o.rotation.z=a*.25,e(this.torso,o)}}if(t==="sword"){i(.075,this.mat),s(1,.11,.3,-.3);let r=cs("shield",()=>new es(.3,.3,.05,22),"shieldO",()=>new es(.33,.33,.1,22),Xu);r.rotation.x=Math.PI/2,r.position.set(0,-.18,-.09);let a=new jt(Ui("boss",()=>new Ki(.08,10,8)),this.mat);a.position.y=.04,r.add(a),e(this.elbL,r),this.band.visible=!1;let o=cs("helm",()=>new Ki(.245,18,10,0,zn,0,Math.PI*.56),"helmO",()=>new Ki(.245+Er,18,10,0,zn,0,Math.PI*.56),Xu);o.position.y=.22;let c=new jt(Ui("slit",()=>new ni(.3,.035,.08)),Ua);c.position.set(0,.25,.2);let l=cs("crest",()=>new ni(.04,.12,.3),"crestO",()=>new ni(.09,.17,.35),this.mat);l.position.set(0,.47,-.02),e(this.neck,o),e(this.neck,c),e(this.neck,l)}}setClass(t,e){let i=!this.cls||this.cls.key!==t.key;this.cls=t,this.build=e||null,this.mods=e?e.mods:{...gl},this.level=e?e.level:1,this.abil=e?e.abilities.map(r=>Mn[r]):Om(t);let s=this.maxHp?this.hp/this.maxHp:1;this.maxHp=Math.round(t.hp*(1+this.mods.hp)*(this.hpMul||1)),this.hp=Math.max(1,Math.round(this.maxHp*s)),this.spdMax=Ae.maxSpeed*t.speed*(1+this.mods.spd)*(this.spdMul||1),this.jmp=t.jump,this.idle=ve[t.idle]||ve.guard,i&&(this.cd=[0,0],this.ult=0),this.state==="skill"&&this.setState("move"),i&&this.buildGear(t.gear)}dmgOut(t,e){let i=1+this.mods.dmg;return e.grab&&(i+=this.mods.throwDmg),this.buffT>0&&(i+=.25),this.ambushT>0&&(i+=.4,this.ambushT=0),this.mods.execute&&t&&t.hp<t.maxHp*.3&&(i+=.25),this.mods.momentum&&t&&(i+=Math.min(.2,.04*t.comboHits)),i*(this.dmgMul||1)}feed(t){t.jump&&(this.buf.jump=.14),t.attack&&(this.buf.attack=.2),t.dash&&(this.buf.dash=.14),t.s1&&(this.buf.s1=.2),t.s2&&(this.buf.s2=.2),t.ult&&(this.buf.ult=.2),this.jumpHeld=!!t.jumpHeld;let e=!!t.guard;e&&!this.guardHeld&&(this.guardT=0),this.guardHeld=e,this.move.x=t.mx||0,this.move.z=t.mz||0}hittable(){return!this.ko&&this.invuln<=0&&this.safeT<=0&&this.state!=="down"&&this.state!=="getup"}get dir(){return{x:Math.sin(this.yaw),z:Math.cos(this.yaw)}}chest(t){return t.set(this.pos.x,this.pos.y+1.2*this.scale,this.pos.z)}canChase(t){return this.chaseT>0&&t&&t.state==="launched"&&!t.ko&&(this.state==="attack"||this.state==="move")}skillLeft(t){return t===2?1-this.ult/100:this.abil[t]?Re(this.cd[t]/(this.cdMax[t]||this.abil[t].cd),0,1):0}gainUlt(t){(this.state!=="skill"||!this.skill||!this.skill.ab.ult)&&(this.ult=Math.min(100,this.ult+t*(1+this.mods.ult)))}face(t,e){if(!t||t.ko)return 1/0;let i=t.pos.x-this.pos.x,s=t.pos.z-this.pos.z,r=Math.hypot(i,s);return r<e&&r>.01&&(this.yaw=Math.atan2(i,s)),r}update(t,e,i,s){this.world=e,this.foeRef=i,this.time+=t;for(let a in this.buf)this.buf[a]-=t;if(this.dashCd-=t,this.wallT-=t,this.coyote-=t,this.flash-=t,this.landT-=t,this.wallLock-=t,this.st+=t,this.jumpT+=t,this.iframes-=t,this.guardT+=t,this.chaseT-=t,this.lastHitT+=t,this.climbT-=t,this.slideT-=t,this.state!=="skill"&&(this.invuln-=t),this.cd[0]=Math.max(0,this.cd[0]-t),this.cd[1]=Math.max(0,this.cd[1]-t),this.hidden-=t,this.buffT-=t,this.ambushT-=t,this.safeT-=t,this.tellT-=t,this.shieldMax&&this.shield<this.shieldMax&&(this.shieldRegenT-=t)<=0&&(this.shield=Math.min(this.shieldMax,this.shield+this.shieldMax*.5*t)),this.mods.regen&&this.state==="guard"&&!this.ko&&(this.hp=Math.min(this.maxHp,this.hp+this.mods.regen*t)),this.counterT>0&&(this.counterT-=t)<=0&&this.counterFoe){let a=this.counterFoe;this.counterFoe=null,(this.state==="guard"||this.state==="blockstun"||this.state==="move")&&a.hittable()&&this.startAttack("riposte",a,s)}if(!(gS[this.state]&&!this.ko&&!this.noBreak&&this.tryBreak(i,s)))switch(this.state){case"move":this.sMove(t,i,s);break;case"guard":this.sGuard(t,i,s);break;case"blockstun":this.friction(t,9),(this.blockstun-=t)<=0&&this.setState(this.guardHeld?"guard":"move");break;case"dash":this.sDash(t,i,s);break;case"chase":this.sChase(t,i,s);break;case"attack":this.sAttack(t,i,s);break;case"skill":this.sSkill(t,i,s);break;case"mantle":this.sMantle(t,s);break;case"grabbed":this.sGrabbed(t);break;case"hitstun":this.grounded&&this.friction(t,10),(this.hitstun-=t)<=0&&this.setState("move");break;case"launched":this.tumble+=this.tumbleV*t,!this.ko&&this.st>.35&&this.lastHitT>.3&&this.buf.jump>0&&(this.buf.jump=0,this.setState("move"),this.vel.x*=.3,this.vel.z*=.3,this.vel.y=7.5,this.flipT=0,this.airJumps=0,this.airDashes=1,this.iframes=.3,this.jumpCut=!0,s.onTech?.(this));break;case"down":this.friction(t,6),!this.ko&&this.st>.75&&this.setState("getup");break;case"getup":this.st>.35&&(this.setState("move"),this.safeT=Math.max(this.safeT,.6));break}this.state!=="mantle"&&this.state!=="grabbed"&&!(this.state==="skill"&&this.skill&&this.skill.noPhys)&&this.physics(t,e,s),this.animate(t)}setState(t){if(this.cur[It.spin]=Sn(this.cur[It.spin]),this.cur[It.pitch]=Sn(this.cur[It.pitch]),this.state==="skill"&&t!=="skill"&&this.skill){let e=this.skill;this.skill=null,e.ab.end?.(this,e),this.armor=!1}(t==="move"||t==="guard")&&this.state!=="attack"&&this.state!=="dash"&&this.state!=="skill"&&(this.comboHits=0),this.state=t,this.st=0,t!=="attack"&&(this.atk=null),t!=="hitstun"&&(this.parried=!1),t!=="grabbed"&&(this.grab=null)}friction(t,e){let i=Math.exp(-e*t);this.vel.x*=i,this.vel.z*=i}steer(t,e,i){let s=this.move.x*e,r=this.move.z*e,a=s-this.vel.x,o=r-this.vel.z,c=Math.hypot(a,o),l=i*t;c<=l?(this.vel.x=s,this.vel.z=r):c>0&&(this.vel.x+=a/c*l,this.vel.z+=o/c*l)}sMove(t,e,i){let{x:s,z:r}=this.move,a=Math.min(1,Math.hypot(s,r));if(this.guardHeld&&this.grounded){this.setState("guard");return}if(this.grounded)this.steer(t,this.spdMax,Ae.accelGround);else if(this.wallLock<=0&&a>.1){let o=Math.hypot(this.vel.x,this.vel.z);this.steer(t,Math.max(this.spdMax,o),Ae.accelAir)}if(a>.1)this.turnTo(Math.atan2(s,r),this.grounded?18:10,t);else if(this.foeFace&&e&&this.grounded){let o=e.pos.x-this.pos.x,c=e.pos.z-this.pos.z;o*o+c*c<81&&this.turnTo(Math.atan2(o,c),6,t)}if(!this.grounded&&this.wallT>0){let[o,c]=this.wallN;-(s*o+r*c)>.35&&(this.climbs>0&&this.vel.y>-4&&this.climbT<=0?(this.vel.y=Math.max(this.vel.y,Ae.wallClimb),this.climbs--,this.climbT=.3,this.flipT=-1,this.yaw=Math.atan2(-o,-c),i.sfx("climb")):this.vel.y<0&&(this.vel.y=Math.max(this.vel.y,-Ae.wallSlide),this.slideT=.08,this.yaw=Math.atan2(-o,-c)))}this.tryChase(e,i)||this.trySkill(e,i)||this.tryAttack(e,i)||this.tryDash(i)||this.tryJump(i)}sGuard(t,e,i){if(!this.guardHeld||!this.grounded){this.setState("move");return}this.steer(t,Ae.guardSpeed,40),e&&this.turnTo(Math.atan2(e.pos.x-this.pos.x,e.pos.z-this.pos.z),20,t),!this.tryDash(i)&&(this.trySkill(e,i)||this.tryAttack(e,i)||this.tryJump(i))}turnTo(t,e,i){this.yaw+=Sn(t-this.yaw)*pl(e,i)}canWallJump(){return this.lastWallN?!(this.wallN[0]*this.lastWallN[0]+this.wallN[1]*this.lastWallN[1]>.9&&this.sameWall>=1):!0}resetAir(){this.airJumps=1,this.airDashes=this.cls.airDashes+this.mods.airDash,this.airAtks=0,this.lastWallN=null,this.sameWall=0,this.climbs=this.cls.wallClimbs+this.mods.climbs}tryJump(t){if(this.buf.jump<=0)return!1;if(this.grounded||this.coyote>0)this.vel.y=Ae.jump*this.jmp,this.grounded=!1,this.coyote=0,this.jumpCut=!1,this.jumpT=0,t.sfx("jump");else if(this.wallT>0&&this.canWallJump()){let[e,i]=this.wallN,s=this.move.x*-i+this.move.z*e;this.vel.x=e*Ae.wallJumpOut-i*s*4,this.vel.z=i*Ae.wallJumpOut+e*s*4,this.vel.y=Ae.wallJumpUp*this.jmp,this.yaw=Math.atan2(this.vel.x,this.vel.z);let r=this.lastWallN&&e*this.lastWallN[0]+i*this.lastWallN[1]>.9;this.sameWall=r?this.sameWall+1:0,this.lastWallN=[e,i],this.wallT=0,this.wallLock=.12,this.jumpCut=!0,this.flipT=0,this.airJumps=1,this.airDashes=this.cls.airDashes+this.mods.airDash,this.climbs=this.cls.wallClimbs+this.mods.climbs,t.sfx("jump2"),t.onWallJump?.(this)}else if(this.airJumps>0){this.airJumps--,this.vel.y=Ae.doubleJump*this.jmp,this.jumpCut=!0,this.flipT=0;let{x:e,z:i}=this.move;if(Math.hypot(e,i)>.2){let s=Math.max(this.spdMax,Math.hypot(this.vel.x,this.vel.z)*.8),r=Math.hypot(e,i);this.vel.x=e/r*s*Math.min(1,r),this.vel.z=i/r*s*Math.min(1,r)}t.sfx("jump2")}else return!1;return this.buf.jump=0,this.state!=="move"&&this.setState("move"),!0}tryDash(t){if(this.buf.dash<=0||this.dashCd>0||!this.grounded&&this.airDashes<=0)return!1;this.grounded||this.airDashes--;let{x:e,z:i}=this.move;Math.hypot(e,i)>.2&&(this.yaw=Math.atan2(e,i));let s=this.dir,r=Ae.dashSpeed*(.9+.1*this.cls.speed);return this.vel.set(s.x*r,0,s.z*r),this.buf.dash=0,this.dashCd=Ae.dashCooldown,this.flipT=-1,this.iframes=Ae.dodgeTime+this.mods.dodge,this.setState("dash"),t.sfx("dash"),!0}sDash(t,e,i){if(this.buf.attack>0){this.startAttack(this.cls.moves.dash,e,i);return}if(!this.trySkill(e,i)){if(this.grounded&&this.buf.jump>0){this.vel.x*=.62,this.vel.z*=.62,this.setState("move"),this.tryJump(i);return}this.st>=Ae.dashTime&&(this.vel.x*=.5,this.vel.z*=.5,this.setState("move"))}}tryChase(t,e){if(!this.canChase(t))return!1;if(this.buf.dash>0)return this.buf.dash=0,this.chaseT=0,this.chaseTarget=t,this.dashCd=.25,this.iframes=.25,this.flipT=-1,t.pos.y-this.pos.y>.2&&(this.grounded=!1,this.pos.y+=.02),this.setState("chase"),e.onChase?.(this,"dash"),!0;if(this.buf.jump>0){this.buf.jump=0,this.chaseT=0;let i=t.pos.x-this.pos.x,s=t.pos.z-this.pos.z,r=Math.hypot(i,s)||1,a=Math.max(.5,t.pos.y-this.pos.y+.8),o=Re(Math.sqrt(2*Ae.gravity*a),11,21),c=Math.min(16,Math.max(0,r-1.1)/(o/Ae.gravity));return this.vel.set(i/r*c,o,s/r*c),this.yaw=Math.atan2(i,s),this.grounded=!1,this.pos.y+=.02,this.jumpCut=!0,this.flipT=0,this.airJumps=1,this.airDashes=this.cls.airDashes,this.setState("move"),e.onChase?.(this,"jump"),!0}return!1}sChase(t,e,i){if(this.trySkill(e,i))return;let s=this.chaseTarget,r=s.pos.x-this.pos.x,a=s.pos.y+.1-this.pos.y,o=s.pos.z-this.pos.z,c=Math.hypot(r,a,o)||1;if(this.yaw=Math.atan2(r,o),c<1.35||this.st>.45||s.state!=="launched"||this.buf.attack>0&&c<2.8){this.vel.set(s.vel.x*.8,0,s.vel.z*.8),s.pos.y>.3&&(this.grounded=!1,this.vel.y=Math.max(2.5,s.vel.y*.9)),this.airJumps=Math.max(this.airJumps,1),this.setState("move"),this.buf.attack>0&&this.tryAttack(e,i);return}let h=Ae.chaseSpeed;this.vel.set(r/c*h,a/c*h,o/c*h)}startMantle(t,e,i){let s=this.pos.x-e[0]*(this.r+.32),r=this.pos.z-e[1]*(this.r+.32),a=t.maxY-this.pos.y;this.mantle={x0:this.pos.x,y0:this.pos.y,z0:this.pos.z,x1:s,y1:t.maxY,z1:r,t:0,dur:.15+a*.07,n:e},this.vel.set(0,0,0),this.yaw=Math.atan2(-e[0],-e[1]),this.flipT=-1,this.setState("mantle"),i.sfx("climb")}sMantle(t,e){let i=this.mantle;i.t+=t;let s=Re(i.t/i.dur,0,1),r=ka(Math.min(1,s*1.6)),a=ka(Re((s-.35)/.65,0,1));this.pos.set(i.x0+(i.x1-i.x0)*a,i.y0+(i.y1-i.y0)*r,i.z0+(i.z1-i.z0)*a),this.shadow.position.set(this.pos.x,i.y1+.015,this.pos.z),s>=1&&(this.grounded=!0,this.vel.set(-i.n[0]*4,0,-i.n[1]*4),this.resetAir(),this.landT=.06,this.setState("move"))}skillReady(t){return!!this.abil[t]&&(t===2?this.ult>=100:this.cd[t]<=0)}spendSkill(t,e=1){let i=this.abil[t];if(t<2){let s=Math.min(.5,this.mods.cdr+(i.cdMod&&this.mods[i.cdMod]||0));this.cd[t]=this.cdMax[t]=i.cd*(1-s)*e}else this.ult=0}trySkill(t,e){for(let i=0;i<3;i++){let s=Hm[i];if(!(this.buf[s]<=0||!this.skillReady(i)))return this.buf[s]=0,this.spendSkill(i),this.startSkill(this.abil[i],t,e),!0}return!1}tryBreak(t,e){for(let i=0;i<3;i++){let s=Hm[i];if(this.buf[s]<=0||!this.skillReady(i))continue;this.buf[s]=0,this.spendSkill(i,2);let r=this.state;return this.setState("move"),this.hitstun=0,this.blockstun=0,this.comboHits=0,this.chaseT=0,this.flipT=-1,this.safeT=.45,this.flash=.12,this.vel.x*=.2,this.vel.z*=.2,this.grounded||(this.vel.y=Math.max(this.vel.y,3)),e.onBreak?.(this,r),this.startSkill(this.abil[i],t,e),!0}return!1}startSkill(t,e,i){this.flipT=-1,t.id!=="smoke"&&(this.hidden=Math.min(this.hidden,0)),this.setState("skill"),this.skill={ab:t,t:0,grav:1,foe:e},t.start(this,e,i,this.skill),i.onSkill?.(this,t)}sSkill(t,e,i){let s=this.skill;if(!s){this.setState("move");return}s.t+=t,s.ab.update(this,s.foe||e,i,s,t)&&this.state==="skill"&&this.skill===s&&this.setState("move")}strikeSphere(t,e,i,s,r,a){let o=Ni[i],c=this.dir;if(!t||!t.hittable())return null;let l=this.scale,h=this.pos.x+c.x*s*l,u=this.pos.y+r*l,d=this.pos.z+c.z*s*l;return t.hurtDist(h,u,d)>=(a??o.r)*Math.sqrt(l)+.42*t.scale?null:t.iframes>0?(e.onDodge?.(t,this),"dodge"):e.onHit(this,t,o,h,u,d)}hitDirect(t,e,i,s=!1){let r=Ni[i];return!t||!s&&!t.hittable()?null:!s&&t.iframes>0?(e.onDodge?.(t,this),"dodge"):e.onHit(this,t,r,t.pos.x,t.pos.y+1.1,t.pos.z)}grabbedAt(t,e,i,s,r=.9){this.setState("grabbed"),this.grab={x:t,y:e,z:i,t:r},this.yaw=s+Math.PI/2,this.vel.set(0,0,0),this.grounded=!1,this.flipT=-1}holdAt(t,e,i,s){this.puppetMode||!this.grab||(this.grab.x=t,this.grab.y=e,this.grab.z=i,this.yaw=s+Math.PI/2)}sGrabbed(t){let e=this.grab;if(!e){this.setState("move");return}let i=pl(25,t);this.pos.x+=(e.x-this.pos.x)*i,this.pos.y+=(e.y-this.pos.y)*i,this.pos.z+=(e.z-this.pos.z)*i,this.shadow.position.set(this.pos.x,.015,this.pos.z),(e.t-=t)<=0&&(this.setState("move"),this.vel.set(0,-2,0))}tryAttack(t,e){if(this.buf.attack<=0)return!1;let i=this.cls.moves,s;return this.state==="dash"?s=i.dash:this.grounded?this.state==="attack"&&this.atk?s=this.atk.m.next:s=i.ground:s=i.air[Math.min(this.airAtks,i.air.length-1)],s?(this.startAttack(s,t,e),!0):!1}startAttack(t,e,i){let s=Ni[t];this.hidden=Math.min(this.hidden,0),s.air&&this.airAtks++,this.buf.attack=0,this.flipT=-1;let r=this.state==="attack"?this.atk:null;this.setState("attack"),this.atk={m:s,name:t,t:0,ph:0,hit:!1,dodged:!1,mirror:s.air&&!s.slam&&!s.blade&&this.airAtks%2===0};let a=t===this.cls.moves.dash,o=a?s.lunge*.8:s.lunge*.35;if(e&&e.hittable()){let c=e.pos.x-this.pos.x,l=e.pos.z-this.pos.z,h=e.pos.y-this.pos.y,u=Math.hypot(c,l);u<(a?7:4.5)&&Math.abs(h)<3.2&&(this.yaw=Math.atan2(c,l),o=Re((u-s.reach*this.scale+.1)/(s.t[0]+s.t[1]),0,s.lunge),s.air&&!s.slam&&(this.vel.y=Re(h*4,-3,6)))}this.lunge=o,s.air&&!this.grounded&&(s.slam?this.vel.y=2:r||(this.vel.y=Math.max(this.vel.y,1.5))),i.sfx("swing",s.launch?1:.6)}sAttack(t,e,i){let s=this.atk,r=s.m;s.t+=t;let[a,o,c]=r.t,l=s.t<a?0:s.t<a+o?1:s.t<a+o+c?2:3;s.ph=l;let h=this.dir;if(l<=1?(this.vel.x=h.x*this.lunge,this.vel.z=h.z*this.lunge):this.friction(t,this.grounded?14:3),l===1){let u=this.scale,d=this.pos.x+h.x*r.reach*u,f=this.pos.y+r.h*u,g=this.pos.z+h.z*r.reach*u,y=this.foesNear?this.foesNear():e?[e]:[];for(let m of y){if(!m||!m.hittable()||s.hits&&s.hits.has(m)||m.hurtDist(d,f,g)>=r.r*Math.sqrt(u)+.42*m.scale)continue;if(m.iframes>0){s.dodged||(s.dodged=!0,i.onDodge?.(m,this));continue}(s.hits||(s.hits=new Set)).add(m),s.hit=!0;let p=i.onHit(this,m,r,d,f,g);if(p==="hit")r.bounce&&(this.vel.y=r.bounce),(r.launch||r.kb[0]>=10)&&(this.chaseT=Ae.chaseWindow);else if(p==="parry")return}}if(l>=1){if(s.hit&&(this.tryChase(e,i)||this.trySkill(e,i)||this.tryJump(i)||this.tryDash(i))||this.trySkill(e,i))return;if((l===2||s.hit)&&this.buf.attack>0){let u=this.cls.moves.air,d=this.grounded?r.next:this.airAtks<u.length?u[this.airAtks]:null;if(d){this.startAttack(d,e,i);return}}}l===3&&this.setState("move")}hurtDist(t,e,i){let s=this.pos.y+.3*this.scale,r=this.pos.y+1.7*this.scale,a=Re(e,s,r);return Math.hypot(t-this.pos.x,e-a,i-this.pos.z)}armored(){return!!(this.armor||this.buffT>0||this.alwaysArmor&&this.state!=="launched"&&this.state!=="grabbed"||this.mods.heavyArmor&&this.state==="attack"&&this.atk&&this.atk.m&&this.atk.m.launch||this.mods.chargeArmor&&(this.state==="attack"&&this.atk&&this.atk.name===this.cls.moves.dash||this.state==="skill"&&this.skill&&(this.skill.ab.id==="bash"||this.skill.ab.id==="lance")))}receive(t,e,i,s,r){this.brokeGuard=!1,s*=1-this.mods.def;let a=Math.sin(this.yaw),o=Math.cos(this.yaw),c=a*-e+o*-i>.15;if((this.state==="guard"||this.state==="blockstun")&&c&&!t.unblockable){if(this.guardT<this.cls.parry+this.mods.parry)return"parry";let l=!this.shieldMax||(this.shield-=s*1.2)>0;if(l||(this.shield=0,this.shieldRegenT=3),!t.guardBreak&&l){this.setState("blockstun"),this.blockstun=t.launch?.32:.2;let h=t.launch?7:3.5;return this.vel.x=e*h,this.vel.z=i*h,this.hp=Math.max(1,this.hp-s*.12*this.cls.chip),this.gainUlt(s*.25),"block"}this.brokeGuard=!0}return this.brokeGuard&&this.shieldMax&&(this.shield=0,this.shieldRegenT=3,this.hp-=s,this.lastHitT=0,this.comboHits++,this.hp<=0&&(r?(this.hp=0,this.ko=!0):this.hp=1),!this.ko)?(this.stagger(e,i),this.hitstun=1,"hit"):this.armored()&&!t.launch&&!t.grab?(this.hp=Math.max(r?0:1,this.hp-s*(this.armorDmg??.5)),this.flash=.06,this.hp<=0&&(this.ko=!0,this.setState("move"),this.takeHit({...t,launch:!0,kb:[10,9]},e,i)),"hit"):(this.hp-=s,this.hp<=0&&(r?(this.hp=0,this.ko=!0):this.hp=1),this.gainUlt(s*.6),this.comboHits++,this.lastHitT=0,this.takeHit(this.ko?{...t,launch:!0,slam:!1,kb:[Math.max(t.kb[0],10),Math.max(t.kb[1],9)]}:t,e,i),"hit")}stagger(t,e){this.setState("hitstun"),this.hitstun=.7,this.parried=!0,this.vel.x=t*4,this.vel.z=e*4,this.flash=.12,this.flipT=-1}takeHit(t,e,i){this.yaw=Math.atan2(-e,-i);let s=!this.grounded||this.state==="launched"||this.state==="grabbed";if(this.vel.x=e*t.kb[0],this.vel.z=i*t.kb[0],this.flash=.1,this.flipT=-1,this.chaseT=0,t.launch||s&&!t.light){let r=Math.max(.55,1-.035*Math.max(0,this.comboHits-3)),a=t.kb[1]!==0?t.kb[1]:Math.max(this.vel.y,4.5);this.vel.y=a>0?a*r:a,this.state!=="launched"&&(this.tumble=0,this.bounces=0),this.setState("launched"),this.tumbleV=t.slam?6:t.launch?-9:-3,this.splatted=!1,this.grounded&&(this.grounded=!1,this.pos.y+=.02),this.slammed=!!t.slam}else this.setState("hitstun"),this.hitstun=t.stun||.3,s&&(this.vel.y=Math.max(this.vel.y,1.5))}physics(t,e,i){let s=Ae.gravity;this.state==="dash"||this.state==="chase"?s=0:this.state==="skill"?s*=this.skill?this.skill.grav:1:this.state==="attack"&&!this.grounded?s*=this.atk&&this.atk.ph<=1?.2:.55:this.state==="launched"||this.state==="hitstun"?s*=.8+Math.min(.6,.035*this.comboHits):this.vel.y<0&&(s*=Ae.fallMult),this.state==="move"&&!this.jumpHeld&&!this.jumpCut&&this.jumpT>.12&&this.vel.y>3&&(this.vel.y*=.62,this.jumpCut=!0),this.grounded||(this.vel.y=Math.max(this.vel.y-s*t,-Ae.maxFall-(this.state==="skill"?10:0)));let r=this.pos.y;this.pos.x+=this.vel.x*t,this.pos.z+=this.vel.z*t;let a=e.resolveXZ(this.pos,this.r,this.h);if(a){let l=e.hitBox;if(l&&!this.grounded&&this.state==="move"&&this.vel.y<7){let u=l.maxY-this.pos.y,d=-(this.move.x*a[0]+this.move.z*a[1]);if(u>.05&&u<1.5&&d>.3){this.startMantle(l,a,i);return}}let h=this.vel.x*a[0]+this.vel.z*a[1];h<0&&(this.state==="launched"&&-h>7&&!this.splatted?(this.vel.x-=1.35*h*a[0],this.vel.z-=1.35*h*a[1],this.vel.y=Math.max(this.vel.y,4),this.splatted=!0,this.tumbleV*=-.6,i.onWallSplat(this,a,-h)):(this.vel.x-=h*a[0],this.vel.z-=h*a[1])),this.grounded||(this.wallT=.15,this.wallN=a)}if(this.grounded){let l=e.groundAt(this.pos.x,this.pos.z,this.r*.6,this.pos.y);this.pos.y-l>.05?(this.grounded=!1,this.coyote=this.state==="move"?.1:0,this.vel.y=Math.min(this.vel.y,0)):this.pos.y=l}else if(this.pos.y+=this.vel.y*t,this.vel.y<=0){let l=e.landing(this.pos.x,this.pos.z,this.r*.6,r,this.pos.y);l>=0&&(this.pos.y=l,this.land(i))}let o=e.groundAt(this.pos.x,this.pos.z,.05,this.pos.y+.01),c=Re(1-(this.pos.y-o)/8,.35,1);this.shadow.position.set(this.pos.x,o+.015,this.pos.z),this.shadow.scale.setScalar(c*this.scale),this.shadow.material.opacity=.42*c}land(t){let e=this.vel.y;if(this.state==="skill"&&this.skill){this.grounded=!0,this.vel.y=0,this.resetAir(),this.flipT>=0&&(this.flipT=-1,this.cur[It.pitch]=Sn(this.cur[It.pitch])),this.skill.ab.land?.(this,t,this.skill);return}if(this.state==="launched"){if(this.slammed&&e<-12&&this.bounces<1){this.bounces++,this.vel.y=8,this.tumbleV=7,this.vel.x*=.5,this.vel.z*=.5,t.onBounce(this,-e);return}this.grounded=!0,this.vel.y=0,this.vel.x*=.35,this.vel.z*=.35,this.setState("down"),t.onKnockdown?.(this,-e)}else this.grounded=!0,this.vel.y=0,this.state==="attack"&&this.atk&&this.atk.m.air&&this.setState("move"),this.state==="hitstun"&&(this.hitstun=Math.min(this.hitstun,.15)),this.landT=e<-12?.13:.08,t.sfx("land",Math.min(1,-e/25));this.flipT>=0&&(this.flipT=-1,this.cur[It.pitch]=Sn(this.cur[It.pitch])),this.resetAir()}animate(t){let e=this.tgt,i=this.cur,s=14,r=null,a=null,o=this.state;if(this.trailOn=!1,o==="move")if(this.grounded){let l=Math.hypot(this.vel.x,this.vel.z),h=Re(l/this.spdMax,0,1);if(h>.06)this.runP+=t*(4+l*1.25),this.runPose(this.runP,h,e);else{e.set(this.idle);let u=Math.sin(this.time*2.4);e[It.bodyY]+=u*.012,e[It.torsoX]+=u*.02}this.landT>0&&(e.set(ve.land),s=30)}else if(this.climbT>0)this.runP+=t*16,this.runPose(this.runP,1,e),e[It.pitch]=-.3,e[It.lLx]-=.6,e[It.lRx]-=.6,s=24;else if(this.flipT>=0){this.flipT+=t;let l=Re(this.flipT/.42,0,1);e.set(ve.tuck),r=ka(l)*zn,s=22,l>=1&&(this.flipT=-1,i[It.pitch]=0,r=null)}else this.slideT>0||this.wallT>.05&&this.vel.y<4?(e.set(ve.wall),s=16):(e.set(this.vel.y>1?ve.rise:ve.fall),s=10);else if(o==="guard")e.set(ve.block),s=24;else if(o==="blockstun")e.set(ve.block),e[It.pitch]-=.2,e[It.bodyY]-=.05,s=30;else if(o==="dash")e.set(ve.dash),s=30;else if(o==="chase")e.set(ve.dash),e[It.pitch]=.55-Math.atan2(this.vel.y,Math.hypot(this.vel.x,this.vel.z))*.9,s=30;else if(o==="mantle")e.set(ve.mantle),s=26;else if(o==="attack"){let l=this.atk,h=l.m,[u,d,f]=h.t;if(l.ph===0?(e.set(h.wind),s=30):l.ph===1||l.t<u+d+f*.35?(e.set(h.strike),s=48):(e.set(this.grounded?this.idle:ve.fall),s=11),l.mirror&&e.set(Im(e)),h.spin&&l.ph<=1){let g=Re(l.t/(u+d*.5),0,1);a=ka(g)*(Math.PI/2-zn)}this.trailOn=!!h.blade&&(l.ph===1||l.ph===0&&l.t>u*.5||l.ph===2&&l.t<u+d+.04)}else if(o==="skill"&&this.skill){let l=this.skill.ab.pose(this,this.skill);e.set(l.p),s=l.rate||20,l.pitch!==void 0&&(r=l.pitch),l.spin!==void 0&&(a=l.spin),this.trailOn=!!this.skill.trail&&!!this.bladeTip}else o==="grabbed"?(e.set(ve.held),s=18):o==="hitstun"?(e.set(this.parried?ve.stagger:ve.hit),s=35):o==="launched"?(e.set(ve.launched),r=this.tumble,s=14):o==="down"?(e.set(ve.down),s=this.st<.1?20:10):o==="getup"&&(e.set(ve.land),s=12);r===null&&(i[It.pitch]=Sn(i[It.pitch])),a===null&&(i[It.spin]=Sn(i[It.spin]));let c=pl(s,t);for(let l=0;l<i.length;l++)i[l]+=(e[l]-i[l])*c;r!==null&&(i[It.pitch]=r),a!==null&&(i[It.spin]=a),this.applyPose(t)}runPose(t,e,i){i.set(this.idle);let s=Math.sin(t),r=Math.cos(t),a=(o,c)=>{i[It[o]]+=(c-i[It[o]])*Math.min(1,e*1.6)};a("bodyY",.93-.08*e+.08*e*Math.abs(s)),a("pitch",.3*e),a("twist",.25*s*e),a("torsoX",.05),a("headX",-.2*e),a("lLx",-s*.95*e),a("kL",.25+1.4*Math.max(0,r)*e),a("lLz",.05),a("lRx",s*.95*e),a("kR",.25+1.4*Math.max(0,-r)*e),a("lRz",.05),a("aLx",s*.85*e-.2),a("aLz",.15),a("eL",-1.5),a("aRx",-s*.85*e-.2),a("aRz",.15),a("eR",-1.5)}applyPose(t){let e=this.cur;this.root.position.copy(this.pos),this.root.rotation.y=this.yaw,this.body.position.y=e[It.bodyY],this.body.rotation.set(e[It.pitch],e[It.spin],e[It.roll]),this.torso.rotation.set(e[It.torsoX],e[It.twist],0),this.neck.rotation.x=e[It.headX],this.armL.rotation.set(e[It.aLx],0,e[It.aLz]),this.elbL.rotation.x=e[It.eL],this.armR.rotation.set(e[It.aRx],0,-e[It.aRz]),this.elbR.rotation.x=e[It.eR],this.legL.rotation.set(e[It.lLx],0,e[It.lLz]),this.kneeL.rotation.x=e[It.kL],this.legR.rotation.set(e[It.lRx],0,-e[It.lRz]),this.kneeR.rotation.x=e[It.kR];let i=Math.hypot(this.vel.x,this.vel.z)+Math.abs(this.vel.y)*.5;for(let o of this.tails){let c=Math.sin(this.time*(8+i)+o.userData.side)*(.08+i*.012);o.rotation.x=.5+Re(i*.09,0,1)+c,o.rotation.z=o.userData.side*.25}let s=this.flash>0?.6:0;if(s<=0&&this.safeT>0){let o=Math.sin(this.time*45)>0?.45:.05;this.mat.emissive.setRGB(o,o,o)}else if(s<=0&&this.tellT>0){let o=.22+.18*Math.sin(this.time*30);this.mat.emissive.setRGB(o,o,o*.7)}else if(s<=0&&this.enraged){let o=.15+.15*(.5+.5*Math.sin(this.time*7));this.mat.emissive.setRGB(o,0,0)}else this.mat.emissive.setRGB(s,s,s);this.tellT>0?this.inkMat.color.copy(_S):this.buffT>0?this.inkMat.color.copy(Gm).lerp(xS,.65+.35*Math.sin(this.time*9)):this.inkMat.color.copy(Gm);let r=this.hidden>0?this.local?.35:.08:1;if(r!==this.fadeA&&this.setFade(r),this.ropeTo){this.root.updateMatrixWorld(!0);let o=this.handR.getWorldPosition(Wm);Oa.subVectors(this.ropeTo,o);let c=Oa.length()||.001;this.rope.position.copy(o).addScaledVector(Oa,.5),this.rope.quaternion.setFromUnitVectors(bS,Oa.divideScalar(c)),this.rope.scale.set(1,c,1),this.rope.visible=!0}else this.rope.visible=!1;(this.state==="dash"||this.state==="chase"||this.state==="skill"&&this.skill&&this.skill.ghost||this.ghostNet)&&(this.ghostT-=t)<=0&&(this.ghostT=this.state==="dash"?.035:.025,this.root.updateMatrixWorld(!0),this.onGhost?.(this)),this.trail&&this.bladeTip&&(this.trailOn?(this.root.updateMatrixWorld(!0),this.trail.push(this.bladeBase.getWorldPosition(Wm),this.bladeTip.getWorldPosition(Oa))):this.trail.cut())}snapshot(t){let e=i=>Math.round(i*1e3)/1e3;return{s:t,t:performance.now(),p:[e(this.pos.x),e(this.pos.y),e(this.pos.z)],v:[e(this.vel.x),e(this.vel.y),e(this.vel.z)],y:e(this.yaw),st:this.state,g:this.grounded?1:0,c:Array.from(this.cur,e),hp:e(this.hp),ko:this.ko?1:0,i:this.iframes>0?1:0,f:this.flash>0?1:0,ch:this.comboHits,iv:this.invuln>0?1:0,tr:this.trailOn?1:0,gh:this.state==="skill"&&this.skill&&this.skill.ghost?1:0,at:this.state==="attack"&&this.atk?this.atk.ph:-1,hd:this.hidden>0?1:0,bf:this.buffT>0?1:0,sf:this.safeT>0?1:0,tl:this.tellT>0?1:0,rp:this.ropeTo?[e(this.ropeTo.x),e(this.ropeTo.y),e(this.ropeTo.z)]:0}}puppet(t,e,i){if(this.puppetMode=!0,this.time+=e,t){let{a:o,b:c,k:l,ex:h}=t,u=(f,g)=>f+(g-f)*l;this.pos.set(u(o.p[0],c.p[0])+c.v[0]*h,u(o.p[1],c.p[1])+c.v[1]*h,u(o.p[2],c.p[2])+c.v[2]*h),this.vel.set(u(o.v[0],c.v[0]),u(o.v[1],c.v[1]),u(o.v[2],c.v[2])),this.yaw=o.y+Sn(c.y-o.y)*l;let d=l<.5?o:c;d.st!==this.state?(this.state=d.st,this.st=0):this.st+=e,this.grounded=!!d.g,this.hp=c.hp,this.ko=!!c.ko,this.iframes=d.i?1:0,this.flash=d.f?.05:0,this.comboHits=d.ch||0,this.invuln=d.iv?1:0,this.trailOn=!!d.tr,this.ghostNet=!!d.gh,this.hidden=d.hd?1:0,this.buffT=d.bf?1:0,this.safeT=d.sf?1:0,this.tellT=d.tl?1:0,Array.isArray(d.rp)&&d.rp.length===3?this.ropeTo=(this._rp||(this._rp=new k)).set(+d.rp[0]||0,+d.rp[1]||0,+d.rp[2]||0):this.ropeTo=null,this.atk=d.st==="attack"&&d.at>=0?{ph:d.at,puppet:!0}:null;for(let f=0;f<this.cur.length;f++)this.cur[f]=f===It.pitch||f===It.spin?o.c[f]+Sn(c.c[f]-o.c[f])*l:u(o.c[f],c.c[f]);h>0&&i.resolveXZ(this.pos,this.r,this.h)}let s=i.groundAt(this.pos.x,this.pos.z,.05,this.pos.y+.01);this.pos.y<s&&(this.pos.y=s);let r=Re(1-(this.pos.y-s)/8,.35,1);this.shadow.position.set(this.pos.x,s+.015,this.pos.z),this.shadow.scale.setScalar(r),this.shadow.material.opacity=.42*r;let a=this.trailOn;this.applyPose(e),this.trailOn=a}setColor(t){this.mat.color.setHex(t)}reset(t,e,i){this.pos.set(t,0,e),this.vel.set(0,0,0),this.yaw=i,this.grounded=!0,this.setState("move"),this.hp=this.maxHp,this.ko=!1,this.comboHits=0,this.chaseT=0,this.iframes=0,this.invuln=0,this.armor=!1,this.mantle=null,this.flipT=-1,this.cd=[0,0],this.hidden=0,this.buffT=0,this.ambushT=0,this.counterT=0,this.counterFoe=null,this.ropeTo=null,this.safeT=0,this.tellT=0,this.resetAir();for(let s in this.buf)this.buf[s]=0;this.cur.set(this.idle),this.trail&&this.trail.cut()}},Wm=new k,Oa=new k,bS=new k(0,1,0);var Ym=Math.PI*2,Gn=(n,t,e)=>n<t?t:n>e?e:n,Fa=n=>(n=(n+Math.PI)%Ym,n<0&&(n+=Ym),n-Math.PI),ri=(n,t)=>1-Math.exp(-n*t),yl=(n,t,e)=>{let i=Gn((e-n)/(t-n),0,1);return i*i*(3-2*i)},bl={calm:{motion:.5,shake:.45,lock:3.2},normal:{motion:1,shake:1,lock:5},wild:{motion:1.5,shake:1.4,lock:7}},Ds=new k,Oi=new k,SS=new k,vl=class{constructor(t,e){this.cam=t,this.world=e,this.baseYaw=Math.PI,this.yaw=Math.PI,this.manualYaw=0,this.manualPitch=0,this.manualIdle=9,this.dist=6,this.engage=1,this.roll=0,this.t=0,this.look=new k(0,1.2,0),this.trauma=0,this.fovKick=0,this.fov=60,this.baseFov=60,this.cine=null,this.preset=bl.normal,this.shakeOn=!0,this.vpitch=0,this.obstruct=0,this.colDist=6,this.occl=0}setAspect(t){this.portrait=t<1,this.baseFov=t>=1?60:Gn(2*Math.atan(Math.tan(72*Math.PI/360)/t)*180/Math.PI,60,92)}addTrauma(t){this.trauma=Math.min(1,this.trauma+t*this.preset.shake)}cinematic(t){this.cine={t:0,dur:1,yaw:0,dist:0,pitch:0,focus:null,...t}}snap(t,e){let i=e.pos.x-t.pos.x,s=e.pos.z-t.pos.z;this.baseYaw=this.yaw=Math.atan2(i,s),this.manualYaw=this.manualPitch=0,this.look.set(t.pos.x,t.pos.y+1.2,t.pos.z),this.cine=null,this.trauma=0}update(t,e,i,s){let r=this.preset,a=r.motion;this.t+=t;let o=e.pos,c=i.pos,l=c.x-o.x,h=c.z-o.z,u=Math.hypot(l,h),d=c.y-o.y,f=1-yl(10,17,u);this.engage+=(f-this.engage)*ri(2,t);let g=this.engage,y=g*yl(.7,2.2,u);this.manualYaw-=s.camDX,this.manualPitch=Gn(this.manualPitch+s.camDY,-.3,.75),s.camDX||s.camDY?this.manualIdle=0:this.manualIdle+=t;let m=this.manualYaw*(1-g);this.baseYaw+=m,this.manualYaw-=m,this.manualIdle>.9&&(this.manualYaw*=1-ri(1.8,t),this.manualPitch*=1-ri(.8,t));let p=Math.atan2(l,h);this.baseYaw+=Fa(p-this.baseYaw)*ri(r.lock,t)*y;let _=Math.hypot(e.vel.x,e.vel.z);if(_>2&&y<.99){let ci=Fa(Math.atan2(e.vel.x,e.vel.z)-this.baseYaw);Math.abs(ci)<2.3&&(this.baseYaw+=ci*ri(1.4*Math.min(1,_/8),t)*(1-y))}this.baseYaw=Fa(this.baseYaw);let T=0,b=this.cine;b&&(b.t+=t,T=yl(0,.16,b.t)*(1-yl(b.dur-.5,b.dur,b.t)),b.t>=b.dur&&(this.cine=null,b=null,T=0));let R=T*a,E=this.baseYaw+this.manualYaw+(b?b.yaw*R:0);this.yaw=Fa(this.yaw+Fa(E-this.yaw)*ri(9,t)),Ds.set(o.x,o.y+1.1,o.z).project(this.cam),Oi.set(c.x,c.y+1.1,c.z).project(this.cam);let x=u<8&&Oi.z>Ds.z&&Math.abs(Oi.x-Ds.x)<(this.portrait?.3:.16)&&Math.abs(Oi.y-Ds.y)<.5;this.occl+=((x?1:0)-this.occl)*ri(x?4:1.2,t);let M=.27+this.manualPitch+(b?b.pitch*R:0);M+=this.occl*g*(this.portrait?.24:.14),M-=Gn(d*.05,-.2,.25)*g,this.portrait&&(M+=.13);let P=e.grounded?0:Gn(-e.vel.y*.014,-.1,.24);this.vpitch+=(P-this.vpitch)*ri(4,t),M+=this.vpitch+this.obstruct,M=Gn(M,-.25,1.2);let A=Ds.set(o.x,o.y+1.2,o.z),D=Oi.set(c.x,c.y+1.1,c.z),U=SS.copy(A).lerp(D,.42*y);U.x+=e.vel.x*.15*(1-g),U.z+=e.vel.z*.15*(1-g),!e.grounded&&e.state!=="launched"&&(U.y+=Gn(e.vel.y*.1,-1.4,.9)),b&&b.focus&&U.lerp(b.focus.chest(Oi),.55*T);let G=ri(10,t),L=ri(5+Math.min(8,Math.abs(U.y-this.look.y)*2),t);this.look.x+=(U.x-this.look.x)*G,this.look.z+=(U.z-this.look.z)*G,this.look.y+=(U.y-this.look.y)*L;let V=6.8+(4.9+Gn(u-2,0,9)*.45+Math.min(3,Math.abs(d)*.35)-6.8)*g+(b?b.dist*T:0);e.state==="attack"&&u<3&&(V*=1-.1*a),this.portrait&&(V+=1.3),this.dist+=(V-this.dist)*ri(4,t);let X=-Math.cos(this.yaw),B=Math.sin(this.yaw),nt=.85*(.35+.65*g)*(this.portrait?.75:1)*(1+.8*this.occl),W=Math.sin(this.yaw)*Math.cos(M),j=-Math.sin(M),et=Math.cos(this.yaw)*Math.cos(M),Mt=this.look.x+X*nt*.45,Ht=this.look.y,q=this.look.z+B*nt*.45,mt=Mt-W*this.dist+X*nt*.55,St=Ht-j*this.dist,kt=q-et*this.dist+B*nt*.55;Ds.set(Mt,Ht,q),Oi.set(mt-Mt,St-Ht,kt-q);let gt=Oi.length();Oi.divideScalar(gt||1);let Xt=this.world.raycast(Ds,Oi,gt),be=Xt<gt-.05;this.obstruct+=((be?.5:0)-this.obstruct)*ri(be?3:1.2,t);let Ut=be?Math.max(.9,Xt-.3):gt;this.colDist=Ut<this.colDist?Ut:this.colDist+(Ut-this.colDist)*ri(4,t),mt=Mt+Oi.x*this.colDist,St=Ht+Oi.y*this.colDist,kt=q+Oi.z*this.colDist,this.trauma=Math.max(0,this.trauma-t*1.6);let le=this.shakeOn?this.trauma*this.trauma:0,ae=this.t,te=Math.sin(ae*31.7)*.6+Math.sin(ae*47.3+1.3)*.4,He=Math.sin(ae*37.1+2.1)*.6+Math.sin(ae*53.9+.4)*.4,Le=Math.sin(ae*29.3+4.2),Je=.02*a,me=te*le*.45+Math.sin(ae*.9)*Je,Ci=He*le*.45+Math.sin(ae*1.3+1)*Je;mt+=X*me,kt+=B*me,St+=Ci,this.cam.position.set(mt,St,kt),this.cam.lookAt(Mt+X*me*.3,Ht+Ci*.3,q+B*me*.3);let Ie=e.vel.x*X+e.vel.z*B,xi=Gn(-Ie*.006*a,-.06,.06)+(b?(b.yaw>0?1:-1)*.05*R:0);this.roll+=(xi-this.roll)*ri(3,t),this.cam.rotateZ(this.roll+Le*le*.05),this.fovKick+=(0-this.fovKick)*ri(4,t);let _i=this.baseFov+(e.state==="dash"?7*a:0)+this.fovKick*a;this.fov+=(_i-this.fov)*ri(6,t),Math.abs(this.cam.fov-this.fov)>.01&&(this.cam.fov=this.fov,this.cam.updateProjectionMatrix())}};var qm={Space:"jump",KeyJ:"attack",KeyK:"dash",ShiftLeft:"dash",ShiftRight:"dash",KeyU:"s1",KeyI:"s2",KeyO:"ult",Digit1:"s1",Digit2:"s2",Digit3:"ult",Tab:"target",KeyT:"target"},$m=["jump","attack","dash","guard","s1","s2","ult","target"],qu=n=>Object.fromEntries($m.map(t=>[t,n])),Sl=56,Ml=class{constructor(t,e){this.keys=new Set,this.held=qu(0),this.pressed=qu(!1),this.stickZone=i=>i<innerWidth*.45,this.onStickRest=null,this.stick={id:null,x:0,y:0,ox:0,oy:0},this.touchBtns=new Map,this.camPtr=null,this.camDX=0,this.camDY=0,this.mouseCam=null,this.padPrev=[],this.padHeldJump=!1,this.stickEl=t,this.knobEl=e,this.onDevice=null,this.enabled=!0,this.bind()}press(t){this.enabled&&(this.pressed[t]=!0)}bind(){addEventListener("keydown",e=>{e.target.closest&&e.target.closest(".ui")||(["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Tab"].includes(e.code)&&e.preventDefault(),this.onDevice?.("keys"),!e.repeat&&qm[e.code]&&this.press(qm[e.code]),this.keys.add(e.code))}),addEventListener("keyup",e=>this.keys.delete(e.code)),addEventListener("blur",()=>{this.keys.clear(),this.releaseAll()});let t={passive:!1};document.addEventListener("pointerdown",e=>this.down(e),t),document.addEventListener("pointermove",e=>this.moveP(e),t),document.addEventListener("pointerup",e=>this.up(e),t),document.addEventListener("pointercancel",e=>this.up(e),t),document.addEventListener("contextmenu",e=>{e.target.closest(".ui")||e.preventDefault()}),document.addEventListener("touchstart",e=>{e.target.closest(".ui")||e.preventDefault()},t),document.addEventListener("touchmove",e=>{e.target.closest(".ui")||e.preventDefault()},t),document.addEventListener("gesturestart",e=>e.preventDefault(),t)}down(t){if(t.target.closest(".ui"))return;if(t.pointerType==="mouse"){t.button===0&&this.press("attack"),t.button===2&&(this.mouseCam={x:t.clientX,y:t.clientY}),this.onDevice?.("keys");return}this.onDevice?.("touch"),t.preventDefault();let e=t.target.closest("[data-btn]");if(e){let i=e.dataset.btn;this.touchBtns.set(t.pointerId,e),this.held[i]++,this.press(i),e.classList.add("on");return}if(this.stick.id===null&&this.stickZone(t.clientX,t.clientY)){let i=this.stick;i.id=t.pointerId,i.ox=t.clientX,i.oy=t.clientY,i.x=i.y=0,this.stickEl.style.left=`${t.clientX}px`,this.stickEl.style.top=`${t.clientY}px`,this.stickEl.classList.add("live"),this.knobEl.style.transform="translate(-50%,-50%)"}else this.camPtr===null&&(this.camPtr={id:t.pointerId,x:t.clientX,y:t.clientY})}moveP(t){if(t.pointerType==="mouse"){this.mouseCam&&(this.camDX+=(t.clientX-this.mouseCam.x)*.005,this.camDY+=(t.clientY-this.mouseCam.y)*.004,this.mouseCam={x:t.clientX,y:t.clientY});return}let e=this.stick;if(t.pointerId===e.id){let i=t.clientX-e.ox,s=t.clientY-e.oy,r=Math.hypot(i,s);if(r>Sl){let a=(r-Sl)/r;e.ox+=i*a,e.oy+=s*a,i=t.clientX-e.ox,s=t.clientY-e.oy,this.stickEl.style.left=`${e.ox}px`,this.stickEl.style.top=`${e.oy}px`}e.x=i/Sl,e.y=s/Sl,this.knobEl.style.transform=`translate(calc(-50% + ${i}px), calc(-50% + ${s}px))`}else this.camPtr&&t.pointerId===this.camPtr.id&&(this.camDX+=(t.clientX-this.camPtr.x)*.0065,this.camDY+=(t.clientY-this.camPtr.y)*.004,this.camPtr.x=t.clientX,this.camPtr.y=t.clientY)}up(t){if(t.pointerType==="mouse"){t.button===2&&(this.mouseCam=null);return}let e=this.touchBtns.get(t.pointerId);if(e){this.touchBtns.delete(t.pointerId);let i=e.dataset.btn;this.held[i]=Math.max(0,this.held[i]-1),this.held[i]||e.classList.remove("on")}t.pointerId===this.stick.id&&this.releaseStick(),this.camPtr&&t.pointerId===this.camPtr.id&&(this.camPtr=null)}releaseStick(){let t=this.stick;t.id=null,t.x=t.y=0,this.stickEl.classList.remove("live"),this.stickEl.style.left=this.stickEl.style.top="",this.knobEl.style.transform="translate(-50%,-50%)",this.onStickRest?.()}releaseAll(){this.releaseStick(),this.camPtr=null,this.mouseCam=null;for(let t of this.touchBtns.values())t.classList.remove("on");this.touchBtns.clear(),this.held=qu(0)}poll(t){let e=this.keys,i=(e.has("KeyD")||e.has("ArrowRight")?1:0)-(e.has("KeyA")||e.has("ArrowLeft")?1:0),s=(e.has("KeyW")||e.has("ArrowUp")?1:0)-(e.has("KeyS")||e.has("ArrowDown")?1:0),r=Math.hypot(i,s);r>1&&(i/=r,s/=r);let a=e.has("Space")||this.held.jump>0,o=e.has("KeyL")||this.held.guard>0;this.camDX+=((e.has("KeyE")?1:0)-(e.has("KeyQ")?1:0))*2.2*t;let c=this.stick;if(c.id!==null){let u=Math.hypot(c.x,c.y);if(u>.12){let d=Math.min(1,(u-.12)/.6);i=c.x/u*d,s=-c.y/u*d}}let l=navigator.getGamepads?navigator.getGamepads():[];for(let u of l){if(!u||!u.connected)continue;let d=b=>Math.abs(b)<.18?0:b,f=d(u.axes[0]||0),g=d(u.axes[1]||0),y=d(u.axes[2]||0),m=d(u.axes[3]||0),p=b=>!!(u.buttons[b]&&u.buttons[b].pressed),_=b=>p(b)&&!this.padPrev[b];(f||g||y||m||u.buttons.some(b=>b.pressed))&&this.onDevice?.("pad"),(f||g)&&(i=f,s=-g),this.camDX+=y*2.6*t,this.camDY+=m*1.3*t,_(0)&&this.press("jump"),_(2)&&this.press("attack"),_(1)&&this.press("dash"),_(3)&&this.press("s1"),_(5)&&this.press("s2"),_(7)&&this.press("ult"),_(11)&&this.press("target"),p(0)&&(a=!0),(p(4)||p(6))&&(o=!0),this.padPrev=u.buttons.map(b=>b.pressed);break}let h={mx:i,my:s,jumpHeld:a,guard:o,jump:this.pressed.jump,attack:this.pressed.attack,dash:this.pressed.dash,s1:this.pressed.s1,s2:this.pressed.s2,ult:this.pressed.ult,target:this.pressed.target,camDX:this.camDX,camDY:this.camDY};for(let u of $m)this.pressed[u]=!1;return this.camDX=this.camDY=0,this.enabled||(h.mx=h.my=0,h.jumpHeld=h.guard=!1,h.camDX=h.camDY=0),h}};var rw=new k(0,1,0),MS=new k,Tl=class{constructor(t,e){this.scene=t,this.world=e,this.mats={},this.decalMats={};let i=new hr(.07,1);this.drops=Array.from({length:80},()=>{let c=new jt(i,this.ink(1382175));return c.visible=!1,t.add(c),{m:c,v:new k,life:0,color:0}});let s=new ua(1,14);this.decals=Array.from({length:140},()=>{let c=new jt(s,this.decalMat(1382175));return c.visible=!1,c.renderOrder=1,t.add(c),c}),this.di=0;let r=new ur(.7,.8,36);this.rings=Array.from({length:8},()=>{let c=new jt(r,new Ue({color:1382175,transparent:!0,depthWrite:!1,side:yi}));return c.visible=!1,c.renderOrder=3,t.add(c),{m:c,life:0,dur:.2,s:1}}),this.ri=0;let a=new ur(.86,1,48);a.rotateX(-Math.PI/2),this.shocks=Array.from({length:4},()=>{let c=new jt(a,new Ue({color:1382175,transparent:!0,depthWrite:!1,side:yi}));return c.visible=!1,c.renderOrder=2,t.add(c),{m:c,life:0,dur:.4,r:2}}),this.si=0;let o=new hr(1,1);this.puffs=Array.from({length:14},()=>{let c=new jt(o,new Ue({color:3816774,transparent:!0,depthWrite:!1}));return c.visible=!1,c.renderOrder=4,t.add(c),{m:c,life:0,dur:1,s:1,v:new k}}),this.pi=0,this.ghostSets=new Map,this.budget=1}puff(t,e,i,s=1,r=6,a=3816774,o=1.1){for(let c=0;c<r;c++){let l=this.puffs[this.pi];this.pi=(this.pi+1)%this.puffs.length;let h=Math.random()*Math.PI*2,u=Math.random()*.6*s;l.m.position.set(t+Math.cos(h)*u,e+Math.random()*.8*s,i+Math.sin(h)*u),l.v.set(Math.cos(h)*.8,.4+Math.random()*.6,Math.sin(h)*.8),l.m.material.color.setHex(a),l.s=s*(.55+Math.random()*.4),l.life=l.dur=o*(.75+Math.random()*.5),l.m.visible=!0}}shock(t,e,i,s,r=!1){let a=this.shocks[this.si];this.si=(this.si+1)%this.shocks.length,a.m.position.set(t,e+.04,i),a.life=a.dur=r?.55:.38,a.r=s,a.m.visible=!0;for(let o=0;o<(r?18:10);o++){let c=o/(r?18:10)*Math.PI*2;this.decal(t+Math.cos(c)*s*.55,e,i+Math.sin(c)*s*.55,0,1,0,.12+Math.random()*.15,1382175)}this.splash(t,e+.2,i,0,0,1382175,r?16:8,r?1.3:.9)}ink(t){return this.mats[t]||(this.mats[t]=new Ue({color:t}))}decalMat(t){return this.decalMats[t]||(this.decalMats[t]=new Ue({color:t,transparent:!0,opacity:.85,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}))}splash(t,e,i,s,r,a,o,c=1){o=Math.max(1,Math.round(o*this.budget));for(let l=0;l<o;l++){let h=this.drops.find(d=>d.life<=0)||this.drops[Math.random()*this.drops.length|0];h.m.position.set(t,e,i),h.m.material=this.ink(a),h.color=a;let u=(3+Math.random()*7)*c;h.v.set(s*u+(Math.random()-.5)*5,1.5+Math.random()*5*c,r*u+(Math.random()-.5)*5),h.life=1.6,h.m.scale.setScalar(.6+Math.random()*1.1),h.m.visible=!0}}decal(t,e,i,s,r,a,o,c){let l=this.decals[this.di];this.di=(this.di+1)%this.decals.length,l.material=this.decalMat(c),l.position.set(t+s*.012,e+r*.012,i+a*.012),l.lookAt(MS.set(t+s,e+r,i+a)),l.rotateZ(Math.random()*6.28),l.scale.set(o*(.8+Math.random()*.5),o*(.8+Math.random()*.5),1),l.visible=!0}ring(t,e,i,s=1,r=1382175){let a=this.rings[this.ri];this.ri=(this.ri+1)%this.rings.length,a.m.position.set(t,e,i),a.m.material.color.setHex(r),a.life=a.dur=.2+.08*s,a.s=s,a.m.visible=!0}ghost(t){let e=this.ghostSets.get(t);if(!e){e={i:0,list:[]};for(let s=0;s<7;s++){let r=new Ue({color:t.mat.color,transparent:!0,opacity:0,depthWrite:!1}),a=t.meshes.map(o=>{let c=new jt(o.geometry,r);return c.matrixAutoUpdate=!1,c.visible=!1,this.scene.add(c),c});e.list.push({mat:r,meshes:a,life:0})}this.ghostSets.set(t,e)}let i=e.list[e.i];e.i=(e.i+1)%e.list.length,t.meshes.forEach((s,r)=>{i.meshes[r].matrix.copy(s.matrixWorld),i.meshes[r].matrixWorldNeedsUpdate=!0,i.meshes[r].visible=!0}),i.life=.22,i.mat.opacity=.4}update(t,e,i){let s=this.world;if(t>0){for(let r of this.drops){if(r.life<=0)continue;r.life-=t,r.v.y-=30*t;let a=r.m.position;a.addScaledVector(r.v,t);let o=s.groundAt(a.x,a.z,.01,a.y+.3),c=s.half-.02;if(a.y<=o)this.decal(a.x,o,a.z,0,1,0,.06+Math.random()*.12*r.m.scale.x,r.color),r.life=0;else if(Math.abs(a.x)>c||Math.abs(a.z)>c){let l=Math.abs(a.x)>c?-Math.sign(a.x):0,h=l?0:-Math.sign(a.z);this.decal(Math.max(-c,Math.min(c,a.x)),a.y,Math.max(-c,Math.min(c,a.z)),l,0,h,.1+Math.random()*.12,r.color),r.life=0}r.life<=0&&(r.m.visible=!1)}for(let r of this.ghostSets.values())for(let a of r.list)a.life<=0||(a.life-=t,a.mat.opacity=Math.max(0,a.life/.22)*.4,a.life<=0&&a.meshes.forEach(o=>o.visible=!1))}for(let r of this.shocks){if(r.life<=0)continue;r.life-=e;let a=1-Math.max(0,r.life)/r.dur;r.m.scale.setScalar(.2+r.r*Math.sqrt(a)),r.m.material.opacity=(1-a)*.85,r.life<=0&&(r.m.visible=!1)}for(let r of this.puffs){if(r.life<=0)continue;r.life-=e;let a=1-Math.max(0,r.life)/r.dur;r.m.position.addScaledVector(r.v,e),r.m.scale.setScalar(r.s*(.4+.9*Math.sqrt(a))),r.m.material.opacity=(1-a)*.55,r.life<=0&&(r.m.visible=!1)}for(let r of this.rings){if(r.life<=0)continue;r.life-=e;let a=1-Math.max(0,r.life)/r.dur;r.m.quaternion.copy(i.quaternion),r.m.scale.setScalar(r.s*(.3+1.05*Math.sqrt(a))),r.m.material.opacity=(1-a)*.75,r.life<=0&&(r.m.visible=!1)}}clearMarks(){for(let t of this.decals)t.visible=!1}},El=class{constructor(){this.ctx=null,this.on=!0}unlock(){try{if(!this.ctx){let t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.ctx=new t,this.out=this.ctx.createGain(),this.out.gain.value=.7,this.out.connect(this.ctx.destination);let e=this.ctx.sampleRate;this.noise=this.ctx.createBuffer(1,e,this.ctx.sampleRate);let i=this.noise.getChannelData(0);for(let s=0;s<e;s++)i[s]=Math.random()*2-1}this.ctx.state==="suspended"&&this.ctx.resume()}catch{this.ctx=null}}tone(t,e,i,s,r="sine",a=0){let o=this.ctx,c=o.currentTime+a,l=o.createOscillator(),h=o.createGain();l.type=r,l.frequency.setValueAtTime(t,c),l.frequency.exponentialRampToValueAtTime(Math.max(20,e),c+i),h.gain.setValueAtTime(s,c),h.gain.exponentialRampToValueAtTime(.001,c+i),l.connect(h).connect(this.out),l.start(c),l.stop(c+i+.02)}hiss(t,e,i,s,r=1,a="bandpass"){let o=this.ctx,c=o.currentTime,l=o.createBufferSource(),h=o.createBiquadFilter(),u=o.createGain();l.buffer=this.noise,h.type=a,h.Q.value=r,h.frequency.setValueAtTime(t,c),h.frequency.exponentialRampToValueAtTime(e,c+i),u.gain.setValueAtTime(1e-4,c),u.gain.exponentialRampToValueAtTime(s,c+Math.min(.02,i*.3)),u.gain.exponentialRampToValueAtTime(.001,c+i),l.connect(h).connect(u).connect(this.out),l.start(c,Math.random()*.5),l.stop(c+i+.02)}play(t,e=1){if(!this.on||!this.ctx||this.ctx.state!=="running")return;let i=.92+Math.random()*.16;switch(t){case"hit":this.tone(170*i,50,.14+.1*e,.35+.35*e),this.hiss(2600*i,1200,.06,.25+.2*e,.9),e>.8&&this.tone(95,32,.3,.45);break;case"swing":this.hiss(700*i,2300,.12,.05*e+.02,1.4);break;case"dash":this.hiss(500*i,3200,.18,.1,1.2);break;case"jump":this.tone(240*i,380,.08,.05,"triangle");break;case"jump2":this.tone(380*i,640,.1,.05,"triangle"),this.hiss(900,2600,.14,.05,1.2);break;case"land":this.tone(110*i,45,.1,.04+.12*e);break;case"splat":this.tone(120,30,.35,.65),this.hiss(900,200,.25,.35,.7,"lowpass");break;case"bounce":this.tone(150*i,40,.25,.5),this.hiss(600,150,.18,.25,.7,"lowpass");break;case"thud":this.tone(90*i,35,.2,.25*e+.05);break;case"break":this.hiss(5200,1400,.2,.22,1.6),this.tone(620*i,1240,.16,.08,"triangle"),this.tone(160,60,.18,.25);break;case"block":this.hiss(3200,1800,.05,.2,2),this.tone(420*i,300,.07,.1,"square");break;case"parry":this.tone(880,1320,.18,.16,"triangle"),this.tone(1320,1760,.3,.09,"sine",.05),this.hiss(4200,2e3,.08,.2,1.5);break;case"dodge":this.hiss(1200,4200,.25,.12,1.5),this.tone(600,900,.2,.04);break;case"chase":this.hiss(400,5200,.24,.16,1.2),this.tone(220,660,.2,.06,"triangle");break;case"climb":this.tone(300*i,430,.06,.05,"triangle");break;case"ko":this.tone(140,30,.9,.7),this.hiss(800,100,.6,.4,.7,"lowpass");break;case"ult":this.tone(220,880,.35,.12,"sawtooth"),this.tone(440,1320,.45,.08,"triangle",.08),this.hiss(300,6e3,.5,.12,.8);break;case"shock":this.tone(90*i,28,.45,.6),this.hiss(1200,120,.4,.35,.7,"lowpass");break;case"blink":this.hiss(6e3,800,.18,.12,2),this.tone(900,300,.15,.05,"triangle");break;case"grab":this.tone(200*i,140,.1,.25,"square");break;case"kunai":this.hiss(2500*i,6e3,.1,.08,3);break}}},Ns=class{constructor(t,e=1382175,i=14){this.n=i,this.pts=[],this.life=.18,this.p=new Float32Array(i*6),this.c=new Float32Array(i*8);let s=new we;s.setAttribute("position",new Ii(this.p,3)),s.setAttribute("color",new Ii(this.c,4));let r=[];for(let a=0;a<i-1;a++){let o=a*2;r.push(o,o+1,o+2,o+1,o+3,o+2)}s.setIndex(r),s.setDrawRange(0,0),this.geo=s,this.mesh=new jt(s,new Ue({vertexColors:!0,transparent:!0,side:yi,depthWrite:!1})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=4,t.add(this.mesh),this.col=new Gt(e)}push(t,e){let i=this.pts[0];if(i&&i.t.distanceToSquared(e)<4e-4)return;let s=this.pts.length>=this.n?this.pts.pop():{b:new k,t:new k,age:0};s.b.copy(t),s.t.copy(e),s.age=0,this.pts.unshift(s)}cut(){this.cutting=!0}update(t){let e=this.pts;for(let s of e)s.age+=t;for(;e.length&&e[e.length-1].age>this.life;)e.pop();let i=e.length;for(let s=0;s<i;s++){let r=e[s],a=Math.max(0,1-r.age/this.life)*(1-s/this.n)*.95;this.p.set([r.b.x,r.b.y,r.b.z,r.t.x,r.t.y,r.t.z],s*6),this.c.set([this.col.r,this.col.g,this.col.b,a*.45,this.col.r,this.col.g,this.col.b,a],s*8)}this.geo.attributes.position.needsUpdate=!0,this.geo.attributes.color.needsUpdate=!0,this.geo.setDrawRange(0,i>=2?(i-1)*6:0)}};var ls={easy:{skill:.12,think:.42,react:.34,guardIdle:.1,block:.2,parry:0,dodge:.05,combo:.45,chase:0,tech:.15,aggro:.45,rest:[.8,1.6],escape:.08},normal:{skill:.3,think:.26,react:.22,guardIdle:.22,block:.42,parry:.1,dodge:.15,combo:.75,chase:.4,tech:.4,aggro:.7,rest:[.4,1],escape:.25},hard:{skill:.55,think:.15,react:.15,guardIdle:.3,block:.5,parry:.3,dodge:.3,combo:.95,chase:.85,tech:.75,aggro:.9,rest:[.15,.55],escape:.5}},TS={hitstun:1,blockstun:1,launched:1,down:1,getup:1,grabbed:1},Jm=["s1","s2","ult"],wr=class{constructor(t,e,i="duel"){this.me=t,this.foe=e,this.kind=i,this.token=!0,this.D=ls.normal,this.reset()}reset(){this.t=0,this.plan="approach",this.planT=.6,this.side=1,this.guardUntil=0,this.seen=null,this.reaction=null,this.reactAt=0,this.repress=!1,this.decided=null,this.cont=!1,this.doChase=!1,this.chasing=!1,this.restT=.8,this.prevState="move",this.stuckT=0,this.kickNext=!1,this.techRolled=!1,this.techGo=!1,this.inHurt=!1,this.breakGo=!1,this.breakAt=0,this.pend=null,this.pendAt=0}act(t,e){let i=this.D.windup||0;if(i<=0){t[e]=!0,e==="dashKick"&&(t.dash=!0,t.dashKick=!1,this.kickNext=!0);return}this.pend=e,this.pendAt=this.t+i,this.me.tellT=i+.05}update(t){let e=this.me,i=this.foe,s=this.D,r={mx:0,mz:0,jumpHeld:!0,guard:!1,jump:!1,attack:!1,dash:!1,s1:!1,s2:!1,ult:!1};if(this.t+=t,this.planT-=t,this.restT-=t,e.ko||i.ko)return this.pend=null,r;if(TS[e.state]){if(this.pend=null,e.tellT=0,this.inHurt||(this.inHurt=!0,this.breakGo=Math.random()<(s.escape||0),this.breakAt=this.t+.12+Math.random()*.3),this.breakGo&&this.t>=this.breakAt){let g=e.skillReady(0)?0:e.skillReady(1)?1:e.skillReady(2)&&Math.random()<.5?2:-1;if(g>=0)return r[Jm[g]]=!0,this.breakGo=!1,r}}else this.inHurt=!1;if(this.pend)if(e.state!=="move"&&e.state!=="guard")this.pend=null,e.tellT=0;else if(this.t>=this.pendAt){let g=this.pend;this.pend=null,g==="dashKick"?(r.dash=!0,this.kickNext=!0):r[g]=!0;let y=i.pos.x-e.pos.x,m=i.pos.z-e.pos.z,p=Math.hypot(y,m)||1;return r.mx=y/p*.3,r.mz=m/p*.3,r}else{let g=i.pos.x-e.pos.x,y=i.pos.z-e.pos.z,m=Math.hypot(g,y)||1;return r.mx=g/m*.05,r.mz=y/m*.05,r}if(i.hidden>0&&e.state!=="launched"){if(this.lost||(this.lost=!0,this.seenAt={x:i.pos.x,z:i.pos.z},this.reaction=null,this.guardUntil=0),e.state==="move"||e.state==="guard"){let g=this.seenAt.x+Math.cos(this.t*1.7)*3,y=this.seenAt.z+Math.sin(this.t*1.3)*3,m=g-e.pos.x,p=y-e.pos.z,_=Math.hypot(m,p)||1;_>.6&&(r.mx=m/_*.5,r.mz=p/_*.5)}return r}this.lost=!1;let a=i.pos.x-e.pos.x,o=i.pos.z-e.pos.z,c=Math.hypot(a,o)||.001,l=i.pos.y-e.pos.y,h=a/c,u=o/c,d=(g=1)=>{r.mx=h*g,r.mz=u*g};if(this.prevState==="attack"&&e.state!=="attack"&&e.state!=="chase"){let[g,y]=s.rest;this.restT=g+Math.random()*(y-g),this.planT=0}if(this.prevState=e.state,e.state==="launched")return!this.techRolled&&e.st>.35&&e.lastHitT>.3&&(this.techRolled=!0,this.techGo=Math.random()<s.tech),this.techGo&&(r.jump=!0),r;this.techRolled=!1,this.techGo=!1;let f=i.state==="attack"?i.atk:i.state==="skill"?i.skill:null;if(f&&f!==this.seen&&c<3.6){this.seen=f;let g=Math.random();this.reaction=g<s.parry?"parry":g<s.parry+s.block?"block":g<s.parry+s.block+s.dodge?"dodge":null,this.reactAt=this.t+s.react*(.75+Math.random()*.5)}if(this.reaction&&this.t>=this.reactAt&&(e.state==="move"||e.state==="guard")&&(this.reaction==="dodge"?(r.dash=!0,r.mx=-u*this.side,r.mz=h*this.side):(this.reaction==="parry"&&(this.repress=!0),this.guardUntil=this.t+.5),this.reaction=null),this.t<this.guardUntil&&(r.guard=!0),this.repress&&(r.guard=!1,this.repress=!1),e.state==="dash"&&this.kickNext)return r.attack=!0,this.kickNext=!1,r;if(e.state==="attack"&&e.atk){let g=e.atk;return g.hit&&this.decided!==g&&(this.decided=g,this.cont=Math.random()<s.combo,this.doChase=e.chaseT>0&&Math.random()<s.chase),g.hit&&(this.doChase&&e.canChase(i)?(r.dash=!0,this.doChase=!1,this.chasing=!0):this.cont&&g.ph>=1&&(r.attack=!0)),r}if(e.state==="chase")return Math.hypot(c,l)<2.6&&(r.attack=!0),r;if(e.state==="skill")return d(1),r;if(!e.grounded&&this.chasing&&i.state==="launched"&&Math.hypot(c,l)<3)return d(.6),r.attack=Math.random()<s.combo,r;if(e.grounded&&(this.chasing=!1),e.state!=="move"&&e.state!=="guard")return r;if(this.kind==="ranged")return c<3&&e.grounded&&e.dashCd<=0&&Math.random()<t*4?(r.dash=!0,r.mx=-h,r.mz=-u):c<9-2.5?(r.mx=-h*.9,r.mz=-u*.9):c>12?d(.9):(r.mx=-u*this.side*.7,r.mz=h*this.side*.7,Math.random()<t*.5&&(this.side=-this.side)),this.token&&e.cd[0]<=0&&c>3.5&&c<16&&Math.abs(l)<4&&Math.random()<t*(s.fire||2.5)&&this.act(r,"s1"),this.unstick(t,r,e),r;if(!this.token&&this.restT<=0)return c<3.4?(r.mx=-h*.7,r.mz=-u*.7):c>6.5?d(.8):(r.mx=-u*this.side*.6+h*.1,r.mz=h*this.side*.6+u*.1,Math.random()<t*.4&&(this.side=-this.side)),this.t<this.guardUntil&&(r.guard=!0),this.unstick(t,r,e),r;if(this.planT<=0){if(this.planT=s.think*(.8+Math.random()*.8),this.restT<=0&&i.state!=="down"&&i.state!=="getup")for(let y=2;y>=0;y--){let m=e.abil&&e.abil[y];if(!m)continue;if((y===2?e.ult>=100:e.cd[y]<=0)&&m.aiWhen(e,i,c,l)&&Math.random()<s.skill*(y===2?1.6:1))return this.act(r,Jm[y]),d(.3),r}let g=Math.random();i.state==="down"||i.state==="getup"?this.plan=g<.5?"approach":"strafe":this.restT>0?this.plan=g<.55?"strafe":g<.85?"backoff":"guard":c>7?this.plan=g<.3*s.aggro&&c<11?"dashIn":"approach":c>2.3?this.plan=g<s.aggro*.65?"approach":g<s.aggro*.65+.15?"dashKick":"strafe":this.plan=g<s.aggro?"attack":g<s.aggro+s.guardIdle?"guard":"backoff",Math.random()<.3&&(this.side=-this.side)}switch(this.plan){case"approach":d(1);break;case"dashIn":d(1),c>5&&(r.dash=!0),this.plan="approach";break;case"dashKick":d(1),c<6.5&&c>2.4&&Math.abs(l)<1&&this.act(r,"dashKick"),this.plan="approach";break;case"strafe":r.mx=-u*this.side*.75+h*.2,r.mz=h*this.side*.75+u*.2;break;case"backoff":r.mx=-h*.8,r.mz=-u*.8;break;case"guard":r.guard=!0;break;case"attack":c<2.2&&Math.abs(l)<1.5?(this.act(r,"attack"),this.plan="wait"):d(1);break;default:break}return e.grounded&&l>1.2&&c<6&&(this.plan==="approach"||this.plan==="attack")&&(d(1),r.jump=!0),!e.grounded&&l>.6&&e.vel.y<2&&e.airJumps>0&&c<6&&(d(1),r.jump=!0),!e.grounded&&Math.hypot(c,l)<2.2&&Math.random()<s.aggro*.5&&(r.attack=!0),e.grounded&&i.grounded===!1&&l>.8&&l<3&&c<2.5&&Math.random()<s.aggro*t*3&&(r.jump=!0),this.unstick(t,r,e),r.guard&&!r.dash&&!r.attack&&!r.jump&&(r.mx*=.5,r.mz*=.5),r}unstick(t,e,i){let s=Math.hypot(e.mx,e.mz)>.5;i.grounded&&s&&Math.hypot(i.vel.x,i.vel.z)<1?this.stuckT+=t:this.stuckT=0,this.stuckT>.3&&(e.jump=!0,this.stuckT=0)}};var $u=[{id:"bAtk",size:94,font:18},{id:"bJump",size:70,font:15},{id:"bDash",size:70,font:15},{id:"bGuard",size:64,font:14},{id:"bS1",size:58,font:12},{id:"bS2",size:58,font:12},{id:"bUlt",size:64,font:12},{id:"bTgt",size:50,font:11}],ES={bAtk:"Hit",bJump:"Jump",bDash:"Dash",bGuard:"Guard",bS1:"Skill 1",bS2:"Skill 2",bUlt:"Ultimate",bTgt:"Target (waves)",stick:"Joystick"},wS={land:{bJump:[110,180],bGuard:[110,135],bDash:[110,90],bS1:[195,170],bS2:[195,132],bUlt:[195,95]},port:{bJump:[110,180],bGuard:[110,135],bDash:[110,90],bS1:[190,150],bS2:[190,120],bUlt:[190,92]}},Zm="sf-layout",wl=(n,t,e)=>n<t?t:n>e?e:n,rn=n=>document.getElementById(n),Rl=class{constructor(){this.saved={};try{this.saved=JSON.parse(localStorage.getItem(Zm)||"{}")||{}}catch{this.saved={}}this.editing=!1,this.sel=null,this.drag=null,this.onDone=null,addEventListener("resize",()=>this.apply()),this.bindEditor(),this.apply()}orient(){return innerWidth>=innerHeight?"land":"port"}defaults(){let t=this.orient(),e=innerHeight,i=t==="land"?wl((e-70)/290,.72,1):1,s=t==="land"?wl(e/390,.82,1):1,r=69*s,a=73*s,o={bAtk:{x:r,y:a,s:94*s}};for(let c of $u){if(c.id==="bAtk"||c.id==="bTgt")continue;let[l,h]=wS[t][c.id],u=h*Math.PI/180;o[c.id]={x:r-l*i*Math.cos(u),y:a+l*i*Math.sin(u),s:c.size*s}}return o.stick={x:86,y:92,s:116},o.bTgt={x:104,y:e-32,s:50},o}current(){return{...this.defaults(),...this.saved[this.orient()]||{}}}apply(){let t=this.L=this.current();for(let e of $u){let i=rn(e.id),s=t[e.id];!i||!s||(i.style.width=i.style.height=`${s.s}px`,i.style.right=`calc(${(s.x-s.s/2).toFixed(1)}px + env(safe-area-inset-right))`,i.style.bottom=`calc(${(s.y-s.s/2).toFixed(1)}px + env(safe-area-inset-bottom))`,i.style.fontSize=`${Math.round(e.font*Math.min(1.3,s.s/e.size))}px`)}this.restStick()}restStick(){let t=this.L.stick,e=rn("stick"),i=rn("knob");!e||e.classList.contains("live")||(e.style.left=`calc(${t.x.toFixed(1)}px + env(safe-area-inset-left))`,e.style.top=`calc(100% - ${t.y.toFixed(1)}px - env(safe-area-inset-bottom))`,e.style.width=e.style.height=`${t.s}px`,i.style.width=i.style.height=`${Math.round(t.s*.47)}px`)}inStickZone(t,e){let i=this.L.stick,s=i.x,r=innerHeight-i.y;return Math.hypot(t-s,e-r)<i.s*1.3?!0:s<innerWidth/2&&t<innerWidth*.45}save(){try{localStorage.setItem(Zm,JSON.stringify(this.saved))}catch{}}set(t,e){let i=this.orient();this.saved[i]=this.saved[i]||{},this.saved[i][t]=e,this.apply()}enter(){this.editing=!0,document.body.classList.add("editing"),rn("editBar").hidden=!1,this.select("bAtk")}exit(){this.editing=!1,this.drag=null,document.body.classList.remove("editing"),rn("editBar").hidden=!0;for(let t of document.querySelectorAll(".lsel"))t.classList.remove("lsel");this.save(),this.onDone?.()}baseSize(t){return t==="stick"?116:$u.find(e=>e.id===t).size}select(t){this.sel=t;for(let i of document.querySelectorAll(".lsel"))i.classList.remove("lsel");rn(t).classList.add("lsel"),rn("editName").textContent=ES[t];let e=this.defaults()[t];rn("editSize").value=String(Math.round(this.L[t].s/e.s*100))}bindEditor(){let t={capture:!0,passive:!1};document.addEventListener("pointerdown",i=>{if(!this.editing||i.target.closest("#editBar"))return;i.preventDefault(),i.stopPropagation();let s=i.target.closest("[data-btn], #stick");if(!s)return;this.select(s.id);let r=this.L[s.id];this.drag={id:s.id,pid:i.pointerId,sx:i.clientX,sy:i.clientY,x0:r.x,y0:r.y}},t),document.addEventListener("pointermove",i=>{if(!this.editing)return;i.target.closest("#editBar")||i.stopPropagation();let s=this.drag;if(!s||i.pointerId!==s.pid)return;i.preventDefault();let r=this.L[s.id],a=r.s/2,o=i.clientX-s.sx,c=i.clientY-s.sy,l=s.id==="stick"?s.x0+o:s.x0-o;this.set(s.id,{x:wl(l,a,innerWidth-a),y:wl(s.y0-c,a,innerHeight-a),s:r.s})},t);let e=i=>{this.editing&&(i.target.closest("#editBar")||i.stopPropagation(),this.drag&&i.pointerId===this.drag.pid&&(this.drag=null))};document.addEventListener("pointerup",e,t),document.addEventListener("pointercancel",e,t),rn("editSize").addEventListener("input",i=>{if(!this.sel)return;let s=this.defaults()[this.sel],r=this.L[this.sel];this.set(this.sel,{x:r.x,y:r.y,s:s.s*(+i.target.value/100)})}),rn("editReset").addEventListener("click",()=>{delete this.saved[this.orient()],this.apply(),this.sel&&this.select(this.sel)}),rn("editDone").addEventListener("click",()=>this.exit())}};var Ju=class{constructor(){this.encoder=new TextEncoder,this._pieces=[],this._parts=[]}append_buffer(t){this.flush(),this._parts.push(t)}append(t){this._pieces.push(t)}flush(){if(this._pieces.length>0){let t=new Uint8Array(this._pieces);this._parts.push(t),this._pieces=[]}}toArrayBuffer(){let t=[];for(let e of this._parts)t.push(e);return RS(t).buffer}};function RS(n){let t=0;for(let s of n)t+=s.byteLength;let e=new Uint8Array(t),i=0;for(let s of n){let r=new Uint8Array(s.buffer,s.byteOffset,s.byteLength);e.set(r,i),i+=s.byteLength}return e}function ju(n){return new Zu(n).unpack()}function Qu(n){let t=new Ku,e=t.pack(n);return e instanceof Promise?e.then(()=>t.getBuffer()):t.getBuffer()}var Zu=class{constructor(t){this.index=0,this.dataBuffer=t,this.dataView=new Uint8Array(this.dataBuffer),this.length=this.dataBuffer.byteLength}unpack(){let t=this.unpack_uint8();if(t<128)return t;if((t^224)<32)return(t^224)-32;let e;if((e=t^160)<=15)return this.unpack_raw(e);if((e=t^176)<=15)return this.unpack_string(e);if((e=t^144)<=15)return this.unpack_array(e);if((e=t^128)<=15)return this.unpack_map(e);switch(t){case 192:return null;case 193:return;case 194:return!1;case 195:return!0;case 202:return this.unpack_float();case 203:return this.unpack_double();case 204:return this.unpack_uint8();case 205:return this.unpack_uint16();case 206:return this.unpack_uint32();case 207:return this.unpack_uint64();case 208:return this.unpack_int8();case 209:return this.unpack_int16();case 210:return this.unpack_int32();case 211:return this.unpack_int64();case 212:return;case 213:return;case 214:return;case 215:return;case 216:return e=this.unpack_uint16(),this.unpack_string(e);case 217:return e=this.unpack_uint32(),this.unpack_string(e);case 218:return e=this.unpack_uint16(),this.unpack_raw(e);case 219:return e=this.unpack_uint32(),this.unpack_raw(e);case 220:return e=this.unpack_uint16(),this.unpack_array(e);case 221:return e=this.unpack_uint32(),this.unpack_array(e);case 222:return e=this.unpack_uint16(),this.unpack_map(e);case 223:return e=this.unpack_uint32(),this.unpack_map(e)}}unpack_uint8(){let t=this.dataView[this.index]&255;return this.index++,t}unpack_uint16(){let t=this.read(2),e=(t[0]&255)*256+(t[1]&255);return this.index+=2,e}unpack_uint32(){let t=this.read(4),e=((t[0]*256+t[1])*256+t[2])*256+t[3];return this.index+=4,e}unpack_uint64(){let t=this.read(8),e=((((((t[0]*256+t[1])*256+t[2])*256+t[3])*256+t[4])*256+t[5])*256+t[6])*256+t[7];return this.index+=8,e}unpack_int8(){let t=this.unpack_uint8();return t<128?t:t-256}unpack_int16(){let t=this.unpack_uint16();return t<32768?t:t-65536}unpack_int32(){let t=this.unpack_uint32();return t<2**31?t:t-2**32}unpack_int64(){let t=this.unpack_uint64();return t<2**63?t:t-2**64}unpack_raw(t){if(this.length<this.index+t)throw new Error(`BinaryPackFailure: index is out of range ${this.index} ${t} ${this.length}`);let e=this.dataBuffer.slice(this.index,this.index+t);return this.index+=t,e}unpack_string(t){let e=this.read(t),i=0,s="",r,a;for(;i<t;)r=e[i],r<160?(a=r,i++):(r^192)<32?(a=(r&31)<<6|e[i+1]&63,i+=2):(r^224)<16?(a=(r&15)<<12|(e[i+1]&63)<<6|e[i+2]&63,i+=3):(a=(r&7)<<18|(e[i+1]&63)<<12|(e[i+2]&63)<<6|e[i+3]&63,i+=4),s+=String.fromCodePoint(a);return this.index+=t,s}unpack_array(t){let e=new Array(t);for(let i=0;i<t;i++)e[i]=this.unpack();return e}unpack_map(t){let e={};for(let i=0;i<t;i++){let s=this.unpack();e[s]=this.unpack()}return e}unpack_float(){let t=this.unpack_uint32(),e=t>>31,i=(t>>23&255)-127,s=t&8388607|8388608;return(e===0?1:-1)*s*2**(i-23)}unpack_double(){let t=this.unpack_uint32(),e=this.unpack_uint32(),i=t>>31,s=(t>>20&2047)-1023,a=(t&1048575|1048576)*2**(s-20)+e*2**(s-52);return(i===0?1:-1)*a}read(t){let e=this.index;if(e+t<=this.length)return this.dataView.subarray(e,e+t);throw new Error("BinaryPackFailure: read index out of range")}},Ku=class{getBuffer(){return this._bufferBuilder.toArrayBuffer()}pack(t){if(typeof t=="string")this.pack_string(t);else if(typeof t=="number")Math.floor(t)===t?this.pack_integer(t):this.pack_double(t);else if(typeof t=="boolean")t===!0?this._bufferBuilder.append(195):t===!1&&this._bufferBuilder.append(194);else if(t===void 0)this._bufferBuilder.append(192);else if(typeof t=="object")if(t===null)this._bufferBuilder.append(192);else{let e=t.constructor;if(t instanceof Array){let i=this.pack_array(t);if(i instanceof Promise)return i.then(()=>this._bufferBuilder.flush())}else if(t instanceof ArrayBuffer)this.pack_bin(new Uint8Array(t));else if("BYTES_PER_ELEMENT"in t){let i=t;this.pack_bin(new Uint8Array(i.buffer,i.byteOffset,i.byteLength))}else if(t instanceof Date)this.pack_string(t.toString());else{if(t instanceof Blob)return t.arrayBuffer().then(i=>{this.pack_bin(new Uint8Array(i)),this._bufferBuilder.flush()});if(e==Object||e.toString().startsWith("class")){let i=this.pack_object(t);if(i instanceof Promise)return i.then(()=>this._bufferBuilder.flush())}else throw new Error(`Type "${e.toString()}" not yet supported`)}}else throw new Error(`Type "${typeof t}" not yet supported`);this._bufferBuilder.flush()}pack_bin(t){let e=t.length;if(e<=15)this.pack_uint8(160+e);else if(e<=65535)this._bufferBuilder.append(218),this.pack_uint16(e);else if(e<=4294967295)this._bufferBuilder.append(219),this.pack_uint32(e);else throw new Error("Invalid length");this._bufferBuilder.append_buffer(t)}pack_string(t){let e=this._textEncoder.encode(t),i=e.length;if(i<=15)this.pack_uint8(176+i);else if(i<=65535)this._bufferBuilder.append(216),this.pack_uint16(i);else if(i<=4294967295)this._bufferBuilder.append(217),this.pack_uint32(i);else throw new Error("Invalid length");this._bufferBuilder.append_buffer(e)}pack_array(t){let e=t.length;if(e<=15)this.pack_uint8(144+e);else if(e<=65535)this._bufferBuilder.append(220),this.pack_uint16(e);else if(e<=4294967295)this._bufferBuilder.append(221),this.pack_uint32(e);else throw new Error("Invalid length");let i=s=>{if(s<e){let r=this.pack(t[s]);return r instanceof Promise?r.then(()=>i(s+1)):i(s+1)}};return i(0)}pack_integer(t){if(t>=-32&&t<=127)this._bufferBuilder.append(t&255);else if(t>=0&&t<=255)this._bufferBuilder.append(204),this.pack_uint8(t);else if(t>=-128&&t<=127)this._bufferBuilder.append(208),this.pack_int8(t);else if(t>=0&&t<=65535)this._bufferBuilder.append(205),this.pack_uint16(t);else if(t>=-32768&&t<=32767)this._bufferBuilder.append(209),this.pack_int16(t);else if(t>=0&&t<=4294967295)this._bufferBuilder.append(206),this.pack_uint32(t);else if(t>=-2147483648&&t<=2147483647)this._bufferBuilder.append(210),this.pack_int32(t);else if(t>=-9223372036854776e3&&t<=9223372036854776e3)this._bufferBuilder.append(211),this.pack_int64(t);else if(t>=0&&t<=18446744073709552e3)this._bufferBuilder.append(207),this.pack_uint64(t);else throw new Error("Invalid integer")}pack_double(t){let e=0;t<0&&(e=1,t=-t);let i=Math.floor(Math.log(t)/Math.LN2),s=t/2**i-1,r=Math.floor(s*2**52),a=2**32,o=e<<31|i+1023<<20|r/a&1048575,c=r%a;this._bufferBuilder.append(203),this.pack_int32(o),this.pack_int32(c)}pack_object(t){let e=Object.keys(t),i=e.length;if(i<=15)this.pack_uint8(128+i);else if(i<=65535)this._bufferBuilder.append(222),this.pack_uint16(i);else if(i<=4294967295)this._bufferBuilder.append(223),this.pack_uint32(i);else throw new Error("Invalid length");let s=r=>{if(r<e.length){let a=e[r];if(t.hasOwnProperty(a)){this.pack(a);let o=this.pack(t[a]);if(o instanceof Promise)return o.then(()=>s(r+1))}return s(r+1)}};return s(0)}pack_uint8(t){this._bufferBuilder.append(t)}pack_uint16(t){this._bufferBuilder.append(t>>8),this._bufferBuilder.append(t&255)}pack_uint32(t){let e=t&4294967295;this._bufferBuilder.append((e&4278190080)>>>24),this._bufferBuilder.append((e&16711680)>>>16),this._bufferBuilder.append((e&65280)>>>8),this._bufferBuilder.append(e&255)}pack_uint64(t){let e=t/4294967296,i=t%2**32;this._bufferBuilder.append((e&4278190080)>>>24),this._bufferBuilder.append((e&16711680)>>>16),this._bufferBuilder.append((e&65280)>>>8),this._bufferBuilder.append(e&255),this._bufferBuilder.append((i&4278190080)>>>24),this._bufferBuilder.append((i&16711680)>>>16),this._bufferBuilder.append((i&65280)>>>8),this._bufferBuilder.append(i&255)}pack_int8(t){this._bufferBuilder.append(t&255)}pack_int16(t){this._bufferBuilder.append((t&65280)>>8),this._bufferBuilder.append(t&255)}pack_int32(t){this._bufferBuilder.append(t>>>24&255),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255)}pack_int64(t){let e=Math.floor(t/4294967296),i=t%2**32;this._bufferBuilder.append((e&4278190080)>>>24),this._bufferBuilder.append((e&16711680)>>>16),this._bufferBuilder.append((e&65280)>>>8),this._bufferBuilder.append(e&255),this._bufferBuilder.append((i&4278190080)>>>24),this._bufferBuilder.append((i&16711680)>>>16),this._bufferBuilder.append((i&65280)>>>8),this._bufferBuilder.append(i&255)}constructor(){this._bufferBuilder=new Ju,this._textEncoder=new TextEncoder}};var jm=!0,Qm=!0;function Rr(n,t,e){let i=n.match(t);return i&&i.length>=e&&parseFloat(i[e],10)}function Tn(n,t,e){if(!n.RTCPeerConnection)return;if(!Object.getOwnPropertyDescriptor(EventTarget.prototype,"addEventListener").writable){za("Unable to polyfill events");return}let s=n.RTCPeerConnection.prototype,r=s.addEventListener;s.addEventListener=function(o,c){if(o!==t)return r.apply(this,arguments);let l=h=>{let u=e(h);u&&(c.handleEvent?c.handleEvent(u):c(u))};return this._eventMap=this._eventMap||{},this._eventMap[t]||(this._eventMap[t]=new Map),this._eventMap[t].set(c,l),r.apply(this,[o,l])};let a=s.removeEventListener;s.removeEventListener=function(o,c){if(o!==t||!this._eventMap||!this._eventMap[t])return a.apply(this,arguments);if(!this._eventMap[t].has(c))return a.apply(this,arguments);let l=this._eventMap[t].get(c);return this._eventMap[t].delete(c),this._eventMap[t].size===0&&delete this._eventMap[t],Object.keys(this._eventMap).length===0&&delete this._eventMap,a.apply(this,[o,l])},Object.defineProperty(s,"on"+t,{get(){return this["_on"+t]},set(o){this["_on"+t]&&(this.removeEventListener(t,this["_on"+t]),delete this["_on"+t]),o&&this.addEventListener(t,this["_on"+t]=o)},enumerable:!0,configurable:!0})}function t0(n){return typeof n!="boolean"?new Error("Argument type: "+typeof n+". Please use a boolean."):(jm=n,n?"adapter.js logging disabled":"adapter.js logging enabled")}function e0(n){return typeof n!="boolean"?new Error("Argument type: "+typeof n+". Please use a boolean."):(Qm=!n,"adapter.js deprecation warnings "+(n?"disabled":"enabled"))}function za(){if(typeof window=="object"){if(jm)return;typeof console<"u"&&typeof console.log=="function"&&console.log.apply(console,arguments)}}function Ar(n,t){Qm&&console.warn(n+" is deprecated, please use "+t+" instead.")}function i0(n){let t={browser:null,version:null};if(typeof n>"u"||!n.navigator||!n.navigator.userAgent)return t.browser="Not a browser.",t;let{navigator:e}=n;if(e.userAgentData&&e.userAgentData.brands){let i=e.userAgentData.brands.find(s=>s.brand==="Chromium");if(i){let s=parseInt(i.version,10);if(s>=90)return{browser:"chrome",version:s}}}if(e.mozGetUserMedia)t.browser="firefox",t.version=parseInt(Rr(e.userAgent,/Firefox\/(\d+)\./,1));else if(e.webkitGetUserMedia||n.isSecureContext===!1&&n.webkitRTCPeerConnection)t.browser="chrome",t.version=parseInt(Rr(e.userAgent,/Chrom(e|ium)\/(\d+)\./,2))||null;else if(n.RTCPeerConnection&&e.userAgent.match(/AppleWebKit\/(\d+)\./))t.browser="safari",t.version=parseInt(Rr(e.userAgent,/AppleWebKit\/(\d+)\./,1)),t.supportsUnifiedPlan=n.RTCRtpTransceiver&&"currentDirection"in n.RTCRtpTransceiver.prototype,t._safariVersion=Rr(e.userAgent,/Version\/(\d+(\.?\d+))/,1);else return t.browser="Not a supported browser.",t;return t}function Km(n){return Object.prototype.toString.call(n)==="[object Object]"}function ed(n){return Km(n)?Object.keys(n).reduce(function(t,e){let i=Km(n[e]),s=i?ed(n[e]):n[e],r=i&&!Object.keys(s).length;return s===void 0||r?t:Object.assign(t,{[e]:s})},{}):n}function td(n,t,e){!t||e.has(t.id)||(e.set(t.id,t),Object.keys(t).forEach(i=>{i.endsWith("Id")?td(n,n.get(t[i]),e):i.endsWith("Ids")&&t[i].forEach(s=>{td(n,n.get(s),e)})}))}function id(n,t,e){let i=e?"outbound-rtp":"inbound-rtp",s=new Map;if(t===null)return s;let r=[];return n.forEach(a=>{a.type==="track"&&a.trackIdentifier===t.id&&r.push(a)}),r.forEach(a=>{n.forEach(o=>{o.type===i&&o.trackId===a.id&&td(n,o,s)})}),s}var Ll={};lo(Ll,{fixNegotiationNeeded:()=>cd,shimAddTrackRemoveTrack:()=>od,shimAddTrackRemoveTrackWithNative:()=>s0,shimGetSendersWithDtmf:()=>rd,shimGetUserMedia:()=>Al,shimMediaStream:()=>nd,shimOnTrack:()=>sd,shimPeerConnection:()=>Cl,shimSenderReceiverGetStats:()=>ad});var n0=za;function Al(n,t){if(t.version>=64)return;let e=n&&n.navigator;if(!e.mediaDevices)return;let i=function(o){if(typeof o!="object"||o.mandatory||o.optional)return o;let c={};return Object.keys(o).forEach(l=>{if(l==="require"||l==="advanced"||l==="mediaSource")return;let h=typeof o[l]=="object"?o[l]:{ideal:o[l]};h.exact!==void 0&&typeof h.exact=="number"&&(h.min=h.max=h.exact);let u=function(d,f){return d?d+f.charAt(0).toUpperCase()+f.slice(1):f==="deviceId"?"sourceId":f};if(h.ideal!==void 0){c.optional=c.optional||[];let d={};typeof h.ideal=="number"?(d[u("min",l)]=h.ideal,c.optional.push(d),d={},d[u("max",l)]=h.ideal,c.optional.push(d)):(d[u("",l)]=h.ideal,c.optional.push(d))}h.exact!==void 0&&typeof h.exact!="number"?(c.mandatory=c.mandatory||{},c.mandatory[u("",l)]=h.exact):["min","max"].forEach(d=>{h[d]!==void 0&&(c.mandatory=c.mandatory||{},c.mandatory[u(d,l)]=h[d])})}),o.advanced&&(c.optional=(c.optional||[]).concat(o.advanced)),c},s=function(o,c){if(t.version>=61)return c(o);if(o=JSON.parse(JSON.stringify(o)),o&&typeof o.audio=="object"){let l=function(h,u,d){u in h&&!(d in h)&&(h[d]=h[u],delete h[u])};o=JSON.parse(JSON.stringify(o)),l(o.audio,"autoGainControl","googAutoGainControl"),l(o.audio,"noiseSuppression","googNoiseSuppression"),o.audio=i(o.audio)}if(o&&typeof o.video=="object"){let l=o.video.facingMode;l=l&&(typeof l=="object"?l:{ideal:l});let h=t.version<66;if(l&&(l.exact==="user"||l.exact==="environment"||l.ideal==="user"||l.ideal==="environment")&&!(e.mediaDevices.getSupportedConstraints&&e.mediaDevices.getSupportedConstraints().facingMode&&!h)){delete o.video.facingMode;let u;if(l.exact==="environment"||l.ideal==="environment"?u=["back","rear"]:(l.exact==="user"||l.ideal==="user")&&(u=["front"]),u)return e.mediaDevices.enumerateDevices().then(d=>{d=d.filter(g=>g.kind==="videoinput");let f=d.find(g=>u.some(y=>g.label.toLowerCase().includes(y)));return!f&&d.length&&u.includes("back")&&(f=d[d.length-1]),f&&(o.video.deviceId=l.exact?{exact:f.deviceId}:{ideal:f.deviceId}),o.video=i(o.video),n0("chrome: "+JSON.stringify(o)),c(o)})}o.video=i(o.video)}return n0("chrome: "+JSON.stringify(o)),c(o)},r=function(o){return t.version>=64?o:{name:{PermissionDeniedError:"NotAllowedError",PermissionDismissedError:"NotAllowedError",InvalidStateError:"NotAllowedError",DevicesNotFoundError:"NotFoundError",ConstraintNotSatisfiedError:"OverconstrainedError",TrackStartError:"NotReadableError",MediaDeviceFailedDueToShutdown:"NotAllowedError",MediaDeviceKillSwitchOn:"NotAllowedError",TabCaptureError:"AbortError",ScreenCaptureError:"AbortError",DeviceCaptureError:"AbortError"}[o.name]||o.name,message:o.message,constraint:o.constraint||o.constraintName,toString(){return this.name+(this.message&&": ")+this.message}}},a=function(o,c,l){s(o,h=>{e.webkitGetUserMedia(h,c,u=>{l&&l(r(u))})})};if(e.getUserMedia=a.bind(e),e.mediaDevices.getUserMedia){let o=e.mediaDevices.getUserMedia.bind(e.mediaDevices);e.mediaDevices.getUserMedia=function(c){return s(c,l=>o(l).then(h=>{if(l.audio&&!h.getAudioTracks().length||l.video&&!h.getVideoTracks().length)throw h.getTracks().forEach(u=>{u.stop()}),new DOMException("","NotFoundError");return h},h=>Promise.reject(r(h))))}}}function nd(n){n.MediaStream=n.MediaStream||n.webkitMediaStream}function sd(n,t){if(!(t.version>102))if(typeof n=="object"&&n.RTCPeerConnection&&!("ontrack"in n.RTCPeerConnection.prototype)){Object.defineProperty(n.RTCPeerConnection.prototype,"ontrack",{get(){return this._ontrack},set(i){this._ontrack&&this.removeEventListener("track",this._ontrack),this.addEventListener("track",this._ontrack=i)},enumerable:!0,configurable:!0});let e=n.RTCPeerConnection.prototype.setRemoteDescription;n.RTCPeerConnection.prototype.setRemoteDescription=function(){return this._ontrackpoly||(this._ontrackpoly=s=>{s.stream.addEventListener("addtrack",r=>{let a;n.RTCPeerConnection.prototype.getReceivers?a=this.getReceivers().find(c=>c.track&&c.track.id===r.track.id):a={track:r.track};let o=new Event("track");o.track=r.track,o.receiver=a,o.transceiver={receiver:a},o.streams=[s.stream],this.dispatchEvent(o)}),s.stream.getTracks().forEach(r=>{let a;n.RTCPeerConnection.prototype.getReceivers?a=this.getReceivers().find(c=>c.track&&c.track.id===r.id):a={track:r};let o=new Event("track");o.track=r,o.receiver=a,o.transceiver={receiver:a},o.streams=[s.stream],this.dispatchEvent(o)})},this.addEventListener("addstream",this._ontrackpoly)),e.apply(this,arguments)}}else Tn(n,"track",e=>(e.transceiver||Object.defineProperty(e,"transceiver",{value:{receiver:e.receiver}}),e))}function rd(n){if(typeof n=="object"&&n.RTCPeerConnection&&!("getSenders"in n.RTCPeerConnection.prototype)&&"createDTMFSender"in n.RTCPeerConnection.prototype){let t=function(s,r){return{track:r,get dtmf(){return this._dtmf===void 0&&(r.kind==="audio"?this._dtmf=s.createDTMFSender(r):this._dtmf=null),this._dtmf},_pc:s}};if(!n.RTCPeerConnection.prototype.getSenders){n.RTCPeerConnection.prototype.getSenders=function(){return this._senders=this._senders||[],this._senders.slice()};let s=n.RTCPeerConnection.prototype.addTrack;n.RTCPeerConnection.prototype.addTrack=function(o,c){let l=s.apply(this,arguments);return l||(l=t(this,o),this._senders.push(l)),l};let r=n.RTCPeerConnection.prototype.removeTrack;n.RTCPeerConnection.prototype.removeTrack=function(o){r.apply(this,arguments);let c=this._senders.indexOf(o);c!==-1&&this._senders.splice(c,1)}}let e=n.RTCPeerConnection.prototype.addStream;n.RTCPeerConnection.prototype.addStream=function(r){this._senders=this._senders||[],e.apply(this,[r]),r.getTracks().forEach(a=>{this._senders.push(t(this,a))})};let i=n.RTCPeerConnection.prototype.removeStream;n.RTCPeerConnection.prototype.removeStream=function(r){this._senders=this._senders||[],i.apply(this,[r]),r.getTracks().forEach(a=>{let o=this._senders.find(c=>c.track===a);o&&this._senders.splice(this._senders.indexOf(o),1)})}}else if(typeof n=="object"&&n.RTCPeerConnection&&"getSenders"in n.RTCPeerConnection.prototype&&"createDTMFSender"in n.RTCPeerConnection.prototype&&n.RTCRtpSender&&!("dtmf"in n.RTCRtpSender.prototype)){let t=n.RTCPeerConnection.prototype.getSenders;n.RTCPeerConnection.prototype.getSenders=function(){let i=t.apply(this,[]);return i.forEach(s=>s._pc=this),i},Object.defineProperty(n.RTCRtpSender.prototype,"dtmf",{get(){return this._dtmf===void 0&&(this.track.kind==="audio"?this._dtmf=this._pc.createDTMFSender(this.track):this._dtmf=null),this._dtmf}})}}function ad(n,t){if(t.version>=67||!(typeof n=="object"&&n.RTCPeerConnection&&n.RTCRtpSender&&n.RTCRtpReceiver))return;if(!("getStats"in n.RTCRtpSender.prototype)){let i=n.RTCPeerConnection.prototype.getSenders;i&&(n.RTCPeerConnection.prototype.getSenders=function(){let a=i.apply(this,[]);return a.forEach(o=>o._pc=this),a});let s=n.RTCPeerConnection.prototype.addTrack;s&&(n.RTCPeerConnection.prototype.addTrack=function(){let a=s.apply(this,arguments);return a._pc=this,a}),n.RTCRtpSender.prototype.getStats=function(){let a=this;return this._pc.getStats().then(o=>id(o,a.track,!0))}}if(!("getStats"in n.RTCRtpReceiver.prototype)){let i=n.RTCPeerConnection.prototype.getReceivers;i&&(n.RTCPeerConnection.prototype.getReceivers=function(){let r=i.apply(this,[]);return r.forEach(a=>a._pc=this),r}),Tn(n,"track",s=>(s.receiver._pc=s.srcElement,s)),n.RTCRtpReceiver.prototype.getStats=function(){let r=this;return this._pc.getStats().then(a=>id(a,r.track,!1))}}if(!("getStats"in n.RTCRtpSender.prototype&&"getStats"in n.RTCRtpReceiver.prototype))return;let e=n.RTCPeerConnection.prototype.getStats;n.RTCPeerConnection.prototype.getStats=function(){if(arguments.length>0&&arguments[0]instanceof n.MediaStreamTrack){let s=arguments[0],r,a,o;return this.getSenders().forEach(c=>{c.track===s&&(r?o=!0:r=c)}),this.getReceivers().forEach(c=>(c.track===s&&(a?o=!0:a=c),c.track===s)),o||r&&a?Promise.reject(new DOMException("There are more than one sender or receiver for the track.","InvalidAccessError")):r?r.getStats():a?a.getStats():Promise.reject(new DOMException("There is no sender or receiver for the track.","InvalidAccessError"))}return e.apply(this,arguments)}}function s0(n){n.RTCPeerConnection.prototype.getLocalStreams=function(){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},Object.keys(this._shimmedLocalStreams).map(a=>this._shimmedLocalStreams[a][0])};let t=n.RTCPeerConnection.prototype.addTrack;n.RTCPeerConnection.prototype.addTrack=function(a,o){if(!o)return t.apply(this,arguments);this._shimmedLocalStreams=this._shimmedLocalStreams||{};let c=t.apply(this,arguments);return this._shimmedLocalStreams[o.id]?this._shimmedLocalStreams[o.id].indexOf(c)===-1&&this._shimmedLocalStreams[o.id].push(c):this._shimmedLocalStreams[o.id]=[o,c],c};let e=n.RTCPeerConnection.prototype.addStream;n.RTCPeerConnection.prototype.addStream=function(a){this._shimmedLocalStreams=this._shimmedLocalStreams||{},a.getTracks().forEach(l=>{if(this.getSenders().find(u=>u.track===l))throw new DOMException("Track already exists.","InvalidAccessError")});let o=this.getSenders();e.apply(this,arguments);let c=this.getSenders().filter(l=>o.indexOf(l)===-1);this._shimmedLocalStreams[a.id]=[a].concat(c)};let i=n.RTCPeerConnection.prototype.removeStream;n.RTCPeerConnection.prototype.removeStream=function(a){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},delete this._shimmedLocalStreams[a.id],i.apply(this,arguments)};let s=n.RTCPeerConnection.prototype.removeTrack;n.RTCPeerConnection.prototype.removeTrack=function(a){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},a&&Object.keys(this._shimmedLocalStreams).forEach(o=>{let c=this._shimmedLocalStreams[o].indexOf(a);c!==-1&&this._shimmedLocalStreams[o].splice(c,1),this._shimmedLocalStreams[o].length===1&&delete this._shimmedLocalStreams[o]}),s.apply(this,arguments)}}function od(n,t){if(!n.RTCPeerConnection)return;if(n.RTCPeerConnection.prototype.addTrack&&t.version>=65)return s0(n);let e=n.RTCPeerConnection.prototype.getLocalStreams;n.RTCPeerConnection.prototype.getLocalStreams=function(){let h=e.apply(this);return this._reverseStreams=this._reverseStreams||{},h.map(u=>this._reverseStreams[u.id])};let i=n.RTCPeerConnection.prototype.addStream;n.RTCPeerConnection.prototype.addStream=function(h){if(this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},h.getTracks().forEach(u=>{if(this.getSenders().find(f=>f.track===u))throw new DOMException("Track already exists.","InvalidAccessError")}),!this._reverseStreams[h.id]){let u=new n.MediaStream(h.getTracks());this._streams[h.id]=u,this._reverseStreams[u.id]=h,h=u}i.apply(this,[h])};let s=n.RTCPeerConnection.prototype.removeStream;n.RTCPeerConnection.prototype.removeStream=function(h){this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},s.apply(this,[this._streams[h.id]||h]),delete this._reverseStreams[this._streams[h.id]?this._streams[h.id].id:h.id],delete this._streams[h.id]},n.RTCPeerConnection.prototype.addTrack=function(h,u){if(this.signalingState==="closed")throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.","InvalidStateError");let d=[].slice.call(arguments,1);if(d.length!==1||!d[0].getTracks().find(y=>y===h))throw new DOMException("The adapter.js addTrack polyfill only supports a single  stream which is associated with the specified track.","NotSupportedError");if(this.getSenders().find(y=>y.track===h))throw new DOMException("Track already exists.","InvalidAccessError");this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{};let g=this._streams[u.id];if(g)g.addTrack(h),Promise.resolve().then(()=>{this.dispatchEvent(new Event("negotiationneeded"))});else{let y=new n.MediaStream([h]);this._streams[u.id]=y,this._reverseStreams[y.id]=u,this.addStream(y)}return this.getSenders().find(y=>y.track===h)};function r(l,h){let u=h.sdp;return Object.keys(l._reverseStreams||[]).forEach(d=>{let f=l._reverseStreams[d],g=l._streams[f.id];u=u.replace(new RegExp(g.id,"g"),f.id)}),new RTCSessionDescription({type:h.type,sdp:u})}function a(l,h){let u=h.sdp;return Object.keys(l._reverseStreams||[]).forEach(d=>{let f=l._reverseStreams[d],g=l._streams[f.id];u=u.replace(new RegExp(f.id,"g"),g.id)}),new RTCSessionDescription({type:h.type,sdp:u})}["createOffer","createAnswer"].forEach(function(l){let h=n.RTCPeerConnection.prototype[l],u={[l](){let d=arguments;return arguments.length&&typeof arguments[0]=="function"?h.apply(this,[g=>{let y=r(this,g);d[0].apply(null,[y])},g=>{d[1]&&d[1].apply(null,g)},arguments[2]]):h.apply(this,arguments).then(g=>r(this,g))}};n.RTCPeerConnection.prototype[l]=u[l]});let o=n.RTCPeerConnection.prototype.setLocalDescription;n.RTCPeerConnection.prototype.setLocalDescription=function(){return!arguments.length||!arguments[0].type?o.apply(this,arguments):(arguments[0]=a(this,arguments[0]),o.apply(this,arguments))};let c=Object.getOwnPropertyDescriptor(n.RTCPeerConnection.prototype,"localDescription");Object.defineProperty(n.RTCPeerConnection.prototype,"localDescription",{get(){let l=c.get.apply(this);return l.type===""?l:r(this,l)}}),n.RTCPeerConnection.prototype.removeTrack=function(h){if(this.signalingState==="closed")throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.","InvalidStateError");if(!h._pc)throw new DOMException("Argument 1 of RTCPeerConnection.removeTrack does not implement interface RTCRtpSender.","TypeError");if(!(h._pc===this))throw new DOMException("Sender was not created by this connection.","InvalidAccessError");this._streams=this._streams||{};let d;Object.keys(this._streams).forEach(f=>{this._streams[f].getTracks().find(y=>h.track===y)&&(d=this._streams[f])}),d&&(d.getTracks().length===1?this.removeStream(this._reverseStreams[d.id]):d.removeTrack(h.track),this.dispatchEvent(new Event("negotiationneeded")))}}function Cl(n,t){!n.RTCPeerConnection&&n.webkitRTCPeerConnection&&(n.RTCPeerConnection=n.webkitRTCPeerConnection),n.RTCPeerConnection&&t.version<53&&["setLocalDescription","setRemoteDescription","addIceCandidate"].forEach(function(e){let i=n.RTCPeerConnection.prototype[e],s={[e](){return arguments[0]=new(e==="addIceCandidate"?n.RTCIceCandidate:n.RTCSessionDescription)(arguments[0]),i.apply(this,arguments)}};n.RTCPeerConnection.prototype[e]=s[e]})}function cd(n,t){t.version>102||Tn(n,"negotiationneeded",e=>{let i=e.target;if(!((t.version<72||i.getConfiguration&&i.getConfiguration().sdpSemantics==="plan-b")&&i.signalingState!=="stable"))return e})}var kl={};lo(kl,{shimAddTransceiver:()=>md,shimCreateAnswer:()=>_d,shimCreateOffer:()=>xd,shimGetDisplayMedia:()=>r0,shimGetParameters:()=>gd,shimGetStats:()=>hd,shimGetUserMedia:()=>Pl,shimOnTrack:()=>ld,shimPeerConnection:()=>Il,shimRTCDataChannel:()=>pd,shimReceiverGetStats:()=>dd,shimRemoveStream:()=>fd,shimSenderGetStats:()=>ud});function Pl(n,t){let e=n&&n.navigator;if(!e.mediaDevices)return;let i=n&&n.MediaStreamTrack;if(e.getUserMedia=function(s,r,a){Ar("navigator.getUserMedia","navigator.mediaDevices.getUserMedia"),e.mediaDevices.getUserMedia(s).then(r,a)},!(t.version>55&&"autoGainControl"in e.mediaDevices.getSupportedConstraints())){let s=function(a,o,c){o in a&&!(c in a)&&(a[c]=a[o],delete a[o])},r=e.mediaDevices.getUserMedia.bind(e.mediaDevices);if(e.mediaDevices.getUserMedia=function(a){return typeof a=="object"&&typeof a.audio=="object"&&(a=JSON.parse(JSON.stringify(a)),s(a.audio,"autoGainControl","mozAutoGainControl"),s(a.audio,"noiseSuppression","mozNoiseSuppression")),r(a)},i&&i.prototype.getSettings){let a=i.prototype.getSettings;i.prototype.getSettings=function(){let o=a.apply(this,arguments);return s(o,"mozAutoGainControl","autoGainControl"),s(o,"mozNoiseSuppression","noiseSuppression"),o}}if(i&&i.prototype.applyConstraints){let a=i.prototype.applyConstraints;i.prototype.applyConstraints=function(o){return this.kind==="audio"&&typeof o=="object"&&(o=JSON.parse(JSON.stringify(o)),s(o,"autoGainControl","mozAutoGainControl"),s(o,"noiseSuppression","mozNoiseSuppression")),a.apply(this,[o])}}}}function r0(n,t){n.navigator.mediaDevices&&(n.navigator.mediaDevices&&"getDisplayMedia"in n.navigator.mediaDevices||(n.navigator.mediaDevices.getDisplayMedia=function(i){if(!(i&&i.video)){let s=new DOMException("getDisplayMedia without video constraints is undefined");return s.name="NotFoundError",s.code=8,Promise.reject(s)}return i.video===!0?i.video={mediaSource:t}:i.video.mediaSource=t,n.navigator.mediaDevices.getUserMedia(i)}))}function ld(n){typeof n=="object"&&n.RTCTrackEvent&&"receiver"in n.RTCTrackEvent.prototype&&!("transceiver"in n.RTCTrackEvent.prototype)&&Object.defineProperty(n.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function Il(n,t){typeof n!="object"||!(n.RTCPeerConnection||n.mozRTCPeerConnection)||(!n.RTCPeerConnection&&n.mozRTCPeerConnection&&(n.RTCPeerConnection=n.mozRTCPeerConnection),t.version<53&&["setLocalDescription","setRemoteDescription","addIceCandidate"].forEach(function(e){let i=n.RTCPeerConnection.prototype[e],s={[e](){return arguments[0]=new(e==="addIceCandidate"?n.RTCIceCandidate:n.RTCSessionDescription)(arguments[0]),i.apply(this,arguments)}};n.RTCPeerConnection.prototype[e]=s[e]}))}function hd(n,t){if(typeof n!="object"||!(n.RTCPeerConnection||n.mozRTCPeerConnection)||t.version>=151)return;let e={inboundrtp:"inbound-rtp",outboundrtp:"outbound-rtp",candidatepair:"candidate-pair",localcandidate:"local-candidate",remotecandidate:"remote-candidate"},i=n.RTCPeerConnection.prototype.getStats;n.RTCPeerConnection.prototype.getStats=function(){let[r,a,o]=arguments;return this.signalingState==="closed"?Promise.resolve(new Map):i.apply(this,[r||null]).then(c=>{if(t.version<53&&!a)try{c.forEach(l=>{l.type=e[l.type]||l.type})}catch(l){if(l.name!=="TypeError")throw l;c.forEach((h,u)=>{c.set(u,Object.assign({},h,{type:e[h.type]||h.type}))})}return c}).then(a,o)}}function ud(n){if(!(typeof n=="object"&&n.RTCPeerConnection&&n.RTCRtpSender)||n.RTCRtpSender&&"getStats"in n.RTCRtpSender.prototype)return;let t=n.RTCPeerConnection.prototype.getSenders;t&&(n.RTCPeerConnection.prototype.getSenders=function(){let s=t.apply(this,[]);return s.forEach(r=>r._pc=this),s});let e=n.RTCPeerConnection.prototype.addTrack;e&&(n.RTCPeerConnection.prototype.addTrack=function(){let s=e.apply(this,arguments);return s._pc=this,s}),n.RTCRtpSender.prototype.getStats=function(){return this.track?this._pc.getStats(this.track):Promise.resolve(new Map)}}function dd(n){if(!(typeof n=="object"&&n.RTCPeerConnection&&n.RTCRtpSender)||n.RTCRtpSender&&"getStats"in n.RTCRtpReceiver.prototype)return;let t=n.RTCPeerConnection.prototype.getReceivers;t&&(n.RTCPeerConnection.prototype.getReceivers=function(){let i=t.apply(this,[]);return i.forEach(s=>s._pc=this),i}),Tn(n,"track",e=>(e.receiver._pc=e.srcElement,e)),n.RTCRtpReceiver.prototype.getStats=function(){return this._pc.getStats(this.track)}}function fd(n){!n.RTCPeerConnection||"removeStream"in n.RTCPeerConnection.prototype||(n.RTCPeerConnection.prototype.removeStream=function(e){Ar("removeStream","removeTrack"),this.getSenders().forEach(i=>{i.track&&e.getTracks().includes(i.track)&&this.removeTrack(i)})})}function pd(n){n.DataChannel&&!n.RTCDataChannel&&(n.RTCDataChannel=n.DataChannel)}function md(n,t){if(!(typeof n=="object"&&n.RTCPeerConnection)||t.version>=110)return;let e=n.RTCPeerConnection.prototype.addTransceiver;e&&(n.RTCPeerConnection.prototype.addTransceiver=function(){this.setParametersPromises=[];let s=arguments[1]&&arguments[1].sendEncodings;s===void 0&&(s=[]),s=[...s];let r=s.length>0;r&&s.forEach(o=>{if("rid"in o&&!/^[a-z0-9]{0,16}$/i.test(o.rid))throw new TypeError("Invalid RID value provided.");if("scaleResolutionDownBy"in o&&!(parseFloat(o.scaleResolutionDownBy)>=1))throw new RangeError("scale_resolution_down_by must be >= 1.0");if("maxFramerate"in o&&!(parseFloat(o.maxFramerate)>=0))throw new RangeError("max_framerate must be >= 0.0")});let a=e.apply(this,arguments);if(r){let{sender:o}=a,c=o.getParameters();(!("encodings"in c)||c.encodings.length===1&&Object.keys(c.encodings[0]).length===0)&&(c.encodings=s,o.sendEncodings=s,this.setParametersPromises.push(o.setParameters(c).then(()=>{delete o.sendEncodings}).catch(()=>{delete o.sendEncodings})))}return a})}function gd(n,t){if(!(typeof n=="object"&&n.RTCRtpSender)||t.version>=110)return;let e=n.RTCRtpSender.prototype.getParameters;e&&(n.RTCRtpSender.prototype.getParameters=function(){let s=e.apply(this,arguments);return"encodings"in s||(s.encodings=[].concat(this.sendEncodings||[{}])),s})}function xd(n,t){if(!(typeof n=="object"&&n.RTCPeerConnection)||t.version>=110)return;let e=n.RTCPeerConnection.prototype.createOffer;n.RTCPeerConnection.prototype.createOffer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>e.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):e.apply(this,arguments)}}function _d(n,t){if(!(typeof n=="object"&&n.RTCPeerConnection)||t.version>=110)return;let e=n.RTCPeerConnection.prototype.createAnswer;n.RTCPeerConnection.prototype.createAnswer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>e.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):e.apply(this,arguments)}}var Dl={};lo(Dl,{shimAudioContext:()=>wd,shimCallbacksAPI:()=>bd,shimConstraints:()=>a0,shimCreateOfferLegacy:()=>Ed,shimGetUserMedia:()=>Sd,shimLocalStreamsAPI:()=>yd,shimRTCIceServerUrls:()=>Md,shimRemoteStreamsAPI:()=>vd,shimTrackEventTransceiver:()=>Td});function yd(n){if(!(typeof n!="object"||!n.RTCPeerConnection)){if("getLocalStreams"in n.RTCPeerConnection.prototype||(n.RTCPeerConnection.prototype.getLocalStreams=function(){return this._localStreams||(this._localStreams=[]),this._localStreams}),!("addStream"in n.RTCPeerConnection.prototype)){let t=n.RTCPeerConnection.prototype.addTrack;n.RTCPeerConnection.prototype.addStream=function(i){this._localStreams||(this._localStreams=[]),this._localStreams.includes(i)||this._localStreams.push(i),i.getAudioTracks().forEach(s=>t.call(this,s,i)),i.getVideoTracks().forEach(s=>t.call(this,s,i))},n.RTCPeerConnection.prototype.addTrack=function(i,...s){return s&&s.forEach(r=>{this._localStreams?this._localStreams.includes(r)||this._localStreams.push(r):this._localStreams=[r]}),t.apply(this,arguments)}}"removeStream"in n.RTCPeerConnection.prototype||(n.RTCPeerConnection.prototype.removeStream=function(e){this._localStreams||(this._localStreams=[]);let i=this._localStreams.indexOf(e);if(i===-1)return;this._localStreams.splice(i,1);let s=e.getTracks();this.getSenders().forEach(r=>{s.includes(r.track)&&this.removeTrack(r)})})}}function vd(n){if(!(typeof n!="object"||!n.RTCPeerConnection)&&("getRemoteStreams"in n.RTCPeerConnection.prototype||(n.RTCPeerConnection.prototype.getRemoteStreams=function(){return this._remoteStreams?this._remoteStreams:[]}),!("onaddstream"in n.RTCPeerConnection.prototype))){Object.defineProperty(n.RTCPeerConnection.prototype,"onaddstream",{get(){return this._onaddstream},set(e){this._onaddstream&&(this.removeEventListener("addstream",this._onaddstream),this.removeEventListener("track",this._onaddstreampoly)),this.addEventListener("addstream",this._onaddstream=e),this.addEventListener("track",this._onaddstreampoly=i=>{i.streams.forEach(s=>{if(this._remoteStreams||(this._remoteStreams=[]),this._remoteStreams.includes(s))return;this._remoteStreams.push(s);let r=new Event("addstream");r.stream=s,this.dispatchEvent(r)})})}});let t=n.RTCPeerConnection.prototype.setRemoteDescription;n.RTCPeerConnection.prototype.setRemoteDescription=function(){let i=this;return this._onaddstreampoly||this.addEventListener("track",this._onaddstreampoly=function(s){s.streams.forEach(r=>{if(i._remoteStreams||(i._remoteStreams=[]),i._remoteStreams.indexOf(r)>=0)return;i._remoteStreams.push(r);let a=new Event("addstream");a.stream=r,i.dispatchEvent(a)})}),t.apply(i,arguments)}}}function bd(n){if(typeof n!="object"||!n.RTCPeerConnection)return;let t=n.RTCPeerConnection.prototype,e=t.createOffer,i=t.createAnswer,s=t.setLocalDescription,r=t.setRemoteDescription,a=t.addIceCandidate;t.createOffer=function(l,h){let u=arguments.length>=2?arguments[2]:arguments[0],d=e.apply(this,[u]);return h?(d.then(l,h),Promise.resolve()):d},t.createAnswer=function(l,h){let u=arguments.length>=2?arguments[2]:arguments[0],d=i.apply(this,[u]);return h?(d.then(l,h),Promise.resolve()):d};let o=function(c,l,h){let u=s.apply(this,[c]);return h?(u.then(l,h),Promise.resolve()):u};t.setLocalDescription=o,o=function(c,l,h){let u=r.apply(this,[c]);return h?(u.then(l,h),Promise.resolve()):u},t.setRemoteDescription=o,o=function(c,l,h){let u=a.apply(this,[c]);return h?(u.then(l,h),Promise.resolve()):u},t.addIceCandidate=o}function Sd(n){let t=n&&n.navigator;if(t.mediaDevices&&t.mediaDevices.getUserMedia){let e=t.mediaDevices,i=e.getUserMedia.bind(e);t.mediaDevices.getUserMedia=s=>i(a0(s))}!t.getUserMedia&&t.mediaDevices&&t.mediaDevices.getUserMedia&&(t.getUserMedia=function(i,s,r){t.mediaDevices.getUserMedia(i).then(s,r)}.bind(t))}function a0(n){return n&&n.video!==void 0?Object.assign({},n,{video:ed(n.video)}):n}function Md(n){if(!n.RTCPeerConnection)return;let t=n.RTCPeerConnection;n.RTCPeerConnection=function(i,s){if(i&&i.iceServers){let r=[];for(let a=0;a<i.iceServers.length;a++){let o=i.iceServers[a];o.urls===void 0&&o.url?(Ar("RTCIceServer.url","RTCIceServer.urls"),o=JSON.parse(JSON.stringify(o)),o.urls=o.url,delete o.url,r.push(o)):r.push(i.iceServers[a])}i.iceServers=r}return new t(i,s)},n.RTCPeerConnection.prototype=t.prototype,"generateCertificate"in t&&Object.defineProperty(n.RTCPeerConnection,"generateCertificate",{get(){return t.generateCertificate}})}function Td(n){typeof n=="object"&&n.RTCTrackEvent&&"receiver"in n.RTCTrackEvent.prototype&&!("transceiver"in n.RTCTrackEvent.prototype)&&Object.defineProperty(n.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function Ed(n){let t=n.RTCPeerConnection.prototype.createOffer;n.RTCPeerConnection.prototype.createOffer=function(i){if(i){typeof i.offerToReceiveAudio<"u"&&(i.offerToReceiveAudio=!!i.offerToReceiveAudio);let s=this.getTransceivers().find(a=>a.receiver.track.kind==="audio");i.offerToReceiveAudio===!1&&s?s.direction==="sendrecv"?s.setDirection?s.setDirection("sendonly"):s.direction="sendonly":s.direction==="recvonly"&&(s.setDirection?s.setDirection("inactive"):s.direction="inactive"):i.offerToReceiveAudio===!0&&!s&&this.addTransceiver("audio",{direction:"recvonly"}),typeof i.offerToReceiveVideo<"u"&&(i.offerToReceiveVideo=!!i.offerToReceiveVideo);let r=this.getTransceivers().find(a=>a.receiver.track.kind==="video");i.offerToReceiveVideo===!1&&r?r.direction==="sendrecv"?r.setDirection?r.setDirection("sendonly"):r.direction="sendonly":r.direction==="recvonly"&&(r.setDirection?r.setDirection("inactive"):r.direction="inactive"):i.offerToReceiveVideo===!0&&!r&&this.addTransceiver("video",{direction:"recvonly"})}return t.apply(this,arguments)}}function wd(n){typeof n!="object"||n.AudioContext||(n.AudioContext=n.webkitAudioContext)}var Cd={};lo(Cd,{removeExtmapAllowMixed:()=>Ol,shimAddIceCandidateNullOrEmpty:()=>Va,shimConnectionState:()=>Ul,shimMaxMessageSize:()=>Ha,shimParameterlessSetLocalDescription:()=>Wa,shimRTCIceCandidate:()=>Ba,shimRTCIceCandidateRelayProtocol:()=>Nl,shimSendThrowTypeError:()=>Ga});var Cr=Nf(Ad());function Ba(n){if(!n.RTCIceCandidate||n.RTCIceCandidate&&"foundation"in n.RTCIceCandidate.prototype)return;let t=n.RTCIceCandidate;n.RTCIceCandidate=function(i){if(typeof i=="object"&&i.candidate&&i.candidate.indexOf("a=")===0&&(i=JSON.parse(JSON.stringify(i)),i.candidate=i.candidate.substring(2)),i.candidate&&i.candidate.length){let s=new t(i),r=Cr.default.parseCandidate(i.candidate);for(let a in r)a in s||Object.defineProperty(s,a,{value:r[a]});return s.toJSON=function(){return{candidate:s.candidate,sdpMid:s.sdpMid,sdpMLineIndex:s.sdpMLineIndex,usernameFragment:s.usernameFragment}},s}return new t(i)},n.RTCIceCandidate.prototype=t.prototype,Tn(n,"icecandidate",e=>(e.candidate&&Object.defineProperty(e,"candidate",{value:new n.RTCIceCandidate(e.candidate),writable:"false"}),e))}function Nl(n){!n.RTCIceCandidate||n.RTCIceCandidate&&"relayProtocol"in n.RTCIceCandidate.prototype||Tn(n,"icecandidate",t=>{if(t.candidate){let e=Cr.default.parseCandidate(t.candidate.candidate);e.type==="relay"&&(t.candidate.relayProtocol={0:"tls",1:"tcp",2:"udp"}[e.priority>>24])}return t})}function Ha(n,t){if(!n.RTCPeerConnection||t.browser==="chrome"&&t.version>102||t.browser==="firefox"&&t.version>=113)return;"sctp"in n.RTCPeerConnection.prototype||Object.defineProperty(n.RTCPeerConnection.prototype,"sctp",{get(){return typeof this._sctp>"u"?null:this._sctp}});let e=function(o){if(!o||!o.sdp)return!1;let c=Cr.default.splitSections(o.sdp);return c.shift(),c.some(l=>{let h=Cr.default.parseMLine(l);return h&&h.kind==="application"&&h.protocol.indexOf("SCTP")!==-1})},i=function(o){let c=o.sdp.match(/mozilla...THIS_IS_SDPARTA-(\d+)/);if(c===null||c.length<2)return-1;let l=parseInt(c[1],10);return l!==l?-1:l},s=function(o){let c=65536;return t.browser==="firefox"&&(t.version<57?o===-1?c=16384:c=2147483637:t.version<60?c=t.version===57?65535:65536:c=2147483637),c},r=function(o,c){let l=65536;t.browser==="firefox"&&t.version===57&&(l=65535);let h=Cr.default.matchPrefix(o.sdp,"a=max-message-size:");return h.length>0?l=parseInt(h[0].substring(19),10):t.browser==="firefox"&&c!==-1&&(l=2147483637),l},a=n.RTCPeerConnection.prototype.setRemoteDescription;n.RTCPeerConnection.prototype.setRemoteDescription=function(){if(this._sctp=null,t.browser==="chrome"&&t.version>=76){let{sdpSemantics:c}=this.getConfiguration();c==="plan-b"&&Object.defineProperty(this,"sctp",{get(){return typeof this._sctp>"u"?null:this._sctp},enumerable:!0,configurable:!0})}if(e(arguments[0])){let c=i(arguments[0]),l=s(c),h=r(arguments[0],c),u;l===0&&h===0?u=Number.POSITIVE_INFINITY:l===0||h===0?u=Math.max(l,h):u=Math.min(l,h);let d={};Object.defineProperty(d,"maxMessageSize",{get(){return u}}),this._sctp=d}return a.apply(this,arguments)}}function Ga(n,t){if(!(n.RTCPeerConnection&&"createDataChannel"in n.RTCPeerConnection.prototype)||t.browser==="chrome"&&t.version>=149||t.browser==="firefox"&&t.version>60)return;function e(s,r){let a=s.send;s.send=function(){let c=arguments[0],l=c.length||c.size||c.byteLength;if(s.readyState==="open"&&r.sctp&&l>r.sctp.maxMessageSize)throw new TypeError("Message too large (can send a maximum of "+r.sctp.maxMessageSize+" bytes)");return a.apply(s,arguments)}}let i=n.RTCPeerConnection.prototype.createDataChannel;n.RTCPeerConnection.prototype.createDataChannel=function(){let r=i.apply(this,arguments);return e(r,this),r},Tn(n,"datachannel",s=>(e(s.channel,s.target),s))}function Ul(n){if(!n.RTCPeerConnection||"connectionState"in n.RTCPeerConnection.prototype)return;let t=n.RTCPeerConnection.prototype;Object.defineProperty(t,"connectionState",{get(){return{completed:"connected",checking:"connecting"}[this.iceConnectionState]||this.iceConnectionState},enumerable:!0,configurable:!0}),Object.defineProperty(t,"onconnectionstatechange",{get(){return this._onconnectionstatechange||null},set(e){this._onconnectionstatechange&&(this.removeEventListener("connectionstatechange",this._onconnectionstatechange),delete this._onconnectionstatechange),e&&this.addEventListener("connectionstatechange",this._onconnectionstatechange=e)},enumerable:!0,configurable:!0}),["setLocalDescription","setRemoteDescription"].forEach(e=>{let i=t[e];t[e]=function(){return this._connectionstatechangepoly||(this._connectionstatechangepoly=s=>{let r=s.target;if(r._lastConnectionState!==r.connectionState){r._lastConnectionState=r.connectionState;let a=new Event("connectionstatechange",s);r.dispatchEvent(a)}return s},this.addEventListener("iceconnectionstatechange",this._connectionstatechangepoly)),i.apply(this,arguments)}})}function Ol(n,t){if(!n.RTCPeerConnection||t.browser==="chrome"&&t.version>=71||t.browser==="safari"&&t._safariVersion>=13.1)return;let e=n.RTCPeerConnection.prototype.setRemoteDescription;n.RTCPeerConnection.prototype.setRemoteDescription=function(s){if(s&&s.sdp&&s.sdp.indexOf(`
a=extmap-allow-mixed`)!==-1){let r=s.sdp.split(`
`).filter(a=>a.trim()!=="a=extmap-allow-mixed").join(`
`);n.RTCSessionDescription&&s instanceof n.RTCSessionDescription?arguments[0]=new n.RTCSessionDescription({type:s.type,sdp:r}):s.sdp=r}return e.apply(this,arguments)}}function Va(n,t){if(!(n.RTCPeerConnection&&n.RTCPeerConnection.prototype))return;let e=n.RTCPeerConnection.prototype.addIceCandidate;!e||e.length===0||(n.RTCPeerConnection.prototype.addIceCandidate=function(){return arguments[0]?(t.browser==="chrome"&&t.version<78||t.browser==="firefox"&&t.version<68||t.browser==="safari")&&arguments[0]&&arguments[0].candidate===""?Promise.resolve():e.apply(this,arguments):(arguments[1]&&arguments[1].apply(null),Promise.resolve())})}function Wa(n,t){if(!(n.RTCPeerConnection&&n.RTCPeerConnection.prototype))return;let e=n.RTCPeerConnection.prototype.setLocalDescription;!e||e.length===0||(n.RTCPeerConnection.prototype.setLocalDescription=function(){let s=arguments[0]||{};if(typeof s!="object"||s.type&&s.sdp)return e.apply(this,arguments);if(s={type:s.type,sdp:s.sdp},!s.type)switch(this.signalingState){case"stable":case"have-local-offer":case"have-remote-pranswer":s.type="offer";break;default:s.type="answer";break}return s.sdp||s.type!=="offer"&&s.type!=="answer"?e.apply(this,[s]):(s.type==="offer"?this.createOffer:this.createAnswer).apply(this).then(a=>e.apply(this,[a]))})}var AS=Nf(Ad());function o0({window:n}={},t={shimChrome:!0,shimFirefox:!0,shimSafari:!0}){let e=za,i=i0(n),s={browserDetails:i,commonShim:Cd,extractVersion:Rr,disableLog:t0,disableWarnings:e0,sdp:AS};switch(i.browser){case"chrome":if(!Ll||!Cl||!t.shimChrome)return e("Chrome shim is not included in this adapter release."),s;if(i.version===null)return e("Chrome shim can not determine version, not shimming."),s;e("adapter.js shimming chrome."),s.browserShim=Ll,Va(n,i),Wa(n,i),Al(n,i),nd(n,i),Cl(n,i),sd(n,i),od(n,i),rd(n,i),ad(n,i),cd(n,i),Ba(n,i),Nl(n,i),Ul(n,i),Ha(n,i),Ga(n,i),Ol(n,i);break;case"firefox":if(!kl||!Il||!t.shimFirefox)return e("Firefox shim is not included in this adapter release."),s;e("adapter.js shimming firefox."),s.browserShim=kl,Va(n,i),Wa(n,i),Pl(n,i),Il(n,i),hd(n,i),ld(n,i),fd(n,i),ud(n,i),dd(n,i),pd(n,i),md(n,i),gd(n,i),xd(n,i),_d(n,i),Ba(n,i),Ul(n,i),Ha(n,i),Ga(n,i);break;case"safari":if(!Dl||!t.shimSafari)return e("Safari shim is not included in this adapter release."),s;e("adapter.js shimming safari."),s.browserShim=Dl,Va(n,i),Wa(n,i),Md(n,i),Ed(n,i),bd(n,i),yd(n,i),vd(n,i),Td(n,i),Sd(n,i),wd(n,i),Ba(n,i),Nl(n,i),Ha(n,i),Ga(n,i),Ol(n,i);break;default:e("Unsupported browser!");break}return s}var CS=o0({window:typeof window>"u"?void 0:window}),Ld=CS;function Fs(n,t,e,i){Object.defineProperty(n,t,{get:e,set:i,enumerable:!0,configurable:!0})}var zl=class{constructor(){this.chunkedMTU=16300,this._dataCount=1,this.chunk=t=>{let e=[],i=t.byteLength,s=Math.ceil(i/this.chunkedMTU),r=0,a=0;for(;a<i;){let o=Math.min(i,a+this.chunkedMTU),c=t.slice(a,o),l={__peerData:this._dataCount,n:r,data:c,total:s};e.push(l),a=o,r++}return this._dataCount++,e}}};function LS(n){let t=0;for(let s of n)t+=s.byteLength;let e=new Uint8Array(t),i=0;for(let s of n)e.set(s,i),i+=s.byteLength;return e}var Pd=Ld.default||Ld,Xa=new class{isWebRTCSupported(){return typeof RTCPeerConnection<"u"}isBrowserSupported(){let n=this.getBrowser(),t=this.getVersion();return this.supportedBrowsers.includes(n)?n==="chrome"?t>=this.minChromeVersion:n==="firefox"?t>=this.minFirefoxVersion:n==="safari"?!this.isIOS&&t>=this.minSafariVersion:!1:!1}getBrowser(){return Pd.browserDetails.browser}getVersion(){return Pd.browserDetails.version||0}isUnifiedPlanSupported(){let n=this.getBrowser(),t=Pd.browserDetails.version||0;if(n==="chrome"&&t<this.minChromeVersion)return!1;if(n==="firefox"&&t>=this.minFirefoxVersion)return!0;if(!window.RTCRtpTransceiver||!("currentDirection"in RTCRtpTransceiver.prototype))return!1;let e,i=!1;try{e=new RTCPeerConnection,e.addTransceiver("audio"),i=!0}catch{}finally{e&&e.close()}return i}toString(){return`Supports:
    browser:${this.getBrowser()}
    version:${this.getVersion()}
    isIOS:${this.isIOS}
    isWebRTCSupported:${this.isWebRTCSupported()}
    isBrowserSupported:${this.isBrowserSupported()}
    isUnifiedPlanSupported:${this.isUnifiedPlanSupported()}`}constructor(){this.isIOS=typeof navigator<"u"?["iPad","iPhone","iPod"].includes(navigator.platform):!1,this.supportedBrowsers=["firefox","chrome","safari"],this.minFirefoxVersion=59,this.minChromeVersion=72,this.minSafariVersion=605}},PS=n=>!n||/^[A-Za-z0-9]+(?:[ _-][A-Za-z0-9]+)*$/.test(n),l0=()=>Math.random().toString(36).slice(2),c0={iceServers:[{urls:"stun:stun.l.google.com:19302"},{urls:["turn:eu-0.turn.peerjs.com:3478","turn:us-0.turn.peerjs.com:3478"],username:"peerjs",credential:"peerjsp"}],sdpSemantics:"unified-plan"},Id=class extends zl{noop(){}blobToArrayBuffer(t,e){let i=new FileReader;return i.onload=function(s){s.target&&e(s.target.result)},i.readAsArrayBuffer(t),i}binaryStringToArrayBuffer(t){let e=new Uint8Array(t.length);for(let i=0;i<t.length;i++)e[i]=t.charCodeAt(i)&255;return e.buffer}isSecure(){return location.protocol==="https:"}constructor(...t){super(...t),this.CLOUD_HOST="0.peerjs.com",this.CLOUD_PORT=443,this.chunkedBrowsers={Chrome:1,chrome:1},this.defaultConfig=c0,this.browser=Xa.getBrowser(),this.browserVersion=Xa.getVersion(),this.pack=Qu,this.unpack=ju,this.supports=(function(){let e={browser:Xa.isBrowserSupported(),webRTC:Xa.isWebRTCSupported(),audioVideo:!1,data:!1,binaryBlob:!1,reliable:!1};if(!e.webRTC)return e;let i;try{i=new RTCPeerConnection(c0),e.audioVideo=!0;let s;try{s=i.createDataChannel("_PEERJSTEST",{ordered:!0}),e.data=!0,e.reliable=!!s.ordered;try{s.binaryType="blob",e.binaryBlob=!Xa.isIOS}catch{}}catch{}finally{s&&s.close()}}catch{}finally{i&&i.close()}return e})(),this.validateId=PS,this.randomToken=l0}},wi=new Id,IS="PeerJS: ";var kd=class{get logLevel(){return this._logLevel}set logLevel(t){this._logLevel=t}log(...t){this._logLevel>=3&&this._print(3,...t)}warn(...t){this._logLevel>=2&&this._print(2,...t)}error(...t){this._logLevel>=1&&this._print(1,...t)}setLogFunction(t){this._print=t}_print(t,...e){let i=[IS,...e];for(let s in i)i[s]instanceof Error&&(i[s]="("+i[s].name+") "+i[s].message);t>=3?console.log(...i):t>=2?console.warn("WARNING",...i):t>=1&&console.error("ERROR",...i)}constructor(){this._logLevel=0}},Rt=new kd,Wd={},kS=Object.prototype.hasOwnProperty,pi="~";function Ja(){}Object.create&&(Ja.prototype=Object.create(null),new Ja().__proto__||(pi=!1));function DS(n,t,e){this.fn=n,this.context=t,this.once=e||!1}function h0(n,t,e,i,s){if(typeof e!="function")throw new TypeError("The listener must be a function");var r=new DS(e,i||n,s),a=pi?pi+t:t;return n._events[a]?n._events[a].fn?n._events[a]=[n._events[a],r]:n._events[a].push(r):(n._events[a]=r,n._eventsCount++),n}function Fl(n,t){--n._eventsCount===0?n._events=new Ja:delete n._events[t]}function oi(){this._events=new Ja,this._eventsCount=0}oi.prototype.eventNames=function(){var t=[],e,i;if(this._eventsCount===0)return t;for(i in e=this._events)kS.call(e,i)&&t.push(pi?i.slice(1):i);return Object.getOwnPropertySymbols?t.concat(Object.getOwnPropertySymbols(e)):t};oi.prototype.listeners=function(t){var e=pi?pi+t:t,i=this._events[e];if(!i)return[];if(i.fn)return[i.fn];for(var s=0,r=i.length,a=new Array(r);s<r;s++)a[s]=i[s].fn;return a};oi.prototype.listenerCount=function(t){var e=pi?pi+t:t,i=this._events[e];return i?i.fn?1:i.length:0};oi.prototype.emit=function(t,e,i,s,r,a){var o=pi?pi+t:t;if(!this._events[o])return!1;var c=this._events[o],l=arguments.length,h,u;if(c.fn){switch(c.once&&this.removeListener(t,c.fn,void 0,!0),l){case 1:return c.fn.call(c.context),!0;case 2:return c.fn.call(c.context,e),!0;case 3:return c.fn.call(c.context,e,i),!0;case 4:return c.fn.call(c.context,e,i,s),!0;case 5:return c.fn.call(c.context,e,i,s,r),!0;case 6:return c.fn.call(c.context,e,i,s,r,a),!0}for(u=1,h=new Array(l-1);u<l;u++)h[u-1]=arguments[u];c.fn.apply(c.context,h)}else{var d=c.length,f;for(u=0;u<d;u++)switch(c[u].once&&this.removeListener(t,c[u].fn,void 0,!0),l){case 1:c[u].fn.call(c[u].context);break;case 2:c[u].fn.call(c[u].context,e);break;case 3:c[u].fn.call(c[u].context,e,i);break;case 4:c[u].fn.call(c[u].context,e,i,s);break;default:if(!h)for(f=1,h=new Array(l-1);f<l;f++)h[f-1]=arguments[f];c[u].fn.apply(c[u].context,h)}}return!0};oi.prototype.on=function(t,e,i){return h0(this,t,e,i,!1)};oi.prototype.once=function(t,e,i){return h0(this,t,e,i,!0)};oi.prototype.removeListener=function(t,e,i,s){var r=pi?pi+t:t;if(!this._events[r])return this;if(!e)return Fl(this,r),this;var a=this._events[r];if(a.fn)a.fn===e&&(!s||a.once)&&(!i||a.context===i)&&Fl(this,r);else{for(var o=0,c=[],l=a.length;o<l;o++)(a[o].fn!==e||s&&!a[o].once||i&&a[o].context!==i)&&c.push(a[o]);c.length?this._events[r]=c.length===1?c[0]:c:Fl(this,r)}return this};oi.prototype.removeAllListeners=function(t){var e;return t?(e=pi?pi+t:t,this._events[e]&&Fl(this,e)):(this._events=new Ja,this._eventsCount=0),this};oi.prototype.off=oi.prototype.removeListener;oi.prototype.addListener=oi.prototype.on;oi.prefixed=pi;oi.EventEmitter=oi;Wd=oi;var zs={};Fs(zs,"ConnectionType",()=>us);Fs(zs,"PeerErrorType",()=>Fe);Fs(zs,"BaseConnectionErrorType",()=>Dd);Fs(zs,"DataConnectionErrorType",()=>Xd);Fs(zs,"SerializationType",()=>Xl);Fs(zs,"SocketEventType",()=>hs);Fs(zs,"ServerMessageType",()=>ai);var us=(function(n){return n.Data="data",n.Media="media",n})({}),Fe=(function(n){return n.BrowserIncompatible="browser-incompatible",n.Disconnected="disconnected",n.InvalidID="invalid-id",n.InvalidKey="invalid-key",n.Network="network",n.PeerUnavailable="peer-unavailable",n.SslUnavailable="ssl-unavailable",n.ServerError="server-error",n.SocketError="socket-error",n.SocketClosed="socket-closed",n.UnavailableID="unavailable-id",n.WebRTC="webrtc",n})({}),Dd=(function(n){return n.NegotiationFailed="negotiation-failed",n.ConnectionClosed="connection-closed",n})({}),Xd=(function(n){return n.NotOpenYet="not-open-yet",n.MessageToBig="message-too-big",n})({}),Xl=(function(n){return n.Binary="binary",n.BinaryUTF8="binary-utf8",n.JSON="json",n.None="raw",n})({}),hs=(function(n){return n.Message="message",n.Disconnected="disconnected",n.Error="error",n.Close="close",n})({}),ai=(function(n){return n.Heartbeat="HEARTBEAT",n.Candidate="CANDIDATE",n.Offer="OFFER",n.Answer="ANSWER",n.Open="OPEN",n.Error="ERROR",n.IdTaken="ID-TAKEN",n.InvalidKey="INVALID-KEY",n.Leave="LEAVE",n.Expire="EXPIRE",n})({}),u0="1.5.5",Nd=class extends Wd.EventEmitter{constructor(t,e,i,s,r,a=5e3){super(),this.pingInterval=a,this._disconnected=!0,this._messagesQueue=[];let o=t?"wss://":"ws://";this._baseUrl=o+e+":"+i+s+"peerjs?key="+r}start(t,e){this._id=t;let i=`${this._baseUrl}&id=${t}&token=${e}`;this._socket||!this._disconnected||(this._socket=new WebSocket(i+"&version="+u0),this._disconnected=!1,this._socket.onmessage=s=>{let r;try{r=JSON.parse(s.data),Rt.log("Server message received:",r)}catch{Rt.log("Invalid server message",s.data);return}this.emit(hs.Message,r)},this._socket.onclose=s=>{this._disconnected||(Rt.log("Socket closed.",s),this._cleanup(),this._disconnected=!0,this.emit(hs.Disconnected))},this._socket.onopen=()=>{this._disconnected||(this._sendQueuedMessages(),Rt.log("Socket open"),this._scheduleHeartbeat())})}_scheduleHeartbeat(){this._wsPingTimer=setTimeout(()=>{this._sendHeartbeat()},this.pingInterval)}_sendHeartbeat(){if(!this._wsOpen()){Rt.log("Cannot send heartbeat, because socket closed");return}let t=JSON.stringify({type:ai.Heartbeat});this._socket.send(t),this._scheduleHeartbeat()}_wsOpen(){return!!this._socket&&this._socket.readyState===1}_sendQueuedMessages(){let t=[...this._messagesQueue];this._messagesQueue=[];for(let e of t)this.send(e)}send(t){if(this._disconnected)return;if(!this._id){this._messagesQueue.push(t);return}if(!t.type){this.emit(hs.Error,"Invalid message");return}if(!this._wsOpen())return;let e=JSON.stringify(t);this._socket.send(e)}close(){this._disconnected||(this._cleanup(),this._disconnected=!0)}_cleanup(){this._socket&&(this._socket.onopen=this._socket.onmessage=this._socket.onclose=null,this._socket.close(),this._socket=void 0),clearTimeout(this._wsPingTimer)}},Bl=class{constructor(t){this.connection=t}startConnection(t){let e=this._startPeerConnection();if(this.connection.peerConnection=e,this.connection.type===us.Media&&t._stream&&this._addTracksToConnection(t._stream,e),t.originator){let i=this.connection,s={ordered:!!t.reliable},r=e.createDataChannel(i.label,s);i._initializeDataChannel(r),this._makeOffer()}else this.handleSDP("OFFER",t.sdp)}_startPeerConnection(){Rt.log("Creating RTCPeerConnection.");let t=new RTCPeerConnection(this.connection.provider.options.config);return this._setupListeners(t),t}_setupListeners(t){let e=this.connection.peer,i=this.connection.connectionId,s=this.connection.type,r=this.connection.provider;Rt.log("Listening for ICE candidates."),t.onicecandidate=a=>{!a.candidate||!a.candidate.candidate||(Rt.log(`Received ICE candidates for ${e}:`,a.candidate),r.socket.send({type:ai.Candidate,payload:{candidate:a.candidate,type:s,connectionId:i},dst:e}))},t.oniceconnectionstatechange=()=>{switch(t.iceConnectionState){case"failed":Rt.log("iceConnectionState is failed, closing connections to "+e),this.connection.emitError(Dd.NegotiationFailed,"Negotiation of connection to "+e+" failed."),this.connection.close();break;case"closed":Rt.log("iceConnectionState is closed, closing connections to "+e),this.connection.emitError(Dd.ConnectionClosed,"Connection to "+e+" closed."),this.connection.close();break;case"disconnected":Rt.log("iceConnectionState changed to disconnected on the connection with "+e);break;case"completed":t.onicecandidate=()=>{};break}this.connection.emit("iceStateChanged",t.iceConnectionState)},Rt.log("Listening for data channel"),t.ondatachannel=a=>{Rt.log("Received data channel");let o=a.channel;r.getConnection(e,i)._initializeDataChannel(o)},Rt.log("Listening for remote stream"),t.ontrack=a=>{Rt.log("Received remote stream");let o=a.streams[0],c=r.getConnection(e,i);if(c.type===us.Media){let l=c;this._addStreamToMediaConnection(o,l)}}}cleanup(){Rt.log("Cleaning up PeerConnection to "+this.connection.peer);let t=this.connection.peerConnection;if(!t)return;this.connection.peerConnection=null,t.onicecandidate=t.oniceconnectionstatechange=t.ondatachannel=t.ontrack=()=>{};let e=t.signalingState!=="closed",i=!1,s=this.connection.dataChannel;s&&(i=!!s.readyState&&s.readyState!=="closed"),(e||i)&&t.close()}async _makeOffer(){let t=this.connection.peerConnection,e=this.connection.provider;try{let i=await t.createOffer(this.connection.options.constraints);Rt.log("Created offer."),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform=="function"&&(i.sdp=this.connection.options.sdpTransform(i.sdp)||i.sdp);try{await t.setLocalDescription(i),Rt.log("Set localDescription:",i,`for:${this.connection.peer}`);let s={sdp:i,type:this.connection.type,connectionId:this.connection.connectionId,metadata:this.connection.metadata};if(this.connection.type===us.Data){let r=this.connection;s={...s,label:r.label,reliable:r.reliable,serialization:r.serialization}}e.socket.send({type:ai.Offer,payload:s,dst:this.connection.peer})}catch(s){s!="OperationError: Failed to set local offer sdp: Called in wrong state: kHaveRemoteOffer"&&(e.emitError(Fe.WebRTC,s),Rt.log("Failed to setLocalDescription, ",s))}}catch(i){e.emitError(Fe.WebRTC,i),Rt.log("Failed to createOffer, ",i)}}async _makeAnswer(){let t=this.connection.peerConnection,e=this.connection.provider;try{let i=await t.createAnswer();Rt.log("Created answer."),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform=="function"&&(i.sdp=this.connection.options.sdpTransform(i.sdp)||i.sdp);try{await t.setLocalDescription(i),Rt.log("Set localDescription:",i,`for:${this.connection.peer}`),e.socket.send({type:ai.Answer,payload:{sdp:i,type:this.connection.type,connectionId:this.connection.connectionId},dst:this.connection.peer})}catch(s){e.emitError(Fe.WebRTC,s),Rt.log("Failed to setLocalDescription, ",s)}}catch(i){e.emitError(Fe.WebRTC,i),Rt.log("Failed to create answer, ",i)}}async handleSDP(t,e){e=new RTCSessionDescription(e);let i=this.connection.peerConnection,s=this.connection.provider;Rt.log("Setting remote description",e);let r=this;try{await i.setRemoteDescription(e),Rt.log(`Set remoteDescription:${t} for:${this.connection.peer}`),t==="OFFER"&&await r._makeAnswer()}catch(a){s.emitError(Fe.WebRTC,a),Rt.log("Failed to setRemoteDescription, ",a)}}async handleCandidate(t){Rt.log("handleCandidate:",t);try{await this.connection.peerConnection.addIceCandidate(t),Rt.log(`Added ICE candidate for:${this.connection.peer}`)}catch(e){this.connection.provider.emitError(Fe.WebRTC,e),Rt.log("Failed to handleCandidate, ",e)}}_addTracksToConnection(t,e){if(Rt.log(`add tracks from stream ${t.id} to peer connection`),!e.addTrack)return Rt.error("Your browser does't support RTCPeerConnection#addTrack. Ignored.");t.getTracks().forEach(i=>{e.addTrack(i,t)})}_addStreamToMediaConnection(t,e){Rt.log(`add stream ${t.id} to media connection ${e.connectionId}`),e.addStream(t)}},Hl=class extends Wd.EventEmitter{emitError(t,e){Rt.error("Error:",e),this.emit("error",new Ud(`${t}`,e))}},Ud=class extends Error{constructor(t,e){typeof e=="string"?super(e):(super(),Object.assign(this,e)),this.type=t}},Gl=class extends Hl{get open(){return this._open}constructor(t,e,i){super(),this.peer=t,this.provider=e,this.options=i,this._open=!1,this.metadata=i.metadata}},Bd,qa=class qa extends Gl{get type(){return us.Media}get localStream(){return this._localStream}get remoteStream(){return this._remoteStream}constructor(t,e,i){super(t,e,i),this._localStream=this.options._stream,this.connectionId=this.options.connectionId||qa.ID_PREFIX+wi.randomToken(),this._negotiator=new Bl(this),this._localStream&&this._negotiator.startConnection({_stream:this._localStream,originator:!0})}_initializeDataChannel(t){this.dataChannel=t,this.dataChannel.onopen=()=>{Rt.log(`DC#${this.connectionId} dc connection success`),this.emit("willCloseOnRemote")},this.dataChannel.onclose=()=>{Rt.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}addStream(t){Rt.log("Receiving stream",t),this._remoteStream=t,super.emit("stream",t)}handleMessage(t){let e=t.type,i=t.payload;switch(t.type){case ai.Answer:this._negotiator.handleSDP(e,i.sdp),this._open=!0;break;case ai.Candidate:this._negotiator.handleCandidate(i.candidate);break;default:Rt.warn(`Unrecognized message type:${e} from peer:${this.peer}`);break}}answer(t,e={}){if(this._localStream){Rt.warn("Local stream already exists on this MediaConnection. Are you answering a call twice?");return}this._localStream=t,e&&e.sdpTransform&&(this.options.sdpTransform=e.sdpTransform),this._negotiator.startConnection({...this.options._payload,_stream:t});let i=this.provider._getMessages(this.connectionId);for(let s of i)this.handleMessage(s);this._open=!0}close(){this._negotiator&&(this._negotiator.cleanup(),this._negotiator=null),this._localStream=null,this._remoteStream=null,this.provider&&(this.provider._removeConnection(this),this.provider=null),this.options&&this.options._stream&&(this.options._stream=null),this.open&&(this._open=!1,super.emit("close"))}};Bd=new WeakMap,Vr(qa,Bd,qa.ID_PREFIX="mc_");var Vl=qa,Od=class{constructor(t){this._options=t}_buildRequest(t){let e=this._options.secure?"https":"http",{host:i,port:s,path:r,key:a}=this._options,o=new URL(`${e}://${i}:${s}${r}${a}/${t}`);return o.searchParams.set("ts",`${Date.now()}${Math.random()}`),o.searchParams.set("version",u0),fetch(o.href,{referrerPolicy:this._options.referrerPolicy})}async retrieveId(){try{let t=await this._buildRequest("id");if(t.status!==200)throw new Error(`Error. Status:${t.status}`);return t.text()}catch(t){Rt.error("Error retrieving ID",t);let e="";throw this._options.path==="/"&&this._options.host!==wi.CLOUD_HOST&&(e=" If you passed in a `path` to your self-hosted PeerServer, you'll also need to pass in that same path when creating a new Peer."),new Error("Could not get an ID from the server."+e)}}async listAllPeers(){try{let t=await this._buildRequest("peers");if(t.status!==200){if(t.status===401){let e="";throw this._options.host===wi.CLOUD_HOST?e="It looks like you're using the cloud server. You can email team@peerjs.com to enable peer listing for your API key.":e="You need to enable `allow_discovery` on your self-hosted PeerServer to use this feature.",new Error("It doesn't look like you have permission to list peers IDs. "+e)}throw new Error(`Error. Status:${t.status}`)}return t.json()}catch(t){throw Rt.error("Error retrieving list peers",t),new Error("Could not get list peers from the server."+t)}}},Hd,Gd,Os=class Os extends Gl{get type(){return us.Data}constructor(t,e,i){super(t,e,i),this.connectionId=this.options.connectionId||Os.ID_PREFIX+l0(),this.label=this.options.label||this.connectionId,this.reliable=!!this.options.reliable,this._negotiator=new Bl(this),this._negotiator.startConnection(this.options._payload||{originator:!0,reliable:this.reliable})}_initializeDataChannel(t){this.dataChannel=t,this.dataChannel.onopen=()=>{Rt.log(`DC#${this.connectionId} dc connection success`),this._open=!0,this.emit("open")},this.dataChannel.onmessage=e=>{Rt.log(`DC#${this.connectionId} dc onmessage:`,e.data)},this.dataChannel.onclose=()=>{Rt.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}close(t){if(t?.flush){this.send({__peerData:{type:"close"}});return}this._negotiator&&(this._negotiator.cleanup(),this._negotiator=null),this.provider&&(this.provider._removeConnection(this),this.provider=null),this.dataChannel&&(this.dataChannel.onopen=null,this.dataChannel.onmessage=null,this.dataChannel.onclose=null,this.dataChannel=null),this.open&&(this._open=!1,super.emit("close"))}send(t,e=!1){if(!this.open){this.emitError(Xd.NotOpenYet,"Connection is not open. You should listen for the `open` event before sending messages.");return}return this._send(t,e)}async handleMessage(t){let e=t.payload;switch(t.type){case ai.Answer:await this._negotiator.handleSDP(t.type,e.sdp);break;case ai.Candidate:await this._negotiator.handleCandidate(e.candidate);break;default:Rt.warn("Unrecognized message type:",t.type,"from peer:",this.peer);break}}};Hd=new WeakMap,Gd=new WeakMap,Vr(Os,Hd,Os.ID_PREFIX="dc_"),Vr(Os,Gd,Os.MAX_BUFFERED_AMOUNT=8388608);var Wl=Os,Za=class extends Wl{get bufferSize(){return this._bufferSize}_initializeDataChannel(t){super._initializeDataChannel(t),this.dataChannel.binaryType="arraybuffer",this.dataChannel.addEventListener("message",e=>this._handleDataMessage(e))}_bufferedSend(t){(this._buffering||!this._trySend(t))&&(this._buffer.push(t),this._bufferSize=this._buffer.length)}_trySend(t){if(!this.open)return!1;if(this.dataChannel.bufferedAmount>Wl.MAX_BUFFERED_AMOUNT)return this._buffering=!0,setTimeout(()=>{this._buffering=!1,this._tryBuffer()},50),!1;try{this.dataChannel.send(t)}catch(e){return Rt.error(`DC#:${this.connectionId} Error when sending:`,e),this._buffering=!0,this.close(),!1}return!0}_tryBuffer(){if(!this.open||this._buffer.length===0)return;let t=this._buffer[0];this._trySend(t)&&(this._buffer.shift(),this._bufferSize=this._buffer.length,this._tryBuffer())}close(t){if(t?.flush){this.send({__peerData:{type:"close"}});return}this._buffer=[],this._bufferSize=0,super.close()}constructor(...t){super(...t),this._buffer=[],this._bufferSize=0,this._buffering=!1}},Ya=class extends Za{close(t){super.close(t),this._chunkedData={}}constructor(t,e,i){super(t,e,i),this.chunker=new zl,this.serialization=Xl.Binary,this._chunkedData={}}_handleDataMessage({data:t}){let e=ju(t),i=e.__peerData;if(i){if(i.type==="close"){this.close();return}this._handleChunk(e);return}this.emit("data",e)}_handleChunk(t){let e=t.__peerData,i=this._chunkedData[e]||{data:[],count:0,total:t.total};if(i.data[t.n]=new Uint8Array(t.data),i.count++,this._chunkedData[e]=i,i.total===i.count){delete this._chunkedData[e];let s=LS(i.data);this._handleDataMessage({data:s})}}_send(t,e){let i=Qu(t);if(i instanceof Promise)return this._send_blob(i);if(!e&&i.byteLength>this.chunker.chunkedMTU){this._sendChunks(i);return}this._bufferedSend(i)}async _send_blob(t){let e=await t;if(e.byteLength>this.chunker.chunkedMTU){this._sendChunks(e);return}this._bufferedSend(e)}_sendChunks(t){let e=this.chunker.chunk(t);Rt.log(`DC#${this.connectionId} Try to send ${e.length} chunks...`);for(let i of e)this.send(i,!0)}},Fd=class extends Za{_handleDataMessage({data:t}){super.emit("data",t)}_send(t,e){this._bufferedSend(t)}constructor(...t){super(...t),this.serialization=Xl.None}},zd=class extends Za{_handleDataMessage({data:t}){let e=this.parse(this.decoder.decode(t)),i=e.__peerData;if(i&&i.type==="close"){this.close();return}this.emit("data",e)}_send(t,e){let i=this.encoder.encode(this.stringify(t));if(i.byteLength>=wi.chunkedMTU){this.emitError(Xd.MessageToBig,"Message too big for JSON channel");return}this._bufferedSend(i)}constructor(...t){super(...t),this.serialization=Xl.JSON,this.encoder=new TextEncoder,this.decoder=new TextDecoder,this.stringify=JSON.stringify,this.parse=JSON.parse}};var Vd,$a=class $a extends Hl{get id(){return this._id}get options(){return this._options}get open(){return this._open}get socket(){return this._socket}get connections(){let t=Object.create(null);for(let[e,i]of this._connections)t[e]=i;return t}get destroyed(){return this._destroyed}get disconnected(){return this._disconnected}constructor(t,e){super(),this._serializers={raw:Fd,json:zd,binary:Ya,"binary-utf8":Ya,default:Ya},this._id=null,this._lastServerId=null,this._destroyed=!1,this._disconnected=!1,this._open=!1,this._connections=new Map,this._lostMessages=new Map;let i;if(t&&t.constructor==Object?e=t:t&&(i=t.toString()),e={debug:0,host:wi.CLOUD_HOST,port:wi.CLOUD_PORT,path:"/",key:$a.DEFAULT_KEY,token:wi.randomToken(),config:wi.defaultConfig,referrerPolicy:"strict-origin-when-cross-origin",serializers:{},...e},this._options=e,this._serializers={...this._serializers,...this.options.serializers},this._options.host==="/"&&(this._options.host=window.location.hostname),this._options.path&&(this._options.path[0]!=="/"&&(this._options.path="/"+this._options.path),this._options.path[this._options.path.length-1]!=="/"&&(this._options.path+="/")),this._options.secure===void 0&&this._options.host!==wi.CLOUD_HOST?this._options.secure=wi.isSecure():this._options.host==wi.CLOUD_HOST&&(this._options.secure=!0),this._options.logFunction&&Rt.setLogFunction(this._options.logFunction),Rt.logLevel=this._options.debug||0,this._api=new Od(e),this._socket=this._createServerConnection(),!wi.supports.audioVideo&&!wi.supports.data){this._delayedAbort(Fe.BrowserIncompatible,"The current browser does not support WebRTC");return}if(i&&!wi.validateId(i)){this._delayedAbort(Fe.InvalidID,`ID "${i}" is invalid`);return}i?this._initialize(i):this._api.retrieveId().then(s=>this._initialize(s)).catch(s=>this._abort(Fe.ServerError,s))}_createServerConnection(){let t=new Nd(this._options.secure,this._options.host,this._options.port,this._options.path,this._options.key,this._options.pingInterval);return t.on(hs.Message,e=>{this._handleMessage(e)}),t.on(hs.Error,e=>{this._abort(Fe.SocketError,e)}),t.on(hs.Disconnected,()=>{this.disconnected||(this.emitError(Fe.Network,"Lost connection to server."),this.disconnect())}),t.on(hs.Close,()=>{this.disconnected||this._abort(Fe.SocketClosed,"Underlying socket is already closed.")}),t}_initialize(t){this._id=t,this.socket.start(t,this._options.token)}_handleMessage(t){let e=t.type,i=t.payload,s=t.src;switch(e){case ai.Open:this._lastServerId=this.id,this._open=!0,this.emit("open",this.id);break;case ai.Error:this._abort(Fe.ServerError,i.msg);break;case ai.IdTaken:this._abort(Fe.UnavailableID,`ID "${this.id}" is taken`);break;case ai.InvalidKey:this._abort(Fe.InvalidKey,`API KEY "${this._options.key}" is invalid`);break;case ai.Leave:Rt.log(`Received leave message from ${s}`),this._cleanupPeer(s),this._connections.delete(s);break;case ai.Expire:this.emitError(Fe.PeerUnavailable,`Could not connect to peer ${s}`);break;case ai.Offer:{let r=i.connectionId,a=this.getConnection(s,r);if(a&&(a.close(),Rt.warn(`Offer received for existing Connection ID:${r}`)),i.type===us.Media){let c=new Vl(s,this,{connectionId:r,_payload:i,metadata:i.metadata});a=c,this._addConnection(s,a),this.emit("call",c)}else if(i.type===us.Data){let c=new this._serializers[i.serialization](s,this,{connectionId:r,_payload:i,metadata:i.metadata,label:i.label,serialization:i.serialization,reliable:i.reliable});a=c,this._addConnection(s,a),this.emit("connection",c)}else{Rt.warn(`Received malformed connection type:${i.type}`);return}let o=this._getMessages(r);for(let c of o)a.handleMessage(c);break}default:{if(!i){Rt.warn(`You received a malformed message from ${s} of type ${e}`);return}let r=i.connectionId,a=this.getConnection(s,r);a&&a.peerConnection?a.handleMessage(t):r?this._storeMessage(r,t):Rt.warn("You received an unrecognized message:",t);break}}}_storeMessage(t,e){this._lostMessages.has(t)||this._lostMessages.set(t,[]),this._lostMessages.get(t).push(e)}_getMessages(t){let e=this._lostMessages.get(t);return e?(this._lostMessages.delete(t),e):[]}connect(t,e={}){if(e={serialization:"default",...e},this.disconnected){Rt.warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect, or call reconnect on this peer if you believe its ID to still be available."),this.emitError(Fe.Disconnected,"Cannot connect to new Peer after disconnecting from server.");return}let i=new this._serializers[e.serialization](t,this,e);return this._addConnection(t,i),i}call(t,e,i={}){if(this.disconnected){Rt.warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect."),this.emitError(Fe.Disconnected,"Cannot connect to new Peer after disconnecting from server.");return}if(!e){Rt.error("To call a peer, you must provide a stream from your browser's `getUserMedia`.");return}let s=new Vl(t,this,{...i,_stream:e});return this._addConnection(t,s),s}_addConnection(t,e){Rt.log(`add connection ${e.type}:${e.connectionId} to peerId:${t}`),this._connections.has(t)||this._connections.set(t,[]),this._connections.get(t).push(e)}_removeConnection(t){let e=this._connections.get(t.peer);if(e){let i=e.indexOf(t);i!==-1&&e.splice(i,1)}this._lostMessages.delete(t.connectionId)}getConnection(t,e){let i=this._connections.get(t);if(!i)return null;for(let s of i)if(s.connectionId===e)return s;return null}_delayedAbort(t,e){setTimeout(()=>{this._abort(t,e)},0)}_abort(t,e){Rt.error("Aborting!"),this.emitError(t,e),this._lastServerId?this.disconnect():this.destroy()}destroy(){this.destroyed||(Rt.log(`Destroy peer with ID:${this.id}`),this.disconnect(),this._cleanup(),this._destroyed=!0,this.emit("close"))}_cleanup(){for(let t of this._connections.keys())this._cleanupPeer(t),this._connections.delete(t);this.socket.removeAllListeners()}_cleanupPeer(t){let e=this._connections.get(t);if(e)for(let i of e)i.close()}disconnect(){if(this.disconnected)return;let t=this.id;Rt.log(`Disconnect peer with ID:${t}`),this._disconnected=!0,this._open=!1,this.socket.close(),this._lastServerId=t,this._id=null,this.emit("disconnected",t)}reconnect(){if(this.disconnected&&!this.destroyed)Rt.log(`Attempting reconnection to server with ID ${this._lastServerId}`),this._disconnected=!1,this._initialize(this._lastServerId);else{if(this.destroyed)throw new Error("This peer cannot reconnect to the server. It has already been destroyed.");if(!this.disconnected&&!this.open)Rt.error("In a hurry? We're still trying to make the initial connection!");else throw new Error(`Peer ${this.id} cannot reconnect because it is not disconnected from the server!`)}}listAllPeers(t=e=>{}){this._api.listAllPeers().then(e=>t(e)).catch(e=>this._abort(Fe.ServerError,e))}};Vd=new WeakMap,Vr($a,Vd,$a.DEFAULT_KEY="peerjs");var Ka=$a;var d0="ABCDEFGHJKLMNPQRSTUVWXYZ",NS="sfight-",US=()=>Array.from({length:4},()=>d0[Math.random()*d0.length|0]).join(""),$l=n=>String(n||"").toUpperCase().replace(/[^A-Z]/g,"").slice(0,4),f0=n=>NS+n.toLowerCase(),m0="https://theagentredstone-cell.github.io/Stick-fighting-like-animation-or-keyframe/";function g0(){return new URLSearchParams(location.search).get("artifact")==="1"||typeof RTCPeerConnection>"u"?!0:/(^|\.)(claude\.ai|claudeusercontent\.com|anthropic\.com)$/.test(location.hostname)}function p0(){let n=new URLSearchParams(location.search),t={debug:0,config:{iceServers:[{urls:"stun:stun.l.google.com:19302"}]}};return n.get("peerhost")&&(t.host=n.get("peerhost"),t.port=+(n.get("peerport")||443),t.path=n.get("peerpath")||"/",t.secure=n.get("peersecure")!=="0"),n.get("ice")==="none"&&(t.config={iceServers:[]}),t}var OS={"peer-unavailable":"Nobody is hosting with that code. Check the letters and try again.",network:"Couldn't reach the matchmaking server. Check your internet and try again.","server-error":"Couldn't reach the matchmaking server. Try again in a moment.","socket-error":"Couldn't reach the matchmaking server. Check your internet and try again.","socket-closed":"Lost the connection to the matchmaking server.","browser-incompatible":"This browser can't do online play. Try Chrome, Safari or Edge.",webrtc:"The connection to your friend failed. Some networks block direct connections.",disconnected:"Lost the connection to the matchmaking server."},x0=n=>OS[n&&n.type]||n&&n.message||"Something went wrong with the connection.",Yl=class{constructor(){this.peer=null,this.ctl=null,this.snap=null,this.role=null,this.code="",this.ready=!1,this.closed=!1,this.lastRecv=0,this.on={code:null,ready:null,msg:null,snap:null,close:null,error:null}}host(t=3){this.role="host",this.code=US();let e=this.peer=new Ka(f0(this.code),p0());e.on("open",()=>this.on.code?.(this.code)),e.on("connection",i=>{if(this.ready||i.label==="ctl"&&this.ctl||i.label==="snap"&&this.snap){i.close();return}this.attach(i)}),e.on("error",i=>{if(i.type==="unavailable-id"&&t>1&&!this.closed){e.destroy(),this.host(t-1);return}this.fail(i)}),e.on("disconnected",()=>{!this.ready&&!this.closed&&this.fail({type:"disconnected"})})}join(t){this.role="guest",this.code=$l(t);let e=this.peer=new Ka(p0());e.on("open",()=>{let i=f0(this.code);this.attach(e.connect(i,{label:"ctl",reliable:!0,serialization:"json"})),this.attach(e.connect(i,{label:"snap",reliable:!1,serialization:"json"}))}),e.on("error",i=>this.fail(i)),e.on("disconnected",()=>{!this.ready&&!this.closed&&this.fail({type:"disconnected"})})}attach(t){t.label==="snap"?this.snap=t:this.ctl=t,t.on("open",()=>this.checkReady()),t.on("data",e=>{this.lastRecv=performance.now(),t.label==="snap"?this.on.snap?.(e):this.on.msg?.(e)}),t.on("close",()=>this.drop()),t.on("error",e=>this.fail({type:"webrtc",message:e&&e.message})),t.open&&this.checkReady()}checkReady(){this.ready||!this.ctl||!this.snap||!this.ctl.open||!this.snap.open||(this.ready=!0,this.lastRecv=performance.now(),this.on.ready?.(this.role))}send(t){this.ctl&&this.ctl.open&&this.ctl.send(t)}sendSnap(t){this.snap&&this.snap.open&&this.snap.send(t)}drop(){if(this.closed)return;let t=this.ready;this.close(),this.on.close?.(t)}fail(t){if(this.closed)return;let e=this.ready;this.close(),e?this.on.close?.(!0):this.on.error?.(t)}close(){if(!this.closed){this.closed=!0;try{this.send({t:"bye"})}catch{}try{this.ctl&&this.ctl.close()}catch{}try{this.snap&&this.snap.close()}catch{}try{this.peer&&this.peer.destroy()}catch{}}}},ql=class{constructor(){this.list=[],this.lastSeq=-1,this.offs=[]}push(t){if(t.s<=this.lastSeq)return;this.lastSeq=t.s;let e=performance.now()-t.t;this.offs.push(e),this.offs.length>90&&this.offs.shift(),this.list.push(t),this.list.length>40&&this.list.shift()}sample(t=70){let e=this.list;if(!e.length)return null;let i=Math.min(...this.offs),s=performance.now()-i-t;if(s<=e[0].t)return{a:e[0],b:e[0],k:0,ex:0};for(let a=e.length-1;a>0;a--)if(e[a-1].t<=s){let o=e[a-1],c=e[a];return s>=c.t?{a:c,b:c,k:0,ex:Math.min(.12,(s-c.t)/1e3)}:{a:o,b:c,k:(s-o.t)/Math.max(1,c.t-o.t),ex:0}}let r=e[e.length-1];return{a:r,b:r,k:0,ex:Math.min(.12,(s-r.t)/1e3)}}clear(){this.list=[],this.lastSeq=-1,this.offs=[]}};var _0="sf-progress-v1";function FS(){let n={};for(let t of Mi)n[t]={xp:0,nodes:{},eq:null,best:0};return{v:1,cls:n}}var Jl=class{constructor(){this.data=FS();try{let t=JSON.parse(localStorage.getItem(_0)||"null");if(t&&t.v===1&&t.cls&&typeof t.cls=="object")for(let e of Mi){let i=t.cls[e];if(!i||typeof i!="object")continue;let s=this.data.cls[e];s.xp=Math.max(0,Math.floor(+i.xp||0)),s.best=Math.max(0,Math.floor(+i.best||0)),s.nodes=Tr(e,i.nodes,this.level(e)),s.eq=Array.isArray(i.eq)&&i.eq.length===2?i.eq.map(String):null}}catch{}this.listeners=[]}save(){try{localStorage.setItem(_0,JSON.stringify(this.data))}catch{}for(let t of this.listeners)t()}entry(t){return this.data.cls[t]||this.data.cls[Mi[0]]}level(t){return Vu(this.entry(t).xp).level}info(t){return Vu(this.entry(t).xp)}addXP(t,e){let i=this.entry(t),s=this.level(t);i.xp=Math.max(0,i.xp+Math.max(0,Math.round(e)));let r=this.level(t);return this.save(),{before:s,after:r,gained:Math.max(0,r-s),max:r>=20}}setNodes(t,e){this.entry(t).nodes=Tr(t,e,this.level(t)),this.save()}setEquip(t,e){this.entry(t).eq=e,this.save()}setBest(t,e){let i=this.entry(t);return e>i.best?(i.best=e,this.save(),!0):!1}};var mi=n=>document.getElementById(n),Vn=n=>String(n).replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),y0={stat:"Stat",mech:"Passive",upg:"Skill upgrade",active:"New skill"},Zl=class{constructor({progress:t,loadoutOf:e,onChange:i,onClose:s}){this.p=t,this.loadoutOf=e,this.onChange=i,this.onClose=s,this.el=mi("skills"),this.cls=Mi[0],this.sel=null,this.el.addEventListener("click",r=>this.click(r)),mi("skDone").addEventListener("click",()=>this.close()),mi("skReset").addEventListener("click",()=>{this.p.setNodes(this.cls,{}),this.p.setEquip(this.cls,null),this.changed()})}open(t){this.cls=Oe[t]?t:Mi[0],this.sel=null,this.render(),this.el.hidden=!1}close(){this.el.hidden=!0,this.onClose?.()}changed(){this.render(),this.onChange?.(this.cls)}click(t){let e=t.target.closest("[data-skc]");if(e){this.cls=e.dataset.skc,this.sel=null,this.render();return}let i=t.target.closest("[data-node]");if(i){this.sel=i.dataset.node,this.render();return}let s=t.target.closest("[data-eq]");if(s){this.equip(+s.dataset.eq,s.dataset.ab);return}t.target.closest("#skAdd")&&this.sel&&(this.p.setNodes(this.cls,Wu(this.cls,this.sel,this.p.entry(this.cls).nodes,this.p.level(this.cls))),this.changed()),t.target.closest("#skDel")&&this.sel&&(this.p.setNodes(this.cls,zm(this.cls,this.sel,this.p.entry(this.cls).nodes,this.p.level(this.cls))),this.changed()),t.target===this.el&&this.close()}build(t=this.cls){let e=this.p.entry(t);return sn(t,this.loadoutOf(t),{level:this.p.level(t),nodes:e.nodes,eq:e.eq})}equip(t,e){let i=this.build();if(!i.avail.includes(e))return;let s=i.abilities.slice(0,2),r=1-t;s[r]===e&&(s[r]=s[t]),s[t]=e,this.p.setEquip(this.cls,s),this.changed()}render(){let t=this.cls,e=this.p.entry(t),i=this.p.info(t),s=i.level,r=e.nodes,a=s-xl(r);mi("skCls").innerHTML=Mi.map(p=>`<button data-skc="${p}" aria-pressed="${p===t}">${Vn(Oe[p].name)} \xB7 ${this.p.level(p)}</button>`).join(""),mi("skLv").textContent=`${Oe[t].name} level ${s}`,mi("skPts").textContent=`${a} point${a===1?"":"s"} to spend`,mi("skXp").style.width=i.need?`${Math.round(i.into/i.need*100)}%`:"100%",mi("skXpT").textContent=i.need?`${i.into} / ${i.need} XP to level ${s+1}`:"Max level";let o=this.build();for(let p of[0,1])mi(`eq${p}`).innerHTML=o.avail.map(_=>`<button data-eq="${p}" data-ab="${Vn(_)}" aria-pressed="${o.abilities[p]===_}">${Vn(Mn[_].label)}</button>`).join("");mi("skUlt").textContent=Mn[o.abilities[2]].name,mi("tree").innerHTML=Hn[t].map(p=>`<div class="branch"><h3>${Vn(p.name)}</h3>${p.nodes.map(_=>{let T=Is(t,_.id,r,s),b=_.max>1?`<span class="pips">${"\u25CF".repeat(T.rank)}${"\u25CB".repeat(_.max-T.rank)}</span>`:"";return`<button class="${["node",T.rank>0?"own":"",T.rank>=_.max?"full":"",T.unlocked?"":"locked",_.kind==="active"?"active":"",this.sel===_.id?"sel":""].join(" ")}" data-node="${_.id}" aria-pressed="${this.sel===_.id}"><span>${Vn(_.name)}</span><small>${y0[_.kind]}</small>${b}</button>`}).join("")}</div>`).join("");let c=mi("nodeInfo"),l=mi("skAdd"),h=mi("skDel"),u=mi("skDone"),d=this.sel&&Gu(this.sel)?Gu(this.sel).node:null;if(l.hidden=h.hidden=!d,u.className=d?"ghost":"primary",!d){c.innerHTML="<p>Tap a skill to see what it does and spend points. Reset points any time; it's free.</p>";return}let f=Is(t,d.id,r,s),g=`<b>${Vn(d.name)}</b> \xB7 ${y0[d.kind]}${d.max>1?` \xB7 rank ${f.rank}/${d.max}`:""}`,y="";f.rank>0&&(y+=` Now: ${Vn(d.desc(f.rank))}.`),f.rank<d.max&&(y+=` ${f.rank?"Next":"Gives"}: ${Vn(d.desc(f.rank+1))}.`);let m=f.why&&!f.canBuy&&f.rank<d.max?` <span class="why">${Vn(f.why)}.</span>`:"";c.innerHTML=`<p>${g}.${y}${m}</p>`,l.disabled=!f.canBuy,h.disabled=!f.canRefund}};var qd=1382175,zS=Math.PI*2,v0=(n,t,e)=>n<t?t:n>e?e:n,b0=n=>n[Math.random()*n.length|0],S0={grunt:{name:"Grunt",cls:"brawler",scale:.82,hp:.34,spd:1.08,dmg:.34,color:15233887,score:100,ai:{skill:0,think:.36,react:.36,guardIdle:.05,block:.1,parry:0,dodge:.03,combo:.35,chase:0,tech:.1,aggro:.7,rest:[1.2,2.2],escape:0}},brute:{name:"Brute",cls:"brawler",scale:1.32,hp:1.3,spd:.76,dmg:.85,color:9382434,armor:.85,score:300,ai:{skill:.2,think:.4,react:.42,guardIdle:0,block:0,parry:0,dodge:0,combo:.6,chase:.1,tech:.2,aggro:.65,rest:[1.3,2.2],escape:0}},shield:{name:"Shield",cls:"knight",scale:1,hp:.7,spd:.88,dmg:.6,color:12601148,shield:40,score:250,ai:{skill:.12,think:.32,react:.2,guardIdle:.7,block:.8,parry:.03,dodge:0,combo:.5,chase:0,tech:.3,aggro:.35,rest:[.9,1.6],escape:0}},thrower:{name:"Thrower",cls:"ninja",weapon:"karate",scale:.92,hp:.55,spd:1,dmg:.42,color:14257020,kind:"ranged",score:200,ai:{skill:0,think:.3,react:.28,guardIdle:0,block:.1,parry:0,dodge:.2,combo:.45,chase:0,tech:.35,aggro:.5,rest:[.6,1.1],escape:0,fire:1}},boss:{name:"Boss",cls:null,scale:1.45,hp:2.8,spd:.95,dmg:.95,color:5969683,boss:!0,score:2e3,ai:{...ls.normal,skill:.5,react:.18,block:.4,parry:.12,dodge:.2,combo:.85,chase:.6,tech:.5,aggro:.8,rest:[.4,.9],escape:.25}}},M0={easy:{dmg:.6,hp:.8,rest:1.4,react:1.3,heal:.5,windup:.45,fire:.6,turns:n=>n<=6?1:2,boss:{block:.2,parry:.03,dodge:.1,skill:.35,combo:.6,chase:.3,escape:.1}},normal:{dmg:1,hp:1,rest:1,react:1,heal:.35,windup:.32,fire:1,turns:n=>n<=3?1:2,boss:{}},hard:{dmg:1.2,hp:1.15,rest:.75,react:.85,heal:.25,windup:.2,fire:1.3,turns:n=>n<=2?1:n<=6?2:3,boss:{block:.5,parry:.25,dodge:.3,skill:.6,combo:.95,chase:.8,escape:.4}}};function BS(n){if(n%5===0)return["boss",...Array(Math.floor(n/5)).fill("grunt")];let t={1:["grunt","grunt","grunt"],2:["grunt","grunt","grunt","brute"],3:["grunt","grunt","grunt","shield","thrower"],4:["grunt","grunt","brute","shield","thrower"]};if(t[n])return t[n].slice();let e=[],i=(r,a)=>{for(let o=0;o<a;o++)e.push(r)};i("grunt",3+Math.floor((n-5)/2)),i("brute",Math.floor((n+1)/4)),i("shield",Math.floor(n/4)),i("thrower",Math.floor((n-1)/4));let s=e.splice(0,2);for(let r=e.length-1;r>0;r--){let a=Math.random()*(r+1)|0;[e[r],e[a]]=[e[a],e[r]]}return s.concat(e)}var T0=[{id:"power",name:"Power",desc:"+12% damage",max:5,apply:n=>{n.dmg+=.12}},{id:"vital",name:"Vitality",desc:"+15% max health and heal 40%",max:5,apply:n=>{n.hp+=.15,n.heal+=.4}},{id:"quick",name:"Quick Skills",desc:"Skills recharge 15% faster",max:3,apply:n=>{n.cdr+=.15}},{id:"leech",name:"Lifesteal",desc:"Heal 6% of the damage you deal",max:3,apply:n=>{n.leech+=.06}},{id:"dash",name:"Extra Dash",desc:"+1 air dash per jump",max:2,apply:n=>{n.airDash+=1}},{id:"fury",name:"Fury",desc:"Ultimate charges 30% faster",max:3,apply:n=>{n.ult+=.3}},{id:"iron",name:"Iron Body",desc:"Take 10% less damage",max:3,apply:n=>{n.def+=.1}},{id:"swift",name:"Swift",desc:"+8% run speed",max:3,apply:n=>{n.spd+=.08}},{id:"revive",name:"Second Chance",desc:"Once: get back up at 40% health instead of losing",max:1,rare:!0,apply:n=>{n.revive=1}}],HS=5,Kl=class{constructor(t){this.ctx=t,this.slots=[],this.on=!1,this.state="off",this.wave=0,this.boss=null,this.run=null}slot(){let t=this.slots.find(e=>!e.active);if(!t){let e=new ks(this.ctx.scene,{color:13777455,accent:qd,cls:Ti("brawler")});e.trail=new Ns(this.ctx.scene),e.onGhost=i=>this.ctx.fx.ghost(i),e.setVisible(!1),t={f:e,ai:null,active:!1,type:null,t:0},this.slots.push(t)}return t}start(){this.on=!0,this.wave=0,this.boss=null,this.run={score:0,kills:0,xp:0,dmg:0,picks:{},mods:{dmg:0,hp:0,def:0,spd:0,cdr:0,ult:0,airDash:0,leech:0,revive:0,heal:0}},this.hideAll(),this.next()}stop(){this.on=!1,this.state="off",this.boss=null,this.hideAll()}hideAll(){for(let t of this.slots)t.active=!1,t.f.setVisible(!1),t.f.foesNear=null}next(){this.wave++,this.queue=BS(this.wave),this.state="intro",this.t=1.6,this.spawnT=0,this.ctx.callout(this.wave%5===0?`Wave ${this.wave}: boss!`:`Wave ${this.wave}`,"#15171f",!0)}alive(){let t=[];for(let e of this.slots)e.active&&!e.f.ko&&t.push(e.f);return t}activeSlots(){return this.slots.filter(t=>t.active)}left(){return this.queue.length+this.alive().length}typeOf(t){let e=this.slots.find(i=>i.f===t);return e?S0[e.type]:null}dw(){return M0[this.ctx.diff?this.ctx.diff():"normal"]||M0.normal}spawnPoint(){let t=this.ctx.player.pos,e=this.ctx.world;for(let i=0;i<40;i++){let s=Math.random()*zS,r=14+Math.random()*4,a=v0(Math.cos(s)*r,-18.5,18.5),o=v0(Math.sin(s)*r,-18.5,18.5);if(!e.boxes.some(c=>a>c.minX-.8&&a<c.maxX+.8&&o>c.minZ-.8&&o<c.maxZ+.8)&&!(Math.hypot(a-t.x,o-t.z)<9))return{x:a,z:o}}return{x:-t.x*.5,z:t.z>0?-15:15}}spawn(t){let e=S0[t],i=this.slot(),s=i.f,r=this.wave,a=this.ctx.player,o=e.cls||b0(Mi),c=os(o),l=Ti(o,e.weapon||(c.length?b0(c):null)),h=this.dw(),u=(1+.06*(r-1))*h.hp,d=Math.min(1.5,.72+.055*(r-1))*h.dmg;s.hpMul=e.hp*u*(e.boss?1+.25*(Math.floor(r/5)-1):1),s.spdMul=e.spd,s.dmgMul=e.dmg*d,s.alwaysArmor=!!e.armor,s.armorDmg=e.armor||.5,s.shieldMax=e.shield||0,s.shield=s.shieldMax,s.shieldRegenT=0,s.enraged=!1,s.boss=!!e.boss,s.rageT=0,s.noBreak=!e.boss,s.setScale(e.scale);let f=Math.min(20,2+r),g=e.boss?sn(l.id,l,{level:f,nodes:_l(l.id,f)}):sn(l.id,l,{level:1});s.maxHp=0,s.setClass(l,g),s.setColor(e.color);let y=this.ctx.fx.ghostSets.get(s);if(y)for(let _ of y.list)_.mat.color.copy(s.mat.color);let m=this.spawnPoint();s.reset(m.x,m.z,Math.atan2(a.pos.x-m.x,a.pos.z-m.z)),s.ult=e.boss?50:0,s.foesNear=()=>[this.ctx.player],s.setVisible(!0),i.ai=new wr(s,a,e.kind||"duel");let p=e.ai.rest;i.ai.D={...e.ai,...e.boss?h.boss:{},rest:[p[0]*h.rest,p[1]*h.rest],react:e.ai.react*h.react,windup:e.boss?h.windup*.6:h.windup,fire:(e.ai.fire||2.5)*h.fire*Math.min(2,1+.1*(r-3))},i.active=!0,i.type=t,i.t=0,this.ctx.fx.puff(m.x,.2,m.z,1.3*e.scale,6,qd,.8),this.ctx.fx.ring(m.x,1,m.z,1.6*e.scale,e.color),this.ctx.sfx.play("blink"),e.boss&&(this.boss=s,this.ctx.callout(`${l.name} boss!`,"#5b1713",!0))}tick(t){let e=this.ctx.player,i=this.ctx.fx,s=this.run;for(let u of this.slots)u.active&&(u.t+=t,u.f.ko&&(u.f.state==="down"&&u.f.st>1||u.t>40||u.f.pos.y<-5)&&(i.puff(u.f.pos.x,u.f.pos.y+.3,u.f.pos.z,1.2*u.f.scale,5,qd,.7),u.active=!1,u.f.setVisible(!1),u.f.foesNear=null,u.f===this.boss&&(this.boss=null)));if(this.state==="intro")(this.t-=t)<=0&&(this.state="fight");else if(this.state==="fight"){this.spawnT-=t;let u=this.alive();this.queue.length&&u.length<HS&&this.spawnT<=0&&(this.spawn(this.queue.shift()),this.spawnT=.7),!this.queue.length&&!u.length&&(this.state="clear",this.t=1.5,s.xp+=30+10*this.wave,e.hp=Math.min(e.maxHp,e.hp+e.maxHp*this.dw().heal),this.ctx.callout("Wave clear!","#2f5bd8",!0),this.ctx.sfx.play("ult"))}else this.state==="clear"?(this.t-=t)<=0&&(this.state="pick",this.ctx.onClear(this.wave)):this.state==="over"&&(this.t-=t)<=0&&(this.state="done",this.ctx.onOver());let r=this.slots.filter(u=>u.active&&!u.f.ko&&u.ai&&u.ai.kind!=="ranged");r.sort((u,d)=>Math.hypot(u.f.pos.x-e.pos.x,u.f.pos.z-e.pos.z)-Math.hypot(d.f.pos.x-e.pos.x,d.f.pos.z-e.pos.z));let a=e.state==="launched"||e.state==="down"||e.state==="getup"||e.state==="grabbed"||e.safeT>0,o=this.dw().turns(this.wave),c=this.boss&&!this.boss.ko;r.forEach((u,d)=>{u.ai.token=!a&&(u.f.boss||d<(c?Math.max(0,o-1):o))});for(let u of this.slots)u.active&&u.ai&&u.ai.kind==="ranged"&&(u.ai.token=!a);let l=this.boss;if(l&&!l.ko&&!l.enraged&&l.hp<l.maxHp*.5){l.enraged=!0,l.spdMul*=1.2,l.dmgMul*=1.25,l.rageT=1.6,l.spdMax*=1.2;let u=this.slots.find(d=>d.f===l);u&&(u.ai.D={...u.ai.D,think:.1,react:.12,aggro:1,rest:[.1,.3]}),this.ctx.callout("Boss enraged!","#5b1713",!0),this.ctx.onBossRage?.(l)}l&&l.enraged&&l.rageT>0&&(l.rageT-=t)<=0&&(l.ult=100);let h=this.state==="over"||this.state==="done"||e.ko;for(let u of this.slots)u.active&&u.f.feed(u.f.ko||h?{}:u.ai.update(t))}ko(t){let e=this.run;if(t===this.ctx.player)return e.mods.revive?(e.mods.revive=0,t.ko=!1,t.hp=Math.max(1,t.maxHp*.4),t.iframes=1.5,this.ctx.callout("Second chance!","#2f5bd8",!0),!1):(this.state="over",this.t=2.4,e.xp+=Math.round(e.dmg*.2),!0);let i=this.typeOf(t);return e.kills++,e.score+=Math.round((i?i.score:100)*this.ctx.mult()),t===this.boss&&this.ctx.callout("Boss down!","#2f5bd8",!0),!1}addHit(t){this.run.dmg+=t,this.run.score+=Math.round(t*10*this.ctx.mult())}choices(){let t=this.run,e=T0.filter(s=>(t.picks[s.id]||0)<s.max&&!(s.rare&&Math.random()<.6)),i=[];for(;i.length<3&&e.length;)i.push(e.splice(Math.random()*e.length|0,1)[0]);return i}pick(t){let e=T0.find(s=>s.id===t);if(!e)return;let i=this.run;i.picks[t]=(i.picks[t]||0)+1,e.apply(i.mods)}};var bt=n=>document.getElementById(n),Zd=3103704,Kd=13777455,on=1382175,Dt={cam:"normal",shake:"on",opp:"fight",diff:"normal",sound:"on",quality:"high",cls:"brawler",foeCls:"random",wpn:{},match:"off"};try{let n=JSON.parse(localStorage.getItem("sf-settings")||"{}");delete n.dummy,Object.assign(Dt,n)}catch{}(!Dt.wpn||typeof Dt.wpn!="object")&&(Dt.wpn={});var pf=()=>{try{localStorage.setItem("sf-settings",JSON.stringify(Dt))}catch{}},zr=(n=Dt.cls)=>Dt.wpn[n],Br=()=>Ti(Dt.cls,zr()),eh=n=>n[Math.random()*n.length|0],cn=new Jl;function sh(n=Dt.cls){let t=cn.entry(n);return sn(n,Ti(n,zr(n)),{level:cn.level(n),nodes:t.nodes,eq:t.eq,fair:it.on&&it.fair})}function GS(n){if(Dt.match!=="on")return sn(n.id,n,{level:1});let t=cn.level(Dt.cls),e=_l(n.id,t),s=sn(n.id,n,{level:t,nodes:e}).avail.slice(),r=eh(s),a=eh(s.filter(o=>o!==r));return sn(n.id,n,{level:t,nodes:e,eq:Math.random()<.6?[r,a]:null})}var Ft=null,it={on:!1,host:!1,practice:!0,fair:!1,seq:0,sendAcc:0,hitId:0,pending:new Map},rh=new ql;var Dr=()=>Ct&&Ct.on||(it.on?!it.practice:Dt.opp==="fight"),VS=bt("game"),mf=new cl({canvas:VS,antialias:!0,powerPreference:"high-performance"}),Ai=new na,D0=15196627;Ai.background=new Gt(D0);Ai.fog=new ia(D0,38,85);Ai.add(new ma(16777215,14208955,1.9));var N0=new _a(16777215,1.4);N0.position.set(6,14,8);Ai.add(N0);var Nr=new ui(60,1,.1,200),Fi=new fl;Lm(Ai,Fi);var ue=new Tl(Ai,Fi),ce=new El,Q=new ks(Ai,{color:Zd,accent:on,cls:Br()});Q.local=!0;var At=new ks(Ai,{color:Kd,accent:on,cls:Ti("brawler")});Q.onGhost=At.onGhost=n=>ue.ghost(n);Q.trail=new Ns(Ai);At.trail=new Ns(Ai);var Gs=new ml(Ai,Fi),re=new vl(Nr,Fi),Pe=new Ml(bt("stick"),bt("knob")),Ur=new wr(At,Q),no=new Rl;Pe.stickZone=(n,t)=>no.inStickZone(n,t);Pe.onStickRest=()=>no.restStick();var Pr={c:"brawler",w:null},Ct=new Kl({scene:Ai,world:Fi,fx:ue,sfx:ce,player:Q,callout:(n,t,e)=>Be(n,t,e),mult:()=>U0(),diff:()=>Dt.diff,onClear:n=>aM(n),onOver:()=>oM()}),ze=null,jd=0,Qd={pos:new k,vel:new k,state:"move",grounded:!0,chest(n){return n.copy(this.pos)}},U0=()=>Ce.t>0?1+Math.min(2,Ce.hits*.1):1,Wn=n=>Math.hypot(n.pos.x-Q.pos.x,n.pos.z-Q.pos.z);function WS(n){jd-=n;let t=Ct.alive();if(!t.length){ze=null;return}if(ze&&t.includes(ze)){if(jd>0)return;let a=Wn(ze),o=t.reduce((c,l)=>Wn(l)<Wn(c)?l:c);if(a<14&&!(Wn(o)<3&&a>7))return}let e=Math.sin(re.yaw),i=Math.cos(re.yaw),s=null,r=1/0;for(let a of t){let o=Wn(a)||.01,c=((a.pos.x-Q.pos.x)*e+(a.pos.z-Q.pos.z)*i)/o,l=o*(c>.3?1:1.6);l<r&&(r=l,s=a)}ze=s}function O0(){let n=Ct.alive().sort((t,e)=>Wn(t)-Wn(e));n.length&&(ze=n[(n.indexOf(ze)+1)%n.length],jd=3,ce.play("climb"))}function F0(n){Q.setColor(n?Kd:Zd),At.setColor(n?Zd:Kd);for(let t of[Q,At]){let e=ue.ghostSets.get(t);if(e)for(let i of e.list)i.mat.color.copy(t.mat.color)}document.body.classList.toggle("guest",n)}var ds=bt("combo"),XS=bt("hits"),YS=bt("dmg"),Bs=bt("callout"),qS=bt("hint"),$S=bt("bJump"),JS=bt("bDash"),ZS=bt("mode"),z0=bt("nameF"),KS=bt("nameP"),ja=bt("xpToast"),ps={p:{fill:bt("hpP"),trail:bt("hpPt"),wins:bt("winsP"),last:-1},f:{fill:bt("hpF"),trail:bt("hpFt"),wins:bt("winsF"),last:-1}},Ce={hits:0,dmg:0,t:0},B0=[0,1,2].map(n=>({btn:bt(["bS1","bS2","bUlt"][n]),bar:document.querySelectorAll("#skillbar .sk")[n],k:-1,ready:null}));function ah(){Q.abil.forEach((n,t)=>{let e=B0[t];e.btn.querySelector(".lbl").textContent=n.label,e.bar.querySelector(".lbl").textContent=n.label,e.btn.setAttribute("aria-label",n.name),e.k=-1})}function jS(){for(let n=0;n<3;n++){let t=B0[n],e=Math.round(Q.skillLeft(n)*50)/50;if(e!==t.k){t.k=e,t.btn.style.setProperty("--k",e),t.bar.style.setProperty("--k",e);let i=e<=0;i!==t.ready&&(t.ready=i,t.btn.classList.toggle("ready",i),t.bar.classList.toggle("ready",i))}}}var Vt={over:!1,t:0,n:1,winsP:0,winsF:0};function gf(){XS.textContent=Ce.hits,YS.textContent=`${Math.round(Ce.dmg)} damage`,ds.classList.add("show"),ds.classList.remove("pop"),ds.offsetWidth,ds.classList.add("pop")}var tf=0,$d=-9,Qa=null;function Be(n,t="#d23a2f",e=!1){let i=performance.now()/1e3;if(e&&i-$d<.9){Qa={text:n,color:t,at:$d+.9};return}e&&($d=i),Bs.textContent=n,Bs.style.color=t,Bs.classList.toggle("big",e),Bs.classList.remove("pop"),Bs.offsetWidth,Bs.classList.add("pop"),tf=e?1.6:1.1}var Ri=n=>`#${n.mat.color.getHexString()}`;function E0(n,t){let e=Math.max(0,t.hp/t.maxHp);Math.abs(e-n.last)<.001||(n.last=e,n.fill.style.transform=`scaleX(${e})`,n.trail.style.transform=`scaleX(${e})`)}function Xn(){ps.p.wins.textContent="\u25CF".repeat(Vt.winsP),ps.f.wins.textContent="\u25CF".repeat(Vt.winsF)}function Hr(){ZS.textContent=(it.practice?"Practice: no damage":`Round ${Vt.n}`)+(it.fair?" \xB7 fair fight":""),xf(),document.body.classList.toggle("online",it.on),document.body.classList.toggle("fight",Dr()||it.on),bt("soloSet").hidden=it.on||Ct.on,document.body.classList.toggle("waves",Ct.on),bt("quitRun").hidden=!Ct.on,bt("onlineSet").hidden=!it.on,bt("leave").hidden=!it.on,bt("reset").hidden=it.on,bt("hostOnly").hidden=!it.on||it.host;for(let n of document.querySelectorAll("[data-match]"))n.setAttribute("aria-pressed",String(n.dataset.match==="practice"===it.practice)),n.disabled=!it.host;for(let n of document.querySelectorAll("[data-fair]"))n.setAttribute("aria-pressed",String(n.dataset.fair==="on"===it.fair)),n.disabled=!it.host}function xf(){KS.textContent=`You \xB7 Lv ${Q.level}`,z0.textContent=`${it.on?"Friend":"Red"} \xB7 Lv ${At.level}`}var ef=0;function QS(n){ja.textContent=n,ja.classList.remove("show"),ja.offsetWidth,ja.classList.add("show"),ef=2.4}var nf=0,H0="";function G0(n,t=""){if(n<=0)return;let e=cn.addXP(Dt.cls,n);QS(`+${n} XP${t?` \xB7 ${t}`:""}`),e.gained&&(H0=`Level up! ${Br().name} ${e.after}`,nf=1.4),hh()}var to={dmg:0};function tM(n){if(!(it.on?!it.practice:Dt.opp==="fight"))return;let e=it.on?1:{easy:.75,normal:1,hard:1.5}[Dt.diff]||1;G0(Math.round((25+(n?35:0)+to.dmg*.4)*e),n?"round won":"round")}function so(){if(Q.setClass(Br(),sh()),ah(),it.on)At.setClass(Ti(Pr.c,Pr.w),lg());else{let n=Dt.foeCls==="random"?eh(Mi):Dt.foeCls,t=os(n),e=Ti(n,t.length?eh(t):null);At.setClass(e,GS(e))}if(to.dmg=0,it.on){let n=it.host?4:-4;Q.reset(0,n,it.host?Math.PI:0),At.reset(0,-n,it.host?0:Math.PI),rh.clear()}else Q.reset(0,7,Math.PI),At.reset(0,1,0);Ur.reset(),Ur.D=ls[Dt.diff]||ls.normal,Gs.clear(),re.snap(Q,At),ue.clearMarks(),Ce.hits=0,Ce.t=0,ds.classList.remove("show"),Vt.over=!1,ps.p.last=ps.f.last=-1}function ln(){so(),Hr(),it.on&&it.practice?Be("Practice: no damage","#15171f",!0):Dr()&&Be(`Round ${Vt.n}: fight!`,"#15171f",!0)}function sf(n,t,e,i,s,r,a,o){if(Ot.hitstop=t.hs??(t.launch?.12:.065),re.addTrauma(t.shake*(o?1:1.2)),ue.ring(e,i,s,t.launch?1.6:1),ue.splash(e,i,s,r,a,on,t.launch?12:5,t.launch?1.3:.9),ce.play("hit",t.launch?1:.55),t.launch&&!n.ko&&(!Ct.on||o)){Or(t.slam?.12:.28,.25),re.fovKick=-6;let c=Math.random()<.5?-1:1;t.slam?re.cinematic({dur:.8,yaw:c*.45,pitch:.35,dist:1.2,focus:n}):re.cinematic({dur:1.05,yaw:c*1.1,pitch:.05,dist:2.4,focus:n})}}function rf(n,t,e){Ot.hitstop=.045,re.addTrauma(.12),ue.ring(n,t,e,.8,9080732),ce.play("block")}function af(n,t,e,i){Ot.hitstop=.12,Or(.3,.3),re.addTrauma(.35),re.fovKick=-4,ue.ring(t,e,i,1.9,16777215),ue.ring(t,e,i,1.2,on),ce.play("parry"),Be("Parry!",Ri(n))}function V0(n,t){let e=n.pos.x-t[0]*n.r,i=n.pos.y+1.1,s=n.pos.z-t[1]*n.r;Ot.hitstop=.09,re.addTrauma(.55),re.cinematic({dur:.7,dist:-1.2,focus:n}),ue.ring(e,i,s,2),ue.decal(e-t[0]*.38,i,s-t[1]*.38,t[0],0,t[1],.9,on),ue.splash(e,i,s,t[0],t[1],on,14,1.2),ce.play("splat"),n===At&&(Ce.dmg+=4,Ce.t=1.4,gf()),Be("Wall splat!",Ri(n===Q?At:Q))}function W0(n){Ot.hitstop=.06,re.addTrauma(.45),ue.decal(n.pos.x,n.pos.y,n.pos.z,0,1,0,1.1,on),ue.splash(n.pos.x,n.pos.y+.2,n.pos.z,0,0,on,12,1),ce.play("bounce"),n===At&&(Ce.dmg+=3,Ce.t=1.4,gf()),Be("Ground bounce!",Ri(n===Q?At:Q))}function X0(n){let t=n.pos.y+1*n.scale;ue.puff(n.pos.x,t,n.pos.z,1.4*n.scale,8,on,.9),ue.ring(n.pos.x,t,n.pos.z,2.2*n.scale,16777215),ue.ring(n.pos.x,t,n.pos.z,1.4*n.scale,on),re.addTrauma(n===Q?.3:.2),ce.play("break"),Be("Break!",Ri(n))}function Y0(n){ue.ring(n.pos.x,n.pos.y+1,n.pos.z,1.2,n.mat.color.getHex()),ce.play("jump2"),Be("Recover!",Ri(n))}function w0(n){Ce.t<=0&&(Ce.hits=0,Ce.dmg=0),Ce.hits++,Ce.dmg+=n,Ce.t=1.4,gf()}function R0(n,t){it.on&&it.practice||(n.hp=Math.max(Dr()?0:1,n.hp-t),Dr()&&n.hp<=0&&!n.ko&&(n.ko=!0,ih(n)))}var Ot={paused:!0,paint:on,hitstop:0,slowT:0,slowScale:.25,timeScale:1,sfx:(n,t)=>ce.play(n,t),onHit(n,t,e,i,s,r){let a=t.pos.x-n.pos.x,o=t.pos.z-n.pos.z,c=Math.hypot(a,o);c<.01?(a=Math.sin(n.yaw),o=Math.cos(n.yaw)):(a/=c,o/=c);let l=e.dmg*Math.max(.4,1-.07*t.comboHits)*n.dmgOut(t,e);if(it.on){let u=Math.sin(t.yaw)*-a+Math.cos(t.yaw)*-o>.15,f=(t.state==="guard"||t.state==="blockstun")&&u&&!e.guardBreak&&!e.unblockable?"block":"hit",g=++it.hitId;return it.pending.set(g,{dx:a,dz:o,x:i,y:s,z:r,guess:f}),Ft.send({t:"hit",id:g,mv:e.name,dx:a,dz:o,dmg:l,x:i,y:s,z:r}),n.gainUlt(f==="block"?l*.3:l),f==="block"?rf(i,s,r):(w0(l),to.dmg+=l,sf(t,e,i,s,r,a,o,!0)),f}let h=t.receive(e,a,o,l,Dr());if(h==="parry")return n.stagger(-a,-o),af(t,i,s,r),t.mods.counter&&(t.counterT=.12,t.counterFoe=n),h;if(h==="block")return n.gainUlt(l*.3),rf(i,s,r),h;if(n.gainUlt(l),n===Q&&(w0(l),to.dmg+=l),Ct.on&&n===Q){Ct.addHit(l);let u=Ct.run.mods.leech;u&&(Q.hp=Math.min(Q.maxHp,Q.hp+l*u))}return sf(t,e,i,s,r,a,o,n===Q),t.brokeGuard&&Be("Guard break!",Ri(n)),t.ko&&ih(t),h},onDodge(n){if(it.on){ce.play("dodge"),Ft.send({t:"fx",k:"dodge"});return}n===Q&&(Or(.45,.3),re.fovKick=5,Be("Dodge!",Ri(Q))),ce.play("dodge")},onChase(n){ce.play("chase"),n===Q&&(re.fovKick=9),it.on&&n===Q&&Ft.send({t:"fx",k:"chase"})},onBreak(n){X0(n),it.on&&n===Q&&Ft.send({t:"fx",k:"break"})},onTech(n){Y0(n),it.on&&n===Q&&Ft.send({t:"fx",k:"tech"})},onWallSplat(n,t){V0(n,t),it.on&&n===Q&&Ft.send({t:"fx",k:"splat",n:t}),R0(n,4)},onBounce(n){W0(n),it.on&&n===Q&&Ft.send({t:"fx",k:"bounce"}),R0(n,3)},onKnockdown(n,t){re.addTrauma(Math.min(.3,t*.015)),ce.play("thud",Math.min(1,t/15)),it.on&&n===Q&&Ft.send({t:"fx",k:"down",v:t})},onUlt(n,t){q0(n,t),it.on&&n===Q&&Ft.send({t:"fx",k:"ult",id:t.id})},shoot(n,t,e,i,s,r,a){let o=n===Q?At:Q;Gs.spawn(n,o,t,e,i,s,r,a,!it.on||n===Q),ce.play("kunai"),it.on&&n===Q&&Ft.send({t:"fx",k:"kunai",p:[t,e,i],v:[s,r,a]})},shock(n,t,e,i,s,r){$0(t,e,i,s,r),it.on&&n===Q&&Ft.send({t:"fx",k:"shock",p:[t,e,i],r:s,big:!!r})},smoke(n){J0(n),it.on&&n===Q&&Ft.send({t:"fx",k:"smoke"})},cry(n){Z0(n),it.on&&n===Q&&Ft.send({t:"fx",k:"cry"})},blink(n,t){ue.ghost(n),K0(t,n.pos),it.on&&n===Q&&Ft.send({t:"fx",k:"blink",p:[t.x,t.y,t.z]})},grab(n,t){let e=n.dir,i=n.pos.x+e.x*.45,s=n.pos.y+1.75,r=n.pos.z+e.z*.45;return ce.play("grab"),it.on?n!==Q?!1:(Ft.send({t:"grab",p:[i,s,r],y:n.yaw}),!0):(t.grabbedAt(i,s,r,n.yaw),!0)}};function q0(n,t){Be(`${t.name}!`,Ri(n),!0),ce.play("ult"),re.cinematic({dur:1.3,yaw:(Math.random()<.5?-1:1)*.9,pitch:.15,dist:1.4,focus:n}),re.fovKick=-8,re.addTrauma(.25),ue.ring(n.pos.x,n.pos.y+1.1,n.pos.z,2.2,n.mat.color.getHex()),Or(.3,.35)}function $0(n,t,e,i,s){ue.shock(n,t,e,i,s),ue.ring(n,t+.6,e,s?3:1.8),re.addTrauma(s?.75:.4),ce.play("shock")}function J0(n){ue.puff(n.pos.x,n.pos.y+.3,n.pos.z,1.6,9),ue.ring(n.pos.x,n.pos.y+1,n.pos.z,1.4,3816774),ce.play("blink")}function Z0(n){ue.ring(n.pos.x,n.pos.y+1.2,n.pos.z,2.4,15906565),ue.shock(n.pos.x,n.pos.y,n.pos.z,3,!1),re.addTrauma(.25),ce.play("ult"),Be("War Cry!",Ri(n))}function K0(n,t){ue.ring(n.x,n.y+1,n.z,1.3),ue.ring(t.x,t.y+1,t.z,1.3),ce.play("blink")}function Or(n,t){it.on||(Ot.slowT=Math.max(Ot.slowT,n),Ot.slowScale=t)}function ih(n){if(Ct.on){Ct.ko(n)?(Or(.9,.2),Ot.hitstop=.15,re.addTrauma(.7),re.cinematic({dur:2.2,yaw:1.2,pitch:.1,dist:2.5,focus:Q}),ce.play("ko"),Be("K.O.!","#d23a2f",!0)):n!==Q&&ce.play("thud",1);return}Vt.over||(Vt.over=!0,Vt.t=3.2,n===At?Vt.winsP++:Vt.winsF++,Xn(),Or(.9,.2),Ot.hitstop=.15,re.addTrauma(.7),re.cinematic({dur:2.2,yaw:(Math.random()<.5?-1:1)*1.3,pitch:.1,dist:2.5,focus:n}),ce.play("ko"),Be(n===At?"K.O.! You win":"K.O.!",Ri(n===At?Q:At),!0),it.on&&n===Q&&Ft.send({t:"ko"}),tM(n!==Q))}function eM(n){if(!(!n||typeof n!="object"))switch(n.t){case"cls":P0(n.c,n.w,n.lv,n.nd,n.eq);break;case"grab":{let t=Array.isArray(n.p)?n.p.map(e=>+e||0):null;t&&Q.hittable()&&Q.iframes<=0&&!Vt.over&&Q.grabbedAt(t[0],t[1],t[2],+n.y||0,.9);break}case"hello":typeof n.c=="string"&&Oe[n.c]&&P0(n.c,n.w,n.lv,n.nd,n.eq),it.host&&(Ft.send({t:"round",n:Vt.n,practice:it.practice,fair:it.fair,wins:[0,0]}),ln());break;case"round":if(!it.host){it.practice=!!n.practice,it.fair=!!n.fair,Vt.n=n.n|0||1;let t=Array.isArray(n.wins)?n.wins:[0,0];Vt.winsP=t[1]|0,Vt.winsF=t[0]|0,Xn(),ln()}break;case"hit":{let t=Ni[n.mv];if(!t)break;let e=u=>Number.isFinite(+u)?+u:0,i=e(n.dx),s=e(n.dz),r=e(n.x),a=e(n.y),o=e(n.z),c=Math.hypot(i,s)||1,l="miss";if((!t.grab||Q.state==="grabbed")&&(Q.hittable()||Q.state==="grabbed")&&!Vt.over){let u=it.practice?0:Math.min(30,Math.max(0,e(n.dmg)));l=Q.receive(t,i/c,s/c,u,!it.practice),l==="parry"?(af(Q,r,a,o),Q.mods.counter&&(Q.counterT=.12,Q.counterFoe=At)):l==="block"?rf(r,a,o):(sf(Q,t,r,a,o,i/c,s/c,!1),Q.brokeGuard&&(Be("Guard break!",Ri(At)),Ft.send({t:"fx",k:"gbreak"})),Q.ko&&ih(Q))}Ft.send({t:"hitres",id:n.id,res:l});break}case"hitres":{let t=it.pending.get(n.id);it.pending.delete(n.id),t&&n.res==="parry"&&(Q.stagger(-t.dx,-t.dz),af(At,t.x,t.y,t.z));break}case"fx":if(n.k==="splat"&&Array.isArray(n.n))V0(At,[+n.n[0]||0,+n.n[1]||0]);else if(n.k==="bounce")W0(At);else if(n.k==="tech")Y0(At);else if(n.k==="break")X0(At),Q.state==="skill"&&Q.skill&&(Q.skill.broken=!0);else if(n.k==="chase")ce.play("chase");else if(n.k==="down")ce.play("thud",Math.min(1,(+n.v||5)/15)),re.addTrauma(.1);else if(n.k==="dodge")ce.play("dodge"),Be("Dodge!",Ri(Q));else if(n.k==="ult"&&Mn[n.id])q0(At,Mn[n.id]);else if(n.k==="kunai"&&Array.isArray(n.p)&&Array.isArray(n.v)){let[t,e,i]=n.p.map(o=>+o||0),[s,r,a]=n.v.map(o=>+o||0);Gs.spawn(At,Q,t,e,i,s,r,a,!1),ce.play("kunai")}else if(n.k==="shock"&&Array.isArray(n.p)){let[t,e,i]=n.p.map(s=>+s||0);$0(t,e,i,Math.min(6,+n.r||2),!!n.big)}else if(n.k==="blink"&&Array.isArray(n.p)){let[t,e,i]=n.p.map(s=>+s||0);K0({x:t,y:e,z:i},At.pos)}else n.k==="gbreak"?Be("Guard break!",Ri(Q)):n.k==="smoke"?J0(At):n.k==="cry"&&Z0(At);break;case"ko":At.ko=!0,ih(At);break;case"bye":lh("Your friend left the match.");break;default:break}}function iM(n){!it.on||!it.host||it.practice===n||(it.practice=n,Vt.n=1,Vt.winsP=Vt.winsF=0,Xn(),Ft.send({t:"round",n:1,practice:n,fair:it.fair,wins:[0,0]}),ln())}function nM(n){!it.on||!it.host||it.fair===n||(it.fair=n,Vt.n=1,Vt.winsP=Vt.winsF=0,Xn(),Ft.send({t:"round",n:1,practice:it.practice,fair:n,wins:[0,0]}),ln())}var an={tx:0,tz:0,has:!1,wait:1};function sM(n){if(At.state!=="move")return{mx:0,mz:0};if(an.wait-=n,!an.has){if(an.wait>0)return{mx:0,mz:0};an.tx=(Math.random()-.5)*28,an.tz=(Math.random()-.5)*28,an.has=!0}let t=an.tx-At.pos.x,e=an.tz-At.pos.z,i=Math.hypot(t,e);return i<.8||an.wait<-6?(an.has=!1,an.wait=.8+Math.random()*1.6,{mx:0,mz:0}):{mx:t/i*.55,mz:e/i*.55,jump:Math.random()<n*.35,jumpHeld:!0}}function rM(n){return Dt.opp==="fight"?Vt.over?{}:Ur.update(n):Dt.opp==="wander"?sM(n):{}}function jl(n,t,e){if(n.state==="down"||t.state==="down"||n.state==="chase"||t.state==="chase"||Math.abs(n.pos.y-t.pos.y)>1.7)return;let i=n.pos.x-t.pos.x,s=n.pos.z-t.pos.z,r=Math.hypot(i,s),a=.78;if(r>=a)return;r<1e-4?(i=-Math.sin(n.yaw),s=-Math.cos(n.yaw)):(i/=r,s/=r);let o=a-r,c=e?1:t.state==="launched"?.2:n.state==="launched"?.8:.5;n.pos.x+=i*o*c,n.pos.z+=s*o*c,Fi.resolveXZ(n.pos,n.r,n.h),!e&&(t.pos.x-=i*o*(1-c),t.pos.z-=s*o*(1-c),Fi.resolveXZ(t.pos,t.r,t.h))}function j0(){mf.setPixelRatio(Math.min(devicePixelRatio,Dt.quality==="high"?2:1))}function Q0(){let n=innerWidth,t=innerHeight;mf.setSize(n,t,!1),Nr.aspect=n/t,re.setAspect(n/t),Nr.updateProjectionMatrix()}addEventListener("resize",Q0);j0();Q0();var of=Dt.opp,cf=Dt.diff,A0=Dt.foeCls,C0=Dt.match;function tg(){re.preset=bl[Dt.cam]||bl.normal,re.shakeOn=Dt.shake==="on",ce.on=Dt.sound==="on",Ur.D=ls[Dt.diff]||ls.normal,j0();for(let n of document.querySelectorAll("[data-set]"))n.setAttribute("aria-pressed",String(Dt[n.dataset.set]===n.dataset.val));Hr()}var hn=bt("start"),gi=bt("menu"),_f=bt("go"),ro=bt("net"),lf=matchMedia("(pointer: coarse)").matches?"touch":"keys";function eg(n){document.body.classList.toggle("touch",n==="touch")}Pe.onDevice=n=>{n!==lf&&(lf=n,eg(n))};eg(lf);function ig(){it.on||(Ot.paused=!0),Pe.enabled=!1,Pe.releaseAll(),gi.hidden=!1}function yf(){gi.hidden=!0,Ot.paused=!1,Pe.enabled=!0,!it.on&&(Dt.opp!==of||Dt.diff!==cf||Dt.foeCls!==A0||Dt.match!==C0)&&(of=Dt.opp,cf=Dt.diff,A0=Dt.foeCls,C0=Dt.match,Vt.winsP=Vt.winsF=0,Vt.n=1,Xn(),ln())}_f.addEventListener("click",()=>{ce.unlock(),hn.hidden=!0,ch(),Ot.paused=!1,Pe.enabled=!0,ln()});bt("wavesBtn").addEventListener("click",()=>{ce.unlock(),hn.hidden=!0,oh()});var eo=bt("pick"),ao=bt("over");function ng(){let n=sh(),t=Ct.run.mods,e={...n.mods};e.dmg+=t.dmg,e.hp+=t.hp,e.def=Math.min(.5,e.def+t.def),e.spd+=t.spd,e.cdr=Math.min(.6,e.cdr+t.cdr),e.ult+=t.ult,e.airDash+=t.airDash,Q.setClass(Br(),{...n,mods:e}),ah()}function oh(){At.setVisible(!1),Ur.reset(),Gs.clear(),ue.clearMarks(),Vt.over=!1,Ct.start(),Q.foesNear=()=>Ct.alive(),Q.maxHp=0,ng(),Q.reset(0,0,Math.PI),ze=null,re.snap(Q,Qd),to.dmg=0,Ce.hits=0,Ce.t=0,ds.classList.remove("show"),ps.p.last=ps.f.last=-1,eo.hidden=!0,ao.hidden=!0,Ot.paused=!1,Ot.slowT=0,Pe.enabled=!0,Hr()}function ch(){Ct.on&&(Ct.stop(),Q.foesNear=null,ze=null,At.setVisible(!0),eo.hidden=!0,ao.hidden=!0,Hr())}function aM(n){Ot.paused=!0,Pe.enabled=!1,Pe.releaseAll(),bt("pickTitle").textContent=`Wave ${n} clear!`,bt("pickList").innerHTML=Ct.choices().map(t=>`<button class="pickBtn" data-pick="${t.id}"><strong>${t.name}</strong><span>${t.desc}</span>${Ct.run.picks[t.id]?`<small>Have \xD7${Ct.run.picks[t.id]}</small>`:""}</button>`).join(""),bt("pickStats").textContent=`Score ${Ct.run.score.toLocaleString()} \xB7 ${Ct.run.kills} knocked out \xB7 health ${Math.round(Q.hp)}/${Q.maxHp}`,eo.hidden=!1}eo.addEventListener("click",n=>{let t=n.target.closest("[data-pick]");if(!t||!Ct.on||Ct.state!=="pick")return;Ct.pick(t.dataset.pick);let e=Ct.run.mods.heal;Ct.run.mods.heal=0,ng(),e&&(Q.hp=Math.min(Q.maxHp,Q.hp+Q.maxHp*e)),eo.hidden=!0,Ot.paused=!1,Pe.enabled=!0,Ct.next()});function sg(){let n=Ct.run,t=Dt.cls,e=n.xp;n.xp=0;let i=cn.entry(t).best||0,s=cn.setBest(t,n.score);return e>0&&G0(e,`${Ct.wave-(Ct.state==="over"||Ct.state==="done"?1:0)} waves`),{xp:e,best:Math.max(i,n.score),isBest:s}}function oM(){Ot.paused=!0,Pe.enabled=!1,Pe.releaseAll();let n=Ct.run,t=sg();bt("ovWave").textContent=Ct.wave,bt("ovScore").textContent=n.score.toLocaleString(),bt("ovXp").textContent=`+${t.xp}`,bt("ovXpCls").textContent=`XP for ${Br().name}`,bt("ovBest").textContent=t.isBest&&n.score>0?"New best score for this class!":`Best: ${t.best.toLocaleString()}`,ao.hidden=!1}bt("ovAgain").addEventListener("click",()=>{ao.hidden=!0,oh()});bt("ovMenu").addEventListener("click",()=>{ao.hidden=!0,ch(),Q.reset(0,7,Math.PI),hn.hidden=!1});bt("quitRun").addEventListener("click",()=>{gi.hidden=!0,Ct.on&&(Ct.run.xp+=Math.round(Ct.run.dmg*.2),sg()),ch(),Ot.paused=!0,Pe.enabled=!1,ln(),hn.hidden=!1});bt("gear").addEventListener("click",()=>{ce.unlock(),ig()});bt("resume").addEventListener("click",yf);bt("reset").addEventListener("click",()=>{if(Ct.on){gi.hidden=!0,oh();return}Vt.winsP=Vt.winsF=0,Vt.n=1,Xn(),of=Dt.opp,cf=Dt.diff,gi.hidden=!0,Ot.paused=!1,Pe.enabled=!0,ln()});bt("leave").addEventListener("click",()=>{gi.hidden=!0,lh("")});gi.addEventListener("click",n=>{let t=n.target.closest("[data-set]");t&&(Dt[t.dataset.set]=t.dataset.val,pf(),tg(),t.dataset.set==="cls"&&dh(t.dataset.val));let e=n.target.closest("[data-wpn]");e&&bf(e.dataset.wpn,e.dataset.val),n.target.closest("#editLayout")&&(gi.hidden=!0,no.enter());let i=n.target.closest("[data-match]");i&&!i.disabled&&iM(i.dataset.match==="practice");let s=n.target.closest("[data-fair]");s&&!s.disabled&&nM(s.dataset.fair==="on"),n.target.closest("#menuSkills")&&(gi.hidden=!0,Sf="menu",Mf.open(Dt.cls)),n.target===gi&&yf()});addEventListener("keydown",n=>{if(n.code==="Escape"||n.code==="KeyP"){if(!hn.hidden||!ro.hidden)return;gi.hidden?ig():yf()}});var tR=bt("netMsg"),L0=bt("netErr"),hf=bt("codeBox"),cM=bt("code"),fs=bt("hostBtn"),Ir=bt("joinBtn"),Hs=bt("codeIn"),uf=bt("startMsg"),Fr=0;function nh(n){L0.textContent=n,L0.hidden=!n}function io(){nh(""),hf.hidden=!0,fs.hidden=!1,fs.disabled=Ir.disabled=Hs.disabled=!1,Ir.textContent="Join",fs.textContent="Host a match"}function rg(){bt("netBody").hidden=!0,bt("netBlocked").hidden=!1}bt("online").addEventListener("click",()=>{ce.unlock(),uf.hidden=!0,io(),g0()&&rg(),hn.hidden=!0,ro.hidden=!1});bt("netBack").addEventListener("click",()=>{Ft&&!it.on&&(Ft.close(),Ft=null),clearTimeout(Fr),ro.hidden=!0,hn.hidden=!1});function ag(){return Ft&&Ft.close(),Ft=new Yl,Ft.on.msg=eM,Ft.on.snap=n=>{n&&typeof n=="object"&&Array.isArray(n.p)&&Array.isArray(n.c)&&rh.push(n)},Ft.on.ready=n=>lM(n==="host"),Ft.on.close=n=>lh(n?"Your friend disconnected.":""),Ft.on.error=n=>{clearTimeout(Fr),io();let t=n&&n.type;if((t==="network"||t==="server-error"||t==="socket-error"||t==="browser-incompatible")&&!/github\.io$/.test(location.hostname)){rg();return}nh(x0(n))},Ft}fs.addEventListener("click",()=>{io(),fs.disabled=!0,fs.textContent="Getting a code\u2026";let n=ag();n.on.code=t=>{cM.textContent=t,hf.hidden=!1,fs.hidden=!0,hf.scrollIntoView({block:"nearest"})},n.host()});Hs.addEventListener("input",()=>{Hs.value=$l(Hs.value)});Hs.addEventListener("keydown",n=>{n.key==="Enter"&&Ir.click()});Ir.addEventListener("click",()=>{let n=$l(Hs.value);if(n.length!==4){nh("Codes are 4 letters.");return}io(),Ir.disabled=fs.disabled=Hs.disabled=!0,Ir.textContent="Joining\u2026",ag().join(n),clearTimeout(Fr),Fr=setTimeout(()=>{Ft&&!Ft.ready&&(Ft.close(),Ft=null,io(),nh("Couldn't connect. Check the code, or try again. Some networks block direct connections."))},15e3)});function lM(n){clearTimeout(Fr),it.on=!0,it.host=n,it.practice=!0,it.fair=!1,it.seq=0,it.pending.clear(),Vt.n=1,Vt.winsP=Vt.winsF=0,Vt.over=!1,Xn(),F0(!n),ro.hidden=!0,hn.hidden=!0,gi.hidden=!0,Ot.paused=!1,Ot.slowT=0,Ot.timeScale=1,Pe.enabled=!0,so(),Hr(),Ft.send(df("cls")),n||Ft.send({...df("hello"),v:5}),Be("Connected!","#15171f",!0)}function lh(n){clearTimeout(Fr);let t=it.on;if(Ft){let e=Ft;Ft=null,e.close()}it.on=!1,it.fair=!1,it.pending.clear(),rh.clear(),Gs.clear(),At.puppetMode=!1,At.ghostNet=!1,At.atk=null,!(!t&&!n)&&(F0(!1),Vt.n=1,Vt.winsP=Vt.winsF=0,Vt.over=!1,Xn(),Ot.paused=!0,Pe.enabled=!1,Pe.releaseAll(),gi.hidden=!0,ro.hidden=!0,uf.textContent=n,uf.hidden=!n,hn.hidden=!1,so(),Hr())}addEventListener("pagehide",()=>{Ft&&Ft.close()});var vf=bt("classes");function hh(){vf.innerHTML=Mi.map(n=>{let t=Ti(n,zr(n)),e=Object.entries(t.stats).map(([r,a])=>`<span class="stat"><small>${r}</small><i><b style="width:${Math.round(a*100)}%"></b></i></span>`).join(""),i=os(n),s=i.length?`<div class="seg wpn" role="group" aria-label="${t.name} weapon">${i.map(r=>`<button data-wpn="${n}" data-val="${r}" aria-pressed="${r===t.weapon}">${Oe[n].weapons[r].name}</button>`).join("")}</div>`:"";return`<div class="clsWrap"><button class="clsCard" data-cls="${n}" aria-pressed="${n===Dt.cls}"><strong>${t.name} <small class="lvl">Lv ${cn.level(n)}</small></strong><span class="blurb">${t.blurb}</span><span class="stats">${e}</span></button>${s}</div>`}).join("")}var og=bt("wpnRows");og.innerHTML=Mi.filter(n=>os(n).length).map(n=>`<div class="setting"><span>${Oe[n].name} weapon</span><div class="seg">${os(n).map(t=>`<button data-wpn="${n}" data-val="${t}">${Oe[n].weapons[t].name}</button>`).join("")}</div></div>`).join("");function cg(){for(let n of og.querySelectorAll("[data-wpn]"))n.setAttribute("aria-pressed",String(Ti(n.dataset.wpn,zr(n.dataset.wpn)).weapon===n.dataset.val))}function uh(){Q.setClass(Br(),sh()),ah(),xf(),it.on&&Ft&&Ft.send(df("cls"))}function df(n){let t=cn.entry(Dt.cls);return{t:n,c:Dt.cls,w:zr()||null,lv:cn.level(Dt.cls),nd:t.nodes,eq:sh().abilities.slice(0,2)}}function dh(n){if(Oe[n]){Dt.cls=n,pf();for(let t of vf.querySelectorAll("[data-cls]"))t.setAttribute("aria-pressed",String(t.dataset.cls===n));for(let t of document.querySelectorAll('[data-set="cls"]'))t.setAttribute("aria-pressed",String(t.dataset.val===n));uh()}}function bf(n,t){!Oe[n]||!os(n).includes(t)||(Dt.wpn={...Dt.wpn,[n]:t},pf(),hh(),cg(),n===Dt.cls&&uh())}function P0(n,t,e,i,s){let r=Oe[n]?n:"brawler",a=Math.min(20,Math.max(1,Math.floor(+e||1)));Pr={c:r,w:typeof t=="string"?t:null,lv:a,nd:Tr(r,i,a),eq:Array.isArray(s)&&s.length===2?s.map(String):null},At.setClass(Ti(Pr.c,Pr.w),lg()),xf()}function lg(){let n=Pr;return sn(n.c,Ti(n.c,n.w),{level:n.lv||1,nodes:n.nd||{},eq:n.eq,fair:it.fair})}vf.addEventListener("click",n=>{let t=n.target.closest("[data-wpn]");if(t){bf(t.dataset.wpn,t.dataset.val);return}let e=n.target.closest("[data-cls]");e&&dh(e.dataset.cls)});hh();cg();dh(Dt.cls);ah();var Sf="start",Mf=new Zl({progress:cn,loadoutOf:n=>Ti(n,zr(n)),onChange:n=>{hh(),n===Dt.cls&&uh()},onClose:()=>{Sf==="menu"?gi.hidden=!1:hn.hidden=!1}});bt("skillsBtn").addEventListener("click",()=>{ce.unlock(),hn.hidden=!0,Sf="start",Mf.open(Dt.cls)});no.onDone=()=>{gi.hidden=!1};bt("ghLink").href=m0;Pe.enabled=!1;tg();so();Xn();_f.disabled=!1;_f.textContent="Versus AI";var ff=[bt("arrow")];for(let n=0;n<2;n++){let t=ff[0].cloneNode();t.removeAttribute("id"),t.classList.add("arrow2"),document.body.appendChild(t),ff.push(t)}var Ql=new k;function hM(n,t){t.chest(Ql).project(Nr);let e=Ql.z>1,i=Ql.x,s=Ql.y;e&&(i=-i,s=-s);let r=e||Math.abs(i)>.95||Math.abs(s)>.95;if(n.classList.toggle("show",r),!r)return;let a=Math.atan2(s,i),o=innerWidth/2,c=innerHeight/2,l=Math.min((o-46)/Math.abs(Math.cos(a)||1e-6),(c-46)/Math.abs(Math.sin(a)||1e-6));n.style.transform=`translate(${o+Math.cos(a)*l}px, ${c-Math.sin(a)*l}px) translate(-50%,-50%) rotate(${-a}rad)`}function uM(){let n=Ct.on?Ct.alive().sort((t,e)=>Wn(t)-Wn(e)).slice(0,3):[At];ff.forEach((t,e)=>{n[e]?hM(t,n[e]):t.classList.remove("show")})}var kr=new jt(new Es(.17,.34,3),new Ue({color:15906565}));kr.rotation.x=Math.PI;kr.visible=!1;Ai.add(kr);var Lr={n:bt("wvN"),left:bt("wvLeft"),score:bt("wvScore"),mul:bt("wvMul"),last:""};function dM(){let n=Ct.run,t=U0(),e=`${Ct.wave}|${Ct.left()}|${n.score}|${t.toFixed(1)}|${Ct.boss?1:0}`;e!==Lr.last&&(Lr.last=e,Lr.n.textContent=`Wave ${Ct.wave}`,Lr.left.textContent=`${Ct.left()} left`,Lr.score.textContent=n.score.toLocaleString(),Lr.mul.textContent=t>1.001?`\xD7${t.toFixed(1)}`:"",document.body.classList.toggle("boss",!!Ct.boss),Ct.boss&&(z0.textContent="Boss"))}var fM=bt("fps"),I0=performance.now(),th=0,Jd=0,k0=!1;function pM(n,t){it.on&&(Ot.hitstop=Math.min(Ot.hitstop,.06));let e=0;if(Ot.paused?e=0:Ot.hitstop>0?Ot.hitstop-=n:(Ot.slowT>0?(Ot.slowT-=n,Ot.timeScale=Ot.slowScale):Ot.timeScale+=(1-Ot.timeScale)*(1-Math.exp(-5*n)),e=n*Ot.timeScale),it.on){if(At.puppet(rh.sample(),n,Fi),e>0){let i=Math.ceil(e/.016666666666666666),s=e/i;for(let r=0;r<i;r++)Q.update(s,Fi,At,Ot),jl(Q,At,!0)}it.sendAcc+=n,Ft&&it.sendAcc>=1/60&&(it.sendAcc=0,Ft.sendSnap(Q.snapshot(++it.seq))),Ft&&performance.now()-Ft.lastRecv>6e3&&lh("Your friend disconnected.")}else if(Ct.on){if(WS(n),t.target&&O0(),e>0){Ct.tick(e);let i=Ct.activeSlots().map(a=>a.f);ue.budget=Math.max(.4,1-.12*Math.max(0,i.length-1));let s=Math.ceil(e/(1/60)),r=e/s;for(let a=0;a<s;a++){Q.update(r,Fi,ze,Ot);for(let o of i)o.update(r,Fi,Q,Ot);for(let o of i)jl(Q,o,!1);for(let o=0;o<i.length;o++)for(let c=o+1;c<i.length;c++)jl(i[o],i[c],!1)}}}else if(e>0){ue.budget=1,At.feed(rM(e));let i=Math.ceil(e/(1/60)),s=e/i;for(let r=0;r<i;r++)Q.update(s,Fi,At,Ot),At.update(s,Fi,Q,Ot),jl(Q,At,!1)}if(e>0){let i=Ct.on?Ct.alive().some(s=>s.state==="launched"||s.state==="hitstun"):At.state==="launched"||At.state==="hitstun";Ce.t>0&&!i&&(Ce.t-=e),Ce.t<=0&&ds.classList.contains("show")&&ds.classList.remove("show"),!it.on&&!Ct.on&&!Dr()&&At.state==="move"&&Ce.t<=0&&(At.hp=At.maxHp)}return Gs.update(e,Ot),e}function hg(n){requestAnimationFrame(hg);let t=Math.min(.05,Math.max(0,(n-I0)/1e3));I0=n;let e=Pe.poll(t),i=re.yaw,s=-Math.cos(i)*e.mx+Math.sin(i)*e.my,r=Math.sin(i)*e.mx+Math.cos(i)*e.my;!Ot.paused&&!(Vt.over&&Q.ko)&&Q.feed({mx:s,mz:r,jump:e.jump,jumpHeld:e.jumpHeld,attack:e.attack,dash:e.dash,guard:e.guard,s1:e.s1,s2:e.s2,ult:e.ult});let a=0,o=!it.on&&Ot.warp>1?Ot.warp|0:1;for(let u=0;u<o;u++)Ot.bot&&!Ot.paused&&Q.feed(Ot.bot(t)),a=pM(t,u===0?e:{});if(Vt.over&&!Ot.paused&&(Vt.t-=t,Vt.t<=0&&(it.on?it.host?(Vt.n++,Ft.send({t:"round",n:Vt.n,practice:it.practice,fair:it.fair,wins:[Vt.winsP,Vt.winsF]}),ln()):Vt.t=.5:(Vt.n++,ln()))),tf>0&&(tf-=t)<=0&&Bs.classList.remove("pop"),Qa&&n/1e3>=Qa.at){let u=Qa;Qa=null,Be(u.text,u.color,!0)}nf>0&&(nf-=t)<=0&&(Be(H0,"#f2b705",!0),ce.play("ult")),ef>0&&(ef-=t)<=0&&ja.classList.remove("show");let c=Ct.on?ze:At,l=!Ot.paused&&!!c&&Q.canChase(c);if(l!==k0&&(k0=l,$S.classList.toggle("cue",l),JS.classList.toggle("cue",l),qS.classList.toggle("show",l)),Q.trail.update(t),At.trail.update(t),Ct.on)for(let u of Ct.activeSlots())u.f.trail.update(t);jS(),E0(ps.p,Q),E0(ps.f,Ct.on&&Ct.boss||At),ue.update(a>0?a:it.on?t:0,t,Nr);let h=At;Ct.on?(dM(),ze?h=ze:(Qd.pos.set(Q.pos.x+Math.sin(re.yaw)*40,Q.pos.y,Q.pos.z+Math.cos(re.yaw)*40),h=Qd),kr.visible=!!ze,ze&&kr.position.set(ze.pos.x,ze.pos.y+2.45*ze.scale+Math.sin(n/160)*.08,ze.pos.z)):kr.visible=!1,re.update(Ot.paused?0:t,Q,h,Ot.paused?{camDX:0,camDY:0}:e),uM(),mf.render(Ai,Nr),th+=t,Jd++,th>.5&&(fM.textContent=`${Math.round(Jd/th)} fps`,th=0,Jd=0)}requestAnimationFrame(hg);window.__sf={MOVES:Ni,player:Q,foe:At,dummy:At,cam:re,game:Ot,input:Pe,ai:Ur,round:Vt,settings:Dt,online:it,layout:no,shots:Gs,CLASSES:Oe,pickWeapon:bf,pickClass:dh,progress:cn,skillsUI:Mf,applyMine:uh,resetPositions:so,startRound:ln,waves:Ct,startWaves:oh,stopWaves:ch,cycleTarget:O0,get target(){return ze},get net(){return Ft}};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
