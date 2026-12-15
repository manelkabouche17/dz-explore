const starterDestinations = [
  {id:"tipaza",name:"Tipaza",location:"Tipaza · Mediterranean coast",category:"coast",image:"https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&w=900&q=80",description:"Discover a beautiful coastal region known for its Mediterranean views and remarkable Roman archaeological remains. Tipaza is a wonderful destination for history lovers and seaside explorers."},
  {id:"constantine",name:"Constantine",location:"Constantine · North-East Algeria",category:"history",image:"https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=900&q=80",description:"Known as the City of Bridges, Constantine is famous for its dramatic cliffs, historic architecture and spectacular bridges spanning deep gorges."},
  {id:"tassili",name:"Tassili n’Ajjer",location:"Djanet · Sahara",category:"desert",image:"https://images.unsplash.com/photo-1509316785289-025f5b846b35?auto=format&fit=crop&w=900&q=80",description:"Explore a breathtaking Saharan landscape of sandstone formations and ancient rock art. Tassili n’Ajjer offers a unique experience for nature and culture enthusiasts."},
  {id:"ghardaia",name:"Ghardaïa",location:"Ghardaïa · M’zab Valley",category:"history",image:"https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=900&q=80",description:"Visit the M’zab Valley, admired for its distinctive architecture, traditional settlements and rich cultural heritage in the Algerian Sahara."},
  {id:"djemila",name:"Djemila",location:"Sétif · North-East Algeria",category:"history",image:"https://images.unsplash.com/photo-1533929736458-ca588d08c8be?auto=format&fit=crop&w=900&q=80",description:"Step into Algeria’s ancient past at Djemila, an archaeological site featuring impressive Roman-era remains in a beautiful mountain setting."},
  {id:"bejaia",name:"Béjaïa",location:"Béjaïa · Kabylie coast",category:"nature",image:"https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80",description:"Enjoy a destination where mountains meet the Mediterranean. Béjaïa is known for coastal scenery, green landscapes and outdoor activities."}
];
const DEST_KEY="dzExploreDestinations", BOOK_KEY="dzExploreBookings";
const read=(key,fallback)=>{try{return JSON.parse(localStorage.getItem(key))||fallback}catch{return fallback}};
const save=(key,value)=>localStorage.setItem(key,JSON.stringify(value));
let destinations=read(DEST_KEY,starterDestinations);
let bookings=read(BOOK_KEY,[]);
const grid=document.getElementById("destinationGrid");
const searchInput=document.getElementById("searchInput");
const categoryFilter=document.getElementById("categoryFilter");
const bookingDestination=document.getElementById("bookingDestination");

