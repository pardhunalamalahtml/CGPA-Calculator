function calculateCGPA(){
  const inputs=document.querySelectorAll(".sgpa");
  let total=0;
  inputs.forEach(input=>{
    total+=Number(input.value);
  })
  let cgpa=(total/inputs.length).toFixed(2);
  document.getElementById("result").innerHTML=" YOUR CGPA IS: "+cgpa;
}
function createInputs(){
  const count=document.getElementById("semesterCount").value;
  const container=document.getElementById("inputs");
  container.innerHTML ="";
  for(let i=1;i<=count;i++){
    const div=document.createElement("div");
    div.className="semester";
    div.innerHTML=`
      <label>SGPA of Semester ${i}</label>
      <input
        type="number"
        class="sgpa"
        min="0"
        max="10"
        step="0.01"
        placeholder="(0-10)">
        `;
        container.appendChild(div);
  
     }
  }