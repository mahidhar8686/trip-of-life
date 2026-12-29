import { useMemo, useState } from 'react';
import { Routes, Route, Link, useLocation, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Menu, X, Search, MapPin, CalendarDays, Users, Sparkles, ShieldCheck, Headphones, Heart, ChevronDown, Instagram, Facebook, Youtube, Mail, Phone, Check, SlidersHorizontal, Clock3, Plane, BadgePercent, Star, Compass, CarFront, BedDouble, Info } from 'lucide-react';

type Destination = { slug:string; name:string; country:string; days:string; price:number | null; tag:string; image:string; blurb:string; };
const photo=(id:string,w=1100)=>'https://images.unsplash.com/'+id+'?auto=format&fit=crop&w='+w+'&q=85';
const destinations:Destination[]=[
{slug:'bali',name:'Bali',country:'Indonesia',days:'5 nights / 6 days',price:48900,tag:'Honeymoon favourite',image:'photo-1537996194471-e657df975ab4',blurb:'Temple mornings, emerald rice terraces and slow afternoons by the sea.'},
{slug:'thailand',name:'Thailand',country:'Thailand',days:'4 nights / 5 days',price:35900,tag:'Easy visa',image:'photo-1528181304800-259b08848526',blurb:'Island-hopping, street food and lively city breaks in one easy escape.'},
{slug:'vietnam',name:'Vietnam',country:'Vietnam',days:'6 nights / 7 days',price:62900,tag:'Trending now',image:'photo-1528127269322-539801943592',blurb:'Lantern-lit towns, dramatic bays and a wonderfully rich food culture.'},
{slug:'switzerland',name:'Switzerland',country:'Europe',days:'6 nights / 7 days',price:124000,tag:'Scenic escape',image:'photo-1531366936337-7c912a4589a7',blurb:'Alpine rail journeys, clear lakes and postcard-perfect mountain towns.'},
{slug:'dubai',name:'Dubai',country:'UAE',days:'4 nights / 5 days',price:55900,tag:'Family favourite',image:'photo-1512453979798-5ea266f8880c',blurb:'Desert adventures, iconic architecture and sunshine-filled city days.'},
{slug:'maldives',name:'Maldives',country:'Maldives',days:'3 nights / 4 days',price:78900,tag:'Island luxury',image:'photo-1514282401047-d79a71a590e8',blurb:'Overwater stays, turquoise lagoons and time that moves a little slower.'},
{slug:'japan',name:'Japan',country:'Japan',days:'7 nights / 8 days',price:139000,tag:'Culture & colour',image:'photo-1493976040374-85c8e12f0c0e',blurb:'Ancient streets, beautiful gardens, bold flavours and modern city energy.'},
{slug:'italy',name:'Italy',country:'Europe',days:'6 nights / 7 days',price:118000,tag:'Romantic escape',image:'photo-1533105079780-92b9be482077',blurb:'Coastal villages, long lunches and timeless Italian art and architecture.'},
{slug:'singapore',name:'Singapore',country:'Singapore',days:'3 nights / 4 days',price:42900,tag:'Quick getaway',image:'photo-1525625293386-3f8f99389edd',blurb:'A compact city break with gardens, waterfronts and incredible food.'},
{slug:'srilanka',name:'Sri Lanka',country:'Sri Lanka',days:'5 nights / 6 days',price:39900,tag:'Nature escape',image:'photo-1588598198321-9735fd5f5b7b',blurb:'Tea country, wildlife, surf beaches and warm island hospitality.'},
{slug:'greece',name:'Greece',country:'Europe',days:'6 nights / 7 days',price:132000,tag:'Summer favourite',image:'photo-1533105079780-92b9be482077',blurb:'Whitewashed villages, blue horizons and delicious Mediterranean days.'},
{slug:'mauritius',name:'Mauritius',country:'Mauritius',days:'5 nights / 6 days',price:89900,tag:'Beach & beyond',image:'photo-1519046904884-53103b34b206',blurb:'Beautiful beaches, lush interiors and a relaxed island rhythm.'},
{slug:'kerala',name:'Kerala',country:'India',days:'Custom itinerary',price:null,tag:'Backwater & hill escapes',image:'photo-1792767556926-d2c4233a8ca0',blurb:'Palm-lined backwaters, quiet houseboat journeys and misty green hill country.'},
{slug:'manali',name:'Manali',country:'India',days:'Custom itinerary',price:null,tag:'Himalayan escape',image:'photo-1678261151315-887e2dd253e8',blurb:'Snow-capped Himalayan views, pine forests and mountain-valley adventures.'},
{slug:'kashmir',name:'Kashmir',country:'India',days:'Custom itinerary',price:null,tag:'Valley & lake escapes',image:'photo-1569852837213-00d97a707a83',blurb:'Peaceful Dal Lake scenes, mountain landscapes and beautiful valley experiences.'},
{slug:'malaysia',name:'Malaysia',country:'Malaysia',days:'Custom itinerary',price:null,tag:'City & island escapes',image:'photo-1596422846543-75c6fc197f07',blurb:'A mix of lively city skylines, tropical islands and rich local culture.'}
];
const money=(n:number | null)=>n===null?'Price on request':'₹'+n.toLocaleString('en-IN');
const styles=[{name:'Honeymoon',desc:'A little more romance',icon:'♡',image:'photo-1516589178581-6cd7833ae3b2'},{name:'Family',desc:'Time well spent together',icon:'⌂',image:'photo-1511895426328-dc8714191300'},{name:'Adventure',desc:'For the curious ones',icon:'↗',image:'photo-1464822759023-fed622ff2c3b'},{name:'Luxury',desc:'Make room for wonder',icon:'✧',image:'photo-1519046904884-53103b34b206'}];
function Header(){const [open,setOpen]=useState(false),[mega,setMega]=useState(false);return <header className="header pty-header tol-header"><Link to="/" className="brand pty-brand"><span className="pty-logo">t<span>o</span>l</span><span>trip <b>of life</b><small>TRAVEL, FEELING FULLY ALIVE</small></span></Link><nav className={open?'nav open pty-nav':'nav pty-nav'}><button onClick={()=>setMega(!mega)}>Explore destinations <ChevronDown size={14}/></button><Link to="/explore" onClick={()=>setOpen(false)}>Holiday packages</Link><a href="#tol-favourites" onClick={()=>setOpen(false)}><Heart size={14}/> Wishlist</a><a href="#offers" onClick={()=>setOpen(false)}>Offers</a></nav><div className="head-actions"><Link className="text-link" to="/contact">Talk to an expert</Link><Link className="btn btn-dark btn-small" to="/explore">Plan my trip <ArrowUpRight size={15}/></Link></div><button className="mobile-toggle" onClick={()=>setOpen(!open)} aria-label="Toggle menu">{open?<X/>:<Menu/>}</button>{mega&&<div className="pty-mega"><div><b>Popular destinations</b><div className="mega-links">{destinations.slice(-4).concat(destinations.slice(1,3)).map(d=><Link key={d.slug} onClick={()=>setMega(false)} to={'/destinations/'+d.slug}>{d.name}</Link>)}</div></div><div className="mega-note"><span>YOUR NEXT CHAPTER</span><h3>Where to<br/><i>next?</i></h3><Link to="/explore" onClick={()=>setMega(false)}>Explore all trips <ArrowRight size={15}/></Link></div></div>}</header>}
function SearchBar(){const [where,setWhere]=useState(''),[when,setWhen]=useState(''),[people,setPeople]=useState('2 travellers');const suggestions=destinations.filter(d=>(d.name+' '+d.country).toLowerCase().includes(where.toLowerCase())).slice(0,5);return <form className="search-panel pty-search" onSubmit={e=>{e.preventDefault();location.href='/explore?destination='+encodeURIComponent(where)+'&when='+encodeURIComponent(when)+'&people='+encodeURIComponent(people)}}><label><MapPin/><span><small>DESTINATION</small><input list="tol-destinations" value={where} onChange={e=>setWhere(e.target.value)} placeholder="Where do you want to go?"/><datalist id="tol-destinations">{suggestions.map(d=><option key={d.slug} value={d.name}/>)}</datalist></span></label><label><CalendarDays/><span><small>TRAVEL DATES</small><input value={when} onChange={e=>setWhen(e.target.value)} placeholder="Anytime" onFocus={e=>e.currentTarget.type='text'}/></span></label><label><Users/><span><small>TRAVELLERS</small><select value={people} onChange={e=>setPeople(e.target.value)}><option>2 travellers</option><option>1 traveller</option><option>3 travellers</option><option>4 travellers</option><option>5+ travellers</option><option>Family with kids</option></select></span></label><button className="btn btn-dark search-btn">Search trips <Search size={16}/></button></form>}
function Eyebrow({children,light=false}:{children:React.ReactNode;light?:boolean}){return <div className={'eyebrow '+(light?'light':'')}>{children}</div>}
function DestinationCard({d,large=false}:{d:Destination;large?:boolean}){return <Link to={'/destinations/'+d.slug} className={'pty-destination-card '+(large?'large':'')}><img src={photo(d.image,900)} alt={d.name}/><span className="pty-card-tag">{d.tag}</span><div className="pty-card-bottom"><span>{d.country} · {d.days}</span><h3>{d.name}</h3><div><b>{d.price===null?'Price on request':'Starting '+money(d.price)}</b><span className="pty-round"><ArrowUpRight size={17}/></span></div></div></Link>}
function TrustBar(){return <div className="pty-trust"><div><Star/><span><b>4.8/5</b><small>Traveller happiness</small></span></div><div><ShieldCheck/><span><b>Thoughtful planning</b><small>Details handled with care</small></span></div><div><Headphones/><span><b>Real human support</b><small>Before and during your trip</small></span></div><div><BadgePercent/><span><b>Flexible options</b><small>Packages for every budget</small></span></div></div>}
function Home(){
  const [budget,setBudget]=useState('All budgets');
  const [activeFilter,setActiveFilter]=useState('Trending');
  const [search,setSearch]=useState('');
  const [saved,setSaved]=useState<string[]>([]);
  const budgetDestinations=useMemo(()=>['kerala','manali','kashmir','thailand','vietnam','malaysia'].map(slug=>destinations.find(d=>d.slug===slug)).filter((d):d is Destination=>Boolean(d)),[]);
  const featuredBudgetDestinations=useMemo(()=>budget==='All budgets'?budgetDestinations:budgetDestinations.filter(d=>d.price!==null&&(budget==='Under ₹50K'?d.price<50000:budget==='₹50K–₹1L'?d.price>=50000&&d.price<=100000:d.price>100000)),[budget,budgetDestinations]);
  const budgetCounts=useMemo(()=>({
    all:budgetDestinations.length,
    under50:budgetDestinations.filter(d=>d.price!==null&&d.price<50000).length,
    mid:budgetDestinations.filter(d=>d.price!==null&&d.price>=50000&&d.price<=100000).length,
    above:budgetDestinations.filter(d=>d.price!==null&&d.price>100000).length,
    quote:budgetDestinations.filter(d=>d.price===null).length
  }),[budgetDestinations]);
  const dealCards=[
    {d:destinations.find(d=>d.slug==='kerala')!,label:'Backwater & hill escapes',ribbon:'FEATURED'},
    {d:destinations.find(d=>d.slug==='manali')!,label:'Himalayan mountain escape',ribbon:'FEATURED'},
    {d:destinations.find(d=>d.slug==='kashmir')!,label:'Valley & lake escapes',ribbon:'FEATURED'},
    {d:destinations.find(d=>d.slug==='thailand')!,label:'Tropical treasures',ribbon:'FEATURED'},
    {d:destinations.find(d=>d.slug==='vietnam')!,label:'Scenic paradise',ribbon:'FEATURED'},
    {d:destinations.find(d=>d.slug==='malaysia')!,label:'City & island escapes',ribbon:'FEATURED'}
  ];
  const visibleDeals=dealCards.filter(item=>{
    if(activeFilter==='Trending')return true;
    if(activeFilter==='Honeymoon')return ['kerala','kashmir','malaysia'].includes(item.d.slug);
    if(activeFilter==='Family')return ['kerala','manali','kashmir','thailand'].includes(item.d.slug);
    if(activeFilter==='4–6 Days')return item.d.days.startsWith('4 nights')||item.d.days.startsWith('6 nights');
    if(activeFilter==='Easy Visa')return ['thailand','vietnam','malaysia'].includes(item.d.slug);
    if(activeFilter==='Under ₹1 Lakh')return item.d.price!==null&&item.d.price<100000;
    return true;
  });
  const favouriteTrips=[
    {d:destinations[2],country:'VIETNAM',title:'HANOI & HALONG BAY CRUISE',sub:'Where city charm meets cruise romance'},
    {d:destinations[6],country:'JAPAN',title:'TOKYO & KYOTO GETAWAY',sub:'Tradition, colour and modern city life'},
    {d:destinations[3],country:'EUROPE',title:'HEART OF EUROPE ESCAPE',sub:'Beautiful cities and unforgettable views'},
    {d:destinations[8],country:'SINGAPORE',title:'SINGAPORE CITY BREAK',sub:'A little city, a lot to discover'},
    {d:destinations[5],country:'MALDIVES',title:'BLUE HORIZONS RETREAT',sub:'Slow days beside turquoise water'},
    {d:destinations[4],country:'DUBAI',title:'DUBAI CITY & DESERT',sub:'Iconic sights and desert adventures'}
  ];
  const moveTrack=(id:string,direction:number)=>{
    const track=document.getElementById(id);
    track?.scrollBy({left:direction*520,behavior:'smooth'});
  };
  const toggleSaved=(slug:string)=>{
    setSaved(current=>current.includes(slug)?current.filter(item=>item!==slug):[...current,slug]);
  };
  return <main className="tol-home-v2">
    <div className="tol-scroll-stage">
    <section className="tol-hero">
      <div className="tol-hero-inner">
        <div className="tol-hero-heading">
          <h1>SOOPER HIT HOLIDAYS<br/>PLANNED BY <em>humans</em> <span aria-hidden="true">✦</span></h1>
          <p>Thoughtfully planned journeys. More moments that matter.</p>
        </div>
        <form className="tol-search" onSubmit={e=>{e.preventDefault();window.location.href='/explore?destination='+encodeURIComponent(search);}}>
          <Search size={17}/>
          <input aria-label="Search destinations" list="tol-home-destinations" value={search} onChange={e=>setSearch(e.target.value)} placeholder="Start planning"/>
          <datalist id="tol-home-destinations">{destinations.map(d=><option key={d.slug} value={d.name}/>)}</datalist>
          <button type="submit" aria-label="Search trips"><ArrowRight size={19}/></button>
        </form>
        <div className="tol-filter-pills" aria-label="Popular trip filters">
          {['Trending','Honeymoon','Family','4–6 Days','Easy Visa','Under ₹1 Lakh'].map(label=><button type="button" key={label} className={activeFilter===label?'active':''} onClick={()=>setActiveFilter(label)}>{label}</button>)}
        </div>
      </div>
      <div className="tol-deal-row-wrap">
        <button className="tol-track-arrow left" type="button" aria-label="Previous trending destinations" onClick={()=>moveTrack('tol-deal-track',-1)}>‹</button>
        <div className="tol-deal-track" id="tol-deal-track">
          {visibleDeals.map(({d,label,ribbon})=><Link key={d.slug} to={'/destinations/'+d.slug} className="tol-deal-card">
            <img src={photo(d.image,850)} alt={d.name+' holiday'} loading="lazy"/>
            <span className="tol-deal-ribbon">{ribbon}</span>
            <div className="tol-deal-copy"><small>{label}</small><h2>{d.name.toUpperCase()}</h2><span>{d.price===null?'ASK FOR A CUSTOM QUOTE':'STARTING FROM'}</span><strong>{money(d.price)} {d.price!==null&&<small>/ PERSON</small>}</strong></div>
          </Link>)}
        </div>
        <button className="tol-track-arrow right" type="button" aria-label="Next trending destinations" onClick={()=>moveTrack('tol-deal-track',1)}>›</button>
      </div>
      <div className="tol-trust-line">
        <span><b>Thoughtful planning</b></span><i>•</i><span><b>Curated destinations</b></span><i>•</i><span><b>Real human support</b></span><i>•</i><span><b>Trips made personal</b></span>
      </div>
    </section>

    <section className="tol-favourites" id="tol-favourites">
      <div className="tol-fav-intro">
        <span className="tol-section-kicker">FIND YOUR NEXT CHAPTER</span>
        <h2>EXPLORE THE<br/>WORLD'S<br/><b>FAVOURITES</b></h2>
        <p>Some places just stay with you. Start with the journeys travellers love.</p>
        <div className="tol-fav-tags">
          {['THAILAND','SRI LANKA','VIETNAM','JAPAN','BALI'].map(name=><Link key={name} to={'/explore?destination='+encodeURIComponent(name)}>{name}<ArrowUpRight size={12}/></Link>)}
        </div>
        <div className="tol-fav-controls">
          <button type="button" aria-label="Previous favourite trips" onClick={()=>moveTrack('tol-fav-track',-1)}>‹</button>
          <button type="button" aria-label="Next favourite trips" onClick={()=>moveTrack('tol-fav-track',1)}>›</button>
        </div>
      </div>
      <div className="tol-fav-track" id="tol-fav-track">
        {favouriteTrips.map(item=><article className="tol-fav-card" key={item.d.slug}>
          <Link to={'/destinations/'+item.d.slug} className="tol-fav-link">
            <img src={photo(item.d.image,900)} alt={item.title} loading="lazy"/>
            <span className="tol-fav-country">{item.country}</span>
            <div className="tol-fav-card-copy">
              <h3>{item.title}</h3>
              <p>{item.sub}</p>
              <strong>From {money(item.d.price)} <small>/ person</small></strong>
            </div>
          </Link>
          <button type="button" className={'tol-heart '+(saved.includes(item.d.slug)?'saved':'')} aria-label={saved.includes(item.d.slug)?'Remove from wishlist':'Save to wishlist'} aria-pressed={saved.includes(item.d.slug)} onClick={()=>toggleSaved(item.d.slug)}><Heart size={18} fill={saved.includes(item.d.slug)?'currentColor':'none'}/></button>
        </article>)}
      </div>
    </section>
    </div>

    <section className="tol-budget-discovery" id="budget-discovery">
      <div className="tol-budget-top">
        <div className="tol-budget-intro">
          <span className="tol-budget-kicker">PLAN A TRIP THAT FEELS RIGHT</span>
          <h2>Find a trip that<br/>fits your <i>budget.</i></h2>
          <p>Explore six handpicked destinations, compare the currently listed starting rates and discover the kind of journey waiting for you. For places without a confirmed package rate, request a personalised quote.</p>
          <Link to="/contact" className="tol-budget-help-link">Need help choosing? Talk to our travel team <ArrowUpRight size={17}/></Link>
        </div>
        <div className="tol-budget-summary">
          <div className="tol-budget-summary-main"><span>CURATED FOR YOUR NEXT GETAWAY</span><strong>06</strong><b>destinations to discover</b></div>
          <div className="tol-budget-summary-foot">
            <div><strong>{budgetCounts.quote}</strong><span>Custom quote options</span></div>
            <div><strong>3</strong><span>Budget ranges</span></div>
          </div>
        </div>
      </div>

      <div className="tol-budget-browser">
        <div className="tol-budget-browser-head">
          <div><span className="tol-budget-kicker">EXPLORE BY PRICE</span><h3>Choose your budget range</h3><p>Rates shown are indicative starting prices where available.</p></div>
          <span className="tol-budget-result-count">{featuredBudgetDestinations.length} {featuredBudgetDestinations.length===1?'destination':'destinations'}</span>
        </div>
        <div className="tol-budget-tabs" role="group" aria-label="Filter destinations by budget">
          {[
            {label:'All budgets',count:budgetCounts.all},
            {label:'Under ₹50K',count:budgetCounts.under50},
            {label:'₹50K–₹1L',count:budgetCounts.mid},
            {label:'Above ₹1L',count:budgetCounts.above}
          ].map(option=><button type="button" className={budget===option.label?'active':''} onClick={()=>setBudget(option.label)} key={option.label} aria-pressed={budget===option.label}>
            <span>{option.label}</span><small>{option.count}</small>
          </button>)}
        </div>
        {featuredBudgetDestinations.length>0?<div className="tol-budget-grid">
          {featuredBudgetDestinations.map((d,index)=><Link key={d.slug} to={'/destinations/'+d.slug} className="tol-budget-card">
            <div className="tol-budget-card-image">
              <img src={photo(d.image,900)} alt={d.name+' travel destination'} loading="lazy"/>
              <span className="tol-budget-card-number">{String(index+1).padStart(2,'0')}</span>
              {d.price===null?<span className="tol-budget-quote-badge">PERSONALISED QUOTE</span>:<span className="tol-budget-price-badge">FROM {money(d.price)} <small>/ PERSON</small></span>}
            </div>
            <div className="tol-budget-card-content">
              <div className="tol-budget-card-meta"><span><MapPin size={14}/>{d.country}</span><span>{d.tag}</span></div>
              <h4>{d.name}</h4>
              <p>{d.blurb}</p>
              <div className="tol-budget-card-bottom">
                <span className="tol-budget-duration"><CalendarDays size={15}/>{d.days==='Custom itinerary'?'Flexible itinerary':d.days}</span>
                <span className="tol-budget-card-action">Explore trip <ArrowUpRight size={17}/></span>
              </div>
            </div>
          </Link>)}
        </div>:<div className="tol-budget-empty">
          <span className="tol-budget-empty-icon"><Compass size={25}/></span>
          <div><h4>Let’s plan a trip in this range.</h4><p>We’re confirming package rates for this budget range. Tell us your travel dates and preferences, and our team will prepare a personalised option.</p><Link to="/contact">Request a tailored quote <ArrowRight size={16}/></Link></div>
        </div>}
        <div className="tol-budget-footnote"><Info size={16}/><p>Four destinations are currently shown as personalised-quote options. Package price, season, hotel category and final inclusions will be confirmed by the Trip of Life team before booking.</p></div>
      </div>
    </section>

    <section className="section pty-section pty-popular">
      <div className="pty-section-heading"><div><Eyebrow>THE TRIPS PEOPLE LOVE</Eyebrow><h2>More places.<br/><i>More stories.</i></h2></div><Link className="under-link" to="/explore">Browse packages <ArrowUpRight size={16}/></Link></div>
      <div className="pty-popular-grid">{destinations.slice(3,7).map(d=><DestinationCard key={d.slug} d={d}/>)}</div>
    </section>
    <section className="pty-vibe">
      <div className="pty-vibe-image" style={{backgroundImage:'url('+photo('photo-1464822759023-fed622ff2c3b',1300)+')'}}/>
      <div className="pty-vibe-content"><Eyebrow light>TRAVEL YOUR WAY</Eyebrow><h2>Make room for<br/><i>your kind of wonder.</i></h2><p>From quiet beaches to culture-filled city breaks, choose the pace and experiences that feel right to you.</p><Link to="/explore" className="btn btn-cream">Find your experience <ArrowRight size={16}/></Link></div>
    </section>
    <section className="section pty-section pty-reviews">
      <div className="pty-review-intro"><Eyebrow>THE HUMAN SIDE OF TRAVEL</Eyebrow><h2>Good journeys.<br/><i>Good memories.</i></h2><p>Thoughtful planning is about the little details that help you enjoy the moments that matter.</p><div className="pty-rating"><strong>CARE</strong><span><b>From first idea to return</b><small>Personal support along the way</small></span></div></div>
      <div className="pty-review-cards"><article><span>“</span><p>A good trip gives you the freedom to be present, explore somewhere new and enjoy the time together.</p><b>— The Trip of Life team</b><small>Thoughtful planning</small></article><article><span>“</span><p>Tell us what matters to you. We'll help shape a journey around your interests, pace and budget.</p><b>— The Trip of Life team</b><small>Travel, feeling fully alive</small></article></div>
    </section>
    <section className="pty-offers" id="offers"><div><Eyebrow light>A LITTLE EXTRA FOR YOUR NEXT ADVENTURE</Eyebrow><h2>Good things come<br/>to those who <i>go.</i></h2><p>Share your travel plans with our team and ask about current seasonal offers and payment options.</p><Link to="/contact" className="btn btn-cream">Ask about your trip <ArrowRight size={16}/></Link></div><div className="pty-offer-stamp"><BadgePercent size={36}/><b>TRAVEL<br/>MORE</b><span>MAKE MEMORIES</span></div></section>
    <section className="section pty-section pty-stories"><div className="pty-section-heading"><div><Eyebrow>POSTCARDS FROM THE ROAD</Eyebrow><h2>Little stories.<br/><i>Big inspiration.</i></h2></div><Link to="/stories" className="under-link">Read our stories <ArrowUpRight size={16}/></Link></div><div className="pty-story-grid"><Link to="/stories" className="pty-story-main"><img src={photo('photo-1501785888041-af3ef285b470',1000)} alt="Mountain lake" loading="lazy"/><span>FIELD NOTES · TRAVEL IDEAS</span><h3>Sometimes the best plan is to take the slower road.</h3></Link><Link to="/stories" className="pty-story-side"><img src={photo('photo-1493976040374-85c8e12f0c0e',700)} alt="Japan street" loading="lazy"/><span>DESTINATION GUIDE</span><h3>A first-timer's guide to Japan.</h3></Link><Link to="/stories" className="pty-story-side"><img src={photo('photo-1537996194471-e657df975ab4',700)} alt="Bali rice terraces" loading="lazy"/><span>TRAVEL INSPIRATION</span><h3>Finding your own rhythm in Bali.</h3></Link></div></section>
    <section className="pty-partners"><Eyebrow>GOOD JOURNEYS ARE BUILT TOGETHER</Eyebrow><h2>Connected to the world.<br/><i>Focused on you.</i></h2><p>Thoughtful stays, local experiences and travel support for the moments that matter.</p><div><span>LOCAL EXPERIENCES</span><span>THOUGHTFUL STAYS</span><span>CURATED JOURNEYS</span><span>TRAVEL SUPPORT</span></div></section>
  </main>;
}

