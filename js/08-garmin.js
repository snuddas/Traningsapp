// Shared Garmin report appendix. Read-only; never calls sync endpoints or modifies health records.
function garminAppend163(text,type,extraDays){
try{
 const todayISO=typeof today==='function'?today():new Date().toLocaleDateString('sv-CA');
 const days=extraDays|| (type==='week'?7:type==='rec'?14:type==='month'?35:type==='pass'?7:30);
 const from=typeof addDays==='function'?addDays(todayISO,-days+1):new Date(Date.now()-(days-1)*86400000).toISOString().slice(0,10);
 const rec=typeof loadRecoveryHistory==='function'?loadRecoveryHistory():{};
 const ana=typeof anaLoad138==='function'?anaLoad138():null;
 const activities=typeof acts139==='function'?acts139():[];
 const daily=typeof days139==='function'?days139():{};
 const fmt=v=>v===null||v===undefined||v===''?'saknas':String(v);
 const output=['','GARMIN · DATATÄCKNING OCH TILLGÄNGLIGA MÄTVÄRDEN',`Översikt: ${from} till ${todayISO}. Källa: lokalt sparade Garmin-uppgifter i Hälsa.`];
 const fields=[['sl','Sömn (min)'],['deep','Djupsömn (min)'],['rem','REM (min)'],['ss','Sömnpoäng'],['hrv','HRV'],['rhr','Vilopuls'],['bbw','Body Battery vid uppvaknande'],['stress','Stress'],['steps','Steg']];
 const dateKeys=Object.keys(daily||{}).filter(d=>d>=from&&d<=todayISO).sort();
 output.push(`Dagar med minst någon registrerad återhämtningsuppgift: ${dateKeys.length}`);
 const coverage=fields.map(([k,name])=>`${name}: ${dateKeys.filter(d=>daily[d]?.[k]!=null).length}/${days} dagar`);
 output.push('Datatäckning: '+coverage.join(' · '));
 for(const d of dateKeys){const x=daily[d]||{};const values=fields.filter(([k])=>x[k]!=null).map(([k,name])=>`${name} ${fmt(x[k])}`);if(values.length)output.push(`${d}: ${values.join(' | ')}`)}
 const acts=(activities||[]).filter(a=>a&&a.d>=from&&a.d<=todayISO).sort((a,b)=>a.d.localeCompare(b.d));
 output.push(`Garmin/analysaktiviteter i perioden: ${acts.length}`);
 for(const a of acts.slice(-65)){
  const vals=[`datum ${a.d}`,`typ ${fmt(a.type)}`,`tid ${fmt(a.min)} min`,`snittpuls ${fmt(a.hr)}`,`maxpuls ${fmt(a.mx)}`,`belastning ${fmt(a.load)}`,`kalorier ${fmt(a.kcal)}`,`aerob träningseffekt ${fmt(a.ae)}`,`Body Battery-förändring ${fmt(a.bb)}`];
  if(a.z&&Array.isArray(a.z))vals.push('pulszoner '+a.z.map(fmt).join('/'));
  if(a.km!=null)vals.push('distans '+fmt(a.km)+' km');
  output.push('- '+vals.join(' | '));
 }
 if(!dateKeys.length)output.push('⚠️ Inga dagliga Garmin-värden hittades i lokal historik för perioden.');
 if(!acts.length)output.push('⚠️ Inga aktivitetsvärden hittades i lokal analyshistorik för perioden.');
 output.push('VIKTIGT: Detta är all relevant Garmin-data som denna rapportmodul kan läsa ur befintliga lokala strukturer, inte en garanti för alla fält i Garmin Connect. Saknade fält får inte uppskattas. Skilj Garmin-värden från manuella registreringar och beräknade värden.');
 return String(text||'')+'\n\n'+output.join('\n');
}catch(e){return String(text||'')+'\n\nGARMIN: Kunde inte sammanställa lokalt Garmin-underlag ('+String(e?.message||'okänt fel').slice(0,100)+').'}
}
