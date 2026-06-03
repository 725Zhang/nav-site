// === 导航栏高亮当前页 ===
(function(){
  let path=location.pathname.split('/').pop()||'index';
  path=path.replace('.html','');
  document.querySelectorAll('.nav-links a').forEach(a=>{
    const href=a.getAttribute('href').replace('.html','');
    if(href===path) a.style.color='#a78bfa';
  });
})();

// === 搜索 + 分类筛选 ===
function initContentPage(dataUrl, containerId){
  const container=document.getElementById(containerId);
  if(!container) return;

  fetch(dataUrl).then(r=>r.json()).then(data=>{
    const searchBox=document.getElementById('searchBox');
    const filterBtns=document.getElementById('filterBtns');
    let activeFilter='全部';

    // 提取所有分类
    const cats=['全部',...new Set(data.map(d=>d.category))];
    if(filterBtns){
      cats.forEach(c=>{
        const btn=document.createElement('button');
        btn.className='filter-btn'+(c==='全部'?' active':'');
        btn.textContent=c;
        btn.onclick=()=>{
          activeFilter=c;
          filterBtns.querySelectorAll('.filter-btn').forEach(b=>b.classList.remove('active'));
          btn.classList.add('active');
          render();
        };
        filterBtns.appendChild(btn);
      });
    }

    function render(){
      const q=(searchBox?.value||'').toLowerCase();
      const filtered=data.filter(d=>{
        const matchCat=activeFilter==='全部'||d.category===activeFilter;
        const matchSearch=!q||d.name?.toLowerCase().includes(q)||d.title?.toLowerCase().includes(q)||d.description?.toLowerCase().includes(q)||d.tags?.some(t=>t.toLowerCase().includes(q));
        return matchCat&&matchSearch;
      });
      if(filtered.length===0){
        container.innerHTML='<div class="no-result">😕 没有找到匹配的内容，试试其他关键词</div>';
        return;
      }
      container.innerHTML=filtered.map(d=>buildCard(d)).join('');
    }

    if(searchBox) searchBox.addEventListener('input',render);
    render();
  });
}

// === 卡片 HTML ===
function buildCard(d){
  // Prompt 卡片（标题+内容）
  if(d.title&&d.content){
    const tags=(d.tags||[]).map(t=>`<span class="tag">${t}</span>`).join('');
    const escaped=d.content.replace(/'/g,"\\'").replace(/\n/g,'\\n');
    return `
      <div class="card">
        <h3>${d.title}</h3>
        <p>${d.content.slice(0,80)}...</p>
        <div class="tags">${tags}</div>
        <div class="meta">
          <span>${d.category||''}</span>
          <button class="copy-btn" onclick="copyPrompt(this,'${escaped}')">📋 复制</button>
        </div>
      </div>`;
  }
  // 工具卡片（有价格字段）
  if(d.price){
    const tags=(d.tags||[]).map(t=>`<span class="tag">${t}</span>`).join('');
    return `
      <div class="card">
        <h3>${d.name}</h3>
        <p>${d.description}</p>
        <div class="tags">${tags}</div>
        <div class="meta">
          <span>${d.price}</span>
          <a href="${d.url}" target="_blank" class="btn-sm">去看看</a>
        </div>
      </div>`;
  }
  // 影视/动漫卡片（默认）
  return `
    <div class="card">
      <h3>${d.name}</h3>
      <p>${d.description||''}</p>
      <div class="tags"><span class="tag">${d.free||'免费'}</span></div>
      <div class="meta">
        <span>${d.note||d.category||''}</span>
        <a href="${d.url}" target="_blank" class="btn-sm">去看看</a>
      </div>
    </div>`;
}

// === 复制 Prompt ===
function copyPrompt(btn, text){
  navigator.clipboard.writeText(text).then(()=>{
    btn.textContent='✅ 已复制';
    btn.classList.add('copied');
    setTimeout(()=>{btn.textContent='📋 复制';btn.classList.remove('copied');},2000);
  });
}
