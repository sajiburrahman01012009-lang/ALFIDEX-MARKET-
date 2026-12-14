function $(i){return document.getElementById(i)}
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
var ST=["Pending","Confirmed","Processing","Shipped","Delivered","Cancelled"],PR=[];
function say(t,e){$("m").innerHTML=t?'<div class="msg'+(e?' e':'')+'">'+esc(t)+'</div>':""}
function guard(p){return p.catch(function(e){if(/JWT|expired/i.test(e.message)){DB.logout();show()}say(e.message,1)})}
function show(){var ok=DB.on()&&DB.loggedIn();$("login").classList.toggle("hide",ok);$("app").classList.toggle("hide",!ok);$("lo").classList.toggle("hide",!ok);
  if(!DB.on())say("Supabase এখনো যুক্ত হয়নি (js/config.js দেখুন)।",1);if(ok){orders();prods();sets()}}
function orders(){guard(DB.get("orders?select=*&order=created_at.desc",true).then(function(r){
  $("to").innerHTML=r.length?r.map(function(o){return '<div class="bx"><b>'+esc(o.order_no)+'</b> · '+new Date(o.created_at).toLocaleString("bn-BD")+'<br>'+esc(o.name)+' · <a href="tel:'+esc(o.phone)+'">'+esc(o.phone)+'</a>'+(o.alt_phone?' / '+esc(o.alt_phone):'')+'<br>'+esc([o.address,o.union_area,o.thana,o.upazila,o.district,o.division].filter(Boolean).join(", "))+'<br>'+o.items.map(function(i){return esc(i.name)+' × '+i.qty}).join("<br>")+'<br>পণ্য ৳'+o.subtotal+' + ডেলিভারি ৳'+o.delivery_charge+' = <b>৳'+o.total+'</b><br><select data-o="'+o.id+'">'+ST.map(function(s){return '<option'+(s==o.status?' selected':'')+'>'+s+'</option>'}).join("")+'</select></div>'}).join(""):'<div class="em">এখনো কোনো অর্ডার নেই</div>'}))}
function prods(){guard(DB.get("products?select=*&order=id.desc",true).then(function(r){PR=r;
  $("pl").innerHTML='<table class="tb">'+r.map(function(p){return '<tr><td>'+esc(p.name)+'<br>'+esc(p.category)+(p.active?'':' (লুকানো)')+'</td><td>৳'+p.price+'<br>স্টক '+p.stock+'</td><td><button class="sm" data-e="'+p.id+'">এডিট</button> <button class="sm r" data-d="'+p.id+'">ডিলিট</button></td></tr>'}).join("")+'</table>'}))}
function sets(){guard(DB.get("settings?select=*",true).then(function(r){r.forEach(function(x){$(x.key=="delivery_in"?"di":"do").value=x.value})}))}
function clr(){["pid","pn","pd","pp","po","ps","pf"].forEach(function(i){$(i).value=""});$("pop").checked=false;$("ph").textContent="নতুন পণ্য"}
function save(){var id=$("pid").value,b={name:$("pn").value.trim(),description:$("pd").value.trim(),category:$("pc").value,price:+$("pp").value,old_price:$("po").value?+$("po").value:null,stock:parseInt($("ps").value||0),is_popular:$("pop").checked};
  if(!b.name||!(b.price>=0))return say("নাম ও দাম দিন",1);
  var file=$("pf").files[0];say("সংরক্ষণ হচ্ছে…");
  guard((file?DB.upload(file).then(function(u){b.image_url=u}):Promise.resolve()).then(function(){return id?DB.patch("products?id=eq."+id,b):DB.post("products",b,true)}).then(function(){say("সংরক্ষণ হয়েছে ✔");clr();prods()}))}
document.addEventListener("click",function(e){var t=e.target.closest("button");if(!t)return;var d=t.dataset;
 if(t.id=="li"){say("");guard(DB.login($("u").value,$("pw").value).then(function(){$("pw").value="";show()}))}
 if(t.id=="lo"){DB.logout();show()}
 if(d.t){["o","p","s"].forEach(function(k){$("t"+k).classList.toggle("hide",k!=d.t)})}
 if(t.id=="sv")save();
 if(d.e){var p=PR.filter(function(x){return x.id==d.e})[0];$("pid").value=p.id;$("pn").value=p.name;$("pd").value=p.description||"";$("pc").value=p.category;$("pp").value=p.price;$("po").value=p.old_price||"";$("ps").value=p.stock;$("pop").checked=p.is_popular;$("ph").textContent="পণ্য এডিট";scrollTo(0,0)}
 if(d.d&&confirm("এই পণ্য ডিলিট করবেন?"))guard(DB.del("products?id=eq."+d.d).then(prods));
 if(t.id=="sd")guard(Promise.all([DB.patch("settings?key=eq.delivery_in",{value:+$("di").value}),DB.patch("settings?key=eq.delivery_out",{value:+$("do").value})]).then(function(){say("ডেলিভারি চার্জ আপডেট হয়েছে ✔")}))});
document.addEventListener("change",function(e){var s=e.target;if(s.dataset.o)guard(DB.patch("orders?id=eq."+s.dataset.o,{status:s.value}).then(function(){say("স্ট্যাটাস আপডেট হয়েছে ✔")}))});
show();
  
