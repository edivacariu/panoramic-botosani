/* =====================================================================
   PANORAMIC BOTOȘANI – DATELE SITE-ULUI
   Aici se modifică: contact, stări, prețuri. Restul site-ului se actualizează singur.
   ===================================================================== */
const CONFIG={
  nume:'Panoramic Botoșani',
  arataStari:false,               // false = pe site nu apar „Disponibil / Rezervat / Vândut” (stările rămân aici, pentru evidență)
  telefon:'0748 257 986',          // numărul afișat pe pagină
  whatsapp:'40748257986',          // același număr, format internațional (fără +, fără spații)
  email:'',                        // gol = emailul nu apare; cererile merg pe WhatsApp
  adresa:'Stâncești, Botoșani',
  plusCode:'PJV2+9V Stâncești',     // locația exactă din Google Maps
  program:'Luni–Sâmbătă, 8:00–18:00',
  inaltime:'2,72 m',
  descriere:'Ansamblu rezidențial situat în Stâncești, la 6 minute de Botoșani, alcătuit dintr-un imobil P+2 cu 12 apartamente de 2 și 3 camere și două duplexuri P+1 cu câte 4 apartamente de 3 camere. Fiecare locuință dispune de terasă proprie, iar suprafețele vitrate ample asigură lumină naturală pe tot parcursul zilei. Apartamentele se predau la cheie.',
  video:'assets/video/panoramic-tur.mp4'   // clipul de prezentare (proporții originale 16:9, nemodificat)
};
/* Spații: [nume, m², pardoseală, 'L' = locuibil / 'N' = nelocuibil]. Valori preluate din planurile de arhitectură. */
const L=(n,m,p)=>[n,m,p,'L'],N=(n,m,p)=>[n,m,p,'N'];
const S3=(dm,d,lv)=>[L('Dormitor matrimonial',dm,'Parchet'),L('Dormitor',d,'Parchet'),L('Living',lv,'Parchet'),N('Baie mare',6.7,'Gresie'),N('Baie mică',4.0,'Gresie'),N('Dressing',7.9,'Parchet'),N('Bucătărie',9.8,'Parchet'),N('Hol',8.9,'Parchet')];
const S2=lv=>[L('Dormitor matrimonial',12.1,'Parchet'),L('Living',lv,'Parchet'),N('Baie mare',4.7,'Gresie'),N('Bucătărie',7.8,'Parchet'),N('Dressing',7.3,'Parchet'),N('Hol',2.4,'Parchet'),N('Depozitare',4.0,'Parchet')];
const DP=[L('Living',22.17,'Parchet SPC'),L('Dormitor matrimonial',13.55,'Parchet SPC'),L('Dormitor',12.53,'Parchet SPC'),N('Vestibul',5.12,'Parchet SPC'),N('Hol',7.05,'Parchet SPC'),N('Bucătărie',9.10,'Parchet SPC'),N('Dressing',9.25,'Parchet SPC'),N('Baie 1',6.55,'Gresie'),N('Baie 2',5.10,'Gresie'),N('Cameră tehnică',4.66,'Parchet SPC')];
const DE=[L('Living',22.11,'Parchet SPC'),L('Dormitor matrimonial',13.06,'Parchet SPC'),L('Dormitor',13.79,'Parchet SPC'),N('Vestibul',4.15,'Parchet SPC'),N('Hol',11.97,'Parchet SPC'),N('Bucătărie',13.82,'Parchet SPC'),N('Dressing',14.80,'Parchet SPC'),N('Baie 1',7.77,'Gresie'),N('Baie 2',4.36,'Gresie'),N('Cameră tehnică',4.86,'Parchet SPC')];
/* Suprafețele curților, din planul de situație (Imobil C1 = Duplex 1: C1–C4; Imobil C2 = Duplex 2: C5–C8) */
const CURTI_DUPLEX={1:178.73,2:92.76,3:106.35,4:148.71,5:81.95,6:215.03,7:165.05,8:105.57};
function DUP(b,s){const base={bloc:b,camere:3,stare:'disponibil',pret:null,orientare:''};
  const et=(n,poz,lat)=>({...base,id:'c'+n,nume:'C'+n,nivel:1,poz,loc:48.96,neloc:61.73,spatii:DE,constr:139.22,constrT:213.72,ext:['Terase',62.75,'Piatră naturală'],acces:'Intrare separată din spate, cu parcare în partea de sus a terenului'});
  const pa=(n,poz)=>({...base,id:'c'+n,nume:'C'+n,nivel:0,poz,loc:48.25,neloc:46.83,spatii:DP,constr:120.75,constrT:138.59,inaltime:'2,675 m',ext:['Terasă',17.46,'Piatră naturală'],acces:'Intrare din parcarea principală'});
  /* etaj: stânga, dreapta; parter: dreapta, stânga (ca în planuri) */
  /* apartamentele de la etaj sunt vândute, în ambele duplexuri */
  return [{...et(s,0,13.27),stare:'vandut'},{...et(s+1,1,13.21),stare:'vandut'},pa(s+2,1),pa(s+3,0)].map(x=>({...x,curte:CURTI_DUPLEX[+x.id.slice(1)]}));}
