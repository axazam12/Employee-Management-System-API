const token = localStorage.getItem('access'); // store JWT in localStorage after login

let fields = [];

function renderFields(){
    const container = document.getElementById('fields-list');
    container.innerHTML = '';
    fields.forEach((f, idx)=>{
        const el = document.createElement('div');
        el.draggable = true;
        el.dataset.index = idx;
        el.innerHTML = `<strong>${f.label}</strong> (${f.type}) <button data-idx="${idx}" class="del">Delete</button>`;
        el.addEventListener('dragstart', (ev)=> ev.dataTransfer.setData('text/plain', idx));
        el.addEventListener('dragover', (ev)=> ev.preventDefault());
        el.addEventListener('drop', (ev)=>{
            const from = parseInt(ev.dataTransfer.getData('text/plain'));
            const to = parseInt(ev.currentTarget.dataset.index);
            const item = fields.splice(from,1)[0];
            fields.splice(to,0,item);
            renderFields();
        });
        container.appendChild(el);
    });

    container.querySelectorAll('.del').forEach(btn=>{
        btn.addEventListener('click', ()=>{
            const i = parseInt(btn.dataset.idx);
            fields.splice(i,1);
            renderFields();
        });
    });
}

document.getElementById('add-field').addEventListener('click', ()=>{
    const label = document.getElementById('field-label').value.trim();
    const type = document.getElementById('field-type').value;
    if(!label) return alert('Enter label');
    const key = label.toLowerCase().replace(/\s+/g,'_') + '_' + Date.now();
    fields.push({label, type, key});
    renderFields();
    document.getElementById('field-label').value = '';
});

document.getElementById('save-template').addEventListener('click', async ()=>{
    const name = document.getElementById('template-name').value.trim();
    if(!name) return alert('Enter template name');

    try{
        const resp = await axios.post('/api/templates/', {name, fields},{
            headers: { 'Authorization': 'Bearer ' + token, 'Content-Type': 'application/json' }
        });
        alert('Saved template: ' + resp.data.name);
        window.location.reload();
    }catch(err){ console.error(err); alert('Failed to save'); }
});
