/* ===== EDIT YOUR PROJECTS HERE =====
   icon  = a Boxicons class name (see boxicons.com)
   url   = live site link (web)      video = TikTok/YouTube link (robotics)
   code  = GitHub link (optional)    Leave a link as "" and its button shows "coming soon". */
var PROJECTS={
robotics:[
{icon:"bx-bell",title:"Jingle Bells",badge:"Arduino",desc:"An Arduino project that plays Jingle Bells on a buzzer with an RGB LED.",tags:["Arduino","Buzzer","RGB LED"],video:"https://vm.tiktok.com/ZSGKdQsve/",code:""},
{icon:"bx-cloud-rain",title:"Rain Detection",badge:"Arduino",desc:"A sensor project that detects rain and responds to it.",tags:["Arduino","Rain sensor"],video:"https://vm.tiktok.com/ZSGKd9AYk/",code:""},
{icon:"bx-toggle-left",title:"Switches and LED",badge:"Arduino",desc:"A circuit that uses switches to control LEDs.",tags:["Arduino","Switches","LEDs"],video:"https://vm.tiktok.com/ZSGKdBeuE/",code:""},
{icon:"bx-palette",title:"RGB LEDs",badge:"Arduino",desc:"An Arduino project that mixes red, green and blue light to make different colours.",tags:["Arduino","RGB LED"],video:"https://vm.tiktok.com/ZSGKRNvYw/",code:""},
{icon:"bx-broadcast",title:"IR Sensor",badge:"Arduino",desc:"An infrared sensor project that detects objects and reacts to them.",tags:["Arduino","IR sensor"],video:"https://vm.tiktok.com/ZSGKdsX5M/",code:""},
{icon:"bx-slider-alt",title:"Potentiometer",badge:"Arduino",desc:"A circuit that uses a potentiometer to control an output by hand.",tags:["Arduino","Potentiometer"],video:"https://vm.tiktok.com/ZSGKd74ce/",code:""},
{icon:"bx-volume-full",title:"Sound Detection",badge:"Arduino",desc:"An Arduino project that detects sound and reacts to it.",tags:["Arduino","Sound sensor"],video:"https://vm.tiktok.com/ZSGKJrpAg/",code:""},
{icon:"bx-radar",title:"Smart Radar",badge:"Arduino",desc:"A radar-style build that scans its surroundings and detects objects.",tags:["Arduino","Sensors"],video:"https://vm.tiktok.com/ZSGKJbyC9/",code:""},
{icon:"bx-cake",title:"Birthday Song",badge:"Arduino",desc:"An Arduino project that plays the birthday song.",tags:["Arduino","Buzzer"],video:"https://vm.tiktok.com/ZSGKJPL6U/",code:""},
{icon:"bx-bulb",title:"Resistors and LED",badge:"Arduino",desc:"A hands-on circuit showing how resistors and LEDs work together.",tags:["Electronics","LEDs","Resistors"],video:"https://vm.tiktok.com/ZSGKJbaQP/",code:""}
],
web:[
{icon:"bx-id-card",title:"Conference Ticket Generator",badge:"Challenge",desc:"A conference ticket generator built for a Frontend Mentor challenge.",tags:["Frontend Mentor","HTML","CSS","JavaScript"],url:"https://codebloom-cl-13-group-b-ticket-gen.netlify.app",code:""},
{icon:"bx-user-circle",title:"Students Login",badge:"Live",desc:"A clean, responsive login interface designed for a student portal.",tags:["Responsive","UI design"],url:"https://boomalone-kad-97c1cd.netlify.app",code:""},
{icon:"bx-music",title:"SDA Hymn Tonic Solfa",badge:"Live",desc:"A website for SDA hymns written in tonic solfa notation.",tags:["Music","Responsive"],url:"https://sda-hymn-tonicsolfa-f7861c.netlify.app",code:""},
{icon:"bx-chip",title:"KAD Robotics Hub",badge:"Live",desc:"A community landing page where robot developers learn from each other and share projects.",tags:["Community","Robotics"],url:"https://kad-robotics-hub1ea40.netlify.app",code:""},
{icon:"bx-food-menu",title:"FoodFusion.ng",badge:"Demo",desc:"A food brand website with a shop, special offers and WhatsApp ordering.",tags:["Responsive","WhatsApp ordering"],url:"",code:""},
{icon:"bx-store",title:"VMJ Scents",badge:"Website",desc:"A purple-and-gold website for a perfume and fragrance seller.",tags:["Responsive","Branding"],url:"",code:""},
{icon:"bx-restaurant",title:"Belloni's Place Eatery",badge:"Demo",desc:"A restaurant website with menu, table reservations, online ordering and a photo gallery.",tags:["Menu","Reservations","Ordering"],url:"",code:""},
{icon:"bx-task",title:"CBT Exam Prep Platform",badge:"Platform",desc:"A student portal for practice exams, plus a separate admin portal, with subscription activation by validation PIN.",tags:["Student portal","Admin portal"],url:"",code:""}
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
return '<article class="card proj"><div class="top"><div class="ico"><i class="bx '+p.icon+'"></i></div><span class="badge">'+p.badge+'</span></div><h3>'+p.title+'</h3><p>'+p.desc+'</p><div class="chips">'+p.tags.map(function(t){return '<span>'+t+'</span>'}).join("")+'</div><div class="row-btn">'+main+code+'</div></article>';
}).join("");
});
})();
