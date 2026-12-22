import{E as e,F as t,G as n,L as r,O as i,Z as a,ct as o,lt as s,x as c}from"./index-Bdi1cdX4.js";import{t as l}from"./check-BWgkXzju.js";import{t as u}from"./clock-rv2jfpp1.js";import{i as d,n as f,t as p}from"./format-BFx11N7c.js";var m=n(`copy`,[[`rect`,{width:`14`,height:`14`,x:`8`,y:`8`,rx:`2`,ry:`2`,key:`17jyea`}],[`path`,{d:`M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2`,key:`zix9uf`}]]),h=n(`download`,[[`path`,{d:`M12 15V3`,key:`m9g1x1`}],[`path`,{d:`M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4`,key:`ih7n3h`}],[`path`,{d:`m7 10 5 5 5-5`,key:`brsn70`}]]),g=n(`file-text`,[[`path`,{d:`M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z`,key:`1oefj6`}],[`path`,{d:`M14 2v5a1 1 0 0 0 1 1h5`,key:`wfsgrz`}],[`path`,{d:`M10 9H8`,key:`b1mrlr`}],[`path`,{d:`M16 13H8`,key:`t4e002`}],[`path`,{d:`M16 17H8`,key:`z1uh3a`}]]),_=a(),v={RUB:`/icon/icon_rub.svg`,USDT:`/icon/icon_usdt.svg`};function y({currency:e,size:t=`md`,className:n}){return(0,_.jsx)(`img`,{src:v[e],alt:e,className:c(`inline-block shrink-0 rounded-full`,t===`md`?`size-9`:`size-5`,n)})}var b={[i.CREATED]:`orders.statusLabels.created`,[i.OPERATOR_REVIEW]:`orders.statusLabels.operatorReview`,[i.WAITING_KYC]:`orders.statusLabels.waitingKyc`,[i.WAITING_WALLET]:`orders.statusLabels.waitingWallet`,[i.WAITING_REQUISITES]:`orders.statusLabels.waitingRequisites`,[i.WAITING_PAYMENT]:`orders.statusLabels.waitingPayment`,[i.PAYMENT_RECEIVED]:`orders.statusLabels.paymentReceived`,[i.PROCESSING]:`orders.statusLabels.processing`,[i.AML_REVIEW]:`orders.statusLabels.amlReview`,[i.COMPLETED]:`orders.statusLabels.completed`,[i.CANCELLED]:`orders.statusLabels.cancelled`,[i.REJECTED]:`orders.statusLabels.rejected`,[i.EXPIRED]:`orders.statusLabels.expired`,[i.DISPUTE]:`orders.statusLabels.dispute`},x={[i.CREATED]:{icon:u,className:`bg-primary/10 text-primary`},[i.OPERATOR_REVIEW]:{icon:u,className:`bg-primary/10 text-primary`},[i.WAITING_KYC]:{icon:u,className:`bg-primary/10 text-primary`},[i.WAITING_WALLET]:{icon:u,className:`bg-primary/10 text-primary`},[i.WAITING_REQUISITES]:{icon:u,className:`bg-primary/10 text-primary`},[i.WAITING_PAYMENT]:{icon:u,className:`bg-primary/10 text-primary`},[i.PAYMENT_RECEIVED]:{icon:u,className:`bg-primary/10 text-primary`},[i.PROCESSING]:{icon:u,className:`bg-primary/10 text-primary`},[i.AML_REVIEW]:{icon:u,className:`bg-primary/10 text-primary`},[i.COMPLETED]:{icon:l,className:`bg-success/10 text-success`},[i.CANCELLED]:{icon:t,className:`bg-destructive/10 text-destructive`},[i.EXPIRED]:{icon:t,className:`bg-destructive/10 text-destructive`},[i.REJECTED]:{icon:r,className:`bg-amber-100 text-amber-700 dark:bg-amber-500/15 dark:text-amber-400`},[i.DISPUTE]:{icon:r,className:`bg-amber-100 text-amber-700 dark:bg-amber-500/15 dark:text-amber-400`}};function S({status:e}){let{t}=s(),{icon:n,className:r}=x[e];return(0,_.jsxs)(`span`,{className:c(`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium`,r),children:[(0,_.jsx)(n,{className:`size-3`,strokeWidth:2.5}),t(b[e])]})}function C(e){return e.replaceAll(`&`,`&amp;`).replaceAll(`<`,`&lt;`).replaceAll(`>`,`&gt;`).replaceAll(`"`,`&quot;`).replaceAll(`'`,`&#39;`)}var w={success:[`#e7f6ec`,`#2f7d4a`],pending:[`#fff4e5`,`#a35c00`],failed:[`#fdecec`,`#b42318`]};function T(e){let[t,n]=w[e.status.tone],r=e.sections.filter(e=>e.rows.length>0).map(e=>`
      <section>
        <h2>${C(e.title)}</h2>
        <dl>${e.rows.map(e=>`<div><dt>${C(e.label)}</dt><dd${e.mono?` class="mono"`:``}>${C(e.value)}</dd></div>`).join(``)}</dl>
      </section>`).join(``);return`<!doctype html>
<html lang="${C(e.lang)}">
<head>
<meta charset="utf-8">
<title>${C(e.documentTitle)}</title>
<style>
  @page { size: A4; margin: 18mm 16mm; }
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { font-family: -apple-system, "Segoe UI", Roboto, Arial, sans-serif; color: #111827; font-size: 13px; line-height: 1.45; background: #fff; }
  header { display: flex; justify-content: space-between; align-items: flex-start; gap: 24px; padding-bottom: 18px; border-bottom: 2px solid #111827; }
  .brand { font-size: 18px; font-weight: 700; letter-spacing: -.01em; }
  .brand span { color: #0d99ff; }
  h1 { margin-top: 14px; font-size: 22px; font-weight: 600; }
  .subtitle { margin-top: 2px; color: #4b5563; font-size: 14px; }
  .status { flex-shrink: 0; padding: 6px 12px; border-radius: 999px; font-weight: 600; font-size: 12px; background: ${t}; color: ${n}; }
  section { margin-top: 22px; break-inside: avoid; }
  h2 { font-size: 11px; font-weight: 600; text-transform: uppercase; letter-spacing: .08em; color: #6b7280; margin-bottom: 6px; }
  dl > div { display: flex; justify-content: space-between; gap: 24px; padding: 8px 0; border-bottom: 1px solid #e5e7eb; }
  dt { color: #4b5563; flex-shrink: 0; }
  dd { text-align: right; font-weight: 500; overflow-wrap: anywhere; }
  dd.mono { font-family: ui-monospace, "SF Mono", Menlo, Consolas, monospace; font-size: 12px; font-weight: 400; }
  footer { margin-top: 28px; padding-top: 12px; border-top: 1px solid #e5e7eb; color: #6b7280; font-size: 11px; }
  @media screen { body { max-width: 720px; margin: 32px auto; padding: 0 16px; } }
</style>
</head>
<body>
  <header>
    <div>
      <div class="brand"><span>»</span> WTP Exchange</div>
      <h1>${C(e.title)}</h1>
      <p class="subtitle">${C(e.subtitle)}</p>
    </div>
    <div class="status">${C(e.status.label)}</div>
  </header>
  ${r}
  <footer>${C(e.footer)}</footer>
</body>
</html>`}var E=[i.CANCELLED,i.REJECTED,i.EXPIRED,i.DISPUTE];function D(t,n,r=new Date){let a=o.t.bind(o),s=t.direction===e.RUB_TO_USDT,c=s?`RUB`:`USDT`,l=s?`USDT`:`RUB`,u=t.status===i.COMPLETED,m=(e,t,n=!1)=>t?{label:e,value:t,mono:n}:null,h=(...e)=>e.filter(e=>e!==null),g=t.clientUsdtWallet,_=t.rubPayout,v=n.fullName&&n.fullName!==n.email?n.fullName:null;return{lang:p().slice(0,2),documentTitle:a(`receipt.fileName`,{number:t.orderNumber}),title:a(`receipt.title`),subtitle:a(`receipt.subtitle`,{number:t.orderNumber}),status:{label:a(b[t.status]),tone:u?`success`:E.includes(t.status)?`failed`:`pending`},sections:[{title:a(`receipt.orderSection`),rows:h(m(a(`receipt.orderNumber`),t.orderNumber),m(a(`receipt.createdAt`),d(t.createdAt)),u?m(a(`receipt.completedAt`),d(t.updatedAt)):null)},{title:a(`receipt.clientSection`),rows:h(m(a(`receipt.clientName`),v),m(a(`receipt.clientEmail`),n.email))},{title:a(`receipt.operationSection`),rows:h(m(a(`receipt.direction`),`${c} → ${l}`),m(a(`receipt.paid`),f(t.amountFrom,c)),m(a(`receipt.rate`),`1 USDT = ${t.rate} RUB`),t.commission>0?m(a(`receipt.commission`),f(t.commission,l)):null,m(a(`receipt.received`),f(t.amountTo,l)))},{title:a(`receipt.destinationSection`),rows:h(g?m(a(`receipt.network`),`${g.token} (${g.network})`):null,g?m(a(`receipt.walletAddress`),g.address,!0):null,_?m(a(`receipt.payoutHolder`),_.companyName||_.accountHolder):null,_?m(a(`receipt.payoutBank`),_.bank):null,_?m(a(`receipt.payoutAccount`),_.phone??_.accountNumber,!0):null,m(a(`receipt.txId`),t.txId,!0))}],footer:a(`receipt.footer`,{date:d(r.toISOString())})}}function O(e,t){let n=T(D(e,t)),r=document.createElement(`iframe`);r.setAttribute(`aria-hidden`,`true`),r.style.cssText=`position:fixed;right:0;bottom:0;width:0;height:0;border:0;visibility:hidden`,r.srcdoc=n,r.onload=()=>{let e=r.contentWindow;if(!e)return r.remove();let t=document.title;document.title=e.document.title,e.addEventListener(`afterprint`,()=>{document.title=t,setTimeout(()=>r.remove(),0)}),e.focus(),e.print()},document.body.appendChild(r)}export{g as a,y as i,b as n,h as o,S as r,m as s,O as t};