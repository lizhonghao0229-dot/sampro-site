import{s as e,r as g}from"./kdlian-ybbL0Abp.js";import{p as k}from"./data-ChB_ylyZ.js";const y=new URLSearchParams(location.search).get("id")??"mist-3",f=k.find(s=>s.id===y),m=document.querySelector("#detail");if(!f)document.title="Product not found | SENPRO",m.innerHTML='<section class="section"><h1>Product not found</h1><a class="btn" href="products.html">Browse products</a></section>';else{const{name:s,model:o,categoryName:c,category:a,image:i,scenes:u,purpose:r,specs:n,files:l}=f;document.title=[s,o,"SENPRO"].filter(Boolean).join(" | "),document.querySelector('meta[name="description"]').content=r;const d=e(g(o?s+" / "+o:s));document.querySelector("header [data-rfq]").href=d;const p=t=>`<a class="text-link" download href="${e(t.file)}">${e(t.title)} (PDF) ↓</a>`,h=l.filter(t=>t.kind==="certificate");m.innerHTML=`
    <div class="crumbs"><a href="index.html">Home</a> / <a href="solutions.html">Fire Safety</a> / <a href="products.html?category=${a}">${e(c)}</a></div>
    <section class="detail ${i?"":"text-only"}">
      ${i?`<div class="photo"><img src="${i}" alt="${e(s)}"></div>`:""}
      <div><p class="kicker">${e(c)}</p><h1>${e(s)}</h1>
        <p class="model">${o?"Model &nbsp; "+e(o):"Contact us for model selection"}</p>
        <p class="use">${e(r)}</p><h3>Applications</h3><p>${e(u)}</p>
        <div class="actions"><a class="btn" href="${d}">Send an RFQ <i class="arrow diagonal"></i></a>
          ${l.filter(t=>t.kind!=="certificate").map(p).join("")}</div>
      </div>
    </section>
    ${n.length?`<section class="specs split">
      <div><p class="kicker">Technical data</p><h2>Specifications</h2>
      <p>Confirm the configuration and project requirements with SENPRO before ordering.</p></div>
      <table><tbody>${n.map(([t,$])=>`<tr><th scope="row">${e(t)}</th><td>${e($)}</td></tr>`).join("")}</tbody></table>
    </section>`:""}
    ${h.length?`<section class="specs"><h2>Model certificates</h2>${h.map(p).join("")}</section>`:""}
    <a class="text-link back" href="products.html?category=${a}">View more products <i class="arrow"></i></a>`}