function Footer(){
  const featuredPlaces=['kerala','manali','kashmir','thailand','vietnam','malaysia'].map(slug=>destinations.find(d=>d.slug===slug)).filter((d):d is Destination=>Boolean(d));
  return <footer className="footer pty-footer pty-footer-v2">
    <div className="pty-footer-main">
      <div className="pty-footer-brand">
        <Link to="/" className="brand brand-light"><span className="pty-logo">t<span>o</span>l</span><span>trip <b>of life</b><small>TRAVEL, FEELING FULLY ALIVE</small></span></Link>
        <p>Thoughtful journeys, meaningful places and the freedom to travel your way. Tell us what matters to you — we'll help shape the rest.</p>
        <div className="pty-footer-contact-list">
          <a href="tel:+919964899995"><Phone size={17}/><span><small>CALL OUR TEAM</small><b>+91 99648 99995</b></span></a>
          <a href="mailto:contact@tripoflife.in"><Mail size={17}/><span><small>EMAIL US</small><b>contact@tripoflife.in</b></span></a>
        </div>
      </div>
      <div className="pty-footer-column">
        <b>Explore</b>
        <Link to="/explore">Explore all trips</Link>
        <Link to="/destinations">All destinations</Link>
        <Link to="/explore?style=Honeymoon">Honeymoon escapes</Link>
        <Link to="/stories">Travel inspiration</Link>
        <Link to="/about">About Trip of Life</Link>
      </div>
      <div className="pty-footer-column">
        <b>Featured destinations</b>
        {featuredPlaces.map(d=><Link key={d.slug} to={'/destinations/'+d.slug}>{d.name}</Link>)}
      </div>
      <div className="pty-footer-column pty-footer-plan">
        <b>Plan your journey</b>
        <p>Have a place in mind or need help choosing?</p>
        <Link to="/contact" className="pty-footer-plan-link">Talk to our travel team <ArrowUpRight size={16}/></Link>
        <span>Personalised planning · Real human support</span>
      </div>
    </div>
    <div className="pty-footer-bottom-v2">
      <span>© {new Date().getFullYear()} Trip of Life. All rights reserved.</span>
      <span>Travel, feeling fully alive.</span>
      <a href="mailto:contact@tripoflife.in">contact@tripoflife.in</a>
    </div>
  </footer>;
}
function PageShell({eyebrow,title,intro,children}:{eyebrow:string;title:React.ReactNode;intro:string;children:React.ReactNode}){return <main className="inner-page pty-inner"><div className="inner-hero"><Eyebrow>{eyebrow}</Eyebrow><h1>{title}</h1><p>{intro}</p></div><div className="inner-content">{children}</div></main>}
function Explore(){
  const [params]=useSearchParams();
  const [sort,setSort]=useState('Recommended');
  const [filter,setFilter]=useState('All destinations');
  const query=params.get('destination')||'';
  const style=params.get('style')||'';
  const items=destinations.filter(d=>{
    const matchesQuery=!query||(d.name+' '+d.country+' '+d.tag).toLowerCase().includes(query.toLowerCase());
    const matchesFilter=
      filter==='All destinations'||
      (filter==='Under ₹50K'&&d.price!==null&&d.price<50000)||
      (filter==='₹50K–₹1L'&&d.price!==null&&d.price>=50000&&d.price<=100000)||
      (filter==='Above ₹1L'&&d.price!==null&&d.price>100000)||
      (filter==='Price on request'&&d.price===null);
    return matchesQuery&&matchesFilter;
  });
  const sorted=[...items].sort((a,b)=>
    sort==='Price: low to high'?(a.price??Number.POSITIVE_INFINITY)-(b.price??Number.POSITIVE_INFINITY):
    sort==='Price: high to low'?(b.price??-1)-(a.price??-1):0
  );
  const counts={
    all:destinations.length,
    under50:destinations.filter(d=>d.price!==null&&d.price<50000).length,
    mid:destinations.filter(d=>d.price!==null&&d.price>=50000&&d.price<=100000).length,
    above:destinations.filter(d=>d.price!==null&&d.price>100000).length,
    quote:destinations.filter(d=>d.price===null).length
  };
  const shortcuts=['Kerala','Manali','Kashmir','Thailand','Vietnam','Malaysia'];
  return <main className="pty-explore-page">
    <section className="pty-explore-hero">
      <div className="pty-explore-hero-image" style={{backgroundImage:'url('+photo('photo-1464822759023-fed622ff2c3b',1900)+')'}}/>
      <div className="pty-explore-hero-shade"/>
      <div className="pty-explore-hero-inner">
        <div className="pty-explore-breadcrumb"><Link to="/">Home</Link><span>/</span><b>Explore trips</b></div>
        <span className="pty-explore-eyebrow">A WORLD OF POSSIBILITIES</span>
        <h1>{query?<>Explore <i>{query}</i></>:<>Your next great<br/><i>holiday starts here.</i></>}</h1>
        <p>{style?style+' journeys, thoughtfully put together.':"Find the destination that feels right. Compare inspiring places, explore trip ideas and start planning with our travel team."}</p>
        <div className="pty-explore-trust-pills">
          <span><ShieldCheck size={16}/> Thoughtfully planned</span>
          <span><Headphones size={16}/> Real human support</span>
          <span><Compass size={16}/> Journeys made personal</span>
        </div>
      </div>
      <div className="pty-explore-search-wrap"><SearchBar/></div>
      <div className="pty-explore-hero-bottom"><span>START SOMEWHERE BEAUTIFUL</span><span>TRIP OF LIFE · TRAVEL, FEELING FULLY ALIVE</span></div>
    </section>

    <section className="pty-explore-results">
      <div className="pty-explore-results-inner">
        <div className="pty-explore-section-head">
          <div>
            <span className="pty-explore-eyebrow-blue">CURATED FOR YOUR NEXT GETAWAY</span>
            <h2>Explore <i>destinations.</i></h2>
            <p>From nearby escapes to faraway favourites, find a trip that matches your pace and plans.</p>
          </div>
          <div className="pty-explore-result-count"><strong>{sorted.length.toString().padStart(2,'0')}</strong><span>{sorted.length===1?'trip':'trips'} to explore</span></div>
        </div>

        <div className="pty-explore-shortcuts">
          <span>POPULAR RIGHT NOW</span>
          {shortcuts.map(name=><Link key={name} to={'/explore?destination='+encodeURIComponent(name)}>{name}<ArrowUpRight size={14}/></Link>)}
        </div>

        <div className="pty-explore-toolbar">
          <div className="pty-explore-filters">
            <span><SlidersHorizontal size={17}/> Refine your search</span>
            {[
              {label:'All destinations',count:counts.all},
              {label:'Under ₹50K',count:counts.under50},
              {label:'₹50K–₹1L',count:counts.mid},
              {label:'Above ₹1L',count:counts.above},
              {label:'Price on request',count:counts.quote}
            ].map(option=><button type="button" key={option.label} className={filter===option.label?'active':''} onClick={()=>setFilter(option.label)} aria-pressed={filter===option.label}>
              {option.label}<small>{option.count}</small>
            </button>)}
          </div>
          <label className="pty-explore-sort"><span>Sort by</span><select value={sort} onChange={e=>setSort(e.target.value)}><option>Recommended</option><option>Price: low to high</option><option>Price: high to low</option></select></label>
        </div>

        {sorted.length>0?<div className="pty-explore-grid">
          {sorted.map((d,index)=><Link key={d.slug} to={'/destinations/'+d.slug} className="pty-explore-card">
            <div className="pty-explore-card-image">
              <img src={photo(d.image,1000)} alt={d.name+' travel destination'} loading="lazy"/>
              <span className="pty-explore-card-index">{String(index+1).padStart(2,'0')}</span>
              <span className="pty-explore-card-tag">{d.tag}</span>
              <span className="pty-explore-card-image-arrow"><ArrowUpRight size={19}/></span>
              <div className="pty-explore-card-price">{d.price===null?<><small>PACKAGE PRICE</small><strong>Request a quote</strong></>:<><small>STARTING FROM</small><strong>{money(d.price)} <em>/ person</em></strong></>}</div>
            </div>
            <div className="pty-explore-card-content">
              <div className="pty-explore-card-location"><MapPin size={14}/>{d.country}</div>
              <h3>{d.name}</h3>
              <p>{d.blurb}</p>
              <div className="pty-explore-card-footer">
                <span><CalendarDays size={15}/>{d.days==='Custom itinerary'?'Flexible itinerary':d.days}</span>
                <b>Explore trip <ArrowUpRight size={16}/></b>
              </div>
            </div>
          </Link>)}
        </div>:<div className="pty-explore-empty">
          <span><Compass size={27}/></span><div><h3>No trips match those filters.</h3><p>Try another destination or clear the budget filter to see every available trip.</p><button type="button" onClick={()=>setFilter('All destinations')}>Show all destinations <ArrowRight size={16}/></button></div>
        </div>}

        <div className="pty-explore-bottom-cta">
          <div><span>CAN'T FIND THE RIGHT TRIP?</span><h3>Tell us what you have in mind.</h3><p>Share your dates, budget and travel style. Our team will help you shape the right journey.</p></div>
          <Link to="/contact">Plan with our team <ArrowRight size={17}/></Link>
        </div>
      </div>
    </section>
  </main>;
}

