const $=(s,root=document)=>root.querySelector(s);
const $$=(s,root=document)=>[...root.querySelectorAll(s)];
const root=document.documentElement;
const translations={
fa:{skip:"رد کردن",navAbout:"درباره من",navWriting:"نوشته‌ها",navPortfolio:"نمونه‌کارها",navJourney:"مسیر من",navToolkit:"ابزارهای من",navContact:"ارتباط",heroEyebrow:"فضای دیجیتال شخصی من",greeting:"سلام، من محمدمهدی‌ام.",heroLineOne:"ایده‌ها را",heroLineTwo:"به تجربه تبدیل می‌کنم.",heroDescription:"توسعه‌دهنده وب، علاقه‌مند به تکنولوژی و خالق تجربه‌های دیجیتال. اینجا فضایی است برای ایده‌ها، تجربه‌ها و چیزهایی که در مسیر یادگیری کشف می‌کنم.",readWriting:"خواندن نوشته‌ها",moreAbout:"بیشتر درباره من",scrollHint:"برای کشف بیشتر اسکرول کن",statusTitle:"در حال ساختن چیزهای تازه",stripText:"کنجکاوی، نقطه شروع هر چیزی است که ارزش ساختن دارد.",aboutTitle:"پشت این صفحه چه کسی است؟",aboutLead:"کمی درباره آدمی که پشت کدها، یادداشت‌ها و ایده‌هاست.",aboutStatement:"من به مسیرهایی علاقه دارم که در آن‌ها می‌شود چیزی را از صفر یاد گرفت، ساخت و بهترش کرد.",aboutP1:"من محمدمهدی‌ام؛ به دنیای توسعه وب، تکنولوژی و طراحی تجربه‌های دیجیتال علاقه دارم. از ساختن چیزهای تازه لذت می‌برم و باور دارم هر پروژه فرصتی برای یادگیری عمیق‌تر است.",aboutP2:"این وبلاگ دفترچه عمومی مسیر من است؛ جایی برای ثبت آموخته‌ها، تجربه‌های واقعی، ایده‌هایی که ارزش دنبال کردن دارند و چیزهایی که هنوز در حال کشفشان هستم.",writingTitle:"یادداشت‌هایی از مسیر",writingLead:"فکرها، تجربه‌ها و چیزهایی که دوست دارم با تو به اشتراک بگذارم.",portfolioTitle:"نمونه‌کارهای من",portfolioLead:"سه قاب برای نمایش پروژه‌ها و تجربه‌هایی که ساخته‌ام.",videoPlaceholder:"ویدئوی پروژه‌ات را اضافه کن",projectOne:"پروژه اول",projectTwo:"پروژه دوم",projectThree:"پروژه سوم",uploadVideo:"انتخاب ویدئو",portfolioNote:"ویدئوها از پوشه assets/videos بارگذاری می‌شوند؛ فایل‌های پروژه را با نام‌های مشخص‌شده در این پوشه قرار بده.",filterAll:"همه",filterPersonal:"مسیر شخصی",filterCreativity:"خلاقیت",post1Title:"از اولین خط کد تا اولین پروژه واقعی",post1Summary:"چرا ساختن پروژه‌های کوچک می‌تواند بهترین معلم برنامه‌نویسی باشد؟",post2Title:"یادگیری، یک مسیر خطی نیست",post2Summary:"درباره روزهایی که پیشرفت دیده نمی‌شود اما اتفاق‌های مهمی در جریان است.",post3Title:"وقتی یک ایده شکل می‌گیرد",post3Summary:"چطور مشاهده‌های کوچک می‌توانند شروع یک تجربه دیجیتال تازه باشند.",demoNote:"این نوشته‌ها نمونه اولیه هستند؛ بعداً می‌توانی متن واقعی خودت را جایگزین کنی.",journeyTitle:"مسیر من، قدم به قدم",journeyLead:"هر نقطه، یک تجربه. هر تجربه، شروع یک مرحله تازه.",time1Title:"شروع کنجکاوی",time1Text:"علاقه به تکنولوژی و کشف اینکه نرم‌افزارها و وب‌سایت‌ها چطور ساخته می‌شوند، جرقه شروع این مسیر بود.",time2Title:"اولین قدم‌های برنامه‌نویسی",time2Text:"با تمرین، آزمون و خطا و ساخت نمونه‌های کوچک، مفاهیم اولیه برنامه‌نویسی را به تجربه عملی تبدیل کردم.",time3Title:"ساخت پروژه‌های واقعی",time3Text:"پروژه‌ها کمک کردند با چالش‌های واقعی روبه‌رو شوم، تصمیم‌های فنی بگیرم و از نتیجه کارم یاد بگیرم.",time4Title:"ادامه مسیر؛ همیشه در حال ساختن",time4Text:"این مسیر تمام نشده است. هدف بعدی، عمیق‌تر شدن در توسعه وب، تجربه کاربری و ساخت محصولاتی بهتر است.",timelineNote:"رویدادها فعلاً ساختار نمونه‌اند و می‌توانیم بعداً تاریخ‌ها و دستاوردهای دقیق را وارد کنیم.",toolkitTitle:"چیزهایی که با آن‌ها می‌سازم",toolkitLead:"ابزارها و مهارت‌هایی که در مسیر یادگیری و ساخت پروژه‌ها همراه من هستند.",skillLearning:"در حال یادگیری و استفاده",skillWeb:"ساختار و ظاهر وب",skillInteractive:"تعامل در وب",skillVersion:"مدیریت نسخه و پروژه",skillDesign:"طراحی تجربه دیجیتال",toolkitNote:"جعبه ابزار همیشه در حال رشد است.",contactTitle:"ایده‌ای در ذهنته؟ با هم شروعش کنیم.",contactLead:"برای گفت‌وگو، همکاری یا فقط گفتن یک سلام، پیام تو خوشحال‌کننده است.",nameLabel:"نام",emailLabel:"ایمیل",messageLabel:"پیام",sendMessage:"ارسال پیام",formHint:"پس از ثبت پیام، نتیجه از طریق ایمیل اطلاع‌رسانی می‌شود.",backToWriting:"بازگشت به نوشته‌ها",footerLine:"با کنجکاوی ساخته شده؛ با یادگیری ادامه دارد."},
en:{skip:"Skip intro",navAbout:"About",navWriting:"Writing",navPortfolio:"Portfolio",navJourney:"Journey",navToolkit:"Toolkit",navContact:"Contact",heroEyebrow:"MY PERSONAL DIGITAL SPACE",greeting:"Hey, I'm Mohammad Mahdi.",heroLineOne:"Turning ideas",heroLineTwo:"into experiences.",heroDescription:"Web developer, technology enthusiast, and builder of digital experiences. This is a space for ideas, experiments, and things I discover along the way.",readWriting:"Explore writings",moreAbout:"More about me",scrollHint:"Scroll to explore",statusTitle:"Currently building something new",stripText:"Curiosity is where everything worth building begins.",aboutTitle:"Who's behind this page?",aboutLead:"A little about the person behind the code, notes, and ideas.",aboutStatement:"I’m drawn to paths where you can learn something from scratch, build it, and make it better.",aboutP1:"I'm Mohammad Mahdi. I'm interested in web development, technology, and crafting digital experiences. I enjoy making new things and believe every project is a chance to learn more deeply.",aboutP2:"This blog is a public notebook of my journey: a place for lessons, real experiences, ideas worth following, and things I'm still figuring out.",writingTitle:"Notes from the journey",writingLead:"Thoughts, experiences, and things I would love to share with you.",portfolioTitle:"My selected work",portfolioLead:"Three spaces to showcase projects and things I have built.",videoPlaceholder:"Add your project video",projectOne:"Project one",projectTwo:"Project two",projectThree:"Project three",uploadVideo:"Choose video",portfolioNote:"In this version, videos are previewed only in this browser. To publish them, the files must be hosted on the website.",filterAll:"All",filterPersonal:"Personal",filterCreativity:"Creativity",post1Title:"From the first line of code to a real project",post1Summary:"Why building small projects can be the best programming teacher.",post2Title:"Learning is not a straight line",post2Summary:"On the days when progress is invisible, but important things are happening.",post3Title:"When an idea takes shape",post3Summary:"How small observations can spark a new digital experience.",demoNote:"These are starter examples. Replace them with your own articles whenever you're ready.",journeyTitle:"My journey, step by step",journeyLead:"Every point is an experience. Every experience starts a new chapter.",time1Title:"The beginning of curiosity",time1Text:"An interest in technology and how software and websites are made sparked the beginning of this journey.",time2Title:"First steps in programming",time2Text:"Through practice, trial and error, and small experiments, I started turning programming concepts into hands-on experience.",time3Title:"Building real projects",time3Text:"Projects helped me face real challenges, make technical decisions, and learn from what I built.",time4Title:"Still building, always learning",time4Text:"The journey is far from over. Next, I want to go deeper into web development, user experience, and building better products.",timelineNote:"These milestones are starter placeholders. We can add your exact dates and achievements later.",toolkitTitle:"Things I build with",toolkitLead:"Tools and skills that accompany me as I learn and create projects.",skillLearning:"Learning and practicing",skillWeb:"Web structure and styling",skillInteractive:"Web interactions",skillVersion:"Version and project control",skillDesign:"Digital experience design",toolkitNote:"The toolkit is always evolving.",contactTitle:"Have an idea? Let's make it happen.",contactLead:"For a conversation, a collaboration, or just a hello, I'd love to hear from you.",nameLabel:"Name",emailLabel:"Email",messageLabel:"Message",sendMessage:"Send message",formHint:"You will receive an email confirmation after your message is submitted.",backToWriting:"Back to writings",footerLine:"Built with curiosity. Growing through learning."}
};
const routeLanguage=/\/en(?:\/|$)/.test(window.location.pathname)?"en":"fa";
let language=routeLanguage;
let theme=localStorage.getItem("mmd-theme")||"dark";

