// ------------------------------coding for sgpa tp cgpa converter--------------------------------------
function sgpa()
{
    
    var first= document.getElementById('first').value
    var sec= document.getElementById('sec').value
    var third= document.getElementById('third').value
    var forth= document.getElementById('forth').value
    var fifth= document.getElementById('fifth').value
    var sixth= document.getElementById('sixth').value
    var semisters= document.getElementById('semisters').value
    var grading= document.getElementById('grading').value

// -------------------------------------coding for patternchk in input fields------------------------------------
let a= document.getElementById('first').value
if(a<0 || a>10){
    alert('data invaled');
    return false;
}
let b= document.getElementById('sec').value
if(b<0 || b>10){
    alert('data invaled');
    return false;
}
let c= document.getElementById('third').value
if(c<0 || c>10){
    alert('data invaled');
    return false;
}
let d= document.getElementById('forth').value
if(d<0 || d>10){
    alert('data invaled');
    return false;
}
let e= document.getElementById('fifth').value
if(e<0 || e>10){
    alert('data invaled');
    return false;
}
let f= document.getElementById('sixth').value
if(f<0 || f>10){
    alert('data invaled');
    return false;
}
let g= document.getElementById('semisters').value
if(g<0 || g>6){
    alert('data invaled');
    return false;
}
    // // --------------------------------------------------------------------------------------------------------------
   
   
    var sgpa=parseFloat(first)+parseFloat(sec)+parseFloat(third)+parseFloat(forth)+parseFloat(fifth)+parseFloat(sixth)
    sgpa=sgpa/parseInt(semisters);    
    var cgpa=sgpa*parseInt(grading);
    if(isNaN(cgpa)){
        alert("Please enter valid details for each semister");
    }else{
        // document.write("total percentage is: "+total);
    // alert("Your Have Only:  "+total +"%");
    document.getElementById("heading").innerText=("CGPA is:  "+sgpa.toFixed(2)+ ' and Percentage is: '+cgpa.toFixed(1)+"%");
        }
}
// function sgpa()
// {   
//     var result=0;
//     for(var i=1;i<=5;i++){
//     var a = prompt("Enter SGPA semister : "+ (i));
//     var result=parseint(result)+parseInt(a)/5*10;
//          if (result==NaN){
//             alert("Please Valid Data");
//          }
// }
//      alert("Your Have Only:  "+result +"%   for 5 semisters"); 
// 
// }
     
  
// -----------------------------------coding to How to Use btn -------------------------------------------------
function use()
{
document.getElementById('disp').style.display="block";
}
function hide()
{
document.getElementById('disp').style.display="none";
}

function check(){
    var check=document.getElementById('first').value;
    if (check<0 || check >10)
    {
        setTimeout(
            function(){
                alert('check entered value');
            },2000
        );
      
    }
        
      
}