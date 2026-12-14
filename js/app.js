var C=[["Gadgets","গ্যাজেট","🎧"],["Food","খাবার","🍯"],["Fashion","ফ্যাশন ও স্টাইল","👗"],["Books","বই","📚"]];
var EM={Gadgets:"🎧",Food:"🍯",Fashion:"👗",Books:"📚"};
var D={in:60,out:120},P=[],f="all",q="",cart={},DEMO=!DB.on();
var DP=[["স্মার্টওয়াচ","Gadgets",1800,2400,1],["ব্লুটুথ ইয়ারবাড","Gadgets",950,1300,1],["নেকব্যান্ড","Gadgets",700,0,0],["হানি নাটস","Food",450,520,1],["জাফরানি হানি নাটস","Food",650,0,1],["ইনস্ট্যান্ট শরবত","Food",220,260,1],["পাঞ্জাবি","Fashion",1450,1800,1],["নারীদের থ্রি-পিস","Fashion",1900,0,1],["ইসলামিক বই","Books",320,380,1],["গল্পের বই","Books",280,0,1]];
function $(i){return document.getElementById(i)}
function tk(n){return "৳"+Number(n).toLocaleString("bn-BD")}
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
function load(){
  if(DEMO){P=DP.map(function(d,i){return {id:i+1,name:d[0],category:d[1],price:d[2],old_price:d[3],stock:d[4],is_demo:true,description:""}});grid();draw();return}
  $("demo").classList.add("hide");
  DB.get("settings?select=*").then(function(r){r.forEach(function(x){D[x.key=="delivery_in"?"in":"out"]=+x.value});draw()});
  DB.get("products?select=*&order=is_popular.desc,id.desc").then(function(r){P=r;grid();draw()}).catch(function(){$("g").innerHTML='<div class="em">পণ্য লোড হয়নি। একটু পরে আবার চেষ্টা করুন।</div>'});
}
function cats(){$("cats").innerHTML=C.map(function(c){return '<button class="cat'+(f==c[0]?' on':'')+'" data-c="'+c[0]+'"><em>'+c[2]+'</em><b>'+c[1]+'</b><small>'+c[0]+'</small></button>'}).join("")}
function grid(){var h=P.filter(function(p){return(f=="all"||p.category==f)&&p.name.toLowerCase().indexOf(q)>-1}).map(function(p){var ok=p.stock>0;
  return '<div class="p"><div class="im">'+(p.is_demo?'<span class="dm">DEMO</span>':'')+(p.image_url?'<img class="ph" alt="'+esc(p.name)+'" src="'+esc(p.image_url)+'">':EM[p.category])+'</div><div class="pb"><div class="pn">'+esc(p.name)+'</div><div class="pd">'+esc(p.description||p.category)+'</div><div class="pr">'+tk(p.price)+(p.old_price?'<s>'+tk(p.old_price)+'</s>':'')+'</div><div class="st'+(ok?'':' o')+'">'+(ok?'স্টকে আছে':'স্টক নেই')+'</div><button class="ad" data-a="'+p.id+'"'+(ok?'':' disabled')+'>কার্টে যোগ করুন</button></div></div>'}).join("");
  $("g").innerHTML=h||'<div class="em">কোনো পণ্য পাওয়া যায়নি</div>'}
function byId(i){return P.filter(function(p){return p.id==i})[0]}
function tot(){var n=0,s=0;Object.keys(cart).forEach(function(i){var p=byId(i);if(p){n+=cart[i];s+=cart[i]*p.price}});return {n:n,s:s,d:n?D[$("z").value]:0}}
function draw(){var ids=Object.keys(cart).filter(byId);$("ci").innerHTML=ids.length?ids.map(function(i){var p=byId(i),k=cart[i];return '<div class="ct"><div class="t">'+(p.image_url?'<img style="width:46px;height:46px;border-radius:10px;object-fit:cover" alt="" src="'+esc(p.image_url)+'">':EM[p.category])+'</div><div class="x"><b>'+esc(p.name)+'</b>'+tk(p.price)+'<br><button class="rm" data-r="'+i+'">সরিয়ে ফেলুন</button></div><div class="q"><button data-m="'+i+'">−</button>'+k+'<button data-p="'+i+'">+</button></div></div>'}).join(""):'<div class="em">কার্ট খালি। পণ্য যোগ করুন।</div>';
  var t=tot();$("cn").textContent=t.n;$("sb").textContent=tk(t.s);$("dl").textContent=tk(t.d);$("tt").textContent=tk(t.s+t.d)}
