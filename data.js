const SHEET_URL = "https://docs.google.com/spreadsheets/d/e/2PACX-1vSaVHCe5TdiHSPv0mGUsRScIUydF8J2oFOFm0bQFBXPe2CwOyEjMoAsD_8mxrd-itmdbM75S3KUMmi0/pub?gid=563816500&single=true&output=csv";
async function loadCurriculum(){
  const sources=[SHEET_URL,'ict-curriculum.csv'];
  for(const url of sources){try{
    const response=await fetch(url,{cache:'no-store'});
    if(!response.ok)throw Error('HTTP '+response.status);
    const text=await response.text();
    const parsed=Papa.parse(text.replace(/^\uFEFF/,''),{header:true,skipEmptyLines:true});
    const data=parsed.data.filter(x=>x['Target ID']&&x['Assessment Statement']);
    if(!data.length)throw Error('No ICT target records found');
    return data;
  }catch(error){console.warn('Curriculum source unavailable',url,error);}}
  throw Error('Neither the published Google Sheet nor the local CSV could be loaded.');
}
