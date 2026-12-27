const el = id => document.getElementById(id);
const dialog = document.querySelector('[data-purchase]');
const form = el('purchase-form');
const warn = document.querySelector('[data-alert]');
const show = text => { el('result').textContent = text; };
const finish = text => {
  show(text);
  form.hidden = true;
  el('done').hidden = false;
  el('done').focus();
};

export async function start(products, update, isManual) {
  const catalog = new Map(products.map(p => [p.id, p.name]));
  const config = await fetch('firebase-config.json', {cache:'no-store'})
    .then(response => response.ok ? response.json() : {})
    .catch(() => ({}));
  let selected, ready = false, taken = new Set();
  const offline = 'Sem conexão com a lista. Tente novamente antes de comprar.';
  const dialogClose = () => dialog.close();
  el('cancel').onclick = el('done').onclick = dialogClose;

  const instructions = form.querySelector('p');
  const originalInstructions = instructions.textContent;
  const confirm = el('confirm');
  const originalLabel = confirm.textContent;
  let confirmOnline;

  document.addEventListener('click', event => {
    const button = event.target.closest('.gift-purchased');
    if (!button) return;
    if (el('confirm').disabled) {
      dialog.showModal();
      return;
    }
    selected = button.dataset.product;
    el('product').textContent = catalog.get(selected);
    // Mantenha o modo escolhido até fechar, mesmo se a conexão voltar.
    instructions.textContent = ready ? originalInstructions : 'Envie o aviso pelo WhatsApp para os noivos retirarem o presente da lista. A atualização é manual.';
    confirm.textContent = ready ? originalLabel : 'Avisar pelo WhatsApp';
    form.onsubmit = ready ? confirmOnline : notifyByWhatsapp;
    form.reset();
    form.hidden = false;
    el('done').hidden = true;
    show('');
    dialog.showModal();
    if (isManual(catalog.get(selected)) || taken.has(selected)) finish('Este presente já foi confirmado.');
    else form.elements.guest.focus();
  });

  function notifyByWhatsapp(event) {
    event.preventDefault();
    const name = form.elements.guest.value.trim();
    if (!name) return show('Informe seu nome.');
    const product = catalog.get(selected);
    if (isManual(product) || taken.has(selected)) return finish('Este presente já foi confirmado.');
    const message = `Olá, Hellen e Jean! Sou ${name}. Já comprei o presente: ${product}. Podem atualizar a lista?`;
    window.open('https://wa.me/5516981492681?text=' + encodeURIComponent(message), '_blank', 'noopener,noreferrer');
    finish('Conclua o envio da mensagem no WhatsApp para avisar os noivos.');
  }
  if (!config.projectId) return;
  warn.textContent = 'Atualizando a lista…';
  const sdk = 'https://www.gstatic.com/firebasejs/11.10.0/firebase-';
  const [{ initializeApp }, store] = await Promise.all([import(sdk+'app.js'), import(sdk+'firestore.js')]);
  const app = initializeApp(config);
  const api = store;
  const db = api.getFirestore(app);
  const ref = (collection, id) => api.doc(db, collection, id);
  api.onSnapshot(api.collection(db, 'escolhidos'), {includeMetadataChanges:true}, snap => {
    if (snap.metadata.hasPendingWrites) return;
    ready = !snap.metadata.fromCache;
    warn.textContent = ready ? '' : offline;
    if (!ready) return;
    taken = new Set(snap.docs.map(d => d.id));
    update(taken);
    if (dialog.open && !form.hidden && !el('confirm').disabled && taken.has(selected)) {
      finish('Este presente já foi confirmado.');
    }
  }, () => { ready = false; warn.textContent = offline; });

  confirmOnline = async event => {
    event.preventDefault();
    const name = form.elements.guest.value.trim();
    if (!name) return show('Informe seu nome.');
    if (isManual(catalog.get(selected)) || taken.has(selected)) return finish('Este presente já foi confirmado.');
    if (!ready || !navigator.onLine) return show(offline);
    if (el('confirm').disabled) return;
    const id = selected;
    el('confirm').disabled = true;
    const slow = setTimeout(() => {
      if (dialog.open && selected === id) show('Aguardando a conexão. Você pode fechar esta janela e conferir a lista mais tarde.');
    }, 10000);
    show('Confirmando…');
    const batch = api.writeBatch(db);
    batch.set(ref('escolhidos', id), {time:api.serverTimestamp()});
    batch.set(ref('compras', id), {name, time:api.serverTimestamp()});
    try {
      await batch.commit();
      if (dialog.open && selected === id) finish('Muito obrigado! O presente saiu da lista.');
    } catch {
      if (dialog.open && selected === id) {
        if (taken.has(id)) finish('Este presente já foi confirmado.');
        else show('Não foi possível confirmar. Atualize a lista e tente novamente.');
      }
    } finally {
      clearTimeout(slow);
      el('confirm').disabled = false;
    }
  };

  const panel = el('admin'), login = el('login'), report = el('report'), records = el('records');
  let session, stop, generation = 0;
  el('admin-open').hidden = false;
  el('admin-open').onclick = () => panel.showModal();
  el('exit').onclick = () => panel.close();
  panel.onclose = () => {
    generation++;
    stop?.();
    session?.signOut();
    records.replaceChildren();
    report.textContent = '';
    login.reset();
    login.hidden = false;
    el('exit').textContent = 'Fechar';
  };
  login.onsubmit = async event => {
    event.preventDefault();
    const current = ++generation;
    const submit = login.querySelector('button');
    submit.disabled = true;
    report.textContent = 'Verificando acesso…';
    const denied = () => {
      if (generation !== current) return;
      records.replaceChildren();
      report.textContent = 'Acesso indisponível. Confira a conta e a conexão.';
      login.hidden = false;
      session?.signOut();
    };
    try {
      const auth = await import(sdk+'auth.js');
      session ??= auth.initializeAuth(app, {persistence:auth.inMemoryPersistence});
      if (generation !== current) return;
      await auth.signInWithEmailAndPassword(session, login.elements.email.value.trim(), login.elements.password.value);
      login.reset();
      if (generation !== current) return session.signOut();
      stop = api.onSnapshot(api.collection(db, 'compras'), {includeMetadataChanges:true}, snap => {
        if (generation !== current || snap.metadata.hasPendingWrites || snap.metadata.fromCache) return;
        login.hidden = true;
        el('exit').textContent = 'Sair';
        report.textContent = snap.size + ' de ' + products.length + ' confirmados pelo site · ' +
          products.filter(p => !snap.docs.some(d => d.id === p.id) &&
            !isManual(p.name)).length + ' disponíveis';
        records.replaceChildren();
        for (const record of snap.docs.sort((a,b) => b.data().time.toMillis()-a.data().time.toMillis())) {
          const {name,time} = record.data();
          const row = document.createElement('article'), title = document.createElement('strong');
          const details = document.createElement('p'), undo = document.createElement('button');
          title.textContent = catalog.get(record.id);
          details.textContent = name + ' · ' + time.toDate().toLocaleString('pt-BR',{timeZone:'America/Sao_Paulo'});
          undo.textContent = 'Desfazer';
          undo.className = 'gift-buy-link';
          const actions = document.createElement('div');
          actions.className = 'purchase-actions';
          const cancel = document.createElement('button');
          cancel.className = 'gift-buy-link';
          cancel.textContent = 'Cancelar';
          const restore = document.createElement('button');
          restore.className = 'gift-pix-button';
          restore.textContent = 'Devolver à lista';
          const status = document.createElement('p');
          status.setAttribute('role', 'status');
          undo.onclick = () => {
            status.textContent = 'Desfazer esta confirmação de compra?';
            actions.replaceChildren(cancel, restore);
            cancel.focus();
          };
          cancel.onclick = () => {
            status.textContent = '';
            actions.replaceChildren(undo);
            undo.focus();
          };
          restore.onclick = async () => {
            restore.disabled = cancel.disabled = true;
            status.textContent = 'Desfazendo…';
            try {
              await api.runTransaction(db, async tx => {
                const latest = await tx.get(record.ref);
                if (!latest.exists() || !latest.data().time.isEqual(time)) throw Error();
                tx.delete(record.ref);
                tx.delete(ref('escolhidos',record.id));
              });
              status.textContent = 'Confirmação desfeita.';
            } catch (error) {
              status.textContent = error.code === 'permission-denied'
                ? 'Acesso negado. Confira a conta e as regras do Firestore.'
                : 'Não foi possível desfazer. Confira a conexão e tente novamente.';
              restore.disabled = cancel.disabled = false;
            }
          };
          actions.append(undo);
          row.append(title, details, status, actions);
          records.append(row);
        }
      }, denied);
    } catch { denied(); }
    finally { submit.disabled = false; }
  };
}
