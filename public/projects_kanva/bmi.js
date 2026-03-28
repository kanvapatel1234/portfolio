const h=document.querySelector("#height")
const w=document.querySelector("#weight")
const hv=document.querySelector("#h")
const wv=document.querySelector("#w")
const b=document.querySelector("#bmi")
const butt=document.querySelector("#butt")
const res=document.querySelector("#res")

let bmi;
h.addEventListener("change",()=>{
    if(h.value==="cm"){
        w.value="kg"
    }
     else if(h.value==="inches"){
        w.value="pounds"
    }
    
})
w.addEventListener("change",()=>{
    if(w.value==="kg"){
        h.value="cm"
    }
     else if(w.value==="pounds"){
        h.value="inches"
    }
    
})


 
butt.addEventListener("click",()=>{

    let height = parseFloat(hv.value);
    let weight = parseFloat(wv.value);
   if (h.value === "inches") {
    bmi = (weight * 703) / (height ** 2);
    
}

else if (h.value === "cm") {
    bmi = weight / ((height * 0.01) ** 2);
    
}  
  
  
   bmi = bmi.toFixed(2);
    b.innerText="BMI-"+bmi;
   if(bmi<18.5){
    res.innerText="underweight"
    res.style.color = "skyblue";
}
else if(bmi>=18.5&&bmi<=25){
    res.innerText="normal"
    res.style.color = "#00ff99";
    
}
else if(bmi>25&&bmi<30){
    res.innerText="overweight"
    res.style.color = "orange";
}
else if(bmi>=30){
    res.innerText="obese"
    res.style.color = "red";
}
})