/* Suprafețele și terasele sunt cele din lista de vânzare (Excel). Toate apartamentele au 2 locuri de parcare. Au curte proprie (m², din planul de situație): Ap. 1–4 din bloc și toate apartamentele din duplexuri.
   Lista apartamentelor. nivel: 0 = parter, 1 = etaj 1, 2 = etaj 2. poz (Bloc): 0 = capătul din stânga, 1 = mijloc, 2 = aripa înclinată jos, 3 = aripa înclinată sus.
   loc / neloc = totalurile din plan (m²). stare: 'disponibil' | 'rezervat' | 'vandut'. pret: număr în euro sau null = „la cerere”. orientare: text sau '' (de completat). */
const APARTAMENTE=[
  {id:'ap1', nume:'Ap. 1', bloc:'A',nivel:0,poz:0,camere:3,loc:47.3,neloc:37.3,spatii:S3(13.1,12.1,22.1),ext:['Terasă',23.6,'Piatră naturală'],curte:170.37,stare:'disponibil',pret:null,orientare:''},
  {id:'ap2', nume:'Ap. 2', bloc:'A',nivel:0,poz:1,camere:2,loc:32.5,neloc:26.2,spatii:S2(20.4),          ext:['Terasă',16.0,'Piatră naturală'],curte:85.55,stare:'disponibil',pret:null,orientare:''},
  {id:'ap3', nume:'Ap. 3', bloc:'A',nivel:0,poz:2,camere:2,loc:32.5,neloc:26.2,spatii:S2(20.4),          ext:['Terasă',16.0,'Piatră naturală'],curte:54.89,stare:'disponibil',pret:null,orientare:''},
  {id:'ap4', nume:'Ap. 4', bloc:'A',nivel:0,poz:3,camere:3,loc:47.3,neloc:37.3,spatii:S3(13.1,12.1,22.1),ext:['Terasă',23.6,'Piatră naturală'],curte:65.31,stare:'disponibil',pret:null,orientare:''},
  {id:'ap5', nume:'Ap. 5', bloc:'A',nivel:1,poz:0,camere:3,loc:47.3,neloc:37.3,spatii:S3(13.1,12.1,22.1),ext:['Terasă',29.7,'Deck WPC'],stare:'disponibil',pret:null,orientare:''},
  {id:'ap6', nume:'Ap. 6', bloc:'A',nivel:1,poz:1,camere:2,loc:32.5,neloc:26.2,spatii:S2(20.4),          ext:['Terasă',28.3,'Deck WPC'],stare:'vandut',pret:null,orientare:''},
  {id:'ap7', nume:'Ap. 7', bloc:'A',nivel:1,poz:2,camere:2,loc:32.5,neloc:26.2,spatii:S2(20.4),          ext:['Terasă',28.3,'Deck WPC'],stare:'vandut',pret:null,orientare:''},
  {id:'ap8', nume:'Ap. 8', bloc:'A',nivel:1,poz:3,camere:3,loc:47.3,neloc:37.3,spatii:S3(13.1,12.1,22.1),ext:['Terasă',29.7,'Deck WPC'],stare:'disponibil',pret:null,orientare:''},
  {id:'ap9', nume:'Ap. 9', bloc:'A',nivel:2,poz:0,camere:3,loc:47.3,neloc:37.3,spatii:S3(13.1,12.1,22.1),ext:['Terasă',32.3,'Deck WPC'],stare:'disponibil',pret:null,orientare:''},
  {id:'ap10',nume:'Ap. 10',bloc:'A',nivel:2,poz:1,camere:2,loc:32.5,neloc:26.2,spatii:S2(20.4),          ext:['Terasă',28.3,'Deck WPC'],stare:'disponibil',pret:null,orientare:''},
  {id:'ap11',nume:'Ap. 11',bloc:'A',nivel:2,poz:2,camere:2,loc:32.5,neloc:26.2,spatii:S2(20.4),          ext:['Terasă',28.3,'Deck WPC'],stare:'disponibil',pret:null,orientare:''},
  {id:'ap12',nume:'Ap. 12',bloc:'A',nivel:2,poz:3,camere:3,loc:47.3,neloc:37.3,spatii:S3(13.1,12.1,22.1),ext:['Terasă',32.2,'Deck WPC'],stare:'vandut',pret:null,orientare:''},
  /* Duplexurile (P+1, identice). Duplex 1 = C1–C4, Duplex 2 = C5–C8. nivel 0 = parter, 1 = etaj. poz: 0 = stânga, 1 = dreapta, ca în plan. */
  ...DUP('D1',1),...DUP('D2',5)
];
/* Planurile nivelurilor (imagini 1600 px) și conturul exact al fiecărui apartament, extras din desenul vectorial al planurilor:
   conturul urmează pereții dintre apartamente și marginea teraselor. */
