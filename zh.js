/* Chinese text -> the sound signs of the Chinese voice (one sign for the initial, one for the final, one for the tone). Needs pinyinPro. */
(function (g) {
  const MAP = {b:'ㄅ',p:'ㄆ',m:'ㄇ',f:'ㄈ',d:'ㄉ',t:'ㄊ',n:'ㄋ',l:'ㄌ',g:'ㄍ',k:'ㄎ',h:'ㄏ',j:'ㄐ',q:'ㄑ',x:'ㄒ',zh:'ㄓ',ch:'ㄔ',sh:'ㄕ',r:'ㄖ',z:'ㄗ',c:'ㄘ',s:'ㄙ',a:'ㄚ',o:'ㄛ',e:'ㄜ',ie:'ㄝ',ai:'ㄞ',ei:'ㄟ',ao:'ㄠ',ou:'ㄡ',an:'ㄢ',en:'ㄣ',ang:'ㄤ',eng:'ㄥ',er:'ㄦ',i:'ㄧ',u:'ㄨ',v:'ㄩ',ii:'ㄭ',iii:'十',ve:'月',ia:'压',ian:'言',iang:'阳',iao:'要',in:'阴',ing:'应',iong:'用',iou:'又',ong:'中',ua:'穵',uai:'外',uan:'万',uang:'王',uei:'为',uen:'文',ueng:'瓮',uo:'我',van:'元',vn:'云'};
  const Y = {ya:'ia',yan:'ian',yang:'iang',yao:'iao',ye:'ie',yi:'i',yin:'in',ying:'ing',yo:'o',yong:'iong',you:'iou',yu:'v',yuan:'van',yue:'ve',yun:'vn',wa:'ua',wai:'uai',wan:'uan',wang:'uang',wei:'uei',wen:'uen',weng:'ueng',wo:'uo',wu:'u'};
  const NAME = {b:'bo',p:'po',m:'mo',f:'fo',d:'de',t:'te',n:'ne',l:'le',g:'ge',k:'ke',h:'he',j:'ji',q:'qi',x:'xi',zh:'zhi',ch:'chi',sh:'shi',r:'ri',z:'zi',c:'ci',s:'si'};
  const syl = (p, t) => {      // 'zhuang', 1
    p = p.replace(/ü/g, 'v'); if (p === 'n' || p === 'ng' || p === 'm') p = 'en';
    if (Y[p]) return MAP[Y[p]] + t;
    const m = p.match(/^(zh|ch|sh|[bpmfdtnlgkhjqxrzcs])?(.+)$/); if (!m) return '';
    let [, i = '', f] = m;
    if (/^[jqx]$/.test(i) && f[0] === 'u') f = 'v' + f.slice(1);
    f = { iu: 'iou', ui: 'uei', un: 'uen', ue: 've' }[f] || f;
    if (f === 'i') f = /^[zcs]$/.test(i) ? 'ii' : /^(zh|ch|sh|r)$/.test(i) ? 'iii' : 'i';
    return MAP[f] ? (MAP[i] || '') + MAP[f] + t : '';
  };
  const D = '零一二三四五六七八九';
  const int = n => { n = n.replace(/^0+(?=\d)/, ''); if (n.length > 8) return [...n].map(c => D[c]).join(''); if (n === '0') return '零';
    const four = s => { let o = '', z = false; [...s].forEach((c, i) => { const u = ['', '十', '百', '千'][s.length - 1 - i]; if (c === '0') { z = !!o; } else { o += (z ? '零' : '') + D[c] + u; z = false; } }); return o; };
    const hi = n.length > 4 ? n.slice(0, -4) : '', lo = n.slice(-4), l = four(lo.replace(/^0+/, '')); const r = hi ? four(hi) + '万' + (l ? (lo[0] === '0' ? '零' : '') + l : '') : l; return r.replace(/^一十/, '十'); };
  const num = s => s.replace(/(\d),(?=\d{3}(?!\d))/g, '$1').replace(/([\u4e00-\u9fff]) +(?=\d)/g, '$1').replace(/(\d) +(?=[\u4e00-\u9fff])/g, '$1').replace(/(\d+)\s*[\/／]\s*(\d+)/g, (m, a, b) => int(b) + '分之' + int(a)).replace(/(\d+)(?:\.(\d+))?\s*%/g, (m, a, b) => '百分之' + int(a) + (b ? '点' + [...b].map(c => D[c]).join('') : ''))
    .replace(/(\d+)\.(\d+)/g, (m, a, b) => int(a) + '点' + [...b].map(c => D[c]).join('')).replace(/\d{4}(?=年)/g, m => [...m].map(c => D[c]).join('')).replace(/\d+/g, int)
    .replace(/\s*[×✕]\s*/g, '乘').replace(/\s*÷\s*/g, '除以').replace(/\s*=\s*/g, '等于').replace(/\s*\+\s*/g, '加');
  const TONE = 'āáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ', BASE = 'aaaaeeeeiiiioooouuuuvvvv';
  const latin = w => {      // pinyin written in the text ("zh", "mā", "nǐ hǎo") is read as pinyin; other Latin words are left out
    let t = 0; const p = [...w.toLowerCase()].map(c => { const k = TONE.indexOf(c); if (k < 0) return c; t = k % 4 + 1; return BASE[k]; }).join('');
    return syl(NAME[p] || p, t || 1);
  };
  const P = { '，': ', ', '、': ', ', ',': ', ', '。': '. ', '．': '. ', '.': '. ', '！': '! ', '!': '! ', '？': '? ', '?': '? ', '：': ': ', ':': ': ', '；': '; ', ';': '; ', '…': '…', '—': '—', '（': ' (', '(': ' (', '）': ') ', ')': ') ', '“': ' “', '”': '” ', '「': ' “', '」': '” ', '《': ' “', '》': '” ', '【': ' “', '】': '” ' };
  const NOER = /(女|幼|孤|婴|男|少|花|虫|马|鸟|猪|猫|狗|孙|侄|胎|健)儿$/;
  g.zhSigns = text => {
    const out = []; let last = '';
    for (const part of num(text).match(/[\u4e00-\u9fff]+|[A-Za-zāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜü]+|[^]/g) || []) {
      if (/[\u4e00-\u9fff]/.test(part[0])) {
        const words = pinyinPro.segment(part, { segmentit: 2, toneSandhi: false }).map(x => x.origin);
        const py = pinyinPro.pinyin(part, { type: 'array', toneType: 'num', segmentit: 2, toneSandhi: false, v: true }).map(x => [x.replace(/\d/, ''), +(x.match(/\d/) || [0])[0] || 5]);
        const cs = [...part], ws = []; let i = 0; words.forEach((w, q) => { const n = [...w].length; if (w === '儿' && q && !NOER.test(words[q - 1] + w)) ws[ws.length - 1][1]++; else ws.push([i, n]); i += n; });
        g.zhFix && g.zhFix(cs, py, ws);
        out.push(ws.map(([a, n]) => { let s = ''; const er = n > 1 && cs[a + n - 1] === '儿' && !NOER.test(cs.slice(a, a + n).join(''));
          for (let k = a; k < a + n; k++) { if (er && k === a + n - 1) break; let x = syl(py[k][0], py[k][1]); if (er && k === a + n - 2) x = x.slice(0, -1) + 'R' + x.slice(-1); s += x; } return s; }).join('/'));
      } else if (/[A-Za-zāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜü]/.test(part[0])) { const x = latin(part); if (x) out.push((/[1-5]$/.test(out[out.length - 1] || '') ? '/' : '') + x); }
      else if (P[part]) out.push(P[part]);
      else if (/\s/.test(part)) out.push(' ');
    }
    return out.join('').replace(/ +/g, ' ').replace(/ ([,.!?:;”)])/g, '$1').trim();
  };
  const LIGHT = new Set('意思 东西 时候 故事 本事 朋友 告诉 粮食 困难 葡萄 星星 厉害 先生 多少 眼睛 事情 月饼 舒服 客气 运气 觉得 学生 名字 明白 喜欢 漂亮 聪明 衣服 头发 耳朵 地方 关系 认识 休息 打算 消息 清楚 热闹 便宜 麻烦 妈妈 爸爸 哥哥 弟弟 姐姐 妹妹 爷爷 奶奶 叔叔 什么 怎么 这么 那么 太太 师傅 大夫 窗户 钥匙 力气 脾气 笑话 暖和 凉快 年纪 招呼 商量 收拾 打听 答应 石头 木头 前头 后头 里头 外头 上头 馒头 骨头 舌头 部分 行李 包袱 萝卜 黄瓜 豆腐 棉花 蘑菇 玻璃 月亮 云彩 咳嗽'.split(' '));
  /* tone changes: 一, 不, two third tones, common light tones */
  g.zhFix = (cs, py, ws) => {
    const word = k => ws.find(([a, n]) => k >= a && k < a + n);
    cs.forEach((c, k) => { const nx = py[k + 1], pv = cs[k - 1], w = word(k), t = cs.slice(w[0], w[0] + w[1]).join('');
      if (c === '不' && nx) { if (cs[k + 1] === pv && k) py[k][1] = 5; else if (nx[1] === 4) py[k][1] = 2; }
      if (c === '一' && nx && !/[一二三四五六七八九十零年月号]/.test(cs[k + 1]) && !/[第十百零初一二三四五六七八九]/.test(pv || '') && !/^(统一|唯一|之一|万一|星期一|周一)$/.test(t)) py[k][1] = k && pv === cs[k + 1] ? 5 : nx[1] === 4 || nx[1] === 5 ? 2 : 4;
      if (c === '个' && k && /[几有两半多各整每做是一二三四五六七八九十这那哪]/.test(pv)) py[k][1] = 5;
      if (k && k === w[0] + w[1] - 1 && w[1] > 1 && c === '们') py[k][1] = 5; });
    cs.forEach((c, k) => { const w = word(k), pv = cs[k - 1] || '', two = pv + c, nx = cs[k + 1] || '', end = k === w[0] + w[1] - 1;
      if (LIGHT.has(two)) py[k][1] = 5;
      if (c === '子' && k && end && w[1] > 1 && !/[孔老孟庄弟男女王孙父母才君太天公鱼瓜分原电]/.test(pv)) py[k][1] = 5;
      if (c === '里' && k && /[心夜家屋水海山林城嘴手眼梦园房箱盒袋]/.test(pv)) py[k][1] = 5;
      if (c === '得' && k && !/[到了知意分奖出以失体罪名]/.test(nx) && !/[获取值必难所心]/.test(pv)) py[k] = ['de', 5];
      if (c === '了' && nx === '事') py[k] = ['le', 5];
      if (c === '地' && w[1] === 1 && k && !/[从在外的本各当土陆天目场草空]/.test(pv) && !/[上下方洞面球点区铁图里板]/.test(nx)) py[k] = ['de', 5];
      if (c === '刹' && pv === '巴') py[k] = ['sha', 1];
      if (c === '不' && w[1] === 3 && k === w[0] + 1) py[k][1] = 5; });
    ws.forEach(([a, n]) => { for (let k = a; k < a + n - 1; k++) if (py[k][1] === 3 && py[k + 1][1] === 3 && !(n === 3 && k === a && py[a + 2][1] === 3)) py[k][1] = 2; });
    for (let i = 0; i < ws.length - 1; i++) { const [a, n] = ws[i], [b, m] = ws[i + 1]; if (n + m <= 3 && py[b - 1][1] === 3 && py[b][1] === 3) py[b - 1][1] = 2; }
  };
})(self);
