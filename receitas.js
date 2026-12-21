// Receitas Bimby (Cookidoo) — título, doses e ingredientes para a lista de compras.
// A preparação está na Cookidoo (link "Abrir na Cookidoo").
// Ingrediente: [quantidade, unidade, nome, secção]   unidades: g · un · dente · qb
// Secções: P peixaria · T talho · L frutas e legumes · D laticínios e ovos · C congelados · M mercearia · X despensa (confirmar em casa)
// cat: peixe · aves · porco · vaca · legum      acomp: acompanhamento sugerido (entra na lista)
window.RECEITAS = [
  // ───── PEIXE ─────
  { id:'r908093', cat:'peixe', doses:4, t:'Salmão no forno com curgete espiralizada', ing:[
    [800,'g','curgete','L'],[1,'un','limão','L'],[4,'un','lombos de salmão s/ pele (150–200 g)','P'],[20,'g','salsa','L'],[4,'dente','alho','L'],[100,'g','tomate seco em óleo','M'],[0,'qb','pimenta-de-caiena','X'],[0,'qb','sal','X']] },
  { id:'r912319', cat:'peixe', doses:4, t:'Salmão com molho de legumes', acomp:[[600,'g','batata','L']], ing:[
    [800,'g','lombo de salmão','P'],[10,'g','salsa','L'],[450,'g','alho-francês','L'],[200,'g','curgete','L'],[150,'g','ervilhas','C'],[180,'g','queijo mascarpone','D'],[0,'qb','sal','X'],[0,'qb','pimenta','X']] },
  { id:'r127736', cat:'peixe', doses:4, t:'Salmão e feijão-verde em papelote', acomp:[[600,'g','batata-doce','L']], ing:[
    [50,'g','queijo parmesão','D'],[30,'g','manjericão','L'],[1,'un','limão','L'],[320,'g','feijão-verde','C'],[4,'un','lombos de salmão s/ pele (100 g)','P'],[300,'g','tomate-cereja','L'],[0,'qb','azeite','X'],[0,'qb','sal','X']] },
  { id:'r54037', cat:'peixe', doses:4, t:'Cuscuz de salmão e pepino', ing:[
    [400,'g','postas de salmão','P'],[200,'g','cuscuz','M'],[2,'un','lima','L'],[10,'g','hortelã','L'],[200,'g','pepino','L'],[0,'qb','mostarda','X'],[0,'qb','azeite','X'],[0,'qb','sal','X']] },
  { id:'r445947', cat:'peixe', doses:6, t:'Salmão no forno com funcho e alho-francês', acomp:[[600,'g','batata','L']], ing:[
    [350,'g','alho-francês','L'],[300,'g','funcho (bolbo)','L'],[6,'un','lombos de salmão (100 g)','P'],[0,'qb','aneto','L'],[1,'un','limão','L'],[0,'qb','azeite','X'],[0,'qb','sal','X']] },
  { id:'r54617', cat:'peixe', doses:6, t:'Pescada com batatas ao vapor', ing:[
    [800,'g','batata','L'],[6,'un','postas de pescada (120–200 g)','P'],[150,'g','cebola','L'],[1,'dente','alho','L'],[100,'g','cenoura','L'],[50,'g','vinho branco','M'],[400,'g','tomate em pedaços (lata)','M'],[0,'qb','azeite','X'],[0,'qb','sal','X']] },
  { id:'r145597', cat:'peixe', doses:4, t:'Caril de peixe e camarão', acomp:[[250,'g','arroz basmati','M']], ing:[
    [150,'g','tomate','L'],[10,'g','coentros','L'],[100,'g','cebola','L'],[1,'dente','alho','L'],[20,'g','pasta de caril amarela','M'],[200,'g','tomate em pedaços (lata)','M'],[150,'g','pimento vermelho','L'],[200,'g','leite de coco','M'],[400,'g','filetes de pescada','P'],[200,'g','miolo de camarão','C'],[1,'un','lima','L'],[0,'qb','vinagre balsâmico','X'],[0,'qb','cominhos em pó','X'],[0,'qb','azeite','X']] },
  { id:'r138293', cat:'peixe', doses:6, t:'Caril de peixe', acomp:[[250,'g','arroz basmati','M']], ing:[
    [100,'g','cebola','L'],[2,'dente','alho','L'],[150,'g','tomate em pedaços (lata)','M'],[400,'g','leite de coco','M'],[800,'g','filetes de pescada','P'],[1,'un','lima','L'],[0,'qb','caril em pó picante','X'],[0,'qb','óleo','X']] },
  { id:'r712443', cat:'peixe', doses:4, t:'Bacalhau fresco com arroz, espinafres e molho de limão', ing:[
    [250,'g','arroz basmati','M'],[200,'g','espinafres frescos','L'],[600,'g','filetes de bacalhau fresco s/ pele','P'],[1,'un','limão','L'],[150,'g','natas','D'],[0,'qb','amido de milho','X'],[0,'qb','pimenta branca','X']] },
  { id:'r55857', cat:'peixe', doses:6, t:'Arroz de bacalhau com espinafres e feijão', ing:[
    [150,'g','cebola','L'],[1,'dente','alho','L'],[100,'g','tomate','L'],[50,'g','pimento vermelho','L'],[250,'g','arroz agulha','M'],[3,'un','postas de bacalhau demolhado','P'],[400,'g','espinafres','C'],[500,'g','feijão-encarnado cozido','M'],[0,'qb','caldo de peixe','X'],[0,'qb','azeite','X']] },
  { id:'r927953', cat:'peixe', doses:4, t:'Sopa de bacalhau com espinafres', ing:[
    [70,'g','cebola','L'],[2,'dente','alho','L'],[1000,'g','caldo de peixe líquido','M'],[500,'g','batata','L'],[150,'g','espinafres frescos','L'],[500,'g','bacalhau fresco s/ pele','P'],[0,'qb','paprika fumada','X'],[0,'qb','azeite','X']] },
  { id:'r20715', cat:'peixe', doses:6, t:'Salada de grão e bacalhau', ing:[
    [3,'un','postas de bacalhau demolhado','P'],[3,'un','ovos','D'],[30,'g','coentros','L'],[4,'dente','alho','L'],[520,'g','grão-de-bico cozido','M'],[0,'qb','vinagre','X'],[0,'qb','azeite','X']] },
  { id:'r828469', cat:'peixe', doses:4, t:'Dourada com amêijoas e camarão', ing:[
    [400,'g','amêijoas','P'],[200,'g','cebola roxa','L'],[250,'g','pimento vermelho','L'],[500,'g','batata','L'],[1,'un','dourada limpa (≈1,2 kg)','P'],[500,'g','camarão c/ casca','P'],[30,'g','salsa','L'],[50,'g','vinho branco','M'],[2,'dente','alho','L'],[100,'g','tomate','L'],[0,'qb','azeite','X']] },
  { id:'r761305', cat:'peixe', doses:2, t:'Bacalhau com arroz, pimentos e tomate', ing:[
    [5,'g','salsa','L'],[1,'dente','alho','L'],[1,'un','limão','L'],[2,'un','filetes de bacalhau fresco s/ pele','P'],[100,'g','arroz','M'],[100,'g','pimento amarelo','L'],[100,'g','pimento vermelho','L'],[200,'g','tomate-cereja','L'],[30,'g','cebolo','L'],[0,'qb','orégãos','X'],[0,'qb','tomilho seco','X'],[0,'qb','azeite','X']] },
  { id:'r152507', cat:'peixe', doses:8, t:'Bacalhau de forno com grão e espinafres', ing:[
    [80,'g','broa de milho','M'],[15,'g','salsa','L'],[150,'g','cebola','L'],[2,'dente','alho','L'],[450,'g','cenoura','L'],[400,'g','grão-de-bico cozido','M'],[400,'g','bacalhau demolhado e desfiado','P'],[400,'g','espinafres','C'],[1000,'g','leite','D'],[100,'g','farinha','M'],[30,'g','manteiga','D'],[0,'qb','noz-moscada','X'],[0,'qb','azeite','X']] },
  { id:'r20778', cat:'peixe', doses:2, t:'Lombos de bacalhau com molho verde', acomp:[[500,'g','batata','L']], ing:[
    [2,'un','lombos de bacalhau demolhado (300 g)','P'],[20,'g','salsa','L'],[150,'g','cebola','L'],[1,'dente','alho','L'],[40,'g','vinho branco','M'],[0,'qb','caldo de peixe','X'],[0,'qb','amido de milho','X'],[0,'qb','azeite','X']] },

  // ───── AVES ─────
  { id:'r96613', cat:'aves', doses:4, t:'Caril de frango à moçambicana', acomp:[[250,'g','arroz basmati','M']], ing:[
    [150,'g','cebola','L'],[2,'dente','alho','L'],[20,'g','gengibre','L'],[200,'g','tomate em pedaços (lata)','M'],[1200,'g','frango em pedaços','T'],[100,'g','creme de coco','M'],[150,'g','leite de coco','M'],[0,'qb','coentros','L'],[0,'qb','piripíri','X'],[0,'qb','óleo','X']] },
  { id:'r55848', cat:'aves', doses:4, t:'Frango de fricassé', acomp:[[250,'g','arroz agulha','M']], ing:[
    [20,'g','salsa','L'],[250,'g','cebola','L'],[3,'dente','alho','L'],[1000,'g','frango c/ osso em pedaços','T'],[2,'un','ovos','D'],[1,'un','limão','L'],[0,'qb','azeite','X']] },
  { id:'r53333', cat:'aves', doses:6, t:'Jardineira de frango', ing:[
    [150,'g','cebola','L'],[2,'dente','alho','L'],[380,'g','cenoura','L'],[20,'g','salsa','L'],[100,'g','tomate','L'],[100,'g','chouriço de carne','T'],[900,'g','coxas de frango','T'],[100,'g','vinho branco','M'],[500,'g','batata','L'],[300,'g','ervilhas','C'],[0,'qb','caldo de legumes','X'],[0,'qb','azeite','X']] },
  { id:'r152457', cat:'aves', doses:4, t:'Frango agridoce com arroz', ing:[
    [2,'dente','alho','L'],[200,'g','cebola','L'],[225,'g','cenoura','L'],[180,'g','pimento vermelho','L'],[40,'g','ketchup','M'],[700,'g','pernas de frango s/ pele','T'],[250,'g','arroz agulha','M'],[50,'g','cebolo','L'],[0,'qb','açúcar mascavado','X'],[0,'qb','amido de milho','X'],[0,'qb','vinagre de vinho branco','X'],[0,'qb','molho de soja','X'],[0,'qb','óleo de girassol','X']] },
  { id:'r459673', cat:'aves', doses:4, t:'Frango com molho de gengibre', acomp:[[250,'g','arroz agulha','M']], ing:[
    [300,'g','cebola','L'],[300,'g','pimento vermelho','L'],[80,'g','pasta de alho e gengibre','M'],[1,'un','frango do campo (≈1,5 kg)','T'],[0,'qb','azeite','X'],[0,'qb','sal','X']] },
  { id:'r51336', cat:'aves', doses:6, t:'Frango na púcara', acomp:[[600,'g','batata','L']], ing:[
    [2,'dente','alho','L'],[30,'g','manteiga','D'],[1200,'g','frango em pedaços','T'],[6,'un','chalotas','L'],[100,'g','bacon','T'],[600,'g','tomate em pedaços (lata)','M'],[100,'g','vinho branco','M'],[0,'qb','vinho do Porto','X'],[0,'qb','aguardente','X'],[0,'qb','mostarda','X'],[0,'qb','malagueta seca','X']] },
  { id:'r748914', cat:'aves', doses:4, t:'Peru e legumes em frasco com arroz', ing:[
    [1,'dente','alho','L'],[5,'g','gengibre','L'],[400,'g','peito de peru','T'],[40,'g','alho-francês','L'],[80,'g','cenoura','L'],[40,'g','feijão-verde','C'],[200,'g','arroz agulha','M'],[0,'qb','farinha','X'],[0,'qb','molho de soja','X'],[0,'qb','azeite','X']] },
  { id:'r314985', cat:'aves', doses:6, t:'Arroz de peru com legumes', ing:[
    [500,'g','peito de peru','T'],[10,'g','gengibre','L'],[2,'dente','alho','L'],[300,'g','arroz integral','M'],[200,'g','cenoura baby','L'],[150,'g','brócolos','L'],[150,'g','couve kale','L'],[0,'qb','molho de soja','X'],[0,'qb','açúcar mascavado','X'],[0,'qb','amido de milho','X'],[0,'qb','azeite','X']] },

  // ───── PORCO ─────
  { id:'r58017', cat:'porco', doses:6, t:'Arroz selvagem com lombinho de porco e ameixa', ing:[
    [10,'un','ameixas s/ caroço','M'],[2,'un','lombinhos de porco (400 g)','T'],[1,'un','maçã Granny Smith','L'],[250,'g','arroz selvagem','M'],[1,'un','mistura de alfaces (saco)','L'],[4,'un','rabanetes','L'],[0,'qb','vinagre balsâmico','X'],[0,'qb','azeite','X']] },
  { id:'r55840', cat:'porco', doses:6, t:'Lombo de porco com molho agridoce', nota:'Marinar de véspera (13 h no total).', acomp:[[600,'g','batata','L']], ing:[
    [2,'dente','alho','L'],[250,'g','vinho branco','M'],[1000,'g','lombo de porco','T'],[650,'g','cebola','L'],[50,'g','mel','M'],[0,'qb','louro','X'],[0,'qb','mostarda','X'],[0,'qb','vinho do Porto','X'],[0,'qb','azeite','X']] },
  { id:'r34799', cat:'porco', doses:10, t:'Lombinhos de porco', acomp:[[250,'g','arroz agulha','M']], ing:[
    [4,'dente','alho','L'],[150,'g','alho-francês','L'],[150,'g','cenoura','L'],[100,'g','vinho branco','M'],[4,'un','lombinhos de porco (400 g)','T'],[0,'qb','colorau','X'],[0,'qb','azeite','X']] },

  // ───── VACA (pouca) ─────
  { id:'r133231', cat:'vaca', doses:5, t:'Almôndegas com lentilhas', nota:'Lentilhas de molho umas horas antes.', acomp:[[300,'g','esparguete','M']], ing:[
    [130,'g','lentilhas','M'],[10,'g','salsa','L'],[50,'g','chouriço','T'],[500,'g','carne de vaca picada','T'],[1,'un','ovos','D'],[10,'g','cebolinho','L'],[3,'dente','alho','L'],[60,'g','couve portuguesa','L'],[400,'g','tomate em pedaços (lata)','M'],[0,'qb','piripíri','X'],[0,'qb','açúcar amarelo','X'],[0,'qb','azeite','X']] },

  // ───── LEGUMINOSAS / VEGETARIANO ─────
  { id:'r916576', cat:'legum', doses:6, t:'Bolonhesa de lentilhas', nota:'Lentilhas de molho antes.', ing:[
    [300,'g','lentilhas verdes','M'],[350,'g','esparguete','M'],[2,'dente','alho','L'],[100,'g','cebola','L'],[200,'g','curgete','L'],[400,'g','tomate em pedaços (lata)','M'],[150,'g','cogumelos laminados','L'],[150,'g','pimento vermelho','L'],[0,'qb','orégãos','X'],[0,'qb','azeite','X']] },
  { id:'r55856', cat:'legum', doses:6, t:'Lentilhas estufadas com cebola e tomate', acomp:[[250,'g','arroz agulha','M'],[2,'un','ovos','D']], ing:[
    [150,'g','lentilhas verdes','M'],[150,'g','cebola','L'],[1,'dente','alho','L'],[150,'g','cebola roxa','L'],[400,'g','tomate em pedaços (lata)','M'],[1,'un','limão','L'],[0,'qb','ervas aromáticas secas','X'],[0,'qb','azeite','X']] },
  { id:'r214882', cat:'legum', doses:8, t:'Chili vegetariano de lentilhas e milho', acomp:[[250,'g','arroz agulha','M']], ing:[
    [150,'g','lentilhas','M'],[150,'g','cebola','L'],[120,'g','pimento vermelho','L'],[4,'dente','alho','L'],[400,'g','tomate em pedaços (lata)','M'],[50,'g','concentrado de tomate','M'],[300,'g','feijão-encarnado cozido','M'],[300,'g','feijão-preto cozido','M'],[200,'g','milho cozido','M'],[0,'qb','malagueta','X'],[0,'qb','cominhos','X'],[0,'qb','paprika','X'],[0,'qb','azeite','X']] },
  { id:'r73140', cat:'legum', doses:8, t:'Salada de três leguminosas com espinafres', ing:[
    [150,'g','lentilhas verdes','M'],[100,'g','cebola','L'],[1,'dente','alho','L'],[200,'g','tomate','L'],[60,'g','azeitonas pretas s/ caroço','M'],[1,'un','lima','L'],[300,'g','feijão-frade cozido','M'],[300,'g','grão-de-bico cozido','M'],[200,'g','espinafres baby','L'],[0,'qb','mostarda Dijon','X'],[0,'qb','cominhos','X'],[0,'qb','paprika','X'],[0,'qb','azeite','X']] },
  { id:'r41024', cat:'legum', doses:6, t:'Fettucine de limão e lentilhas', ing:[
    [150,'g','lentilhas vermelhas','M'],[300,'g','fettuccine','M'],[150,'g','cebola','L'],[3,'dente','alho','L'],[120,'g','iogurte grego natural','D'],[1,'un','limão','L'],[0,'qb','coentros','L'],[0,'qb','azeite','X']] },
  { id:'r698191', cat:'legum', doses:4, t:'Caril de legumes', acomp:[[250,'g','arroz basmati','M']], ing:[
    [200,'g','cenoura','L'],[150,'g','ervilhas de quebrar','L'],[120,'g','ervilhas','C'],[200,'g','pimento vermelho','L'],[80,'g','cebola','L'],[3,'dente','alho','L'],[300,'g','alho-francês','L'],[0,'qb','caril em pó','X'],[0,'qb','molho de soja','X'],[0,'qb','azeite','X']] }
];

window.CATS = {
  peixe: { nome:'Peixe', icone:'🐟', cor:'#2f6f9f' },
  aves:  { nome:'Frango / peru', icone:'🍗', cor:'#c27b1e' },
  porco: { nome:'Porco', icone:'🐖', cor:'#b5566b' },
  vaca:  { nome:'Vaca', icone:'🥩', cor:'#8e3b2f' },
  legum: { nome:'Leguminosas', icone:'🌱', cor:'#4f8a3c' }
};
window.SECCOES = { P:'🐟 Peixaria', T:'🥩 Talho', L:'🥬 Frutas e legumes', D:'🥛 Laticínios e ovos', C:'❄️ Congelados', M:'🛒 Mercearia', X:'🏠 Despensa — confirmar se há em casa' };
