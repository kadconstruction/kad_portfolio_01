/* ===== EDIT YOUR PROJECTS HERE =====
   url   = live site link (web)      video = YouTube/TikTok link (robotics)
   code  = GitHub link (optional)    Leave a link as "" and its button shows "coming soon". */
var PROJECTS={
robotics:[
{icon:"🔔",title:"Jingle Bells Buzzer",badge:"Arduino",desc:"An Arduino project that plays Jingle Bells on a buzzer while an RGB LED lights up.",tags:["Arduino","Buzzer","RGB LED"],video:"",code:""},
{icon:"🎄",title:"Christmas Light Sequence",badge:"Arduino",desc:"Pairs of coloured LEDs driven from Arduino digital pins, running a range of fun blink patterns.",tags:["Arduino","LEDs","Breadboard"],video:"",code:""}
],
web:[
{icon:"🏨",title:"Belron Hotel Apartments",badge:"Demo",desc:"A premium navy-and-gold hotel website with apartments, gallery, special offers and an enquiry form.",tags:["React","TypeScript","Tailwind"],url:"",code:""},
{icon:"🍽️",title:"FoodFusion.ng",badge:"Demo",desc:"A food brand website with a shop, special offers and WhatsApp ordering.",tags:["Responsive","WhatsApp ordering"],url:"",code:""},
{icon:"🧴",title:"VMJ Scents",badge:"Website",desc:"A purple-and-gold website for a perfume and fragrance seller.",tags:["Responsive","Branding"],url:"",code:""},
{icon:"🍔",title:"Belloni's Place Eatery",badge:"Demo",desc:"A restaurant website with menu, table reservations, online ordering and a photo gallery.",tags:["Menu","Reservations","Ordering"],url:"",code:""},
{icon:"📝",title:"CBT Exam Prep Platform",badge:"Platform",desc:"A student portal for practice exams, plus a separate admin portal, with subscription activation by validation PIN.",tags:["Student portal","Admin portal"],url:"",code:""},
{icon:"🤖",title:"KAD BOT",badge:"AI tool",desc:"An AI website-builder that turns a prompt and images into a complete website.",tags:["AI","Website builder"],url:"",code:""}
]};
(function(){
function btn(href,label,primary){
return href?'<a class="btn sm'+(primary?'':' ghost')+'" href="'+href+'" target="_blank" rel="noopener">'+label+'</a>':(primary?'<span class="btn sm ghost off">Link coming soon</span>':'');
}
document.querySelectorAll("[data-projects]").forEach(function(box){
var k=box.getAttribute("data-projects"),list=PROJECTS[k]||[];
box.innerHTML=list.map(function(p){
var main=k=="web"?btn(p.url,"View live site →",1):btn(p.video,"Watch demo →",1);
var code=p.code?btn(p.code,"Code",0):"";
return '<article class="card proj"><div class="top"><div class="ico">'+p.icon+'</div><span class="badge">'+p.badge+'</span></div><h3>'+p.title+'</h3><p>'+p.desc+'</p><div class="chips">'+p.tags.map(function(t){return '<span>'+t+'</span>'}).join("")+'</div><div class="row-btn">'+main+code+'</div></article>';
}).join("");
});
})();