const PL_P={0:[[175.5,614.0],[174.5,713.0],[171.0,721.0],[164.0,726.5],[164.0,754.5],[171.0,760.0],[174.5,768.0],[173.0,774.5],[166.5,781.5],[166.5,913.5],[171.0,917.5],[174.5,925.5],[174.5,1091.5],[180.5,1098.0],[182.0,1104.0],[179.0,1115.0],[174.5,1120.5],[168.0,1123.5],[156.0,1125.0],[156.0,1224.5],[159.0,1226.0],[503.5,1225.5],[505.0,1223.5],[505.0,1155.5],[503.5,1153.5],[490.0,1152.0],[483.0,1146.0],[481.0,1140.5],[481.0,1109.0],[479.5,1105.0],[481.5,1096.5],[487.0,1090.5],[487.0,875.0],[482.5,866.0],[482.5,850.5],[489.5,836.0],[497.5,829.5],[497.5,796.0],[489.5,789.0],[486.5,782.0],[486.5,651.0],[333.0,649.5],[326.5,646.5],[322.0,640.5],[321.0,621.5],[319.5,619.5],[280.5,619.0],[271.5,613.5],[267.0,604.0],[209.5,604.0],[204.0,610.5],[197.5,613.5]],1:[[495.5,851.5],[494.5,1099.5],[497.5,1101.0],[616.5,1101.0],[625.0,1104.0],[631.0,1114.5],[631.5,1225.5],[859.5,1225.5],[861.0,1223.5],[860.5,1105.5],[863.5,1098.5],[867.5,1095.0],[874.5,1093.0],[944.0,1093.0],[971.0,1076.5],[967.0,1067.0],[842.0,851.5],[756.5,852.0],[747.5,849.5],[740.0,841.0],[704.5,841.0],[699.0,848.0],[692.5,851.0],[650.5,851.5],[645.0,855.5],[638.0,857.0],[619.5,856.5],[611.0,851.5]],2:[[1025.5,548.0],[1020.0,549.5],[966.0,643.0],[964.0,657.0],[952.5,676.5],[942.5,683.5],[923.5,717.0],[916.5,722.5],[906.5,725.0],[891.0,752.0],[894.5,763.5],[892.5,772.0],[849.5,845.5],[849.5,849.5],[976.5,1070.0],[980.0,1072.0],[1007.5,1056.5],[1042.0,996.0],[1046.5,992.0],[1053.5,990.0],[1060.5,992.0],[1157.0,1048.0],[1164.0,1049.5],[1277.5,853.5],[1275.5,849.0],[1182.5,796.5],[1178.5,793.0],[1175.5,786.0],[1177.5,777.0],[1235.5,677.5],[1237.0,670.5]],3:[[976.0,151.5],[961.5,173.5],[948.5,178.0],[922.5,223.5],[922.5,227.5],[928.0,234.0],[929.5,240.5],[910.0,276.5],[910.0,280.5],[926.0,291.5],[929.0,297.5],[929.0,303.0],[854.5,432.5],[853.0,439.5],[964.5,504.0],[973.0,512.5],[976.0,523.5],[1005.0,539.5],[1013.5,535.0],[1026.5,535.5],[1040.0,543.0],[1047.5,552.5],[1234.0,659.5],[1241.5,658.0],[1248.5,660.0],[1282.0,682.0],[1285.5,691.5],[1280.0,703.5],[1281.5,709.0],[1335.0,739.5],[1342.0,741.0],[1513.0,446.5],[1514.5,439.5],[1430.5,391.0],[1426.5,391.0],[1420.5,398.0],[1414.0,401.0],[1407.0,400.0],[1395.0,394.0],[1388.5,387.5],[1248.0,306.5],[1242.5,301.0],[1238.5,291.5],[1128.0,228.0],[1116.5,229.5],[1111.5,227.5],[1106.0,222.0],[1103.5,211.5],[1082.0,198.5],[1072.0,201.5],[1065.0,200.5],[983.0,153.0]]};
const PL_E1={0:[[142.5,614.5],[141.5,690.0],[140.0,695.0],[134.0,701.5],[119.0,705.0],[69.0,735.0],[60.5,743.0],[54.0,753.5],[49.0,770.5],[49.5,786.5],[93.0,1132.5],[99.0,1149.5],[112.0,1164.5],[125.5,1172.0],[142.5,1175.5],[196.5,1176.5],[208.0,1181.0],[228.5,1196.0],[247.0,1202.5],[459.5,1202.5],[461.0,1200.5],[461.0,1156.0],[453.5,1151.5],[448.5,1144.0],[448.0,1109.5],[446.5,1105.5],[448.5,1097.0],[454.0,1091.0],[454.0,875.5],[449.5,866.5],[449.5,851.0],[456.5,836.5],[464.5,830.0],[464.5,796.0],[456.5,789.5],[453.5,782.5],[453.5,651.5],[300.0,650.0],[293.5,647.0],[289.0,641.0],[288.0,622.0],[286.5,620.0],[247.5,619.5],[238.5,614.0],[234.0,604.5],[177.0,604.5],[171.5,611.0],[165.0,614.0]],1:[[461.5,853.0],[461.5,1100.0],[467.5,1106.5],[469.0,1114.0],[466.5,1145.5],[461.5,1151.5],[454.5,1155.0],[455.5,1202.5],[924.5,1203.0],[963.5,1197.0],[988.5,1188.0],[1004.5,1179.0],[1005.0,1176.0],[995.0,1159.0],[984.5,1156.5],[977.5,1151.0],[945.0,1094.5],[939.5,1089.0],[937.5,1083.5],[938.5,1075.0],[809.0,852.0],[723.5,852.5],[714.5,850.0],[707.0,841.5],[671.5,841.5],[666.0,848.5],[659.5,851.5],[617.5,852.0],[612.5,855.5],[605.5,857.0],[586.0,856.5],[578.0,852.0]],2:[[988.5,548.5],[933.0,643.5],[931.0,658.0],[922.0,674.0],[917.0,680.0],[910.0,684.0],[890.0,718.5],[884.0,723.0],[873.5,725.5],[859.0,750.0],[858.0,756.0],[861.5,763.5],[859.5,772.5],[818.0,843.0],[816.5,850.0],[943.5,1070.5],[952.0,1075.0],[956.5,1080.5],[959.5,1089.5],[991.0,1144.0],[992.5,1150.0],[988.5,1158.5],[988.5,1162.5],[998.0,1178.5],[1001.5,1180.5],[1015.0,1173.0],[1030.0,1161.0],[1058.5,1129.5],[1294.0,722.5],[1296.0,716.5],[1257.5,693.0],[1241.0,698.0],[1211.5,683.5],[1206.5,678.5],[1202.5,669.5],[995.5,550.0]],3:[[943.5,152.0],[929.0,174.0],[915.5,178.5],[889.5,224.0],[889.5,228.0],[895.0,234.5],[896.5,241.0],[877.0,277.0],[877.0,281.0],[893.0,292.0],[896.0,298.0],[896.0,303.5],[821.5,433.0],[820.0,440.0],[931.5,504.5],[940.0,513.0],[943.0,524.0],[972.0,540.0],[980.5,535.5],[993.5,536.0],[1007.0,543.5],[1014.5,553.0],[1201.0,660.0],[1208.5,658.5],[1215.5,660.5],[1249.5,682.5],[1252.5,688.5],[1252.5,698.0],[1287.5,719.0],[1294.5,720.5],[1400.5,536.5],[1403.5,522.5],[1401.5,498.0],[1402.5,482.5],[1408.5,468.0],[1432.0,426.5],[1434.5,418.0],[1434.5,398.0],[1428.0,381.0],[1416.0,367.0],[1127.5,150.0],[1109.5,145.5],[1093.0,146.0],[1085.0,148.5],[1032.0,179.0],[1025.5,187.5],[1019.0,190.5],[1009.5,188.5],[949.5,153.0]]};
const PL_E2={0:[[142.5,614.5],[141.5,690.5],[140.0,695.5],[134.0,702.0],[119.0,705.5],[69.0,735.0],[60.5,743.0],[54.0,753.5],[49.0,771.5],[49.5,786.5],[93.0,1132.5],[100.0,1151.0],[112.0,1164.0],[125.5,1172.0],[142.5,1175.5],[198.0,1176.5],[207.5,1180.5],[230.0,1196.5],[247.0,1202.5],[459.5,1202.5],[461.0,1200.5],[461.0,1156.0],[453.5,1151.5],[448.5,1144.0],[448.0,1109.5],[446.5,1105.5],[448.5,1097.0],[454.0,1091.0],[454.0,875.5],[449.5,866.5],[449.5,851.0],[456.5,836.5],[464.5,830.0],[464.5,796.0],[456.5,789.5],[453.5,782.5],[453.5,651.5],[300.0,650.0],[293.5,647.0],[289.0,641.0],[288.0,622.0],[286.5,620.0],[247.5,619.5],[238.5,614.0],[234.0,604.5],[177.0,604.5],[171.5,611.0],[165.0,614.0]],1:[[461.5,853.0],[461.5,1100.0],[467.5,1106.5],[469.0,1114.0],[466.5,1145.5],[461.5,1151.5],[454.5,1155.0],[455.5,1202.5],[924.5,1203.0],[963.5,1197.0],[988.0,1188.0],[1004.0,1179.0],[1004.5,1176.0],[995.0,1159.0],[984.5,1156.5],[977.5,1151.0],[945.0,1094.5],[939.5,1089.0],[937.5,1083.5],[938.5,1075.0],[809.0,852.0],[723.5,852.5],[714.5,850.0],[707.0,841.5],[671.5,841.5],[666.0,848.5],[659.5,851.5],[617.5,852.0],[612.5,855.5],[605.5,857.0],[586.0,856.5],[578.0,852.0]],2:[[988.5,548.5],[933.0,643.5],[931.0,658.0],[922.0,674.0],[917.0,680.0],[910.0,684.0],[890.0,718.5],[884.0,723.0],[873.5,725.5],[859.0,750.0],[858.0,756.0],[861.5,763.5],[859.5,772.5],[818.0,843.0],[816.5,850.0],[943.5,1070.5],[952.0,1075.0],[956.5,1080.5],[959.5,1089.5],[991.0,1144.0],[992.5,1150.0],[988.5,1158.5],[988.5,1162.5],[997.5,1178.5],[1001.0,1180.5],[1016.5,1171.5],[1035.5,1156.0],[1049.5,1141.0],[1063.5,1121.0],[1294.0,722.5],[1296.0,716.5],[1257.5,693.0],[1241.0,698.0],[1211.5,683.5],[1206.5,678.5],[1202.5,669.5],[995.5,550.0]],3:[[943.5,152.0],[929.0,174.0],[915.5,178.5],[889.5,224.0],[889.5,228.0],[895.0,234.5],[896.5,241.0],[877.0,277.0],[877.0,281.0],[893.0,292.0],[896.0,298.0],[896.0,303.5],[821.5,433.0],[820.0,440.0],[931.5,504.5],[940.0,513.0],[943.0,524.0],[972.0,540.0],[980.5,535.5],[993.5,536.0],[1007.0,543.5],[1014.5,553.0],[1201.0,660.0],[1208.5,658.5],[1215.5,660.5],[1249.5,682.5],[1252.5,688.5],[1252.5,698.0],[1288.0,719.5],[1294.0,720.5],[1400.5,536.5],[1403.5,522.5],[1401.0,493.0],[1402.5,481.5],[1406.5,471.5],[1426.5,437.5],[1434.0,418.5],[1434.5,398.5],[1428.0,381.0],[1416.0,367.0],[1135.5,154.5],[1122.0,147.5],[1100.0,145.0],[1085.0,148.5],[1031.0,178.5],[1024.5,187.0],[1018.0,190.0],[1007.0,187.0],[949.5,153.0]]};
const NIVELE_A=[{img:'assets/img/plans/parter.jpg',w:1600,h:1285,poly:PL_P},{img:'assets/img/plans/etaj1.jpg',w:1600,h:1285,poly:PL_E1},{img:'assets/img/plans/etaj2.jpg',w:1600,h:1285,poly:PL_E2}];
const NIVELE_C=[{img:'assets/img/plans/duplex-parter.jpg',w:1600,h:1319,poly:{0:[[258,285],[770,285],[770,1118],[520,1118],[520,1185],[243,1185],[243,945],[258,945]],1:[[1282,945],[1297,945],[1297,1185],[1020,1185],[1020,1118],[770,1118],[770,285],[1282,285]]}},
  {img:'assets/img/plans/duplex-etaj.jpg',w:1600,h:1319,poly:{0:[[30,58],[205,58],[205,50],[796,50],[796,1165],[535,1165],[535,1218],[207,1218],[207,693],[258,693],[258,330],[30,330]],1:[[1562,330],[1334,330],[1334,693],[1385,693],[1385,1218],[1057,1218],[1057,1165],[796,1165],[796,50],[1387,50],[1387,58],[1562,58]]}}];

