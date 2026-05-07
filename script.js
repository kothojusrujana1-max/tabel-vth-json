async function reg(e){
    e.preventDefault();

    let allForms=document.forms;
    let myForm=allForms.regForm;

    let name = myForm.name.value.trim();
    let email = myForm.email.value.trim();
    let number = myForm.number.value.trim();
    let password = myForm.password.value.trim();
    let cPassword = myForm.cPassword.value.trim();
//  validations
    if(name==="" || email==="" || number==="" || password==="" || cPassword===""){
        alert("Please fill all fields");
        return;
    }
let emailPattern=/^[a-z0-9.]{1,60}@gmail\.com$/;
let passwordpattern=/^(?=.*[A-Z])(?=.*[a-z])(?=.*[0-9])(?=.*\W).{8,30}$/
let numberPattern=/^[6-9][0-9]{9}$/;

let result=emailPattern.test(email);
if(result===false){
    alert("Please enter a valid email");
    return;
}

let result2=passwordpattern.test(password);
if(result2===false){
    alert("Please enter a valid password");
    return;
}

let result3=numberPattern.test(number);
if(result3===false){
    alert("Please enter a valid phone number");
    return;
}

    if(password !== cPassword){
        alert("Passwords do not match");
        return;
    }
    let obj = {
        name:name,
        email:email,
        number:number,
        password:password,
        cPassword:cPassword
    }

   let response= await fetch("http://localhost:3001/students",{
        method:"POST",
        headers:{
            "Content-Type": "application/json"
        },
        body:JSON.stringify(obj)
    })
    console.log(await response.json());
    console.log(obj);
}