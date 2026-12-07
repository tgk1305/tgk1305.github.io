const projects = {
 skedule: ['Skedule', 'Amazon Industry Program 5.0', 'Optimization & Algorithms Lead · Summer 2026', 'A conflict-free schedule can still leave a student waiting hours between classes. Our four-person team built a course scheduler under Amazon mentorship using AUB data spanning more than 1,000 sections per term.', 'I wrote the mixed-integer linear programming formulation and implemented the optimization engine in Python and Gurobi. It schedules every required course and exactly the requested number of approved electives. A linked lecture, recitation, and lab count as one choice, so every component must fit the timetable and the student’s credit and eligibility requirements.', 'Students divide 100 percentage points among three priorities: fewer campus days, shorter breaks, and preferred instructors. I normalized the criteria so each percentage reflects the student’s priorities. To measure breaks, I modeled the day’s classes as a path in time, took the longest gap between consecutive classes each day, and summed those daily gaps across the week.'],
 brokerage: ['Power Generator Brokerage Game', 'Data analytics for OR', 'Team B · Spring 2026 · First place in the final round', 'In this simulated market, teams decided which requests to quote and what price to offer for used generators. We used a histogram-based gradient boosting classifier to screen requests for fraud and XGBoost regression to estimate customers’ willingness to pay.', 'Across ten competitive rounds, we refined how those predictions informed our bids. We placed first in the final round with the highest bid win rate in the class, 19%.'],
 saddle: ['Escaping Saddle Points', 'Advanced optimization', 'Individual project · Fall 2026', 'An algorithm can find a downhill direction near a saddle point and still have to decide how far to move. I developed a method that uses two extra evaluations of the objective to choose that step length.', 'On two benchmark cases, my method and standard negative-curvature descent escaped on the same update. My method reached the target accuracy in two updates, compared with 37 and 180 for the standard method. On three modified objectives, the fixed probe distance led to slower convergence.'],
 recommender: ['Personalized Product Recommendation', 'Advanced optimization', 'With Shafik Houeidi · Fall 2026', 'We trained the same product recommender four ways using 5,436 pairwise comparisons from 170 outdoor-gear customers. We compared stochastic gradient descent, two sharpness-aware methods, and block coordinate descent under a shared evaluation protocol.', 'Block coordinate descent achieved the lowest training objective. Standard stochastic gradient descent had the highest average test ranking score, although its lead over block coordinate descent was statistically inconclusive. The comparison showed how the stopping rule can influence which method appears strongest.'],
 'public-sector': ['Robust optimization and cooperative game theory', 'Confidential public-sector research', 'Research Assistant · American University of Beirut · January 2026–present', 'My research advisors are Dr. Marwan Shams Eddin and Dr. Abdul Jawad Alami. I supervise two students on the project and am preparing a first-author manuscript.', 'Robust optimization. I extended a mixed-integer linear programming model to account for parameters known only within intervals. The robust formulation requires a decision to remain feasible across every realization in those intervals.', 'Linear programming duality. I expressed the worst-case effect of uncertainty as an inner linear program. By taking its dual, I derived a compact set of linear constraints that enforces the same protection and avoids enumerating exponentially many extreme points.', 'Cooperative game theory. I independently developed a method for estimating unobserved requirements. I used restricted-order Shapley values to measure each participant’s marginal contribution across admissible orders of participation, then combined those estimates with a calibrated demand-intensity parameter.'],
 aubmc: ['Smart Nurse Staffing and Scheduling', 'Final-year project · AUBMC', 'Advisor: Dr. Maher Nouiehed · Phase I complete, Fall 2026', 'Our five-person team built a prototype with AUBMC Nursing so managers can start with a draft roster, review flagged shifts, and preview replacements when someone calls in sick. I lead the mathematical modeling. We translate staffing policies into a mixed-integer model that tracks qualifications, trainee–preceptor pairing, and four-week rotations across calendar months.', 'We tested column generation as an alternative way to generate the roster. In a separate single-unit test involving 600 employees and 950 requests, the prototype produced a 31-day draft in about 70 seconds and met the configured minimum coverage on all 62 shifts.', 'The next phase includes validation with approved operational data and a controlled trial with Nursing.']
};
const index = document.querySelector('#index');
const dialog = document.querySelector('#detail');
const story = document.querySelector('#story');
let returnHash = '#projects';
function element(tag, value, style) {
 const node=document.createElement(tag);
 node.textContent=value;
 if(style) node.className=style;
 return node;
}
const projectVisuals = {
 aubmc: "Weekly Emergency Department roster in the scheduling prototype",
 skedule: 'Illustrative three-day timetable with class blocks and breaks',
 saddle: 'Objective function contours showing a saddle between two minima',
 recommender: 'Mean test NDCG at 10: SGD 0.163, SALR 0.162, BCD 0.149, SAM 0.139',
 brokerage: '19 of 100 dots highlighted to represent the 19 percent final-round bid win rate'
};
const takeaways = {
 aubmc: "Managers can generate a monthly roster, review staffing warnings, and preview changes when a nurse is absent.",
 skedule: 'I built the optimization engine that balances student preferences across 1,000+ AUB sections per term.',
 saddle: 'My step-length rule reached the accuracy target in two updates on two benchmark cases.',
 recommender: 'We tested how four training algorithms changed product rankings for 170 customers.',
 brokerage: 'Our team placed first in the final round with a 19% bid win rate.'
};
for(const id of ['aubmc','skedule','saddle','recommender','brokerage']){
 const [title,category]=projects[id];
 const link=document.createElement('a');
 link.className='row';link.href='#p-'+id;
 const image=document.createElement('img');
 image.src=''+id+'.png';image.alt=projectVisuals[id];image.loading='lazy';
 image.width=1200;image.height=458;
 link.append(image,element('span',category,'cat'),element('strong',title),element('span',takeaways[id],'takeaway'),element('small','View project'));
 if(id==='skedule'){
  const card=document.createElement('article');
  card.className='row demo-card';
  const actions=element('div','','card-actions');
  const demo=element('a','Launch interactive demo','btn');
  demo.href='skedule.html';
  link.className='project-details';
  link.textContent='View project';
  actions.append(demo,link);
  card.append(image,element('span',category,'cat'),element('strong',title),element('span',takeaways[id],'takeaway'),actions);
  index.append(card);
 }else{
  index.append(link);
 }
}
function route(){
 const key=location.hash.slice(3);
 if(!location.hash.startsWith('#p-') || !Object.hasOwn(projects,key)){
  if(dialog.open)dialog.close();
  return;
 }
 const [title,category,role,...paragraphs]=projects[key];
 story.replaceChildren(element('div',category,'eyebrow'),element('h2',title),element('p',role,'meta'),...paragraphs.map(p=>element('p',p)));
 story.querySelector('h2').id='story-title';dialog.setAttribute('aria-labelledby','story-title');
 if(key==='skedule'){
  const trial=element('a','Launch interactive demo','btn');
  trial.href='skedule.html';story.querySelector('.meta').after(trial);
 }
 if(key==='saddle'){
  const landscape=document.createElement('img');
  landscape.src='landscape.png';
  landscape.alt='Wireframe of a nonconvex objective with a saddle between two minima';
  story.querySelector('.meta').after(landscape);
  const img=document.createElement('img');img.src='trajectories.png';img.alt='Contour plot from the project report comparing optimization trajectories near the saddle';story.append(img);
 }
 const documents = {
  saddle: ['saddle.pdf', 'Read the project report (PDF)'],
  recommender: ['recommender.pdf', 'Read the project report (PDF)'],
  aubmc: ['aubmc.pdf', 'Read the Phase I report (PDF)'],
  brokerage: ['brokerage-results.pdf', 'View report excerpt: final results (PDF)'],
  skedule: ['skedule-model.pdf', 'Read the mathematical model (PDF)']
 };
 if(documents[key]){
  const [file,label]=documents[key];
  const link=element('a',label,'line');
  link.href=''+file;
  link.target='_blank';link.rel='noopener';
  story.append(link);
 }
 if(key==='skedule'){
  const slides=element('a','Download the project presentation (PowerPoint)','line');
  slides.href='skedule.pptx';slides.download='Skedule.pptx';story.append(slides);
 }
 if(!dialog.open)dialog.showModal();
 dialog.scrollTop=0;
}
document.addEventListener('click',e=>{
 const a=e.target.closest('a[href^="#p-"]');
 if(a)returnHash='#'+(a.closest('section').id || 'home');
});
function dismiss(){location.replace(returnHash)}
document.querySelector('#close').addEventListener('click',dismiss);
dialog.addEventListener('cancel',e=>{e.preventDefault();dismiss()});
window.addEventListener('hashchange',route);route();

const layoutButtons=document.querySelectorAll('.view-switch button');
for(const button of layoutButtons){
 button.addEventListener('click',()=>{
  index.dataset.layout=button.dataset.layout;
  for(const option of layoutButtons)option.setAttribute('aria-pressed',String(option===button));
 });
}