function msg(t,e){$("cm").innerHTML='<div class="msg'+(e?' e':'')+'">'+t+'</div>'}
function order(){
  var v=function(i){return $(i).value.trim()},t=tot();
  if(DEMO)return msg("এখনো Supabase যুক্ত হয়নি, তাই অর্ডার নেওয়া যাচ্ছে না।",1);
  if(!v("f_name")||!v("f_dis")||!v("f_upa")||!v("f_uni")||!v("f_adr"))return msg("* চিহ্নিত ঘরগুলো পূরণ করুন।",1);
  if(!/^01\d{9}$/.test(v("f_phone")))return msg("মোবাইল নম্বর ১১ সংখ্যার হতে হবে, যেমন 01XXXXXXXXX।",1);
  var items=Object.keys(cart).map(function(i){return {id:+i,qty:cart[i]}});
  $("pl2").disabled=true;msg("অর্ডার পাঠানো হচ্ছে…");
  DB.rpc("place_order",{p:{name:v("f_name"),phone:v("f_phone"),alt_phone:v("f_alt"),division:v("f_div"),district:v("f_dis"),upazila:v("f_upa"),thana:v("f_tha"),union_area:v("f_uni"),address:v("f_adr"),zone:$("z").value,items:items}})
  .then(function(no){var txt=encodeURIComponent("নতুন অর্ডার "+no+"\nনাম: "+v("f_name")+"\nফোন: "+v("f_phone")+"\nমোট: "+(t.s+t.d)+" টাকা");
    cart={};draw();$("co").querySelector(".fm").innerHTML='<div class="bx"><h2>✅ অর্ডার হয়েছে</h2>আপনার অর্ডার নম্বর: <b>'+esc(no)+'</b><br>আমরা শীঘ্রই ফোনে যোগাযোগ করব।<br><br><a class="sm" style="text-decoration:none;display:inline-block" target="_blank" rel="noopener" href="https://wa.me/'+window.ALFIDEX.WHATSAPP+'?text='+txt+'">WhatsApp-এ জানান</a> <button class="sm" onclick="location.reload()">নতুন কেনাকাটা</button></div>';load()})
  .catch(function(e){$("pl2").disabled=false;msg(esc(e.message),1)})}
document.addEventListener("click",function(e){var t=e.target.closest("button");if(!t)return;var d=t.dataset;
 if(d.c){f=f==d.c?"all":d.c;cats();grid()}
 if(d.a){cart[d.a]=(cart[d.a]||0)+1;draw()}
 if(d.p){cart[d.p]++;draw()}
 if(d.m){if(--cart[d.m]<1)delete cart[d.m];draw()}
 if(d.r){delete cart[d.r];draw()}
 if(t.id=="cb")document.body.classList.add("o");
 if(t.id=="x")document.body.classList.remove("o");
 if(t.id=="ck"){var n=tot();if(!n.n)return;document.body.classList.remove("o");$("os").innerHTML="পণ্য "+tk(n.s)+" + ডেলিভারি "+tk(n.d)+"<br><b>সর্বমোট "+tk(n.s+n.d)+"</b>";$("co").classList.remove("hide")}
 if(t.id=="cx")$("co").classList.add("hide");
 if(t.id=="pl2")order()});
$("sh").onclick=function(){document.body.classList.remove("o")};
$("s").oninput=function(){q=this.value.toLowerCase();grid()};
$("z").onchange=draw;
document.querySelector(".wa").href="https://wa.me/"+window.ALFIDEX.WHATSAPP;
cats();load();
                           