const seoCopy={
 fa:{
  title:"MMD. — فضای دیجیتال شخصی محمدمهدی",
  description:"وب‌سایت شخصی محمدمهدی؛ نوشته‌هایی درباره توسعه وب، تکنولوژی، تجربه‌های یادگیری و ایده‌های خلاقانه."
 },
 en:{
  title:"MMD. — Mohammad Mahdi's Personal Website",
  description:"Mohammad Mahdi's personal website: writing about web development, technology, learning experiences, and creative ideas."
 }
};
function updateSeoMetadata(){
 const copy=seoCopy[language];
 document.title=copy.title;
 const description=document.querySelector('meta[name="description"]');
 if(description)description.content=copy.description;
 const ogTitle=document.querySelector('meta[property="og:title"]');
 if(ogTitle)ogTitle.content=copy.title;
 const ogDescription=document.querySelector('meta[property="og:description"]');
 if(ogDescription)ogDescription.content=copy.description;
 const ogLocale=document.querySelector('meta[property="og:locale"]');
 if(ogLocale)ogLocale.content=language==="fa"?"fa_IR":"en_US";
 const twitterTitle=document.querySelector('meta[name="twitter:title"]');
 if(twitterTitle)twitterTitle.content=copy.title;
 const twitterDescription=document.querySelector('meta[name="twitter:description"]');
 if(twitterDescription)twitterDescription.content=copy.description;
}
function applyLanguage(){const t=translations[language];root.lang=language;root.dir=language==="fa"?"rtl":"ltr";document.body.lang=language;updateSeoMetadata();$("[data-i18n]").forEach(el=>{const key=el.dataset.i18n;if(t[key])el.textContent=t[key]});$$("[data-placeholder-fa]").forEach(el=>el.placeholder=el.dataset["placeholder"+(language==="fa"?"Fa":"En")]);$("#languageSwitch").textContent=language==="fa"?"EN":"FA";$("#languageSwitch").href=language==="fa"?"en/":"../";localStorage.setItem("mmd-language",language)}
function applyTheme(){root.dataset.theme=theme;$("#themeSwitch .theme-icon").textContent=theme==="dark"?"☼":"☾";document.querySelector('meta[name="theme-color"]').content=theme==="dark"?"#0b1020":"#f4f5fb";localStorage.setItem("mmd-theme",theme)}
applyLanguage();applyTheme();

