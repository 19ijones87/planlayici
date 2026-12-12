var C="kleos-v5";
var SHELL=["./","./index.html","./icon.png"];
self.addEventListener("install",function(e){e.waitUntil(caches.open(C).then(function(c){return c.addAll(SHELL.map(function(x){return new Request(x,{cache:"reload"})}))}));self.skipWaiting()});
self.addEventListener("activate",function(e){e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k!==C}).map(function(k){return caches.delete(k)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener("fetch",function(e){
  var r=e.request,u=new URL(r.url);
  if(r.method!=="GET"||u.origin!==self.location.origin)return;
  e.respondWith(new Promise(function(res){
    var settled=false;
    function fromCache(){return caches.match(r,{ignoreSearch:true}).then(function(m){return m||caches.match("./index.html")})}
    var t=setTimeout(function(){fromCache().then(function(m){if(m&&!settled){settled=true;res(m)}})},4000);
    fetch(r.mode==="navigate"?r.url:r,{cache:"no-cache"}).then(function(net){clearTimeout(t);if(net&&net.ok){var cp=net.clone();caches.open(C).then(function(c){c.put(r,cp)})}if(!settled){settled=true;res(net)}},function(){clearTimeout(t);fromCache().then(function(m){if(!settled){settled=true;res(m||Response.error())}})});
  }));
});