const RENDERS=[
  ['r11','Fațada blocului','bloc'],['r02','Ansamblul văzut de sus','ansamblu'],['r01','Aleea interioară, cu blocul și duplexurile','ansamblu'],
  ['r05','Blocul văzut din stradă','bloc'],['r10','Blocul și stația de autobuz din apropiere','bloc'],['r03','Blocul și accesul în parcare','bloc'],
  ['r12','Duplex, fațada dinspre parcare','duplex'],['r13','Duplex, terasele de la parter','duplex'],['r08','Duplex, latura din spate: etajul cu terasa laterală și intrarea','duplex'],
  ['r06','Duplexurile, de pe drumul de acces','duplex'],['r04','Vedere de pe o terasă spre duplexuri','ansamblu'],['r09','Terasă acoperită, cu vedere spre duplexuri','ansamblu'],
  ['r07','Locul de joacă dintre clădiri','ansamblu']];
/* Turul virtual: imagini pe camere, pe tip de apartament. Se completează după primirea clipului / randărilor de interior.
   Format: TUR['A-3']={living:'assets/img/tur/a3-living.jpg', ...}. Tipuri: A-2, A-3, D-P (duplex parter), D-E (duplex etaj). */
const TUR={};
/* Fotografii reale din proiecte (pentru galerie). Format: ['assets/img/foto/nume.jpg','Descriere','stancesti' | 'manastirea-doamnei'] */
/* Fotografii reale. Stâncești: noiembrie 2026, în execuție (nu sunt imagini ale proiectului finalizat). */
const FOTO_DATA='noiembrie 2026';
const FOTO_NOTA='Fotografii și filmări realizate în noiembrie 2026, în timpul execuției. Proiectul nu este încă finalizat, iar unele zone sunt în lucru.';
const FOTO=[
  ['assets/img/foto/st-01.jpg','Imobilul P+2, latura dinspre curte','stancesti'],
  ['assets/img/foto/st-02.jpg','Imobilul P+2, intrarea','stancesti'],
  ['assets/img/foto/st-03.jpg','Duplexurile, văzute din curte','stancesti'],
  ['assets/img/foto/st-04.jpg','Imobilul și duplexurile','stancesti'],
  ['assets/img/foto/st-05.jpg','Aleea și duplexurile, la apus','stancesti'],
  ['assets/img/foto/st-06.jpg','Imobilul P+2 și un duplex, văzute din curte','stancesti']];
