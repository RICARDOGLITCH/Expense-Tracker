
let expenses = JSON.parse(localStorage.getItem('expenses')||'[]');
let tasks = JSON.parse(localStorage.getItem('tasks')||'[]');
let goals = JSON.parse(localStorage.getItem('goals')||'[]');

function save(){
 localStorage.setItem('expenses',JSON.stringify(expenses));
 localStorage.setItem('tasks',JSON.stringify(tasks));
 localStorage.setItem('goals',JSON.stringify(goals));
 render();
}

function addExpense(){
 const d=document.getElementById('desc').value;
 const a=parseFloat(document.getElementById('amount').value||0);
 expenses.push({date:new Date().toLocaleDateString(),desc:d,amount:a});
 save();
}

function removeExpense(i){
 expenses.splice(i,1);
 save();
}

function editExpense(i){
 let desc=prompt("Edit description",expenses[i].desc);
 let amount=prompt("Edit amount",expenses[i].amount);

 if(desc!==null) expenses[i].desc=desc;
 if(amount!==null) expenses[i].amount=parseFloat(amount);
 save();
}

function addTask(){
 tasks.push({text:document.getElementById('taskInput').value,done:false});
 save();
}

function toggleTask(i){
 tasks[i].done=!tasks[i].done;
 save();
}

function editTask(i){
 let text=prompt("Edit task",tasks[i].text);
 if(text!==null) tasks[i].text=text;
 save();
}

function removeTask(i){
 tasks.splice(i,1);
 save();
}

function addGoal(){
 const name=document.getElementById('goalName').value;
 const target=parseFloat(document.getElementById('goalCost').value||0);

 goals.push({
   name:name,
   target:target,
   saved:0
 });

 save();
}

function addSavings(i){
 let amount=parseFloat(prompt("How much money did you save?"));
 if(!isNaN(amount)){
   goals[i].saved += amount;
   save();
 }
}

function editGoal(i){
 let name=prompt("Goal name",goals[i].name);
 let target=prompt("Target amount",goals[i].target);

 if(name!==null) goals[i].name=name;
 if(target!==null) goals[i].target=parseFloat(target);

 save();
}

function removeGoal(i){
 goals.splice(i,1);
 save();
}

function importCSV(event){
 const file=event.target.files[0];
 if(!file) return;

 const reader=new FileReader();

 reader.onload=function(e){
   const lines=e.target.result.split('\n').slice(1);

   lines.forEach(line=>{
     const cols=line.split(',');

     if(cols.length>=3){
       expenses.push({
         date:cols[0],
         desc:cols[1],
         amount:parseFloat(cols[2])
       });
     }
   });

   save();
 };

 reader.readAsText(file);
}

function exportCSV(){
 let rows=['Date,Description,Amount'];
 expenses.forEach(e=>rows.push(`${e.date},${e.desc},${e.amount}`));

 let blob=new Blob([rows.join('\n')],{type:'text/csv'});
 let a=document.createElement('a');
 a.href=URL.createObjectURL(blob);
 a.download='expenses.csv';
 a.click();
}

function render(){

 let ul=document.getElementById('expenses');
 ul.innerHTML='';

 let total=0;

 expenses.forEach((e,i)=>{
   total+=e.amount;

   let li=document.createElement('li');

   li.innerHTML=`
   ${e.date} - ${e.desc}: $${e.amount.toFixed(2)}
   <button onclick="editExpense(${i})">Edit</button>
   <button onclick="removeExpense(${i})">Remove</button>
   `;

   ul.appendChild(li);
 });

 document.getElementById('total').textContent=total.toFixed(2);

 let t=document.getElementById('tasks');
 t.innerHTML='';

 tasks.forEach((x,i)=>{
   let li=document.createElement('li');

   li.innerHTML=`
   <input type='checkbox' ${x.done?'checked':''}
   onchange='toggleTask(${i})'>

   ${x.text}

   <button onclick='editTask(${i})'>Edit</button>
   <button onclick='removeTask(${i})'>Remove</button>
   `;

   t.appendChild(li);
 });

 let goalList=document.getElementById('goals');
 goalList.innerHTML='';

 goals.forEach((g,i)=>{

   let pct=Math.min((g.saved/g.target)*100,100);

   let li=document.createElement('li');

   li.innerHTML=`
   <strong>${g.name}</strong><br>
   Saved: $${g.saved.toFixed(2)} / $${g.target.toFixed(2)}<br>

   <progress value="${pct}" max="100"></progress><br>

   <button onclick="addSavings(${i})">Add Savings</button>
   <button onclick="editGoal(${i})">Edit</button>
   <button onclick="removeGoal(${i})">Remove</button>
   <hr>
   `;

   goalList.appendChild(li);
 });
}

render();
