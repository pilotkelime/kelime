(()=>{const J=window.__J,AB='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';
J.enc=function(k){const o=J.R[k];if(!o||o.err)return[];if(!o.c)return[k+'|S|'+o.n+'|'+o.e+'|0|'+JSON.stringify(o.o||[[0,o.d]])];let last=0,s='';const dec=[];for(const v of o.c){if(v==null){s+='__';dec.push(null);continue}const u=Math.round(v/.05),d=u-last;if(d<0||d>4094){s+='__';dec.push(null);continue}last=u;s+=AB[d>>6]+AB[d&63];dec.push(+(u*.05).toFixed(2))}
 const sum=dec.reduce((u,v,i)=>(u+(v==null?7:Math.round(v*20))*(i%13+1))%999983,0),out=[];for(let i=0,p=0;i<s.length;i+=900,p++)out.push(k+'|'+p+'|'+dec.length+'|'+o.e+'|'+sum+'|'+s.substr(i,900));return out};
J.keys=f=>Object.keys(J.R).filter(k=>!J.R[k].err&&(!f||f(k)));
J.save=()=>{try{localStorage.setItem('lxVidsyncR',JSON.stringify(J.R));return localStorage.getItem('lxVidsyncR').length}catch(e){return 'err '+e}};
})();'ok2'