function Destinations(){return <PageShell eyebrow="A WORLD OF POSSIBILITIES" title={<>Find the place<br/><i>that moves you.</i></>} intro="From tropical islands to culture-rich cities, discover destinations for your next story."><div className="pty-listing-grid">{destinations.map(d=><DestinationCard key={d.slug} d={d}/>)}</div></PageShell>}

const keralaStayOptions = [
  {name:'3 Star Premium',off:12000,season:13500,description:'Comfortable premium hotel stay'},
  {name:'4 Star Premium',off:14250,season:15500,description:'An elevated hotel experience'},
  {name:'4 Star Luxury',off:18500,season:20500,description:'A more indulgent stay category'}
] as const;

function KeralaPackagePage(){
  const [stay,setStay]=useState('3 Star Premium');
  const [season,setSeason]=useState<'off'|'season'>('off');
  const [travellers,setTravellers]=useState(2);
  const [travelWith,setTravelWith]=useState('Family');
  const [travelDate,setTravelDate]=useState('');
  const [name,setName]=useState('');
  const [email,setEmail]=useState('');
  const [phone,setPhone]=useState('');
  const [sent,setSent]=useState(false);
  const selectedStay=keralaStayOptions.find(option=>option.name===stay)??keralaStayOptions[0];
  const perPerson=selectedStay[season];
  const estimatedTotal=perPerson*travellers;
  const enquiryMail='mailto:contact@tripoflife.in?subject='+encodeURIComponent('Kerala 3 Nights / 4 Days package enquiry')+'&body='+encodeURIComponent(
    'Kerala package enquiry\n\n'+
    'Name: '+name+'\n'+
    'Email: '+email+'\n'+
    'Phone: '+phone+'\n'+
    'Travel date: '+(travelDate||'To be decided')+'\n'+
    'Travelling with: '+travelWith+'\n'+
    'Travellers: '+travellers+'\n'+
    'Stay category: '+stay+'\n'+
    'Season rate selected: '+(season==='off'?'Off Season':'Season')+'\n'+
    'Indicative price per person: ₹'+perPerson.toLocaleString('en-IN')+'\n'+
    'Indicative package total: ₹'+estimatedTotal.toLocaleString('en-IN')+'\n\n'+
    'Please confirm availability, season classification, taxes (if applicable), houseboat details and final quotation.'
  );
  const dayPlans=[
    {
     day:'01',title:'Kochi to Munnar',route:'KOCHI → ATHIRAPPILLY → MUNNAR',tag:'WATERFALLS & MOUNTAIN ROADS',
     image:'photo-1713717857196-4fc8abfcc1a5',alt:'Athirappilly Waterfalls surrounded by Kerala rainforest',
     timing:'Arrival around 9:00 AM',
     steps:[
        {label:'Morning · 9:00 AM',text:'Arrive at Cochin International Airport or Ernakulam Railway Station.'},
        {label:'Private transfer',text:'Board your designated private cab and proceed to Athirappilly Waterfalls, also known as the famous Bahubali Waterfalls.'},
        {label:'En route to Munnar',text:'Continue towards Munnar with stops at Cheeyappara Waterfalls, Valara Waterfalls and a guided local Spice Plantation walk.'},
        {label:'Evening',text:'Check in to your hotel in Munnar and take rest.'}
      ],
     stay:'Overnight stay in Munnar'
    },
    {
     day:'02',title:'Munnar sightseeing',route:'MUNNAR LOCAL SIGHTSEEING',tag:'TEA GARDENS & MISTY VALLEYS',
     image:'photo-1789930721074-cc959c7ddff3',alt:'Rolling tea plantations and green hills in Munnar',
     timing:'Full day',
     steps:[
        {label:'Breakfast',text:'Enjoy a freshly prepared breakfast at your hotel.'},
        {label:'Nature & wildlife',text:'Visit Eravikulam National Park, the natural habitat of the endangered Nilgiri Tahr.'},
        {label:'Munnar highlights',text:'Cover Photo Point, Elephant Park, Tea Factory & Museum, Mattupetty Dam, Echo Point and Kundala Dam.'},
        {label:'Optional evening',text:'Visit the Fusion Show in Munnar, if time permits. Show tickets and extra activities are not included in the package.'},
        {label:'Night',text:'Return to the hotel for a peaceful night’s rest.'}
      ],
     stay:'Second overnight stay in Munnar'
    },
    {
     day:'03',title:'Munnar to Alleppey',route:'MUNNAR → ALLEPPEY',tag:'PRIVATE HOUSEBOAT EXPERIENCE',
     image:'photo-1720250581812-b6bbf0c05cd2',alt:'Traditional Kerala houseboat cruising on the Alleppey backwaters',
     timing:'Houseboat check-in at 2:00 PM',
     steps:[
        {label:'After breakfast',text:'Check out from your Munnar hotel and drive towards the serene backwaters of Alleppey.'},
        {label:'2:00 PM · Houseboat check-in',text:'Check in to your traditional private houseboat and settle into your comfortable cabin.'},
        {label:'Backwater cruise',text:'Unwind and enjoy an immersive cruise across the tranquil Kerala backwaters.'},
        {label:'Meals on the houseboat',text:'Welcome drinks, authentic lunch, traditional evening snacks and freshly prepared dinner are included.'},
        {label:'Overnight',text:'Enjoy the overnight stay experience inside your houseboat cabin.'}
      ],
     stay:'Private houseboat stay in Alleppey'
    },
    {
     day:'04',title:'Alleppey to Cochin',route:'ALLEPPEY → KOCHI',tag:'HERITAGE & COASTAL CHARM',
     image:'photo-1723913094952-ebc958fa0fc2',alt:'Traditional Chinese fishing nets at Fort Kochi during sunset',
     timing:'After breakfast',
     steps:[
        {label:'Morning',text:'After breakfast, check out and head towards Cochin.'},
        {label:'Heritage & waterfront',text:'Visit Fort Cochin and Marine Drive.'},
        {label:'Culture & history',text:'Cover Mattancherry Dutch Palace, St. Francis Church and Jew Street.'},
        {label:'Departure transfer',text:'Drop at Cochin Airport or Railway Station for your onward journey.'}
      ],
     stay:'Tour concludes in Cochin'
    }
  ];
  const scrollTo=(id:string)=>document.getElementById(id)?.scrollIntoView({behavior:'smooth',block:'start'});
  return <main className="kerala-page">
    <section className="kerala-showcase" aria-label="Kerala destination gallery">
      <div className="kerala-gallery-column">
        {[
          ['photo-1792767556926-d2c4233a8ca0','Kerala backwater houseboat'],
          ['photo-1720250581812-b6bbf0c05cd2','Alleppey traditional houseboat'],
          ['photo-1789930721074-cc959c7ddff3','Munnar tea gardens'],
          ['photo-1713717857196-4fc8abfcc1a5','Athirappilly waterfalls'],
          ['photo-1723913094952-ebc958fa0fc2','Fort Kochi waterfront']
        ].map(([id,alt],index)=><img key={id} src={photo(id,1200)} alt={alt} className="kerala-gallery-slide" style={{'--slide-index':index} as React.CSSProperties}/>)}
      </div>
      <div className="kerala-gallery-column kerala-gallery-column-second">
        {[
          ['photo-1500375592092-40eb2168fd21','Kerala tropical coastline'],
          ['photo-1518509562904-e7ef99cdcc86','Kerala palm-lined backwaters'],
          ['photo-1512343879784-a960bf40e7f2','Kerala beach scenery'],
          ['photo-1593693411515-c20261bcad6e','Kerala green landscape'],
          ['photo-1602216056096-3b40cc0c9944','Kerala backwater scenery']
        ].map(([id,alt],index)=><img key={id} src={photo(id,1200)} alt={alt} className="kerala-gallery-slide" style={{'--slide-index':index} as React.CSSProperties}/>)}
      </div>
      <div className="kerala-showcase-nav">
        <Link to="/" className="kerala-showcase-brand">trip<span>of</span>life</Link>
        <div className="kerala-breadcrumb"><Link to="/">Home</Link><span>/</span><Link to="/destinations">Explore destinations</Link><span>/</span><b>Kerala</b></div>
        <Link to="/contact?destination=Kerala" className="kerala-showcase-contact">Talk to a travel expert <ArrowUpRight size={15}/></Link>
      </div>
    </section>
    <section className="kerala-campaign-panel">
      <div className="kerala-campaign-inner">
        <span className="kerala-campaign-kicker">TRIP OF LIFE · GOD'S OWN COUNTRY</span>
        <h1>3 NIGHTS TO ALAPPUZHA AND KOCHI</h1>
        <p>Here's our take — customise it your way and make it a <b>Sooper Hit holiday.</b></p>
        <button type="button" className="kerala-customise-btn" onClick={()=>scrollTo('kerala-pricing')}>Customise it the way you want <ArrowRight size={16}/></button>
        <div className="kerala-campaign-mascot" aria-hidden="true">✦</div>
      </div>
      <div className="kerala-hashtag-wave"><span>#SooperHitHolidays</span><span>#SooperHitHolidays</span><span>#SooperHitHolidays</span><span>#SooperHitHolidays</span></div>
    </section>
    <section className="kerala-why-choose">
      <span className="kerala-eyebrow-blue">THE TRIP OF LIFE DIFFERENCE</span>
      <h2>WHY CHOOSE TRIP OF LIFE?</h2>
      <div className="kerala-why-grid">
        <div><b>100%</b><span>Customised trips</span></div>
        <div><b>24/7</b><span>Travel assistance</span></div>
        <div><b>LOCAL</b><span>Curated experiences</span></div>
        <div><b>CARE</b><span>Thoughtful planning</span></div>
      </div>
      <p>Every detail shaped around your people, pace and kind of holiday.</p>
    </section>

    <section className="kerala-facts">
      <div><span className="kerala-fact-icon"><Clock3/></span><span><b>3 Nights / 4 Days</b><small>Four-day itinerary</small></span></div>
      <div><span className="kerala-fact-icon"><MapPin/></span><span><b>3 key destinations</b><small>Kochi · Munnar · Alleppey</small></span></div>
      <div><span className="kerala-fact-icon"><CarFront/></span><span><b>Private AC vehicle</b><small>Transfers & sightseeing</small></span></div>
      <div><span className="kerala-fact-icon"><BedDouble/></span><span><b>Hotel + houseboat</b><small>2 Munnar nights + 1 houseboat night</small></span></div>
    </section>

    <nav className="kerala-jump-nav" aria-label="Kerala package sections">
      <button type="button" onClick={()=>scrollTo('kerala-overview')}>Overview</button>
      <button type="button" onClick={()=>scrollTo('kerala-itinerary')}>Day-wise itinerary</button>
      <button type="button" onClick={()=>scrollTo('kerala-pricing')}>Stay & pricing</button>
      <button type="button" onClick={()=>scrollTo('kerala-inclusions')}>Inclusions</button>
      <button type="button" onClick={()=>scrollTo('kerala-cancellation')}>Cancellation</button>
    </nav>

    <section className="kerala-section kerala-overview" id="kerala-overview">
      <div className="kerala-section-heading">
        <span className="kerala-eyebrow-blue">YOUR KERALA GETAWAY</span>
        <h2>Four days. Three destinations.<br/><i>One beautiful journey.</i></h2>
        <p>A family and bachelor's package that brings together Athirappilly's waterfalls, Munnar's tea-covered hills and an overnight private houseboat experience in Alleppey.</p>
      </div>
      <div className="kerala-route-card">
        <div className="kerala-route-title"><span>YOUR TRAVEL ROUTE</span><small>Arrival and departure via Cochin</small></div>
        <div className="kerala-route-line">
          {[
            {name:'Kochi',detail:'Airport / Railway arrival',night:''},
            {name:'Athirappilly',detail:'Waterfall stop',night:''},
            {name:'Munnar',detail:'Hotel stay',night:'2 Nights'},
            {name:'Alleppey',detail:'Private houseboat',night:'1 Night'},
            {name:'Kochi',detail:'Airport / Railway drop',night:''}
          ].map((stop,index)=><div className="kerala-route-stop" key={stop.name+index}>
            <span className="kerala-route-dot">{String(index+1).padStart(2,'0')}</span>
            <b>{stop.name}</b><small>{stop.detail}</small>{stop.night&&<em>{stop.night}</em>}
          </div>)}
        </div>
        <p className="kerala-route-footnote">Hotel and houseboat nights are shown from the day-wise itinerary in your package brochure.</p>
      </div>
    </section>

    <section className="kerala-section kerala-itinerary" id="kerala-itinerary">
      <div className="kerala-section-heading">
        <span className="kerala-eyebrow-blue">THE JOURNEY, DAY BY DAY</span>
        <h2>Your 3-night / 4-day<br/><i>Kerala itinerary.</i></h2>
        <p>Follow the route from Kochi to the hills of Munnar, then slow down on the Alleppey backwaters before returning to Cochin.</p>
      </div>
      <div className="kerala-day-list">
        {dayPlans.map((day,index)=><article className="kerala-day-card" key={day.day}>
          <div className="kerala-day-image-wrap">
            <img src={photo(day.image,1200)} alt={day.alt} loading={index===0?'eager':'lazy'}/>
            <span className="kerala-day-number">DAY {day.day}</span>
            <span className="kerala-day-photo-caption">{day.tag}</span>
          </div>
          <div className="kerala-day-content">
            <div className="kerala-day-heading">
              <div><span>{day.route}</span><h3>{day.title}</h3></div>
              <small>{day.timing}</small>
            </div>
            <div className="kerala-day-steps">
              {day.steps.map((step,i)=><div className="kerala-day-step" key={step.label+i}>
                <span className="kerala-step-marker">{String(i+1).padStart(2,'0')}</span>
                <p><b>{step.label}</b>{step.text}</p>
              </div>)}
            </div>
            <div className="kerala-day-stay"><BedDouble size={16}/>{day.stay}</div>
          </div>
        </article>)}
      </div>
    </section>

    <section className="kerala-pricing-section" id="kerala-pricing">
      <div className="kerala-section kerala-pricing-inner">
        <div className="kerala-section-heading">
          <span className="kerala-eyebrow-blue">CHOOSE YOUR STAY</span>
          <h2>Find the stay that<br/><i>fits your trip.</i></h2>
          <p>All brochure rates below are per person. Select a hotel category and season to see an indicative package estimate.</p>
        </div>
        <div className="kerala-rate-grid">
          {keralaStayOptions.map(option=><button type="button" key={option.name} className={'kerala-rate-card '+(stay===option.name?'selected':'')} onClick={()=>setStay(option.name)} aria-pressed={stay===option.name}>
            <span className="kerala-rate-select">{stay===option.name?<Check size={14}/>:<span/>}</span>
            <small>HOTEL CATEGORY</small>
            <h3>{option.name}</h3>
            <p>{option.description}</p>
            <div><span>OFF SEASON</span><b>₹{option.off.toLocaleString('en-IN')}</b></div>
            <div><span>SEASON</span><b>₹{option.season.toLocaleString('en-IN')}</b></div>
            <em>Per person</em>
          </button>)}
        </div>
        <div className="kerala-price-builder">
          <div className="kerala-builder-copy">
            <span className="kerala-eyebrow-blue">YOUR PACKAGE ESTIMATE</span>
            <h3>Make your selection</h3>
            <p>Choose a rate from the brochure and tell us how many people are travelling. The travel team will confirm availability and the applicable season for your dates.</p>
          </div>
          <div className="kerala-builder-fields">
            <label>Stay category<select value={stay} onChange={e=>setStay(e.target.value)}>{keralaStayOptions.map(option=><option key={option.name}>{option.name}</option>)}</select></label>
            <label>Rate type<select value={season} onChange={e=>setSeason(e.target.value as 'off'|'season')}><option value="off">Off Season</option><option value="season">Season</option></select></label>
            <label>Travellers<select value={travellers} onChange={e=>setTravellers(Number(e.target.value))}>{[1,2,3,4,5,6,7,8,9,10].map(count=><option key={count} value={count}>{count} {count===1?'traveller':'travellers'}</option>)}</select></label>
          </div>
          <div className="kerala-price-total">
            <div><small>SELECTED RATE</small><b>₹{perPerson.toLocaleString('en-IN')} <span>/ person</span></b><small>{stay} · {season==='off'?'Off Season':'Season'}</small></div>
            <div><small>ESTIMATED PACKAGE TOTAL</small><strong>₹{estimatedTotal.toLocaleString('en-IN')}</strong><small>{travellers} {travellers===1?'traveller':'travellers'} · before any separately payable extras</small></div>
            <button type="button" onClick={()=>scrollTo('kerala-enquiry')}>Enquire with this selection <ArrowRight size={16}/></button>
          </div>
          <p className="kerala-price-disclaimer">Calculation shown = selected brochure rate per person × traveller count, before separately payable extras. The brochure does not specify season date ranges, child rates or single-occupancy supplements. Trip of Life must confirm the applicable season, room sharing, availability and final quotation before payment. Entrance fees and optional activities are excluded as listed below.</p>
        </div>
      </div>
    </section>

    <section className="kerala-section kerala-inclusions-section" id="kerala-inclusions">
      <div className="kerala-section-heading">
        <span className="kerala-eyebrow-blue">PACKAGE DETAILS</span>
        <h2>What’s covered.<br/><i>What’s not.</i></h2>
        <p>These inclusions and exclusions are transcribed from the 3N / 4D package brochure.</p>
      </div>
      <div className="kerala-inclusion-grid">
        <div className="kerala-inclusion-card included">
          <h3><Check size={19}/> Inclusions</h3>
          <ul>
            <li>Hotel stays.</li>
            <li>Daily breakfast, except Day 1.</li>
            <li>Private AC vehicle for all transfers and sightseeing. AC may be switched off in hilly areas.</li>
            <li>All tolls, parking, state taxes and driver allowance.</li>
            <li>24/7 assistance.</li>
            <li>Private houseboat stay and the houseboat meals listed in the Day 3 itinerary.</li>
          </ul>
        </div>
        <div className="kerala-inclusion-card excluded">
          <h3><X size={19}/> Exclusions</h3>
          <ul>
            <li>Flight / Train fare.</li>
            <li>Entrance fees at monuments or attractions.</li>
            <li>Extra activities such as boating, elephant rides, shows and zipline.</li>
            <li>Personal expenses, tips and travel insurance.</li>
            <li>Anything not specifically mentioned under “Inclusions”.</li>
          </ul>
        </div>
      </div>
      <div className="kerala-important-note"><Info size={18}/><p><b>Please note:</b> Eravikulam National Park, attraction entry tickets, boating, elephant rides and optional shows may involve separate charges. The PDF lists entry fees and extra activities under exclusions.</p></div>
    </section>

    <section className="kerala-cancellation-section" id="kerala-cancellation">
      <div className="kerala-section kerala-cancellation-inner">
        <div className="kerala-section-heading">
          <span className="kerala-eyebrow-blue">BOOKING TERMS</span>
          <h2>Cancellation <i>& refund.</i></h2>
          <p>The cancellation schedule below follows the brochure's written-cancellation policy.</p>
        </div>
        <div className="kerala-cancellation-table-wrap">
          <table className="kerala-cancellation-table">
            <thead><tr><th>Time of written cancellation</th><th>Fee deducted (penalty)</th><th>Refund amount</th></tr></thead>
            <tbody>
              <tr><td>46 days or more before departure</td><td>Deposit amount only (usually 10–20% of package)</td><td>Approximately 80–90% of total package cost</td></tr>
              <tr><td>30 to 45 days before departure</td><td>25% to 35% of total package cost</td><td>65% to 75% of total package cost</td></tr>
              <tr><td>15 to 29 days before departure</td><td>50% of total package cost</td><td>50% of total package cost</td></tr>
              <tr><td>8 to 14 days before departure</td><td>75% to 85% of total package cost</td><td>15% to 25% of total package cost</td></tr>
              <tr><td>Within 7 days or “No Show”</td><td>100% of total package cost</td><td>No refund</td></tr>
            </tbody>
          </table>
        </div>
        <p className="kerala-cancellation-note">The brochure gives ranges for some cancellation periods and describes the initial deposit as “usually” 10–20%. The exact amount and applicable cancellation fee should be confirmed in writing in your booking confirmation.</p>
        <div className="kerala-force-majeure">
          <h3><ShieldCheck size={20}/> Important note: Force Majeure</h3>
          <span>Unforeseen trip interruptions</span>
          <div><b>No cash refunds</b><p>The brochure states that no cash refunds will be granted if the trip is delayed, altered or cancelled due to events beyond the operator’s control, including landslides, natural disasters such as floods or earthquakes, political strikes (bandhs), or sudden road blockages.</p></div>
          <div><b>Future travel credits</b><p>Recoverable amounts will be converted into a Future Travel Credit valid for 12 months, which can be used for an upcoming booking.</p></div>
          <div><b>Extra expenses</b><p>Additional costs caused by delays or emergency rerouting, such as extra hotel nights or alternative transport, must be borne by the traveller. The brochure recommends travel insurance.</p></div>
        </div>
      </div>
    </section>

    <section className="kerala-section kerala-enquiry-section" id="kerala-enquiry">
      <div className="kerala-enquiry-panel">
        <div className="kerala-enquiry-copy">
          <span className="kerala-eyebrow-blue">LET'S PLAN YOUR KERALA TRIP</span>
          <h2>Ready for your<br/><i>God’s Own Country</i> escape?</h2>
          <p>Send your preferred travel details. Our team can confirm the season rate, stay availability, final inclusions and a booking quotation.</p>
          <div className="kerala-direct-contact"><a href="tel:+919964899995"><Phone size={17}/> +91 99648 99995</a><a href="mailto:contact@tripoflife.in"><Mail size={17}/> contact@tripoflife.in</a></div>
        </div>
        <form className="kerala-enquiry-form" onSubmit={e=>{e.preventDefault();setSent(true);window.location.href=enquiryMail;}}>
          {sent?<div className="kerala-enquiry-success"><Check size={28}/><h3>Your email app is opening.</h3><p>Send the prepared Kerala package enquiry to Trip of Life. This is an enquiry, not a confirmed booking.</p></div>:<>
            <div className="kerala-enquiry-form-heading"><b>Kerala package enquiry</b><small>3 Nights / 4 Days · From ₹12,000 per person</small></div>
            <label>Full name<input required value={name} onChange={e=>setName(e.target.value)} placeholder="Your name"/></label>
            <div className="kerala-enquiry-two-col">
              <label>Email address<input required type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com"/></label>
              <label>Phone number<input required type="tel" value={phone} onChange={e=>setPhone(e.target.value)} placeholder="+91"/></label>
            </div>
            <div className="kerala-enquiry-two-col">
              <label>Preferred travel date<input type="date" value={travelDate} onChange={e=>setTravelDate(e.target.value)}/></label>
              <label>Travelling with<select value={travelWith} onChange={e=>setTravelWith(e.target.value)}><option>Family</option><option>Bachelor's</option></select></label>
            </div>
            <div className="kerala-enquiry-summary"><span>{stay} · {season==='off'?'Off Season':'Season'}</span><b>₹{perPerson.toLocaleString('en-IN')} / person</b><small>Estimated for {travellers} travellers: ₹{estimatedTotal.toLocaleString('en-IN')}</small></div>
            <button className="kerala-primary-btn" type="submit">Send package enquiry <ArrowRight size={16}/></button>
            <small className="kerala-enquiry-legal">Your email app will open with these details addressed to contact@tripoflife.in. No payment is taken through this form.</small>
          </>}
        </form>
      </div>
    </section>
    <section className="kerala-last-cta">
      <div><span>TRIP OF LIFE · EVERY TRIP, A LIFETIME MEMORY.</span><h2>Make your next memory<br/><i>in Kerala.</i></h2></div>
      <a href="tel:+919964899995"><Phone size={17}/> Call +91 99648 99995</a>
    </section>
  </main>;
}