const CLIPURI_ST=[
  {src:'assets/video/st-bloc.mp4',poster:'assets/video/st-bloc.jpg',t:'Imobilul P+2, parterul și terasele'},
  {src:'assets/video/st-curte.mp4',poster:'assets/video/st-curte.jpg',t:'Curtea, văzută de pe terasa unui duplex'},
  {src:'assets/video/st-alee.mp4',poster:'assets/video/st-alee.jpg',t:'Aleea dintre duplexuri și imobil'}];
/* Imagini de interior realizate cu AI pornind de la fotografii din clădire (mobilier orientativ).
   Fiecare apartament le primește pe cele ale încăperilor pe care le are, cu suprafața lui reală. */
const INTERIOR={'Living':'living','Bucătărie':'bucatarie','Dormitor matrimonial':'dormitor-matrimonial','Dormitor':'dormitor','Dressing':'dressing','Baie mare':'baie','Baie 1':'baie'};
const INTERIOR_TERASA='terasa';   // terasă cu deck și balustradă de sticlă: doar la etajele blocului
/* Proiectele Panoramic */
const PROIECTE=[
    {id:'stancesti',nume:'Panoramic Stâncești',stare:'În vânzare',plusCode:'PJV2+9V Stâncești',perioada:'2025 – 2027',perioadaTxt:'Lucrări începute în 2025, finalizare estimată în 2027',lat:47.7434375,lng:26.6021875,text:'Singurul complex rezidențial boutique din Botoșani, la doar 6 minute de oraș: un imobil P+2 și două duplexuri, cu 20 de apartamente, terase generoase și câte două locuri de parcare pentru fiecare locuință. Lucrările se află în etapa finală.',img:'assets/img/foto/st-04.jpg',imgNota:'Fotografie reală · noiembrie 2026, în execuție',link:'stancesti.html'},
  {id:'manastirea-doamnei',nume:'Panoramic Mănăstirea Doamnei',stare:'Finalizat și locuit',plusCode:'PHCW+W5V Mănăstirea Doamnei',perioada:'2023 – 2024',perioadaTxt:'Construit în 2023 – 2024',lat:47.7223625,lng:26.5954219,text:'Primul proiect Panoramic, finalizat și locuit: un imobil cu 8 apartamente și lift, într-o zonă liniștită, cu deschidere către pădure.',img:'assets/img/md/foto-gradini.jpg',link:'manastirea-doamnei.html'}];
