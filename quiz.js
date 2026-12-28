const R=(a,b,s=1)=>a+s*Math.floor(Math.random()*((b-a)/s+1)),f=n=>Number(n.toFixed(2)).toLocaleString('en-US');
const mix=a=>{for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
function num(d,q,a,e,w=[]){let s=new Set([f(a)]);for(let x of [...w,a*1.1,a*.9,a*1.25,a*.8,a+10,a+100]){if(s.size<4)s.add(f(x))}return{d,q,o:mix([...s]),a:f(a),e}}
const GEN={MA:[
()=>{let v=R(3,20),F=R(5000,40000,500),x=R(1000,3000,100),y=x+R(500,2000,100);return num('medium',`Total cost is $${f(F+v*x)} at ${x} units and $${f(F+v*y)} at ${y} units. Using the high-low method, what is the fixed cost ($)?`,F,`Variable cost = change in cost ÷ change in units = $${v}. Fixed = $${f(F+v*y)} − ${y} × ${v} = $${f(F)}.`,[F+v*x,v*y])},
()=>{let c=R(4,30),u=R(500,5000,100),F=c*u;return num('easy',`Fixed costs are $${f(F)} and contribution per unit is $${c}. What is the breakeven point in units?`,u,`Breakeven = fixed costs ÷ contribution per unit.`)},
()=>{let B=R(1000,4000,100),S=B+R(200,1500,100);return num('medium',`Budgeted sales are ${S} units and breakeven sales ${B} units. What is the margin of safety as a % of budgeted sales (2 d.p.)?`,(S-B)/S*100,`(Budgeted − breakeven) ÷ budgeted × 100.`,[(S-B)/B*100,B/S*100])},
()=>{let D=R(2000,20000,500),C=R(20,200,5),H=R(1,8),q=Math.sqrt(2*C*D/H);return num('medium',`Annual demand ${f(D)} units, cost per order $${C}, holding cost per unit per year $${H}. What is the EOQ (units, 2 d.p.)?`,q,`EOQ = √(2 × ${C} × ${D} ÷ ${H}).`,[Math.sqrt(C*D/H),q*2])},
()=>{let r=R(5,25),bh=R(1000,5000,100),ah=bh+R(100,500,50),act=r*ah+R(500,4000,100)*(Math.random()<.5?1:-1),diff=r*ah-act;return num('hard',`Budgeted overhead $${f(r*bh)} for ${bh} hours. Actual hours ${ah}, actual overhead $${f(act)}. By how much were overheads under or over absorbed ($)?`,Math.abs(diff),`OAR $${r} × ${ah} = $${f(r*ah)} absorbed versus $${f(act)} incurred: ${diff>0?'over':'under'}-absorbed.`,[Math.abs(r*bh-act),r*(ah-bh)])},
()=>{let sp=R(3,12),q=R(1000,5000,100),d=R(1,9)/10,cost=q*(sp+d);return num('easy',`Standard price is $${sp}/kg. ${q} kg were bought for $${f(cost)}. What is the material price variance ($, adverse)?`,q*d,`(Standard price − actual price) × actual quantity.`)},
()=>{let r=R(8,20),std=R(2,5),u=R(200,900,10),ex=R(20,200,10);return num('medium',`Each unit should take ${std} hours at $${r}/hour. ${u} units took ${std*u+ex} hours. What is the labour efficiency variance ($, adverse)?`,ex*r,`Excess hours ${ex} × standard rate $${r}.`)},
()=>{let o=R(2,12),open=R(100,500,50),close=open+R(50,400,50),p=R(20000,90000,1000);return num('hard',`Marginal costing profit is $${f(p)}. Inventory rose from ${open} to ${close} units and the fixed overhead absorption rate is $${o}. What is absorption costing profit ($)?`,p+o*(close-open),`Inventory increased, so add change × OAR.`,[p-o*(close-open),p+o*close])},
()=>{let a=R(100,900,10),b=R(1000,2000,10),p=R(2,8)/10;return num('easy',`Profit will be $${a} with probability ${p} or $${b} with probability ${f(1-p)}. What is the expected value ($)?`,a*p+b*(1-p),`Sum of outcome × probability.`,[(a+b)/2])},
()=>{let i=R(5000,30000,1000),c=R(2000,12000,500),npv=c*(.909+.826+.751)-i;return num('hard',`Invest $${f(i)} now to receive $${f(c)} at the end of each of 3 years. Discount factors at 10%: 0.909, 0.826, 0.751. What is the NPV ($)? (Negative means a loss.)`,npv,`${f(c)} × 2.486 − ${f(i)}.`,[c*3-i,c*2.486])},
()=>{let inv=R(100,900,10)*1000,pr=R(20,150)*1000,k=R(8,15);return num('medium',`Divisional profit $${f(pr)}, capital employed $${f(inv)}, cost of capital ${k}%. What is residual income ($)?`,pr-inv*k/100,`RI = profit − capital × cost of capital.`,[pr*(1-k/100),inv*k/100])},
()=>{let s=R(2000,9000,100),o=R(100,800,50),c=R(100,900,50);return num('easy',`Budgeted sales ${s} units, opening inventory ${o}, required closing inventory ${c}. How many units must be produced?`,s+c-o,`Production = sales + closing − opening.`,[s+o-c,s+c,s])}],
FA:[
()=>{let n=R(4,10),rv=R(1000,5000,500),an=R(500,4000,100),c=rv+an*n;return num('easy',`A machine costs $${f(c)}, residual value $${f(rv)}, useful life ${n} years. What is the annual straight-line depreciation ($)?`,an,`(Cost − residual value) ÷ life.`,[c/n])},
()=>{let c=R(10,90)*1000,r=R(10,30,5)/100;return num('medium',`An asset costing $${f(c)} is depreciated at ${r*100}% reducing balance. What is the charge in year 2 ($)?`,c*(1-r)*r,`Year 2 = (cost − year 1 charge) × rate.`,[c*r,c*(1-r)])},
()=>{let c=R(20,80)*1000,ad=R(5,15)*1000,g=R(1,9)*500;return num('medium',`An asset (cost $${f(c)}, accumulated depreciation $${f(ad)}) is sold for $${f(c-ad+g)}. What is the gain on disposal ($)?`,g,`Proceeds − carrying amount $${f(c-ad)}.`,[c-ad,ad])},
()=>{let p=R(5000,30000,100),o=R(200,900,50),c=R(1000,2000,50);return num('medium',`Electricity paid in the year was $${f(p)}. Opening accrual $${o}, closing accrual $${c}. What is the expense in profit or loss ($)?`,p-o+c,`Paid − opening accrual + closing accrual.`,[p+o-c,p+c,p])},
()=>{let p=R(6000,30000,600),m=R(1,11);return num('medium',`On a date ${12-m} months before the year end, a business paid $${f(p)} for 12 months’ insurance. What is the prepayment at the year end ($)?`,p*m/12,`${m} months remain unexpired: ${f(p)} × ${m}/12.`,[p*(12-m)/12,p])},
()=>{let o=R(1000,4000,100),r=R(40,200)*1000,p=R(2,8),w=R(500,3000,100),exp=w+r*p/100-o;return num('hard',`Opening allowance $${f(o)}. Write off irrecoverable debts of $${f(w)}, then set the allowance at ${p}% of the remaining $${f(r)} receivables. What is the total charge to profit or loss ($)? (Negative means a credit.)`,exp,`Write-off + closing allowance ${f(r*p/100)} − opening allowance.`,[w+r*p/100,w])},
()=>{let o=R(2,9)*1000,p=R(20,60)*1000,c=R(3,9)*1000;return num('easy',`Opening inventory $${f(o)}, purchases $${f(p)}, closing inventory $${f(c)}. What is cost of sales ($)?`,o+p-c,`Opening + purchases − closing.`,[o+p+c,p-o+c])},
()=>{let n=R(100,9000,100),t=R(5,20);return num('easy',`A sale totals $${f(n*(1+t/100))} including sales tax at ${t}%. What is the sales tax ($)?`,n*t/100,`Gross × ${t}/${100+t}.`,[n*(1+t/100)*t/100])},
()=>{let s=R(30,200)*1000,m=R(20,50,5);return num('medium',`Sales are $${f(s)} and the gross profit margin is ${m}%. What is cost of sales ($)?`,s*(1-m/100),`Cost = sales × (100 − margin)%.`,[s/(1+m/100),s*m/100])},
()=>{let c=R(2,9)*10000,n=R(1,5)*10000,a=R(5,9)*10000,pc=R(70,90,5)/100,cons=R(1,4)*100000;return num('hard',`P pays $${f(cons)} for ${pc*100}% of S. Fair value of the non-controlling interest is $${f(c)} and net assets at acquisition are $${f(a+n)}. What is goodwill ($)?`,cons+c-a-n,`Consideration + NCI fair value − net assets.`,[cons-a-n,cons*pc+c-a-n])},
()=>{let s=R(10,90)*1000,m=R(20,40,5),h=R(2,8,2)/8;return num('hard',`In a group, goods were sold intra-group for $${f(s)} at a margin of ${m}%. A fraction of ${h} remains in inventory. What is the unrealised profit ($)?`,s*m/100*h,`Sales × margin × fraction unsold.`,[s*m/100,s*m/(100+m)*h])},
()=>{let sh=R(1,9)*100000,k=R(4,5),price=R(12,30)/10,n=sh/k;return num('medium',`A company with ${f(sh)} $1 shares makes a 1 for ${k} rights issue at $${price}. By how much does share premium increase ($)?`,n*(price-1),`New shares ${f(n)} × ($${price} − $1).`,[n*price,n])},
()=>{let a=R(20,90)*1000,l=R(10,40)*1000;return num('easy',`Current assets are $${f(a)} and current liabilities $${f(l)}. What is the current ratio (2 d.p.)?`,a/l,`Current assets ÷ current liabilities.`,[l/a,(a-l)/l])}]};
const BTQ=`Stakeholder mapping by power and interest|Mendelow’s matrix
High power, high interest stakeholders under Mendelow|Key players
Principal appoints another to act on their behalf|Agency relationship
Government use of taxation and spending|Fiscal policy
Control of interest rates and money supply|Monetary policy
A few large interdependent firms dominate the market|Oligopoly
Responsiveness of quantity demanded to a price change|Price elasticity of demand
Removing levels of management from a hierarchy|Delayering
Contracting an internal activity to an external provider|Outsourcing
Primary and support activities that create margin|Porter’s value chain
Model of rivalry, entrants, substitutes, buyers and suppliers|Porter’s five forces
Number of people reporting directly to a manager|Span of control
Unbroken line of authority from top to bottom|Scalar chain
Specialists report to both a functional and a project manager|Matrix structure
Strategic, tactical and operational levels of management|Anthony’s hierarchy
Writer describing artefacts, espoused values and basic assumptions|Schein
Power, role, task and person cultures|Handy
National culture dimensions such as power distance|Hofstede
Board members with no executive role who provide independent challenge|Non-executive directors
Disguising criminal proceeds so they appear legitimate|Money laundering
Introducing dirty money into the financial system|Placement
Complex transactions that hide the origin of funds|Layering
Laundered money re-enters the economy as apparently clean|Integration
Shared tamper-evident record of transactions across a network|Distributed ledger
On-demand computing services accessed over the internet|Cloud computing
Theorist of planning, organising, commanding, coordinating and controlling|Fayol
Theorist of scientific management|Taylor
Theorist of interpersonal, informational and decisional roles|Mintzberg
Task, team and individual needs|Adair’s action-centred leadership
Grid of concern for people against concern for production|Blake and Mouton
Tells, sells, consults and joins styles|Ashridge model
Forming, storming, norming, performing|Tuckman
Nine roles such as plant and shaper|Belbin
Hierarchy from physiological needs to self-actualisation|Maslow
Hygiene factors and motivators|Herzberg
Theory X and Theory Y|McGregor
Activist, reflector, theorist, pragmatist|Honey and Mumford
Experience, reflection, conceptualisation, experimentation|Kolb
Being straightforward and honest in professional relationships|Integrity
Not letting bias or conflicts override professional judgement|Objectivity
Not disclosing information without authority or a legal duty|Confidentiality
Maintaining knowledge and skill to serve clients properly|Professional competence and due care
Complying with laws and avoiding conduct that discredits the profession|Professional behaviour
Threat from checking your own earlier work|Self-review threat
Threat from long, close relationships with a client|Familiarity threat`.split('\n').map(x=>x.split('|'));
BTQ.forEach(([d,t],i)=>{for(const rev of [0,1])(GEN.BT||=[]).push(()=>{const k=rev?0:1,a=BTQ[i][k],o=mix([a,...mix(BTQ.filter((_,j)=>j!==i)).slice(0,3).map(x=>x[k])]);return{d:rev?'medium':'easy',q:rev?`Which description best matches “${t}”?`:`${d}. Which term or name is this?`,o,a,e:`${t}: ${d}.`}})});
const bank=(k,d,s)=>s.trim().split('\n').forEach(l=>{const [q,a,...w]=l.split('|');GEN[k].push(()=>({d,q,a,o:mix([a,...w]),e:''}))});
bank('BT','medium',`A charity's primary objective is usually to|Meet its charitable purpose|Maximise shareholder wealth|Pay dividends|Maximise market share
Which is a connected stakeholder?|Supplier|Employee|Government|Local community
A rise in interest rates is most likely to|Reduce consumer borrowing and spending|Increase investment|Reduce the cost of loans|Increase demand for houses
Unemployment caused by skills not matching available jobs is|Structural|Frictional|Seasonal|Cyclical
If demand is price inelastic, a price rise will|Increase total revenue|Decrease total revenue|Leave revenue unchanged|Reduce demand to zero
A fall in the price of a substitute will usually|Reduce demand for the product|Increase demand for the product|Have no effect|Increase its supply
An ageing population is most likely to increase demand for|Healthcare services|Primary schools|Entry-level housing|Toys
In SWOT, a new competitor entering the market is|A threat|A weakness|An opportunity|A strength
Which is a primary activity in the value chain?|Outbound logistics|Procurement|Human resource management|Technology development
A company organised by sales, production and finance departments has which structure?|Functional|Divisional|Matrix|Boundaryless
A wide span of control usually produces|A flat organisation|A tall organisation|A longer scalar chain|More management layers
Which committee is set up for a specific purpose and then disbanded?|Ad hoc committee|Standing committee|Audit committee|Executive committee
Who is mainly responsible for preventing and detecting fraud?|Management|External auditors|Shareholders|Tax authorities
Which is a component of the fraud triangle?|Rationalisation|Materiality|Delegation|Liquidity
Which role is normally part of the treasury function?|Managing cash and financial risk|Running payroll only|External audit|Product design
Who does the external auditor report to?|Shareholders|The finance director|Employees|Suppliers
Separating authorisation, recording and custody of assets is|Segregation of duties|Delayering|Outsourcing|Job rotation
A password restricting access to a system is mainly a|Security control|Physical count|Reconciliation|Budgetary control
Tricking staff into revealing passwords by fake email is|Phishing|Hacking by brute force|Encryption|Data mining
Herzberg would classify salary as|A hygiene factor|A motivator|A self-actualisation need|A Theory Y assumption
Which is usually the final stage of the training process?|Evaluating the training|Identifying needs|Setting objectives|Designing the programme
A barrier to effective appraisal is|Appraisal seen as confrontation|Clear objectives|Two-way discussion|Agreed action plans
Information overload is a barrier to|Communication|Delegation of ownership|Segregation|Governance
A mentor's main role is to|Give long-term guidance and support|Set the employee's pay|Audit their work|Handle disciplinary action
An accountant asked to overstate profit to earn a bonus faces which threat?|Self-interest|Advocacy|Familiarity|Self-review`);
bank('MA','easy',`Which is a feature of management accounting?|No prescribed legal format|Required by company law|Only historical data|Prepared for tax authorities
Data that has been processed to be meaningful is|Information|Raw data|A cost unit|A sample
Data collected first-hand for a specific purpose is|Primary data|Secondary data|External data|Published data
A cost that stays constant in total within a relevant range is|A fixed cost|A variable cost|A semi-variable cost|A direct cost
A manager responsible for costs, revenues and investment runs an|Investment centre|Cost centre|Profit centre|Revenue centre
Choosing every 10th item after a random start is|Systematic sampling|Stratified sampling|Quota sampling|Cluster sampling
A correlation coefficient of −1 shows|Perfect negative linear correlation|No correlation|Perfect positive correlation|Weak positive correlation
Which is NOT one of the 5 Vs of big data?|Validation period|Volume|Velocity|Variety
Under marginal costing, fixed production overhead is|A period cost|Included in inventory|A variable cost|Ignored entirely
Process costing suits|Continuous production of identical units|Bespoke furniture|A single building contract|Legal advice
The loss expected in a process under normal conditions is|Normal loss|Abnormal loss|Abnormal gain|Joint product
The factor that limits an organisation's activity is the|Principal budget factor|Master budget|Flexed budget|Standard cost
IRR is the discount rate at which NPV is|Zero|Positive|Equal to payback|Maximised
Which is a Balanced Scorecard perspective?|Innovation and learning|Taxation|Audit|Share capital
Obtaining inputs of the right quality at lowest cost measures|Economy|Effectiveness|Efficiency|Capacity`);
bank('FA','medium',`Which body issues IFRS Accounting Standards?|IASB|IFRS Advisory Council|IFRIC|ISSB
The two fundamental qualitative characteristics are|Relevance and faithful representation|Comparability and timeliness|Prudence and consistency|Verifiability and understandability
Faithfully represented information should be|Complete, neutral and free from error|Timely and verifiable|Comparable and consistent|Prudent and historical
Which document records goods returned by a customer and reduces the amount owed?|Credit note|Remittance advice|Purchase order|Goods received note
Which error would cause a trial balance not to balance?|Posting only the debit side|Error of omission|Error of principle|Compensating errors
Inventory is measured at|Lower of cost and net realisable value|Selling price|Replacement cost|Higher of cost and NRV
Which cost is excluded from inventory?|Selling costs|Purchase price|Import duties|Production overheads
Research expenditure should be|Expensed as incurred|Capitalised|Revalued|Deferred
A probable outflow with a reliable estimate from a past event requires|A provision|Disclosure only|No action|A contingent asset
A bonus issue|Raises no cash|Raises cash at a discount|Increases liabilities|Reduces total equity
Unpresented cheques in a bank reconciliation are|Deducted from the bank statement balance|Added to the bank statement balance|Added to the ledger balance|Ignored
Which is an adjusting event after the reporting period?|A customer's insolvency confirming a year-end debt is bad|A fire after year end|A new share issue|A dividend declared after year end
Significant influence is normally presumed with a holding of|20% to 50%|Below 10%|Over 50%|Exactly 100%
Associates are accounted for using|The equity method|Full consolidation|Proportionate consolidation|Cost only
In a cash flow statement, dividends received from investments are usually shown under|Investing or operating activities|Equity only|Non-cash items|Current liabilities`);
GEN.MA.push(()=>{let u=R(1000,9000,100),h=R(2,6),a=u*h-R(100,900,100);return num('medium',`Standard time is ${h} hours per unit. ${u} units took ${a} hours. What is the efficiency ratio % (2 d.p.)?`,u*h/a*100,'Standard hours for output ÷ actual hours × 100.')},()=>{let v=R(5,30),c=R(5,30),q=R(1000,9000,100);return num('easy',`Selling price $${v+c}, variable cost $${v}, sales ${q} units. What is total contribution ($)?`,c*q,'(Price − variable cost) × units.')},()=>{let b=R(100,300),n=R(310,600),p=R(10,90)*100;return num('medium',`A material cost $${f(p)} when its index was ${b}. The index is now ${n}. What is the expected cost now (2 d.p.)?`,p*n/b,'Old cost × new index ÷ old index.')});
GEN.FA.push(()=>{let e=R(20,90)*1000,p=R(5,40)*1000,d=R(1,4)*1000,c=R(1,9)*1000;return num('medium',`Opening capital $${f(e)}, capital introduced $${f(c)}, profit $${f(p)}, drawings $${f(d)}. What is closing capital ($)?`,e+c+p-d,'Opening + introduced + profit − drawings.')},()=>{let r=R(20,90)*1000,s=R(300,900)*1000;return num('easy',`Receivables are $${f(r)} and annual credit sales $${f(s)}. What is the receivables collection period in days (2 d.p.)?`,r/s*365,'Receivables ÷ credit sales × 365.')},()=>{let d=R(10,90)*1000,q=R(100,400)*1000;return num('medium',`Debt is $${f(d)} and equity $${f(q)}. What is gearing as debt ÷ (debt + equity), % (2 d.p.)?`,d/(d+q)*100,'Debt ÷ (debt + equity) × 100.',[d/q*100])});
