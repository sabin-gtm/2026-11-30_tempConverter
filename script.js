let c = document.getElementById('celsius');
let k = document.getElementById('kelvin');
let f = document.getElementById('fahrenheit');


c.addEventListener('keypress', (event)=>{
    if (event.key === 'Enter') {
        k.value = Number(c.value) + 273.15;
        f.value = (9/5)*Number(c.value) + 32;
    }
})

k.addEventListener('keypress', (event)=>{
    if (event.key === 'Enter') {
        c.value = Number(k.value) - 273.15;
        f.value = (9/5) * Number(c.value) + 32;
    }
})

f.addEventListener('keypress', (event)=>{
    if (event.key === 'Enter') {
        c.value = (5/9) * (Number(f.value) - 32);
        k.value = Number(c.value) + 273.15;                     
    }
})