function renderDestinations(){
  const term=searchInput.value.trim().toLowerCase(), category=categoryFilter.value;
  const filtered=destinations.filter(d=>(d.name+" "+d.location+" "+d.description).toLowerCase().includes(term)&&(category==="all"||d.category===category));
  document.getElementById("resultCount").textContent=`${filtered.length} destination${filtered.length===1?"":"s"}`;
  document.getElementById("emptyState").hidden=filtered.length!==0;
  grid.innerHTML=filtered.map(d=>`<article class="destination-card">
    <div class="card-image"><img src="${escapeHTML(d.image||"")}" alt="${escapeHTML(d.name)}" loading="lazy" onerror="this.src='https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80'"><span class="category-tag">${escapeHTML(d.category)}</span></div>
    <div class="card-info"><span class="card-location">${escapeHTML(d.location)}</span><h3>${escapeHTML(d.name)}</h3><p>${escapeHTML(d.description.slice(0,105))}...</p><button class="text-link" data-details="${escapeHTML(d.id)}">Discover more <span>↗</span></button></div>
  </article>`).join("");
  bookingDestination.innerHTML='<option value="">Select a destination</option>'+destinations.map(d=>`<option value="${escapeHTML(d.id)}">${escapeHTML(d.name)}</option>`).join("");
}
function escapeHTML(value){return String(value).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function renderBookings(){
  const target=document.getElementById("myBookings");
  if(!bookings.length){target.innerHTML='<p class="muted">No reservations yet. Submit a tour request to see it here.</p>';return;}
  target.innerHTML=bookings.map(b=>`<div class="booking-item"><div><b>${escapeHTML(b.destinationName)}</b><small>${escapeHTML(b.name)} · ${escapeHTML(b.date)} · ${b.people} person(s) · ${escapeHTML(b.email)}</small><small>Reference: ${escapeHTML(b.id)}</small></div><button class="cancel-btn" data-cancel="${escapeHTML(b.id)}">Cancel</button></div>`).join("");
}
function renderAdmin(){
  document.getElementById("adminBookings").innerHTML=bookings.length?bookings.map(b=>`<div class="admin-row"><span><b>${escapeHTML(b.destinationName)}</b><br><small>${escapeHTML(b.name)} · ${escapeHTML(b.date)}</small></span><small>${b.people} person(s)</small></div>`).join(""):'<p class="muted">No reservations submitted yet.</p>';
  document.getElementById("adminDestinations").innerHTML=destinations.map(d=>`<div class="admin-row"><span>${escapeHTML(d.name)} <small>(${escapeHTML(d.category)})</small></span><button class="delete-btn" data-delete="${escapeHTML(d.id)}">Delete</button></div>`).join("");
}
function showDetails(id){
  const d=destinations.find(item=>item.id===id);if(!d)return;
  document.getElementById("detailImage").src=d.image;
  document.getElementById("detailImage").alt=d.name;
  document.getElementById("detailCategory").textContent=d.category.toUpperCase();
  document.getElementById("detailName").textContent=d.name;
  document.getElementById("detailDescription").textContent=d.description;
  document.getElementById("detailLocation").textContent=d.location;
  document.getElementById("detailBook").dataset.destination=id;
  document.getElementById("detailsDialog").showModal();
}
searchInput.addEventListener("input",renderDestinations);
categoryFilter.addEventListener("change",renderDestinations);
grid.addEventListener("click",e=>{const button=e.target.closest("[data-details]");if(button)showDetails(button.dataset.details);});
document.getElementById("detailBook").addEventListener("click",e=>{
  bookingDestination.value=e.currentTarget.dataset.destination;
  document.getElementById("detailsDialog").close();
  document.getElementById("booking").scrollIntoView({behavior:"smooth"});
});
document.getElementById("bookingDate").min=new Date().toISOString().split("T")[0];
document.getElementById("bookingForm").addEventListener("submit",e=>{
  e.preventDefault();const form=e.currentTarget, data=new FormData(form);
  const destination=destinations.find(d=>d.id===data.get("destination"));
  if(!destination){document.getElementById("bookingMessage").textContent="Please choose a destination.";return;}
  const booking={id:"DZ"+Date.now().toString().slice(-7),name:data.get("name"),email:data.get("email"),destinationId:destination.id,destinationName:destination.name,date:data.get("date"),people:Number(data.get("people"))};
  bookings.push(booking);save(BOOK_KEY,bookings);renderBookings();renderAdmin();form.reset();document.getElementById("bookingMessage").textContent=`Booking request submitted! Your demo reference is ${booking.id}.`;
});
document.getElementById("myBookings").addEventListener("click",e=>{
  const button=e.target.closest("[data-cancel]");if(!button)return;
  bookings=bookings.filter(b=>b.id!==button.dataset.cancel);save(BOOK_KEY,bookings);renderBookings();renderAdmin();
});
document.getElementById("adminOpen").addEventListener("click",()=>{renderAdmin();document.getElementById("adminDialog").showModal();});
document.getElementById("addDestinationForm").addEventListener("submit",e=>{
  e.preventDefault();const data=new FormData(e.currentTarget);
  const name=data.get("name").trim();
  destinations.push({id:"custom-"+Date.now(),name,location:data.get("location"),category:data.get("category"),image:data.get("image")||"https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80",description:data.get("description")});
  save(DEST_KEY,destinations);e.currentTarget.reset();renderDestinations();renderAdmin();
});
document.getElementById("adminDestinations").addEventListener("click",e=>{
  const button=e.target.closest("[data-delete]");if(!button)return;
  destinations=destinations.filter(d=>d.id!==button.dataset.delete);save(DEST_KEY,destinations);renderDestinations();renderAdmin();
});
document.querySelectorAll("[data-close]").forEach(button=>button.addEventListener("click",()=>document.getElementById(button.dataset.close).close()));
document.querySelectorAll("dialog").forEach(dialog=>dialog.addEventListener("click",e=>{if(e.target===dialog)dialog.close();}));
document.getElementById("menuToggle").addEventListener("click",()=>document.getElementById("mainNav").classList.toggle("open"));
document.querySelectorAll("#mainNav a").forEach(a=>a.addEventListener("click",()=>document.getElementById("mainNav").classList.remove("open")));
renderDestinations();renderBookings();
