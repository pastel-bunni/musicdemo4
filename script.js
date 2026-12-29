const release=new Date('2027-03-12T00:00');function tick(){let s=Math.max(0,(release-Date.now())/1000|0);count.textContent=s?`${s/86400|0}d ${s/3600%24|0}h ${s/60%60|0}m ${s%60}s`:'Out now!'}tick();setInterval(tick,1000);
let n=0,total=0;document.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>{n++;total+=+b.dataset.p;bag.textContent=`Bag: ${n} item${n>1?'s':''}, £${total}`});
