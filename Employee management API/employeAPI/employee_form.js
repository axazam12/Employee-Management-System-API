const token = localStorage.getItem('access'); // JWT

let currentTemplate = null;

async function loadTemplate(id){
    if(!id){ document.getElementById('dynamic-form-area').innerHTML=''; return; }
    const resp = await axios.get('/api/templates/' + id + '/',{
        headers: { 'Authorization': 'Bearer ' + token }
    });
    currentTemplate = resp.data;
    renderForm(resp.data.fields);
}

function renderForm(fields){
    const area = document.getElementById('dynamic-form-area');
    area.innerHTML = '';
    fields.forEach(f=>{
        const div = document.createElement('div');
        div.className = 'card';
        const input = document.createElement('input');
        input.name = f.key;
        input.placeholder = f.label;
        input.type = f.type;
        div.appendChild(document.createTextNode(f.label));
        div.appendChild(document.createElement('br'));
        div.appendChild(input);
        area.appendChild(div);
    });
}

document.getElementById('template-select').addEventListener('change', (e)=>{
    loadTemplate(e.target.value);
});

document.getElementById('save-employee').addEventListener('click', async ()=>{
    if(!currentTemplate) return alert('Select template');
    const data = {};
    currentTemplate.fields.forEach(f=>{
        const el = document.querySelector(`[name='${f.key}']`);
        if(el) data[f.key] = el.value;
    });

    try{
        const resp = await axios.post('/api/employees/', {template: currentTemplate.id, data},{
            headers: { 'Authorization': 'Bearer ' + token, 'Content-Type': 'application/json' }
        });
        alert('Employee created with id ' + resp.data.id);
        window.location.href = '/employee/list/';
    }catch(err){ console.error(err); alert('Failed to save employee'); }
});