$("#themeSwitch").addEventListener("click",()=>{theme=theme==="dark"?"light":"dark";applyTheme()});
$("#year").textContent=new Date().getFullYear();

// Keep portfolio cards presentable when a video has not been added or cannot load.
$$(".portfolio-video").forEach(video=>{
  const media=video.closest(".portfolio-media");
  const placeholder=$(".portfolio-empty",media);
  const showPlaceholder=()=>{video.dataset.ready="false";placeholder.hidden=false};
  const showVideo=()=>{video.dataset.ready="true";placeholder.hidden=true};
  video.addEventListener("loadeddata",showVideo);
  video.addEventListener("error",showPlaceholder);
  if(video.readyState>=2)showVideo();
});


const intro=$("#intro");
const introSeen=sessionStorage.getItem("mmd-intro-seen");
function closeIntro(){intro.classList.add("done");sessionStorage.setItem("mmd-intro-seen","1")}
if(introSeen||matchMedia("(prefers-reduced-motion: reduce)").matches){intro.classList.add("done")}else{setTimeout(closeIntro,1900)}
$("#skipIntro").addEventListener("click",closeIntro);

const header=$(".site-header");
addEventListener("scroll",()=>header.classList.toggle("scrolled",scrollY>35),{passive:true});
const menu=$("#menuToggle"),nav=$("#mainNav");
menu.addEventListener("click",()=>{const open=nav.classList.toggle("open");menu.setAttribute("aria-expanded",String(open))});
$$(".main-nav a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");menu.setAttribute("aria-expanded","false")}));

const revealObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("visible");revealObserver.unobserve(entry.target)}}),{threshold:.12});
$$(".reveal").forEach(el=>revealObserver.observe(el));

$("#postFilters").addEventListener("click",e=>{const chip=e.target.closest("[data-filter]");if(!chip)return;$$(".filter-chip").forEach(c=>c.classList.toggle("active",c===chip));const filter=chip.dataset.filter;$$(".post-card").forEach(card=>{const show=filter==="all"||card.dataset.category===filter;card.hidden=!show})});

$$(".timeline-trigger").forEach(btn=>btn.addEventListener("click",()=>{const item=btn.closest(".timeline-item");const open=item.classList.toggle("open");btn.setAttribute("aria-expanded",String(open))}));

const posts=[
{category:"DEVELOPMENT",time:"5 MIN READ",title:{fa:"از اولین خط کد تا اولین پروژه واقعی",en:"From the first line of code to a real project"},intro:{fa:"ساختن پروژه‌های کوچک، راهی برای تبدیل دانسته‌ها به تجربه است.",en:"Small projects turn what you know into something you can actually use."},body:{fa:[["چرا پروژه ساختن مهم است؟","وقتی فقط آموزش می‌بینیم، ممکن است تصور کنیم مفاهیم را یاد گرفته‌ایم. اما اولین بار که یک ایده را به کد تبدیل می‌کنیم، سؤال‌های تازه‌ای ظاهر می‌شوند؛ سؤال‌هایی که پاسخشان در تمرین واقعی پیدا می‌شود."],["از کوچک شروع کن","لازم نیست اولین پروژه کامل یا پیچیده باشد. یک صفحه شخصی، یک ابزار کوچک یا حتی یک مسئله ساده می‌تواند شروع خوبی باشد. مهم این است که چیزی را تمام کنی، نتیجه را ببینی و از آن یاد بگیری."],["یادگیری ادامه دارد","هر پروژه بعدی می‌تواند کمی بهتر، تمیزتر و کاربردی‌تر باشد. مسیر ساختن، در واقع مسیر بهتر فکر کردن و بهتر حل مسئله کردن است."]],en:[["Why building matters","When we only follow tutorials, it is easy to think we understand a concept. The first time we turn an idea into code, new questions appear—and practical work helps answer them."],["Start small","Your first project does not need to be complete or complex. A personal page, a tiny tool, or a simple problem can be a great start. Finish something, see the result, and learn from it."],["Keep learning","Each next project can be a little better, cleaner, and more useful. Building is also a way to become a better thinker and problem solver."]]}},
{category:"PERSONAL",time:"4 MIN READ",title:{fa:"یادگیری، یک مسیر خطی نیست",en:"Learning is not a straight line"},intro:{fa:"پیشرفت همیشه شبیه یک نمودار صعودی نیست؛ گاهی در سکوت اتفاق می‌افتد.",en:"Progress does not always look like an upward chart. Sometimes it happens quietly."},body:{fa:[["روزهای کند هم بخشی از مسیرند","بعضی روزها همه‌چیز ساده پیش می‌رود و بعضی روزها حتی یک مسئله کوچک زمان زیادی می‌گیرد. این تفاوت طبیعی است و به معنی عقب‌گرد نیست."],["به جای سرعت، به استمرار فکر کن","مقایسه خودت با دیگران معمولاً تصویر دقیقی از مسیر نمی‌دهد. بهتر است به چیزی که امروز نسبت به گذشته بهتر انجام می‌دهی توجه کنی."],["یادداشت کن","ثبت تجربه‌ها کمک می‌کند بعداً متوجه شوی چقدر جلو آمده‌ای؛ حتی اگر در لحظه متوجه آن نبوده باشی."]],en:[["Slow days are part of it","Some days everything clicks. Other days, a tiny problem takes hours. That is normal and does not mean you are moving backwards."],["Choose consistency over speed","Comparing your path with someone else's rarely gives you the full picture. Notice what you can do better today than you could before."],["Write it down","Keeping notes makes it easier to look back and see how far you have come—even when progress was hard to notice in the moment."]]}},
{category:"CREATIVITY",time:"3 MIN READ",title:{fa:"وقتی یک ایده شکل می‌گیرد",en:"When an idea takes shape"},intro:{fa:"گاهی یک تجربه خوب از توجه به جزئیاتی شروع می‌شود که دیگران به‌سادگی از کنارشان می‌گذرند.",en:"Sometimes a good experience starts by noticing details that others might overlook."},body:{fa:[["مشاهده کن","ایده‌ها همیشه ناگهانی از راه نمی‌رسند. گاهی از یک مشکل کوچک، یک گفت‌وگو یا دیدن یک راه‌حل ساده در جایی غیرمنتظره شروع می‌شوند."],["قبل از ساختن، مسئله را بفهم","پیش از انتخاب رنگ، ابزار یا فناوری، مشخص کن قرار است چه چیزی بهتر شود. فهم درست مسئله، نیمی از طراحی است."],["به ایده فرصت رشد بده","نسخه اول فقط شروع است. با آزمایش، بازخورد و اصلاح، ایده کم‌کم شکل دقیق‌تری پیدا می‌کند."]],en:[["Pay attention","Ideas do not always arrive as sudden flashes. They can grow from a small problem, a conversation, or a simple solution in an unexpected place."],["Understand before building","Before choosing colors, tools, or technology, decide what should become better. Understanding the problem is half the design."],["Let the idea grow","The first version is only a beginning. Experiment, get feedback, and refine until the idea becomes clearer."] ]}}
];
const overlay=$("#articleOverlay"),articleBody=$("#articleBody");
function openPost(index){const post=posts[index];$("#articleCategory").textContent=post.category;$("#articleReadTime").textContent=post.time;$("#articleTitle").textContent=post.title[language];$("#articleIntro").textContent=post.intro[language];articleBody.replaceChildren();post.body[language].forEach(([heading,paragraph])=>{const h=document.createElement("h3");h.textContent=heading;const p=document.createElement("p");p.textContent=paragraph;articleBody.append(h,p)});overlay.classList.add("open");overlay.setAttribute("aria-hidden","false");document.body.style.overflow="hidden";$("#articleSheet").scrollTop=0}
function closePost(){overlay.classList.remove("open");overlay.setAttribute("aria-hidden","true");document.body.style.overflow=""}

