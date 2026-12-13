"use strict";
var $=function(id){return document.getElementById(id);};
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
var lastResult=null;
function cleanText(s){return String(s||"").replace(/\s+/g," ").trim();}
function parseHTML(html){
 return new DOMParser().parseFromString(html,"text/html");
}
function extract(doc){
 var title=cleanText(doc.title);
 var meta=doc.querySelector('meta[name="description"]');
 var headings=[];
 ["h1","h2","h3","h4","h5","h6"].forEach(function(tag){
  Array.prototype.forEach.call(doc.querySelectorAll(tag),function(el){
   var t=cleanText(el.textContent);if(t)headings.push({level:tag,text:t});});});
 var links=Array.prototype.map.call(doc.querySelectorAll("a"),function(a){
  return{text:cleanText(a.textContent)||"(no text)",href:a.getAttribute("href")||"(no href)"};});
 var images=Array.prototype.map.call(doc.querySelectorAll("img"),function(img){
  return{alt:img.getAttribute("alt")||"(no alt text)",source:img.getAttribute("src")||"(no source)"};});
 var tables=Array.prototype.map.call(doc.querySelectorAll("table"),function(table){
  return Array.prototype.map.call(table.querySelectorAll("tr"),function(tr){
   return Array.prototype.map.call(tr.querySelectorAll("th,td"),function(cell){
    return cleanText(cell.textContent);});});});
 var bodyClone=doc.body?doc.body.cloneNode(true):null;
 var words=[],text="";
 if(bodyClone){
  Array.prototype.forEach.call(bodyClone.querySelectorAll("script,style,noscript"),function(el){el.remove();});
  text=cleanText(bodyClone.textContent);
  words=text?text.split(" ").filter(Boolean):[];
 }
 var freq={};
 words.forEach(function(wd){
  var w=wd.toLowerCase().replace(/[^a-z0-9]/g,"");
  if(w.length>3)freq[w]=(freq[w]||0)+1;});
 var topWords=Object.keys(freq).map(function(w){return{word:w,count:freq[w]};})
  .sort(function(a,b){return b.count-a.count;}).slice(0,8);
 return{
  title:title||"(no title)",
  metaDescription:meta?cleanText(meta.getAttribute("content")):"",
  headings:headings,links:links,images:images,tables:tables,
  wordCount:words.length,
  readingMinutes:Math.max(0,Math.round(words.length/200*10)/10),
  topWords:topWords,
  counts:{headings:headings.length,links:links.length,images:images.length,
   tables:tables.length,paragraphs:doc.querySelectorAll("p").length,
   scripts:doc.querySelectorAll("script").length}
 };
}
function loadHistory(){try{return JSON.parse(localStorage.getItem("tousi045_history")||"[]");}catch(e){return[];}}
function renderHistory(){
 var h=loadHistory();
 $("history").innerHTML=h.length?"<ul>"+h.map(function(x){
  return "<li><b>"+esc(x.title)+"</b> — "+x.links+" links, "+x.words+" words · "+esc(x.at)+"</li>";}).join("")+"</ul>"
  :'<p class="hint">No scrapes yet this browser.</p>';
}
function scrape(){
 var html=$("html").value;
 $("err").textContent="";$("copyOk").textContent="";
 if(!html.trim()){$("err").textContent="Paste some HTML first, or load the sample page.";return null;}
 if(html.indexOf("<")<0){$("err").textContent="That does not look like HTML (no tags found).";return null;}
 var result=extract(parseHTML(html));
 lastResult=result;
 var c=result.counts;
 $("results").innerHTML=
  "<h3>"+esc(result.title)+"</h3>"+
  (result.metaDescription?'<p class="hint">'+esc(result.metaDescription)+"</p>":"")+
  '<div class="stats">'+
  [[c.headings,"Headings"],[c.links,"Links"],[c.images,"Images"],[c.tables,"Tables"],
   [result.wordCount,"Words"],[result.readingMinutes+" min","Reading time"]]
   .map(function(x){return '<div class="stat"><b>'+x[0]+"</b><span>"+x[1]+"</span></div>";}).join("")+"</div>"+
  "<h3>Headings</h3>"+(result.headings.length?"<ul>"+result.headings.map(function(h){
    return "<li><b>"+h.level+"</b> "+esc(h.text)+"</li>";}).join("")+"</ul>":'<p class="hint">No headings found.</p>')+
  "<h3>Links</h3>"+(result.links.length?"<ul>"+result.links.slice(0,30).map(function(l){
    return "<li>"+esc(l.text)+" -&gt; <code>"+esc(l.href)+"</code></li>";}).join("")+"</ul>"+
    (result.links.length>30?'<p class="hint">…and '+(result.links.length-30)+" more in the JSON.</p>":"")
    :'<p class="hint">No links found.</p>')+
  "<h3>Images</h3>"+(result.images.length?"<ul>"+result.images.map(function(im){
    return "<li>"+esc(im.alt)+" · <code>"+esc(im.source)+"</code></li>";}).join("")+"</ul>"
    :'<p class="hint">No images found.</p>')+
  result.tables.map(function(rows,i){
    return "<h3>Table "+(i+1)+"</h3><table>"+rows.map(function(r,ri){
     return "<tr>"+r.map(function(cell){
      return (ri===0?"<th>":"<td>")+esc(cell)+(ri===0?"</th>":"</td>");}).join("")+"</tr>";}).join("")+"</table>";}).join("")+
  "<h3>Top words (length &gt; 3)</h3>"+(result.topWords.length?
    result.topWords.map(function(w){return '<span class="chip">'+esc(w.word)+" × "+w.count+"</span>";}).join("")
    :'<p class="hint">Not enough text.</p>');
 $("jsonOut").textContent=JSON.stringify(result,null,2);
 var h=loadHistory();
 h.unshift({title:result.title,links:c.links,words:result.wordCount,at:new Date().toLocaleString()});
 try{localStorage.setItem("tousi045_history",JSON.stringify(h.slice(0,8)));}catch(e){}
 renderHistory();
 return result;
}
function runQuery(){
 var html=$("html").value,sel=$("selector").value.trim();
 $("selErr").textContent="";
 if(!html.trim()){$("selErr").textContent="Paste HTML first.";return null;}
 if(!sel){$("selErr").textContent="Enter a CSS selector, e.g. .price";return null;}
 var doc=parseHTML(html),nodes;
 try{nodes=doc.querySelectorAll(sel);}
 catch(e){$("selErr").textContent="Invalid selector: "+e.message;
  $("queryOut").innerHTML="";return null;}
 var values=Array.prototype.map.call(nodes,function(el){return cleanText(el.textContent);});
 $("queryOut").innerHTML="<h3>"+values.length+" match(es) for <code>"+esc(sel)+"</code></h3>"+
  (values.length?"<ul>"+values.slice(0,30).map(function(v){return "<li>"+esc(v||"(empty)")+"</li>";}).join("")+"</ul>"
   :'<p class="hint">No elements match that selector in the pasted HTML.</p>');
 return values;
}
var SAMPLE=[
"<!DOCTYPE html><html><head><title>Retro Spice Cafe — Menu (sample)</title>",
'<meta name="description" content="Sample cafe menu page used for scraping practice."></head><body>',
"<h1>Retro Spice Cafe</h1><h2>Today's specials</h2>",
"<p>Fresh biryani, kebabs and filter coffee served all day in the heart of town.</p>",
'<nav><a class="nav" href="/menu">Menu</a> <a class="nav" href="/about">About</a> ',
'<a href="/order">Order online</a></nav>',
'<img alt="Chicken biryani plate" data-note="sample image">',
"<h2>Price list</h2>",
"<table><tr><th>Dish</th><th>Price</th></tr>",
'<tr><td>Chicken Biryani</td><td class="price">Rs 249</td></tr>',
'<tr><td>Paneer Tikka</td><td class="price">Rs 199</td></tr>',
'<tr><td>Filter Coffee</td><td class="price">Rs 49</td></tr></table>',
"<h3>Opening hours</h3><p>Open daily from 11 in the morning until 11 at night.</p>",
"</body></html>"
].join("\n");
$("sampleBtn").addEventListener("click",function(){$("html").value=SAMPLE;$("err").textContent="";scrape();});
$("scrapeBtn").addEventListener("click",scrape);
$("queryBtn").addEventListener("click",runQuery);
$("clearBtn").addEventListener("click",function(){
 $("html").value="";lastResult=null;$("err").textContent="";
 $("results").innerHTML='<div class="empty">Cleared. Paste HTML or load the sample to scrape again.</div>';
 $("jsonOut").textContent="{ }";$("queryOut").innerHTML="";
});
$("copyBtn").addEventListener("click",function(){
 if(!lastResult){$("copyOk").textContent="Scrape something first.";return;}
 var text=JSON.stringify(lastResult,null,2);
 if(navigator.clipboard&&navigator.clipboard.writeText){
  navigator.clipboard.writeText(text).then(function(){$("copyOk").textContent="JSON copied to clipboard.";},
   function(){$("copyOk").textContent="Clipboard blocked — select the JSON below and copy manually.";});
 }else $("copyOk").textContent="Clipboard unavailable — select the JSON below and copy manually.";
});
$("downloadBtn").addEventListener("click",function(){
 if(!lastResult){$("copyOk").textContent="Scrape something first.";return;}
 try{
  var blob=new Blob([JSON.stringify(lastResult,null,2)],{type:"application/json"});
  var a=document.createElement("a");a.href=URL.createObjectURL(blob);
  a.download="scraped-data.json";document.body.appendChild(a);a.click();a.remove();
  $("copyOk").textContent="Downloaded scraped-data.json.";
 }catch(e){$("copyOk").textContent="Download not available here — copy the JSON instead.";}
});
renderHistory();
window.App045={extract:extract,parseHTML:parseHTML,scrape:scrape,runQuery:runQuery,
 last:function(){return lastResult;}};