/* Panoramic Mănăstirea Doamnei (proiect finalizat) – date din planurile apartamentelor */
const MD={
  descriere:['Panoramic Mănăstirea Doamnei a pornit de la o idee simplă: confortul unei case poate fi regăsit și într-un apartament, atunci când spațiul, lumina și legătura cu exteriorul sunt gândite încă din faza de proiect.',
    'Imobilul este amplasat într-o zonă liniștită, cu deschidere către pădure și dealuri, și cuprinde 8 apartamente distribuite pe parter și două etaje, deservite de lift.',
    'Toate apartamentele beneficiază de suprafețe vitrate ample și de terase generoase, iar locuințele de la parter dispun de grădini proprii.'],
  video:'assets/video/manastirea-doamnei.mp4',poster:'assets/video/manastirea-doamnei.jpg',
  clipuri:[{src:'assets/video/manastirea-doamnei.mp4',poster:'assets/video/manastirea-doamnei.jpg',t:'Filmare reală: intrarea, apartamentul, terasa și curtea',v:1},
    {src:'assets/video/md-lift.mp4',poster:'assets/video/md-lift.jpg',t:'Filmare reală: liftul și holul comun',v:1},
    {src:'assets/video/md-exterior.mp4',poster:'assets/video/md-exterior.jpg',t:'Filmare reală: fațada și grădina',v:1},
    {src:'assets/video/md-randare.mp4',poster:'assets/video/md-randare.jpg',t:'Film de prezentare din faza de proiect (randare)',v:0}],
  galerie:[["assets/img/md/g/01.jpg", "Imobilul văzut de sus", "ext"], ["assets/img/md/g/02.jpg", "Fațada cu terasele", "ext"], ["assets/img/md/g/12.jpg", "Living și zona de masă", "int"], ["assets/img/md/g/13.jpg", "Bucătăria", "int"]],
  foto:[['assets/img/md/foto-gradini.jpg','Fațada spre grădini și priveliște'],['assets/img/md/foto-bariera.jpg','Fațada principală și accesul cu barieră'],['assets/img/md/foto-alee.jpg','Aleea de acces'],['assets/img/md/foto-hol.jpg','Holul comun, cu liftul']],
  randari:[['assets/img/md/r-sus.jpg','Imobilul văzut de sus'],['assets/img/md/r-fatada.jpg','Fațada cu terasele'],['assets/img/md/r-living.jpg','Living (randare)']],
  apartamente:[
    {n:1,niv:'Parter',camere:3,util:109.3,terase:27.35},{n:2,niv:'Parter',camere:3,util:117,terase:24.3},{n:3,niv:'Parter',camere:4,util:127.74,terase:34.68},
    {n:4,niv:'Etaj 1',camere:3,util:109.3,terase:24},{n:5,niv:'Etaj 1',camere:3,util:116.92,terase:21.86},{n:6,niv:'Etaj 1',camere:4,util:127.6,terase:29.5},
    {n:7,niv:'Etaj 2',camere:4,util:153.14,terase:73.8},{n:8,niv:'Etaj 2',camere:3,util:135.76,terase:108.44}].map(a=>({...a,plan:`assets/img/md/plan-ap${a.n}.jpg`}))
};
/* Filmările din prima pagină: rulează pe rând, apoi o iau de la capăt. */
const HERO_CLIPS=[
  {src:'assets/video/st-bloc.mp4',poster:'assets/video/st-bloc.jpg',t:'Panoramic Stâncești · noiembrie 2026, în execuție'},
  {src:'assets/video/manastirea-doamnei.mp4',poster:'assets/video/manastirea-doamnei.jpg',t:'Panoramic Mănăstirea Doamnei · finalizat și locuit'},
  {src:'assets/video/st-curte.mp4',poster:'assets/video/st-curte.jpg',t:'Panoramic Stâncești · noiembrie 2026, în execuție'},
  {src:'assets/video/st-alee.mp4',poster:'assets/video/st-alee.jpg',t:'Panoramic Stâncești · noiembrie 2026, în execuție'}];