$("#articleClose").addEventListener("click",closePost);$("#articleBack").addEventListener("click",closePost);overlay.addEventListener("click",e=>{if(e.target===overlay)closePost()});addEventListener("keydown",e=>{if(e.key==="Escape"){closePost();closeIntro()}});
$("#contactForm").addEventListener("submit",async e=>{
 e.preventDefault();
 const form=e.currentTarget,button=form.querySelector('button[type="submit"]'),feedback=$("#contactFeedback");
 const data=new FormData(form),name=String(data.get("name")||"").trim(),email=String(data.get("email")||"").trim(),message=String(data.get("message")||"").trim();
 const setFeedback=(msg,error=false)=>{feedback.textContent=msg;feedback.dataset.state=error?"error":"success"};
 button.disabled=true;button.dataset.originalText=button.textContent;button.textContent=language==="fa"?"در حال ارسال...":"Sending...";
 try{
  const apiBase=document.documentElement.dataset.apiBase||"http://127.0.0.1:8000";
  const csrfResponse=await fetch(apiBase+"/api/csrf/",{credentials:"include"});
  if(!csrfResponse.ok)throw new Error("Could not initialize secure contact session");
  const csrfToken=document.cookie.split("; ").find(row=>row.startsWith("csrftoken="))?.split("=")[1];
  if(!csrfToken)throw new Error("Security token is unavailable");
  const response=await fetch(apiBase+"/api/messages/",{
   method:"POST",
   credentials:"include",
   headers:{"Content-Type":"application/json","X-CSRFToken":decodeURIComponent(csrfToken)},
   body:JSON.stringify({name,email,message,language})
  });
  const result=await response.json();
  if(!response.ok||!result.ok)throw new Error(result.error||"Request failed");
  form.reset();
  setFeedback(language==="fa"?"پیام شما با موفقیت ثبت شد. ممنون از اینکه پیام دادی!":"Your message has been received. Thank you!");
 }catch(err){
  console.error("Contact submission failed:",err);
  setFeedback(language==="fa"?"ثبت پیام انجام نشد. مطمئن شو سرور Django در حال اجراست و دوباره تلاش کن.":"Message could not be sent. Make sure the Django server is running and try again.",true);
 }finally{
  button.disabled=false;button.textContent=button.dataset.originalText||(language==="fa"?"ارسال پیام":"Send message");
 }
});

const tilt=$("#portraitTilt"),finePointer=matchMedia("(hover:hover) and (pointer:fine)").matches;
if(finePointer){const glow=$("#cursorGlow");addEventListener("pointermove",e=>{glow.style.left=e.clientX+"px";glow.style.top=e.clientY+"px";glow.style.opacity=".9"},{passive:true});tilt.addEventListener("pointermove",e=>{const r=tilt.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;tilt.style.transform="rotateY("+x*12+"deg) rotateX("+(-y*12)+"deg)"});tilt.addEventListener("pointerleave",()=>tilt.style.transform="rotateY(0) rotateX(0)")}
