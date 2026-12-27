'use strict';
const projects = [
{id:'estimate',slug:'staycation-villa',category:'Estimating',filters:['Estimating','Planning','Site Delivery','Procurement'],title:'Two-Storey Residential Staycation Villa with Swimming Pool',place:'Lucena City, Philippines',image:'villa/street.webp',photos:[
  ['villa/entrance.webp','Front entrance and courtyard'],
  ['villa/pool.webp','Mosaic-tiled swimming pool'],
  ['villa/staircase.webp','Timber and steel staircase'],
  ['villa/landing.webp','Upper landing and gable windows'],
  ['villa/bathroom.webp','Bathroom fittings and tilework'],
  ['villa/joinery.webp','Built-in wardrobe and floating cabinet'],
  ['villa/street.webp','Street view of the villa']
],
progress:[
  ['villa/progress/pool-excavation.webp','23 Jul · Setting out the pool excavation','villa/progress/preview/pool-excavation.webp'],
  ['villa/progress/slab-edge.webp','23 Jul · Pool excavation beside the slab edge','villa/progress/preview/slab-edge.webp'],
  ['villa/progress/pool-blockwork.webp','25 Jul · Pool wall blockwork and reinforcement','villa/progress/preview/pool-blockwork.webp'],
  ['villa/progress/gable-reinforcement.webp','31 Jul · Upper-storey masonry and gable reinforcement','villa/progress/preview/gable-reinforcement.webp'],
  ['villa/progress/service-lines.webp','1 Sep · Pipework and electrical conduits','villa/progress/preview/service-lines.webp'],
  ['villa/progress/drainage-pipes.webp','2 Sep · Fitting the drainage branches','villa/progress/preview/drainage-pipes.webp'],
  ['villa/progress/setting-out.webp','4 Sep · Checking levels against the drawings','villa/progress/preview/setting-out.webp'],
  ['villa/progress/front-elevation.webp','8 Sep · Front elevation and roofline','villa/progress/preview/front-elevation.webp'],
  ['villa/progress/courtyard.webp','8 Sep · Exterior finishing around the courtyard','villa/progress/preview/courtyard.webp']
],
summary:"As Assistant Project Manager, I set daily targets for a 14-person crew, supervised construction, arranged material deliveries and coordinated five subcontractor teams.",
stat:"₱3.06M estimate · Handed over October 2026",
role:"Assistant Project Manager",
metrics:[
  ["215 m²","Total floor area"],["14","Direct crew members"],["5","Subcontractor teams"],
  ["4 months","Planned time to handover"],["₱3.06M","Construction estimate"],["13","Work packages"]
],
sections:[
  {key:'progress', id:'progress-heading', label:'Construction photos', title:'Construction Progress', date:'July – September 2026', layout:'progress-grid'},
  {key:'photos', id:'photo-heading', label:'Finished villa', title:'Completed Villa', date:'October 2026', layout:'photo-grid'},
  {key:'gallery', id:'estimate-heading', label:'Cost estimate', title:'Cost Estimate and Foundation Take-Off'}
],
responsibilities:[
  ["Project Management", [
    "I set daily targets with the general foreman, assigned work to five skilled workers and eight labourers, and checked progress before planning the next day’s tasks.",
    "I coordinated the pool, electrical, carpentry, window and door subcontractors against the four-month programme and tracked costs against the estimate."
  ]],
  ["Site Engineering", [
    "I signed and sealed the structural plans for the two-storey villa with swimming pool.",
    "I supervised pool excavation, masonry and drainage installation. I checked dimensions and levels against the drawings and inspected workmanship to prevent rework and material waste.",
    "A footing extended into the pool excavation, a conflict the drawings did not show. I coordinated revisions to the footing and concrete pool wall to account for lateral water pressure."
  ]],
  ["Estimating and Procurement", [
    "I prepared quantity take-offs and a bill of materials, then priced 13 work packages with allowances for labour, overheads and contingency.",
    "I checked specifications, compared supplier quotations and scheduled purchases and deliveries for each trade, including cabinetry, aluminium windows, doors and jambs."
  ]]
],
outcome:"We handed over the villa in the final week of October 2026. Construction cost about ₱2.96 million, roughly 3% below the ₱3.06 million estimate.",
gallery:[['residence-photo.jpeg','Actual project photograph'],['estimate-1.jpeg','Bill of materials and cost estimate — extract'],['estimate-2.jpeg','Cost estimate and summary — extract'],['foundation-takeoff.jpeg','Detailed foundation take-off and drawing references']],note:"The ₱3,059,486.21 estimate includes ₱2,122,370 in material and work package allowances. The gallery shows a partial foundation quantity take-off matched to the drawings and the estimate."},
{
  id:'apartments', slug:'eight-unit-apartments',
  title:'Eight-Unit Residential Apartment Building',
  place:'ACES Property Rental', category:'Site Delivery',
  filters:['Site Delivery','Planning','Procurement'],
  image:'apartments/courtyard-at-night.jpg',
  coverPreview:'apartments/preview/courtyard-at-night.webp',
  summary:'I supervised construction, planned the work and coordinated material purchases for eight apartments. I also signed and sealed the structural plans.',
  stat:'₱10.6M estimate · 6 October 2025 – June 2026',
  role:'Site Engineer, Planner and Procurement Engineer',
  metrics:[
    ['8','Residential units'],['6 Oct 2025','Start date'],['June 2026','Completion'],
    ['₱10.6M','Estimated cost'],['₱10.4M','Actual cost'],['₱200,000','Below estimate (1.9%)']
  ],
  contributions:[
    'I signed and sealed the structural plans for the eight-unit apartment building.',
    'I supervised site work and planned the sequence of construction across the units, from earthworks and masonry to interior finishes.',
    'I coordinated material purchases and deliveries with the construction schedule so crews had supplies for each stage.'
  ],
  sections:[
    {key:'photos', id:'photo-heading', label:'Finished apartments', title:'Completed Apartments', date:'June 2026', layout:'apartment-grid'},
    {id:'progress-heading', label:'Construction photos', title:'Construction Progress', date:'November 2025 – June 2026', groups:[
      {key:'progress', title:'Ground Floor and Beam Reinforcement', date:'November 2025', layout:'site-photos landscape'},
      {key:'roof', title:'Roof Framing and Floor Slab', date:'February – March 2026', layout:'site-photos portrait'},
      {key:'finishes', title:'Stairs and Exterior Finishes', date:'April – June 2026', layout:'site-photos portrait'}
    ]}
  ],
  photos:[
    ["apartments/street-view.webp","Street view of the two-storey apartment building","apartments/preview/street-view.webp"],
    ["apartments/courtyard-at-night.jpg","Apartment entrances and courtyard at night","apartments/preview/courtyard-at-night.webp"],
    ["apartments/entrance-gate.webp","Entrance gate and upper walkway","apartments/preview/entrance-gate.webp"],
    ["apartments/ground-floor.webp","Ground-floor entrances and external staircase","apartments/preview/ground-floor.webp"],
    ["apartments/stair-lighting.webp","Stair lighting and landscaped paths","apartments/preview/stair-lighting.webp"],
    ["apartments/kitchen.webp","Kitchen cabinetry and internal glazing"],
    ["apartments/bedroom.webp","Bedroom with a built-in bunk bed"],
    ["apartments/bathroom.webp","Bathroom tiling and shower fittings"]
  ],
  progress:[
    ["apartments/earthworks.webp","18 Nov · Earthworks between ground-floor walls","apartments/preview/earthworks.webp"],
    ["apartments/ground-floor-crew.webp","18 Nov · Crew working between ground-floor partitions","apartments/preview/ground-floor-crew.webp"],
    ["apartments/site-materials.webp","18 Nov · Blockwork materials and equipment on site","apartments/preview/site-materials.webp"],
    ["apartments/excavator-and-blocks.webp","18 Nov · Excavator and stacked concrete blocks","apartments/preview/excavator-and-blocks.webp"],
    ["apartments/masonry.webp","20 Nov · Masonry walls and column reinforcement","apartments/preview/masonry.webp"],
    ["apartments/beam-shoring.webp","29 Nov · Temporary supports beneath the beam formwork","apartments/preview/beam-shoring.webp"],
    ["apartments/beam-steel.webp","29 Nov · Crew tying steel reinforcement for the beams","apartments/preview/beam-steel.webp"],
    ["apartments/beam-overview.webp","29 Nov · Beam reinforcement across the apartment units","apartments/preview/beam-overview.webp"]
  ],
  roof:[
    ["apartments/roof-framing.webp","26 Feb · Steel roof framing above the gable wall","apartments/preview/roof-framing.webp"],
    ["apartments/gable-render.webp","11 Mar · Rendered gable and exposed roof framing","apartments/preview/gable-render.webp"],
    ["apartments/floor-slab.webp","24 Mar · Concrete placement over reinforcement and conduits","apartments/preview/floor-slab.webp"],
    ["apartments/roof-covering.webp","25 Mar · Roof sheeting and fascia in place","apartments/preview/roof-covering.webp"],
    ["apartments/facade-screen.webp","30 Mar · Vertical screens and soffit installation","apartments/preview/facade-screen.webp"]
  ],
  finishes:[
    ["apartments/concrete-stair.webp","9 Apr · Concrete staircase to the upper walkway","apartments/preview/concrete-stair.webp"],
    ["apartments/excavation.webp","17 Apr · Excavation with a compact excavator","apartments/preview/excavation.webp"],
    ["apartments/boundary-wall.webp","29 Apr · Boundary wall and upper walkway railings","apartments/preview/boundary-wall.webp"],
    ["apartments/front-render.webp","8 May · Ground-floor rendering and entrance columns","apartments/preview/front-render.webp"],
    ["apartments/courtyard-finishes.webp","13 Jun · Finishing work along the courtyard and entrances","apartments/preview/courtyard-finishes.webp"],
    ["apartments/front-finishes.webp","17 Jun · Facade painting, cladding and driveway","apartments/preview/front-finishes.webp"]
  ]
},
{id:'drainage',category:'Site Delivery',filters:['Site Delivery','Planning'],title:'DPWH Road Drainage Construction & Rehabilitation',place:'Tayabas–Mainit–Mauban Road, Quezon',image:'drainage-site-3.jpeg',summary:"Supervised 35 workers and coordinated six units of plant and equipment on a 760 m road section. The crew installed 20 m of culvert pipe in one working day.",stat:"₱43.84M reported project value",role:"Project Engineer",metrics:[["₱43.84M","Reported contract value"],["760 m","Road section length"],["35","Workers supervised"],["20 m","Pipe installed in one day"],["6","Plant and equipment units"],["1","Self-loading transit mixer included"]],contributions:["Supervised trench excavation, precast concrete pipe installation, manhole construction, backfilling, compaction, and footpath, kerb and gutter works.","Allocated daily work with the general foreman, the excavation and culvert installation leads, the manhole cover fabricator and three footpath, kerb and gutter teams.","Coordinated two excavators, two dump trucks, one low-bed truck and one self-loading transit mixer.","Supervised installation of 20 precast concrete culvert sections in one working day. Each section measured 1 m long with a 910 mm internal diameter.","Proposed overtime and additional labour during dry weather to address delays caused by frequent rain near Mount Banahaw.","Corrected culvert levels, footpath preparation methods and footpath levels relative to the road edge. Checked that drainage inlets and manholes functioned as intended.","Prepared daily progress reports, progress claims and material requests. Ordered materials ahead of scheduled work.","Monitored site safety and crew performance and held toolbox talks every other day."],gallery:[['drainage-site-3.jpeg','Construction site evidence'],['dpwh-plan.jpeg','DPWH project drawing extract'],['drainage-site-1.jpeg','Drainage works — site photograph'],['drainage-site-2.jpeg','Site deliveries and works evidence'],['drainage-supervision/pipe-installation.jpg','Drainage pipe installation — supervised site activity'],['drainage-supervision/pipe-placement.jpg','Precast concrete pipe placement'],['drainage-supervision/chamber-masonry.jpg','Drainage chamber masonry and pipe connection'],['drainage-supervision/trench-and-pipe-works.jpg','Trench excavation and pipe installation'],['drainage-supervision/earthworks-and-compaction.jpg','Earthworks and compaction equipment coordination'],['drainage-supervision/roller-compaction.jpg','Compaction works with roller and excavator'],['drainage-supervision/concrete-finishing.webp','Concrete finishing of roadside drainage works']],note:"Tayabas–Mainit–Mauban Road, section S01550LZ. The reported contract value was ₱43,843,432.11. The 20 m figure records one day of installation."},
{id:'school',category:'Planning',filters:['Planning','Site Delivery'],title:'Four-Classroom School Building',place:'Dolores Central School Annex, Quezon',image:'school-schedule.jpeg',contain:true,summary:'Equipment utilisation schedule supporting planned construction activities and resource allocation.',stat:'120 calendar days planned',role:'Equipment Utilisation Scheduling',metrics:[['120 days','Planned contract duration'],['20','Equipment line items'],['26D00124','Contract identifier']],contributions:['Prepared an equipment utilisation schedule for the planned school construction works.','Allocated equipment requirements against project work periods to support resource planning.','Presented a schedule with defined equipment line items and weekly allocation columns.'],gallery:[['school-schedule.jpeg','Equipment utilisation schedule']],note:'The supplied portfolio identifies this project as ongoing. The programme is a planning sample, not proof of completed performance.'},
{id:'pmw',category:'Design',filters:['Design'],title:'Precision Metal Works Facility',place:'Island Air Products Corporation, Pasay City',image:'pmw-perspective.jpeg',contain:true,summary:'As-built architectural drawings and electrical fixture placement planning for eight operational buildings.',stat:'1,838.007 m² site · 8 buildings',role:'As-Built Documentation & 3D Modelling',metrics:[['1,838.007 m²','Reported facility site area'],['8','Operational buildings'],['Sep 2025','Start of engagement']],contributions:['Developed as-found architectural documentation of the industrial facility.','Prepared site footprint, floor plans and 3D perspectives representing existing building configurations.','Supported electrical fixture placement planning as part of the documentation scope.'],gallery:[["pmw-perspective.jpeg", "Facility perspective and vicinity map"], ["pmw-footprint.jpeg", "Building footprint and site layout"], ["pmw/sheet-2.webp", "Structure A · Perspective", "pmw/sheet-2-preview.webp"], ["pmw-floorplans.jpeg", "Structure A · Ground and second-floor plans"], ["pmw/sheet-4.webp", "Structure A · Front, rear and side elevations", "pmw/sheet-4-preview.webp"], ["pmw-structure.jpeg", "Structure B · Perspective"], ["pmw/sheet-6.webp", "Structure B · Ground floor plan", "pmw/sheet-6-preview.webp"], ["pmw/sheet-7.webp", "Structure B · Second floor plan", "pmw/sheet-7-preview.webp"], ["pmw/sheet-8.webp", "Structure B · Front and rear elevations", "pmw/sheet-8-preview.webp"], ["pmw/sheet-9.webp", "Structure B · Right and left elevations", "pmw/sheet-9-preview.webp"], ["pmw/sheet-10.webp", "Structure A · Ground and second-floor electrical layouts", "pmw/sheet-10-preview.webp"], ["pmw/sheet-11.webp", "Structure B · Ground floor electrical layout", "pmw/sheet-11-preview.webp"], ["pmw/sheet-12.webp", "Structure B · Second floor electrical layout", "pmw/sheet-12-preview.webp"], ["pmw/facility-12.webp", "PMW Office · Perspective and vicinity map", "pmw/facility-12-preview.webp"], ["pmw/facility-13.webp", "PMW Office · Front, rear and side elevations", "pmw/facility-13-preview.webp"], ["pmw/facility-14.webp", "PMW Office · Ground and second-floor plans", "pmw/facility-14-preview.webp"], ["pmw/facility-15.webp", "PMW Office · Ground and second-floor electrical layouts", "pmw/facility-15-preview.webp"], ["pmw/facility-16.webp", "Diesel Refilling Area · Perspective and vicinity map", "pmw/facility-16-preview.webp"], ["pmw/facility-17.webp", "Diesel Refilling Area · Front, rear and side elevations", "pmw/facility-17-preview.webp"], ["pmw/facility-18.webp", "Diesel Refilling Area · Floor plan and electrical layout", "pmw/facility-18-preview.webp"], ["pmw/facility-19.webp", "Decanting and Stamping Area · Perspective and vicinity map", "pmw/facility-19-preview.webp"], ["pmw/facility-20.webp", "Decanting and Stamping Area · Front, rear and side elevations", "pmw/facility-20-preview.webp"], ["pmw/facility-21.webp", "Decanting and Stamping Area · Floor plan and electrical layout", "pmw/facility-21-preview.webp"], ["pmw/facility-22.webp", "Consumables Storage Facility · Perspective and vicinity map", "pmw/facility-22-preview.webp"], ["pmw/facility-23.webp", "Consumables Storage Facility · Elevations, floor plan and electrical layout", "pmw/facility-23-preview.webp"]],note:'September 2025 – present. The electrical layouts show fixture and outlet locations in Structures A and B, the office, the diesel refilling area, the decanting and stamping area, and the consumables storage facility.'},
{id:'residential',category:'Design',filters:['Design'],title:'Residential Concept & Drafting Package',place:'Parañaque City, Philippines',image:'residential-perspective.jpeg',summary:'Commissioned floor plans, SketchUp 3D perspective and a preliminary title-based lot layout.',stat:'Commissioned 3 June 2025',role:'Residential Drafting & 3D Modelling',metrics:[['2 storeys','Ground and second-floor layouts'],['3 Jun 2025','Commission date']],contributions:['Developed residential floor plans and a SketchUp perspective for client review.','Prepared a preliminary lot layout using the land title information supplied.','Produced visual and plan documentation to communicate the residential concept.'],gallery:[['residential-perspective.jpeg','Residential SketchUp perspective'],['ground-floor.jpeg','Ground-floor plan'],['second-floor.jpeg','Second-floor plan'],['lot-layout.jpeg','Preliminary title-based lot layout']],note:'Preliminary layout and concept evidence; not a cadastral survey, verified boundary plan or certified approval drawing.'},
{id:'coffee-shop',category:'Design',filters:['Design'],title:'Overclocked — Proposed Coffee Shop',place:'Brgy. Cotta, Lucena City, Quezon Province',image:'coffee-shop/exterior-render.webp',summary:'Commissioned commercial concept presentation with SketchUp models, AI-assisted rendered visualisations and a street-view site reference.',stat:'November 2026 · Proposed concept',role:'SketchUp Modelling & Design Visualisation',metrics:[['Engr. Tristan Tejada','Client'],['November 2026','Project date'],['Proposed','Project stage']],contributions:['Developed SketchUp views showing the proposed coffee shop frontage, covered alfresco seating, booth seating and service counter.','Presented rendered visualisations alongside the raw model views to communicate material finishes, lighting and the proposed customer experience.','Used a street-view reference to communicate the existing context of the proposed location.'],gallery:[['coffee-shop/exterior-render.webp','AI-assisted visualisation — proposed coffee shop frontage'],['coffee-shop/street-view-reference.webp','Proposed location reference — Google Maps Street View (supplied screenshot)'],['coffee-shop/alfresco-render.webp','AI-assisted rendering — covered alfresco seating'],['coffee-shop/alfresco-sketchup.webp','Raw SketchUp model — alfresco seating'],['coffee-shop/booth-render.webp','AI-assisted rendering — interior booth seating'],['coffee-shop/booth-sketchup.webp','Raw SketchUp model — interior booth seating'],['coffee-shop/counter-render.webp','AI-assisted rendering — service counter and interior seating'],['coffee-shop/counter-sketchup.webp','Raw SketchUp model — service counter and interior seating']],note:'Proposed concept presentation only. The supplied rendered visuals are AI-assisted; the SketchUp views show the raw model. The Street View screenshot represents existing site context, not completed construction.'},
{id:'ledger',category:'Procurement',filters:['Procurement','Estimating'],title:'Materials Ledger & Procurement Workflow',place:'Digital procurement support',image:'materials-ledger.jpeg',contain:true,summary:'A digital workflow for supplier price comparisons, material records, expense tracking and cost visibility.',stat:'Supplier pricing & expense records',role:'Procurement Workflow & App Concept',metrics:[['Price history','Supplier-level price records'],['Expense tracking','Funds and expense reporting']],contributions:['Defined a searchable materials recording workflow with product specifications, suppliers and prices.','Designed price comparisons and historical records to support procurement decisions.','Included expense tracking, issued funds and report-export workflows for cost visibility.'],gallery:[['materials-ledger.jpeg','Materials Ledger dashboard — portfolio example']],note:'Illustrative dashboard data. No actual procurement savings or live operational results are claimed.'}
];
const extra = [
{id:'lumion',category:'Architectural Visualisation',title:'Lumion 12 Rendering & Walkthroughs',place:'Selected rendering examples',role:'Architectural Presentation',metrics:[['Lumion 12','Rendering software']],contributions:['Creates architectural renders to communicate building form, finishes, landscaping and spatial context.','Able to create walkthrough presentations using Lumion 12.'],gallery:[['lumion-front.jpeg','Rendered front view'],['lumion-oblique.jpeg','Commissioned funeral chapel rendering – Sariaya, Quezon Province']],note:'The supplied evidence contains still renders. A walkthrough video is not included.'},
{id:'midas',category:'Structural Analysis · Basic Knowledge',title:'MIDAS Gen 2021',place:'Structural analysis software sample',role:'Foundational Structural Modelling',metrics:[['NSCP 2015','Design code in sample reports'],['Basic','Software knowledge']],contributions:['Demonstrates basic structural frame modelling in MIDAS Gen.','Sample output includes reinforced-concrete beam and column strength checks for axial, bending and shear actions.'],gallery:[['midas-model.jpeg','Structural frame modelling interface'],['column-check.jpeg','RC column design result sample'],['beam-check.jpeg','RC beam strength checking result sample']],note:'Basic software proficiency only. Sample reports are not certified engineering analysis or evidence of Australian Standards compliance. Deflection results are not populated.'}
];
Object.assign(extra[0], {filters:['Design'],image:'lumion-front.jpeg',summary:'Architectural renders showing building finishes and landscaping, including a commissioned funeral chapel presentation in Sariaya, Quezon.',stat:'Lumion 12'});
Object.assign(extra[1], {filters:['Design'],image:'midas-model.jpeg',contain:true,summary:'A structural frame model with sample strength checks for reinforced concrete beams and columns.',stat:'NSCP 2015 · Sample reports'});
const grid = document.getElementById('project-grid');
const dialog = document.getElementById('project-dialog');
const dialogContent=document.getElementById('dialog-content');
let lastTrigger=null;
function esc(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function render(filter='All'){
grid.innerHTML=[...projects,...extra].filter(p=>filter==='All'||p.filters.includes(filter)).map(p=>`<button type="button" class="project-card" data-project="${p.id}" aria-label="View ${esc(p.title)} project evidence"><div class="card-image ${p.contain?'contain':''}"><img src="assets/${p.coverPreview || p.image}" alt="${esc(p.photos?.find(([file])=>file===p.image)?.[1] || p.gallery?.[0]?.[1] || p.title)}" loading="lazy"><span class="category">${esc(p.category)}</span></div><div class="card-body"><div class="card-meta">${esc(p.place)}</div><h3>${esc(p.title)}</h3><p>${esc(p.summary)}</p><div class="project-stat"><span>${esc(p.stat)}</span><span class="arrow" aria-hidden="true">↗</span></div></div></button>`).join('');
}
function galleryMarkup(items, className=''){
  return `<div class="gallery ${className}">${items.map(([f,c,preview=f])=>`<figure><a href="assets/${f}" target="_blank" rel="noopener" aria-label="Open ${esc(c)} in a new tab"><img src="assets/${preview}" alt="${esc(c)}" loading="lazy"><figcaption>${esc(c)} ↗</figcaption></a></figure>`).join('')}</div>`;
}
function responsibilitiesMarkup(p) {
  const list = items => `<ul>${items.map(item => `<li>${esc(item)}</li>`).join('')}</ul>`;
  const jumps = p.sections ? `<div class="project-jumps" role="group" aria-label="Jump to project section">
    ${p.sections.map(s => `<button type="button" data-jump="${s.id}">${esc(s.label)}</button>`).join('')}
  </div>` : '';
  const duties = p.responsibilities || [['Key Contributions', p.contributions]];
  return jumps + duties.map(([heading, items]) => `<h3>${esc(heading)}</h3>${list(items)}`).join('')
    + (p.outcome ? `<p class="villa-outcome">${esc(p.outcome)}</p>` : '');
}
function projectGalleries(p) {
  if (!p.sections) return galleryMarkup(p.gallery);
  return p.sections.map(s => `<section class="project-photos" aria-labelledby="${s.id}">
    <h3 id="${s.id}" tabindex="-1">${esc(s.title)}${s.date ? ` <small>${esc(s.date)}</small>` : ''}</h3>
    ${s.groups ? s.groups.map(g => `
      <h4 class="phase-heading">${esc(g.title)} <small>${esc(g.date)}</small></h4>
      ${galleryMarkup(p[g.key], g.layout)}`).join('') : galleryMarkup(p[s.key], s.layout)}
  </section>`).join('');
}
dialogContent.addEventListener('click', e => {
  const button = e.target.closest('button[data-jump]');
  if (!button) return;
  const heading = document.getElementById(button.dataset.jump);
  heading.focus({preventScroll: true});
  heading.scrollIntoView({block: 'start'});
});
function showProject(id,trigger){
  const p=[...projects,...extra].find(x=>x.id===id);
  if(!p)return;
  lastTrigger=trigger;
  dialogContent.innerHTML=`<div class="dialog-body">
    <div class="card-meta">${esc(p.category)} · ${esc(p.place)}</div>
    <h2 id="dialog-title">${esc(p.title)}</h2>
    <p><strong>Role:</strong> ${esc(p.role)}</p>
    <div class="dialog-metrics">${p.metrics.map(([v,l])=>`<div><strong>${esc(v)}</strong><small>${esc(l)}</small></div>`).join('')}</div>
    ${responsibilitiesMarkup(p)}
    ${projectGalleries(p)}
    ${p.note ? `<p class="evidence-note">${esc(p.note)}</p>` : ''}
  </div>`;
  dialog.showModal();
  dialog.scrollTop=0;
}
render();
document.getElementById('filters').addEventListener('click',e=>{const b=e.target.closest('button[data-filter]');if(!b)return;document.querySelectorAll('#filters button').forEach(x=>{x.classList.toggle('active',x===b);x.setAttribute('aria-pressed',String(x===b));});render(b.dataset.filter);});
document.addEventListener('click',e=>{const b=e.target.closest('[data-project]');if(b)showProject(b.dataset.project,b);});
dialog.querySelector('.dialog-close').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}});
dialog.addEventListener('close',()=>{if(lastTrigger&&document.contains(lastTrigger))lastTrigger.focus();});
// Direct project links return focus to the corresponding card on close.
function openLinkedProject() {
  const hash = location.hash;
  const project = projects.find(p => p.slug && '#' + p.slug === hash);
  if (!project) return;
  const card = grid.querySelector(`[data-project="${project.id}"]`);
  if (!card) return;
  card.scrollIntoView({block:'center', behavior:'instant'});
  showProject(project.id, card);
  dialog.addEventListener('close', () => {
    if (location.hash === hash) history.replaceState(null, '', '#work');
  }, {once:true});
}
openLinkedProject();
window.addEventListener('hashchange', openLinkedProject);
const menu=document.querySelector('.menu-toggle'),nav=document.getElementById('nav');
menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));});
nav.addEventListener('click',e=>{if(e.target.closest('a')){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');}});

(() => {
 const hero = document.querySelector('.hero-image');
 const slides = [...hero.querySelectorAll('.work-slide')];
 const controls = hero.querySelector('.slide-tools');
 const [prev, toggle, next] = controls.querySelectorAll('button');
 const motion = matchMedia('(prefers-reduced-motion: reduce)');
 let index = 0, timer, playing = !motion.matches, visible = true;
 function schedule() {
   clearTimeout(timer);
   if (playing && visible && !document.hidden && !dialog.open) timer = setTimeout(() => advance(1), 6000);
   toggle.setAttribute('aria-label', playing ? 'Pause slideshow' : 'Play slideshow');
   toggle.querySelector('path').setAttribute('d',playing ? 'M9 5v14M15 5v14' : 'M7 4l12 8-12 8Z');
 }
 function advance(direction) {
   let dest = index;
   do {
     dest = (dest + direction + slides.length) % slides.length;
   } while (dest !== index && !slides[dest].querySelector('img').naturalWidth);
   if (dest !== index) {
     slides.forEach((slide,i) => {
       slide.classList.toggle('outgoing',i === index);
       slide.classList.toggle('current',i === dest);
       slide.setAttribute('aria-hidden',String(i !== dest));
     });
     index = dest;
   }
   schedule();
 }
 prev.onclick = () => advance(-1);
 next.onclick = () => advance(1);
 toggle.onclick = () => {playing = !playing; schedule()};
 motion.addEventListener('change', () => {playing = !motion.matches; schedule()});
 document.addEventListener('visibilitychange',schedule);
 dialog.addEventListener('close',schedule);
 new IntersectionObserver(([entry]) => {visible = entry.isIntersecting; schedule()}).observe(hero);
 controls.hidden = false;
 schedule();
})();