/* Capitolele filmului de randare de la Mănăstirea Doamnei (secunde) */
const CAPITOLE_MD=[
  {id:'strada',t:0,titlu:'Strada și sosirea'},
  {id:'parcare',t:3,titlu:'Parcarea'},
  {id:'intrare',t:7,titlu:'Intrarea în imobil și liftul'},
  {id:'lateral',t:11,titlu:'Latura spre grădină'},
  {id:'terase',t:16,titlu:'Terasele, văzute de sus'},
  {id:'gradini',t:20,titlu:'Grădinile apartamentelor de la parter'},
  {id:'apus',t:24,titlu:'Imobilul la apus'},
  {id:'seara',t:28,titlu:'Seara, cu luminile aprinse'}];
const PARCARE='2 locuri de parcare';

/* Capitolele clipului (secunde). id-ul devine link direct: tur-virtual.html#curte etc. */
const CAPITOLE=[
  {id:'intrare',t:0,  titlu:'Blocul și intrarea în ansamblu'},
  {id:'parcare',t:9,  titlu:'Accesul în parcare'},
  {id:'curte',  t:17, titlu:'Curtea interioară și locul de joacă'},
  {id:'duplexuri',t:36,titlu:'Parcarea și duplexurile'},
  {id:'sus',    t:50, titlu:'Latura de sus: intrările de la etajul duplexurilor'},
  {id:'terase-duplex',t:81,titlu:'Terasele duplexurilor'},
  {id:'alee',   t:90, titlu:'Aleea dintre duplexuri'},
  {id:'terase-bloc',t:102,titlu:'Blocul: fațada cu terase'}];
/* Capitolul potrivit pentru fiecare tip de locuință */
const CAP_PT={'A':'terase-bloc','D-P':'duplexuri','D-E':'sus'};

/* Dotări confirmate de client (dec. 2026). Valabile pentru toate cele 20 de apartamente.
   grup: 'ap' = în apartament, 'sig' = siguranță, 'ext' = exterior */
