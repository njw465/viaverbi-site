/* Via Verbi website: the colour of the day.
   The app's own calendar (the General Roman Calendar of 1969, copied unchanged from the app) works out
   today's liturgical colour in the visitor's browser, and the page takes that colour as the app does.
   Nothing is fetched or stored; the date is the visitor's own. Copied from Via-Verbi.html on 2026-12-07. */
(function(){
/* ===== Liturgical calendar — General Roman Calendar (post-1969) ===== */
const DAY_MS=86400000;
function litAdd(d,n){return new Date(d.getFullYear(),d.getMonth(),d.getDate()+n);}
function litDiff(a,b){return Math.round((Date.UTC(a.getFullYear(),a.getMonth(),a.getDate())-Date.UTC(b.getFullYear(),b.getMonth(),b.getDate()))/DAY_MS);}
function litSame(a,b){return a.getFullYear()===b.getFullYear()&&a.getMonth()===b.getMonth()&&a.getDate()===b.getDate();}
function litSundayOf(x){return litAdd(x,-x.getDay());}

function litComputus(Y){                 // Meeus/Jones/Butcher — Gregorian Easter
  const a=Y%19,b=Math.floor(Y/100),c=Y%100,d=Math.floor(b/4),e=b%4,
    f=Math.floor((b+8)/25),g=Math.floor((b-f+1)/3),
    h=(19*a+b-d-g+15)%30,i=Math.floor(c/4),k=c%4,
    l=(32+2*e+2*i-h-k)%7,m=Math.floor((a+11*h+22*l)/451),
    mo=Math.floor((h+l-7*m+114)/31),da=((h+l-7*m+114)%31)+1;
  return new Date(Y,mo-1,da);
}
function litAdvent1(Y){                   // 1st Sunday of Advent (4th Sun before Christmas)
  const dec24=new Date(Y,11,24);
  return litAdd(litAdd(dec24,-dec24.getDay()),-21);
}
function litBaptism(Y){                   // Baptism of the Lord — Sunday after Epiphany (Jan 6)
  let d=litAdd(new Date(Y,0,6),1);
  while(d.getDay()!==0) d=litAdd(d,1);
  return d;
}
function litHolyFamily(Y){                // Sunday in the Christmas octave, else Dec 30
  for(let day=26;day<=31;day++){const x=new Date(Y,11,day); if(x.getDay()===0) return x;}
  return new Date(Y,11,30);
}
function litYearData(Y){
  const easter=litComputus(Y);
  return {Y,easter,
    ashWed:litAdd(easter,-46), palm:litAdd(easter,-7),
    holyThu:litAdd(easter,-3), goodFri:litAdd(easter,-2), holySat:litAdd(easter,-1),
    divineMercy:litAdd(easter,7), ascension:litAdd(easter,39), pentecost:litAdd(easter,49),
    maryChurch:litAdd(easter,50), trinity:litAdd(easter,56), corpus:litAdd(easter,60),
    sacredHeart:litAdd(easter,68), immHeart:litAdd(easter,69),
    christKing:litAdd(litAdvent1(Y),-7),
    baptism:litBaptism(Y), advent1:litAdvent1(Y), christmas:new Date(Y,11,25)};
}

/* Principal fixed celebrations (universal calendar).  r: S solemnity, L feast of the Lord,
   F feast, M memorial, o optional memorial.  c: liturgical colour. */
const LIT_FIXED={
 '1-1':['Mary, the Holy Mother of God','S','marian'],'1-2':['Ss. Basil the Great & Gregory Nazianzen','M','white'],'1-6':['The Epiphany of the Lord','S','gold'],
 '1-17':['St. Anthony','M','white'],'1-25':['The Conversion of St. Paul','F','white'],
 '1-28':['St. Thomas Aquinas','M','white'],'1-31':['St. John Bosco','M','white'],
 '2-2':['The Presentation of the Lord','L','white'],'2-5':['St. Agatha','M','vmartyr'],
 '2-6':['St. Paul Miki & Companions','M','red'],'2-22':['The Chair of St. Peter','F','white'],
 '3-19':['St. Joseph, Spouse of the Blessed Virgin Mary','S','white'],'3-25':['The Annunciation of the Lord','S','marian'],
 '4-25':['St. Mark, Evangelist','F','red'],'4-29':['St. Catherine of Siena','M','white'],
 '5-3':['Ss. Philip & James, Apostles','F','red'],'5-14':['St. Matthias, Apostle','F','red'],
 '5-31':['The Visitation of the Blessed Virgin Mary','F','marian'],
 '6-11':['St. Barnabas, Apostle','M','red'],'6-24':['The Nativity of St. John the Baptist','S','white'],
 '6-29':['Ss. Peter & Paul, Apostles','S','red'],
 '7-3':['St. Thomas, Apostle','F','red'],'7-11':['St. Benedict','M','white'],
 '7-22':['St. Mary Magdalene','F','white'],'7-25':['St. James, Apostle','F','red'],
 '7-29':['Ss. Martha, Mary & Lazarus','M','white'],'7-31':['St. Ignatius of Loyola','M','white'],
 '8-6':['The Transfiguration of the Lord','L','white'],'8-8':['St. Dominic','M','white'],
 '8-10':['St. Lawrence','F','red'],'8-11':['St. Clare','M','white'],
 '8-14':['St. Maximilian Kolbe','M','red'],'8-15':['The Assumption of the Blessed Virgin Mary','S','marian'],
 '8-24':['St. Bartholomew, Apostle','F','red'],'8-28':['St. Augustine','M','white'],
 '8-29':['The Passion of St. John the Baptist','M','red'],
 '9-8':['The Nativity of the Blessed Virgin Mary','F','marian'],'9-14':['The Exaltation of the Holy Cross','F','red'],
 '9-21':['St. Matthew, Apostle & Evangelist','F','red'],'9-23':['St. Pius of Pietrelcina','M','white'],
 '9-29':['Ss. Michael, Gabriel & Raphael, Archangels','F','white'],'9-30':['St. Jerome','M','white'],
 '10-1':['St. Thérèse of the Child Jesus','M','white'],'10-2':['The Holy Guardian Angels','M','white'],
 '10-4':['St. Francis of Assisi','M','white'],'10-7':['Our Lady of the Rosary','M','marian'],
 '10-15':['St. Teresa of Jesus','M','white'],'10-18':['St. Luke, Evangelist','F','red'],
 '10-28':['Ss. Simon & Jude, Apostles','F','red'],
 '11-1':['All Saints','S','white'],'11-2':['The Commemoration of All the Faithful Departed','S','violet'],
 '11-9':['The Dedication of the Lateran Basilica','F','white'],'11-22':['St. Cecilia','M','vmartyr'],
 '11-30':['St. Andrew, Apostle','F','red'],
 '12-6':['St. Nicholas','o','white'],'12-8':['The Immaculate Conception of the Blessed Virgin Mary','S','marian'],
 '12-13':['St. Lucy','M','vmartyr'],'12-25':['The Nativity of the Lord','S','gold'],
 '12-26':['St. Stephen, the First Martyr','F','red'],'12-27':['St. John, Apostle & Evangelist','F','white'],
 '12-28':['The Holy Innocents','F','red'],
 /* added: remaining feasts & obligatory memorials (USA), Marian optional memorials */
 '1-4':['St. Elizabeth Ann Seton', 'M', 'white'],
 '1-5':['St. John Neumann', 'M', 'white'],
 '1-21':['St. Agnes', 'M', 'vmartyr'],
 '1-24':['St. Francis de Sales', 'M', 'white'],
 '1-26':['Ss. Timothy & Titus', 'M', 'white'],
 '2-10':['St. Scholastica', 'M', 'white'],
 '2-11':['Our Lady of Lourdes', 'o', 'marian'],
 '2-14':['Ss. Cyril & Methodius', 'M', 'white'],
 '2-23':['St. Polycarp', 'M', 'red'],
 '3-7':['Ss. Perpetua & Felicity', 'M', 'red'],
 '4-7':['St. John Baptist de la Salle', 'M', 'white'],
 '4-11':['St. Stanislaus', 'M', 'red'],
 '5-2':['St. Athanasius', 'M', 'white'],
 '5-13':['Our Lady of Fatima', 'o', 'marian'],
 '5-26':['St. Philip Neri', 'M', 'white'],
 '6-1':['St. Justin Martyr', 'M', 'red'],
 '6-3':['Ss. Charles Lwanga & Companions', 'M', 'red'],
 '6-5':['St. Boniface', 'M', 'red'],
 '6-13':['St. Anthony of Padua', 'M', 'white'],
 '6-21':['St. Aloysius Gonzaga', 'M', 'white'],
 '6-28':['St. Irenaeus', 'M', 'red'],
 '7-14':['St. Kateri Tekakwitha', 'M', 'white'],
 '7-15':['St. Bonaventure', 'M', 'white'],
 '7-16':['Our Lady of Mount Carmel', 'o', 'marian'],
 '7-26':['Ss. Joachim & Anne', 'M', 'white'],
 '8-1':['St. Alphonsus Liguori', 'M', 'white'],
 '8-4':['St. John Vianney', 'M', 'white'],
 '8-5':['The Dedication of the Basilica of St. Mary Major', 'o', 'marian'],
 '8-20':['St. Bernard', 'M', 'white'],
 '8-21':['St. Pius X', 'M', 'white'],
 '8-22':['The Queenship of the Blessed Virgin Mary', 'M', 'marian'],
 '8-27':['St. Monica', 'M', 'white'],
 '9-3':['St. Gregory the Great', 'M', 'white'],
 '9-9':['St. Peter Claver', 'M', 'white'],
 '9-12':['The Most Holy Name of Mary', 'o', 'marian'],
 '9-13':['St. John Chrysostom', 'M', 'white'],
 '9-15':['Our Lady of Sorrows', 'M', 'marian'],
 '9-16':['Ss. Cornelius & Cyprian', 'M', 'red'],
 '9-20':['Ss. Andrew Kim Tae-gon, Paul Chong Ha-sang & Companions', 'M', 'red'],
 '9-27':['St. Vincent de Paul', 'M', 'white'],
 '10-17':['St. Ignatius of Antioch', 'M', 'red'],
 '10-19':['Ss. Isaac Jogues, John de Brébeuf & Companions', 'M', 'red'],
 '11-4':['St. Charles Borromeo', 'M', 'white'],
 '11-10':['St. Leo the Great', 'M', 'white'],
 '11-11':['St. Martin of Tours', 'M', 'white'],
 '11-12':['St. Josaphat', 'M', 'red'],
 '11-13':['St. Frances Xavier Cabrini', 'M', 'white'],
 '11-17':['St. Elizabeth of Hungary', 'M', 'white'],
 '11-21':['The Presentation of the Blessed Virgin Mary', 'M', 'marian'],
 '11-24':['Ss. Andrew Dung-Lac & Companions', 'M', 'red'],
 '12-3':['St. Francis Xavier', 'M', 'white'],
 '12-7':['St. Ambrose', 'M', 'white'],
 '12-12':['Our Lady of Guadalupe', 'F', 'marian'],
 '12-14':['St. John of the Cross', 'M', 'white']
};
const LIT_RANKNUM={S:80,L:70,F:50,M:40,o:25};
const LIT_RANKNAME={100:'',90:'',80:'Solemnity',70:'Feast of the Lord',50:'Feast',40:'Memorial',25:'Optional Memorial'};
function litColorName(c){return {green:'Green',violet:'Violet',white:'White',marian:'White',vmartyr:'Red',red:'Red',rose:'Rose',gold:'Gold',black:'Black'}[c]||'Green';}
function litOrd(n){const s=['th','st','nd','rd'],v=n%100;return n+(s[(v-20)%10]||s[v]||s[0]);}

function litTransferred(d){               // St Joseph / Annunciation when impeded
  const Y=d.getFullYear(), t=litYearData(Y);
  const impeded=x=>(litDiff(x,t.palm)>=0&&litDiff(x,litAdd(t.easter,7))<=0)||
                   (x.getDay()===0&&litDiff(x,t.ashWed)>=0&&litDiff(x,t.easter)<=0);
  let ann=new Date(Y,2,25);
  if(impeded(ann)){ann=litAdd(t.divineMercy,1); if(litSame(d,ann)) return ['The Annunciation of the Lord',80,'marian'];}
  let jos=new Date(Y,2,19);
  if(impeded(jos)){jos=litAdd(t.palm,-1); if(litSame(d,jos)) return ['St. Joseph, Spouse of the Blessed Virgin Mary',80,'white'];}
  return null;
}

function litSeasonInfo(d){
  const Y=d.getFullYear(), t=litYearData(Y);
  const jan1=new Date(Y,0,1), dec31=new Date(Y,11,31), s=litSundayOf(d);
  if(litDiff(d,jan1)>=0 && litDiff(d,t.baptism)<=0) return {season:'Christmas',base:'white'};
  if(litDiff(d,litAdd(t.baptism,1))>=0 && litDiff(d,litAdd(t.ashWed,-1))<=0)
    return {season:'Ordinary Time',base:'green',week:litDiff(s,t.baptism)/7+1};
  if(litDiff(d,t.ashWed)>=0 && litDiff(d,litAdd(t.holyThu,-1))<=0) return {season:'Lent',base:'violet'};
  if(litDiff(d,t.holyThu)>=0 && litDiff(d,t.holySat)<=0) return {season:'Sacred Triduum',base:'white'};
  if(litDiff(d,t.easter)>=0 && litDiff(d,t.pentecost)<=0) return {season:'Easter',base:'white'};
  if(litDiff(d,litAdd(t.pentecost,1))>=0 && litDiff(d,litAdd(t.advent1,-1))<=0)
    return {season:'Ordinary Time',base:'green',week:34-litDiff(t.christKing,s)/7};
  if(litDiff(d,t.advent1)>=0 && litDiff(d,new Date(Y,11,24))<=0) return {season:'Advent',base:'violet'};
  if(litDiff(d,new Date(Y,11,25))>=0 && litDiff(d,dec31)<=0) return {season:'Christmas',base:'white'};
  return {season:'Ordinary Time',base:'green'};
}

function litCelebrations(d){
  const Y=d.getFullYear(), t=litYearData(Y), out=[];
  const M=[
   [t.ashWed,'Ash Wednesday',90,'violet'],[t.palm,'Palm Sunday of the Passion of the Lord',90,'red'],
   [t.holyThu,'Holy Thursday',100,'white'],[t.goodFri,'Good Friday of the Lord\u2019s Passion',100,'red'],
   [t.holySat,'Holy Saturday',100,'violet'],[t.easter,'Easter Sunday of the Resurrection',100,'gold'],
   [t.divineMercy,'Second Sunday of Easter (Divine Mercy)',90,'white'],
   [t.ascension,'The Ascension of the Lord',90,'white'],[t.pentecost,'Pentecost Sunday',90,'red'],
   [t.maryChurch,'The Blessed Virgin Mary, Mother of the Church',40,'marian'],
   [t.trinity,'The Most Holy Trinity',80,'white'],
   [t.corpus,'The Most Holy Body and Blood of Christ',80,'white'],
   [t.sacredHeart,'The Most Sacred Heart of Jesus',80,'white'],
   [t.immHeart,'The Immaculate Heart of the Blessed Virgin Mary',40,'marian'],
   [t.christKing,'Our Lord Jesus Christ, King of the Universe',80,'white'],
   [t.baptism,'The Baptism of the Lord',70,'white'],
   [litHolyFamily(Y),'The Holy Family of Jesus, Mary and Joseph',70,'white']
  ];
  M.forEach(m=>{if(litSame(d,m[0])) out.push({name:m[1],rank:m[2],color:m[3]});});
  const tr=litTransferred(d); if(tr) out.push({name:tr[0],rank:tr[1],color:tr[2]});
  // fixed (suppress Joseph/Annunciation on original date if they were transferred)
  const key=(d.getMonth()+1)+'-'+d.getDate(), fx=LIT_FIXED[key];
  if(fx){
    const t2=litTransferred(new Date(Y,d.getMonth(),d.getDate()));  // no-op guard
    const impededSelf=((key==='3-19'||key==='3-25')&&litTransferMovedFrom(d));
    if(!impededSelf) out.push({name:fx[0],rank:LIT_RANKNUM[fx[1]],color:fx[2]});
  }
  out.forEach(c=>{ if(c.color==='white'&&c.rank>=80) c.color='gold'; });   // solemnities in gold; Marian stay blue-white, red stays red
  return out.sort((a,b)=>b.rank-a.rank);
}
function litTransferMovedFrom(d){         // true if this Mar19/Mar25 date is impeded (its feast moved away)
  const Y=d.getFullYear(), t=litYearData(Y);
  const impeded=x=>(litDiff(x,t.palm)>=0&&litDiff(x,litAdd(t.easter,7))<=0)||
                   (x.getDay()===0&&litDiff(x,t.ashWed)>=0&&litDiff(x,t.easter)<=0);
  return impeded(d);
}

function litSundayName(d,si){
  const Y=d.getFullYear(), t=litYearData(Y), s=litSundayOf(d);
  if(si.season==='Advent') return litOrd(litDiff(s,t.advent1)/7+1)+' Sunday of Advent';
  if(si.season==='Lent')   return litOrd(litDiff(s,litAdd(t.easter,-42))/7+1)+' Sunday of Lent';
  if(si.season==='Easter') return litOrd(litDiff(s,t.easter)/7+1)+' Sunday of Easter';
  if(si.season==='Ordinary Time') return litOrd(si.week)+' Sunday in Ordinary Time';
  return 'Sunday';
}
function litGaudete(d){const t=litYearData(d.getFullYear());return litSame(d,litAdd(t.advent1,14));}
function litLaetare(d){const t=litYearData(d.getFullYear());return litSame(d,litAdd(t.easter,-21));}

function litYields(d,si,rank){           // celebration impeded by a privileged season day
  const t=litYearData(d.getFullYear());
  if(litDiff(d,t.palm)>=0 && litDiff(d,t.divineMercy)<=0) return rank<80;    // Holy Week & Easter Octave
  if(si.season==='Lent' && rank<50) return true;                               // memorials become commemorations
  if(d.getMonth()===11 && d.getDate()>=17 && d.getDate()<=24 && rank<50) return true;
  return false;
}
function lit69Day(d){
  const si=litSeasonInfo(d), cs=litCelebrations(d), isSun=d.getDay()===0,
        top=cs.find(c=>!litYields(d,si,c.rank));
  let color=si.base, name, rank='';
  if(isSun){
    if(top && top.rank>=90){ color=top.color; name=top.name; rank=LIT_RANKNAME[top.rank]||''; }
    else if(top && top.rank>=70 && (si.season==='Ordinary Time'||si.season==='Christmas')){
      color=top.color; name=top.name; rank=LIT_RANKNAME[top.rank]||'';
    } else {
      name=litSundayName(d,si); color=si.base;
      if(litGaudete(d)||litLaetare(d)) color='rose';
    }
  } else {
    if(top && top.rank>=40){ color=top.color; name=top.name; rank=LIT_RANKNAME[top.rank]||''; }
    else {
      color=si.base;
      name = si.season==='Ordinary Time'
        ? 'Weekday of the '+litOrd(si.week)+' Week in Ordinary Time'
        : 'Weekday of '+si.season;
    }
  }
  // the six days after Easter Sunday are solemnities
  const od=litDiff(d,litYearData(d.getFullYear()).easter);
  if(od>=1&&od<=6){ name=['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'][od-1]+' within the Octave of Easter'; rank='Solemnity'; color='gold'; }
  // Ember Days, observed by choice on this calendar: the day keeps its own colour and celebration
  let celebs=cs; const ember=litEmberOn()?litEmber(d):null;
  if(ember){
    if(!isSun && !(top && top.rank>=40) && !(od>=1&&od<=6)) name=ember;
    else celebs=cs.concat([{name:ember,rank:1,color:color,ember:true}]);
  }
  return {date:d, color, colorName:litColorName(color), season:si.season, week:si.week,
          name, rank, celebs, ember};
}
/* Ember Days: Wednesday, Friday and Saturday after the 3rd Sunday of Advent, the 1st Sunday of Lent,
   Pentecost, and (1962 rule) the 3rd Sunday of September */
/* the site keeps no Ember Day preference (the app's is optional and off by default) */
function litEmberOn(){ return false; }
function litEmber(){ return null; }
const LIT_THEME={
  green: {sw:'#9db964', acc:'158,182,96',  bright:'#dde8a6', deep:'#77883e', s0:'#10160a', s1:'#1e2a12', s2:'#30421d'},
  violet:{sw:'#9a82d8', acc:'165,146,214', bright:'#cbbcf2', deep:'#6a5aa0', s0:'#0e0b1a', s1:'#171232', s2:'#241d44'},
  white: {sw:'#f1ead8', acc:'150,122,60',  bright:'#7a5f22', deep:'#8a7444', s0:'#e7dfca', s1:'#eee7d4', s2:'#f4eee0', tw:'#332b1a', td:'#71644b', g2:'#e8e0c9', g1:'#e0d6bb', g0:'#d4c9ab'},
  marian:{sw:'#f1ead8', dot:'linear-gradient(135deg,#f1ead8 0 52%,#3d68b0 52% 100%)', acc:'52,92,160', bright:'#24508f', deep:'#3d68b0', s0:'#e4e2d6', s1:'#ecebe1', s2:'#f4f2ea', tw:'#26293a', td:'#5d6378', g2:'#e6e4d8', g1:'#dddbcd', g0:'#d0cfbf'},
  red:   {sw:'#c1272d', acc:'209,84,70',   bright:'#f2ac96', deep:'#8f2f28', s0:'#170a0a', s1:'#2a1210', s2:'#461c18'},
  vmartyr:{sw:'#f1ead8', dot:'linear-gradient(135deg,#f1ead8 0 52%,#c1272d 52% 100%)', acc:'176,40,46', bright:'#8f1f22', deep:'#b3262c', s0:'#e7e0d6', s1:'#eee8de', s2:'#f5f0e8', tw:'#2e1d1c', td:'#6e5450', g2:'#e9e1d4', g1:'#e1d6c6', g0:'#d6c8b4'},
  black: {sw:'#2a2a2c', acc:'176,176,182', bright:'#e4e4e8', deep:'#6c6c72', s0:'#0b0b0c', s1:'#161618', s2:'#242427'},
  rose:  {sw:'#e89aa0', acc:'238,160,158', bright:'#f8ccc8', deep:'#b06a66', s0:'#1c1116', s1:'#301b22', s2:'#4a2a36'},
  gold:  {sw:'#eec964', acc:'244,200,98',  bright:'#ffedb0', deep:'#8a6a26', s0:'#332610', s1:'#5c4720', s2:'#86682a', td:'#efe2bd'}
};
function vvSiteColor(d){ try{ return lit69Day(d).color; }catch(e){ return 'green'; } }
function vvSiteApply(color){
  var T=LIT_THEME[color]||LIT_THEME.green, root=document.documentElement, r=root.style;
  if(T.tw) root.setAttribute('data-lit-light',''); else root.removeAttribute('data-lit-light');
  root.setAttribute('data-lit',color);
  r.setProperty('--acc-rgb',T.acc);
  r.setProperty('--gold-bright',T.bright);
  r.setProperty('--s0',T.s0); r.setProperty('--s1',T.s1); r.setProperty('--s2',T.s2);
  r.setProperty('--text-warm',T.tw||'#f3ead3');
  r.setProperty('--text-dim',color==='white'?'#6a5d44':(T.td||'#b3a684'));   // a shade darker on white, for small print on the page's palest ground
}
/* ?color=violet (or any of the app's colours) previews a colour; otherwise today's */
var q=/[?&]color=([a-z]+)/.exec(location.search), c=(q&&LIT_THEME[q[1]])?q[1]:vvSiteColor(new Date());
vvSiteApply(c);
window.vvSiteColor=vvSiteColor; window.vvSiteApply=vvSiteApply;
})();