function DestinationDetail(){const {pathname}=useLocation(),slug=pathname.split('/').pop(),d=destinations.find(x=>x.slug===slug);if(d?.slug==='kerala')return <KeralaPackagePage/>;if(!d)return <PageShell eyebrow="DESTINATION" title={<>A new place<br/><i>awaits.</i></>} intro="This destination is not in our collection yet."><Link className="btn btn-dark" to="/destinations">Explore destinations</Link></PageShell>;return <main className="pty-detail"><div className="pty-detail-hero"><img src={photo(d.image,1800)}/><div><Eyebrow light>{d.country} · {d.tag}</Eyebrow><h1>{d.name}<br/><i>is calling.</i></h1><p>{d.blurb}</p></div></div><section className="pty-detail-content"><div><Eyebrow>YOUR JOURNEY, YOUR WAY</Eyebrow><h2>A little more<br/><i>about {d.name}.</i></h2><p>{d.blurb} We can help shape a trip around your dates, interests and pace, with thoughtful stays and experiences along the way.</p><div className="pty-detail-facts"><span><Clock3/> {d.days}</span><span><Compass/> Curated experiences</span><span><Headphones/> Human support</span></div></div><aside><small>{d.price===null?'PRICE ON REQUEST':'PACKAGE STARTING FROM'}</small><strong>{money(d.price)}</strong>{d.price!==null&&<span>per person · indicative price</span>}<Link to={'/contact?destination='+encodeURIComponent(d.name)} className="btn btn-dark">Plan this trip <ArrowRight size={16}/></Link><small>Final quote depends on dates, flights and stay preferences.</small></aside></section><section className="section pty-section"><Eyebrow>MORE PLACES TO FALL IN LOVE WITH</Eyebrow><div className="pty-listing-grid">{destinations.filter(x=>x.slug!==d.slug).slice(0,3).map(x=><DestinationCard key={x.slug} d={x}/>)}</div></section></main>}
function About(){return <PageShell eyebrow="A DIFFERENT KIND OF TRAVEL COMPANY" title={<>We believe in the<br/><i>feeling of elsewhere.</i></>} intro="Trip of Life is built around a simple idea: travel should feel like you. More curious, more connected, more alive."><div className="pty-about-image" style={{backgroundImage:'url('+photo('photo-1469474968028-56623f02e42e',1500)+')'}}/><div className="pty-about-copy"><h2>Less checklist.<br/><i>More connection.</i></h2><p>We bring together thoughtful planning, memorable places and the people who make a journey matter. Whether you know exactly where you want to go or only know how you want to feel, we start there.</p><Link to="/contact" className="btn btn-dark">Let's plan something <ArrowRight/></Link></div></PageShell>}
function Stories(){return <PageShell eyebrow="NOTES FROM THE ROAD" title={<>A world of stories<br/><i>to get lost in.</i></>} intro="Ideas, inspiration and little reminders of why we travel."><div className="pty-listing-grid">{[{t:'A slower kind of Bali',i:'photo-1537996194471-e657df975ab4'},{t:'Finding quiet in the Alps',i:'photo-1464822759023-fed622ff2c3b'},{t:'Kyoto beyond the postcards',i:'photo-1493976040374-85c8e12f0c0e'}].map(x=><article className="trip-card" key={x.t}><img src={photo(x.i,850)}/><div className="trip-card-copy"><span>FIELD NOTES · TRAVEL INSPIRATION</span><h3>{x.t}</h3><div><b>Discover more</b><ArrowUpRight/></div></div></article>)}</div></PageShell>}
function Contact(){const [sent,setSent]=useState(false),[name,setName]=useState(''),[email,setEmail]=useState(''),[destination,setDestination]=useState(new URLSearchParams(location.search).get('destination')||''),[details,setDetails]=useState('');const mail='mailto:contact@tripoflife.in?subject='+encodeURIComponent('Trip enquiry from '+name)+'&body='+encodeURIComponent('Name: '+name+'\nEmail: '+email+'\nDestination: '+destination+'\nTrip details: '+details);return <PageShell eyebrow="LET'S START SOMEWHERE" title={<>Tell us what<br/><i>you're dreaming of.</i></>} intro="A destination, a date, a feeling — tell us a little and a real travel planner will help shape the rest."><div className="contact-grid pty-contact"><div><h2>Good journeys<br/>start with a <i>hello.</i></h2><p>Share a few details and we'll help you explore the possibilities.</p><p><Mail size={17}/> <a href="mailto:contact@tripoflife.in">contact@tripoflife.in</a></p><p><Phone size={17}/> <a href="tel:+919964899995">+91 99648 99995</a></p></div><form className="contact-form" onSubmit={e=>{e.preventDefault();setSent(true);location.href=mail}}>{sent?<div className="success"><Check size={32}/><h3>Your email app is opening.</h3><p>Send the prepared enquiry to our travel team.</p></div>:<><label>Your name<input required value={name} onChange={e=>setName(e.target.value)} placeholder="How should we call you?"/></label><label>Email address<input required type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com"/></label><label>Where would you love to go?<input value={destination} onChange={e=>setDestination(e.target.value)} placeholder="A place, a region or 'surprise me'"/></label><label>Tell us about your trip<textarea rows={4} value={details} onChange={e=>setDetails(e.target.value)} placeholder="Dates, travellers, budget and the kind of trip you imagine..."/></label><button className="btn btn-dark">Prepare my enquiry <ArrowRight size={16}/></button><small className="pty-form-note">This opens your email app. Online enquiry storage will need a connected backend.</small></>}</form></div></PageShell>}
function NotFound(){return <PageShell eyebrow="OOPS, WRONG TURN" title={<>This page took<br/><i>a detour.</i></>} intro="Let's get you back to the good stuff."><Link className="btn btn-dark" to="/">Back to home <ArrowRight/></Link></PageShell>}
export default function App(){return <><Header/><Routes><Route path="/" element={<Home/>}/><Route path="/explore" element={<Explore/>}/><Route path="/destinations" element={<Destinations/>}/><Route path="/destinations/:slug" element={<DestinationDetail/>}/><Route path="/about" element={<About/>}/><Route path="/stories" element={<Stories/>}/><Route path="/contact" element={<Contact/>}/><Route path="*" element={<NotFound/>}/></Routes><Footer/></>}