const DOTARI=[
  {ic:'cheie',t:'Predare la cheie',d:'Complet finisat, gata de mobilat',g:'ap'},
  {ic:'pardoseala',t:'Încălzire în pardoseală',d:'Pe gaz',g:'ap'},
  {ic:'ac',t:'Aer condiționat în fiecare apartament',g:'ap'},
  {ic:'geam',t:'Geamuri tripan',g:'ap'},{ic:'geam',t:'Suprafețe vitrate ample',d:'Lumină naturală pe tot parcursul zilei',g:'ap'},
  {ic:'fonic',t:'Izolare fonică între apartamente',g:'ap'},
  {ic:'interfon',t:'Interfon smart',g:'sig'},
  {ic:'bariera',t:'Parcare cu barieră',g:'sig'},
  {ic:'camera',t:'Supraveghere video',g:'sig'},
  {ic:'parcare',t:'2 locuri de parcare pentru fiecare apartament',g:'ext'},
  {ic:'terasa',t:'Terase generoase la etaje, nu balcoane',d:'TERASE_ETAJ',g:'ext'},
  {ic:'curte',t:'Terasă și curte proprie la parter',g:'ext'},
  {ic:'verde',t:'Spațiu verde',g:'ext'},
  {ic:'joaca',t:'Loc de joacă pentru copii',g:'ext'},
  {ic:'arhitectura',t:'Arhitectură modernă',g:'ext'}];
const FIRMA='Panoramic Botoșani reunește dezvoltarea și execuția proiectelor sale. Lucrările sunt realizate de SC Interior Innovation SRL, companie de construcții cu o experiență de peste 25 de ani în domeniul rezidențial și industrial.';
const EXPERIENTA='Panoramic Stâncești este al doilea proiect Panoramic, după Panoramic Mănăstirea Doamnei, finalizat și locuit. Execuția este asigurată de SC Interior Innovation SRL, cu peste 25 de ani de experiență în construcții.';
const BOUTIQUE='Singurul complex rezidențial boutique din Botoșani, la doar 6 minute de oraș.';
const BOUTIQUE_TXT=['Un complex boutique se definește prin numărul redus de locuințe, o arhitectură gândită unitar, finisaje de calitate superioară și atenție acordată fiecărui detaliu. Spre deosebire de marile ansambluri rezidențiale, un proiect boutique oferă intimitate, spațiu și o comunitate restrânsă de vecini.',
  'Panoramic Stâncești reunește 20 de locuințe în trei clădiri, cu terase generoase, curți proprii la parter, două locuri de parcare pentru fiecare apartament și acces controlat. Este primul complex de acest tip din Botoșani.'];
const FINISAJE_INTRO='Apartamentele se predau la cheie, complet finisate: mai trebuie adusă doar mobila. Fiecare locuință este finisată la un standard superior, cu materiale atent selecționate pentru durabilitate, confort termic și acustic și un aspect elegant în timp. Execuția este realizată de echipa proprie, cu aceeași atenție la detalii în fiecare apartament.';
const FINISAJE=[
  ['geam','Tâmplărie cu geam tripan','Izolare termică și fonică superioară, suprafețe vitrate ample.'],
  ['pardoseala','Încălzire în pardoseală, pe gaz','Căldură distribuită uniform în toate încăperile.'],
  ['arhitectura','Structură din beton armat și BCA','Rezistență și izolare termică solidă, pe termen lung.'],
  ['arhitectura','Pardoseli din parchet','Parchet în camere, hol și bucătărie; parchet SPC în duplexuri.'],
  ['fonic','Izolare fonică între apartamente','Liniște și intimitate între locuințe.'],
  ['terasa','Terase din materiale durabile','Piatră naturală la parter, deck WPC la etajele blocului.'],
  ['ac','Climatizare și acces inteligent','Aer condiționat în fiecare apartament, interfon smart.']];
/* Ce se află în apropiere de Panoramic Stâncești (timpi aproximativi, cu mașina) */
const APROAPE=[
  ['oras','10 min','Centrul Botoșaniului'],
  ['magazin','6 min','Carrefour și Kaufland'],
  ['scoala','6–7 min','Școli și grădinițe'],
  ['lac','4 min','Lacul cu nuferi „Mihai Eminescu” de la Ipotești'],
  ['lac','4 min','Cornișa AquaPark & Sports – Parcul Regional de Agrement Turistic și Sportiv'],
  ['drum','3 min','Viitoarea șosea de centură a municipiului Botoșani'],
  ['avion','20 min','Aeroportul Suceava (Salcea)'],
  ['bus','0 min','Stație de autobuz nouă în fața ansamblului, cu autobuze electrice spre oraș']];
const CREDIT='Apartamentele pot fi achiziționate și prin credit ipotecar. La cerere, vă punem în legătură cu o bancă parteneră și cu un consultant de credite.';
const SOCIAL=[['Facebook','https://www.facebook.com/share/18yBWFXnm7/'],['Instagram','https://www.instagram.com/panoramic_botosani'],['TikTok','https://www.tiktok.com/@panoramic.botosani']];
const VITRAT='Suprafețe vitrate ample și terase generoase, pentru locuințe luminoase și aerisite.';
