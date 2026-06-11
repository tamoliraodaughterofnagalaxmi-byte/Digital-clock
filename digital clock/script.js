let  timeElement = document.getElementById("time")
let dateElement = document.getElementById("date")
let is24Hour=false ;//assumed
let toggleBtn=document.getElementById("toggle-btn")
function updateTime() {
    let now = new Date()   //create a live js date obj containing current yr,month,day,hr,min,sec
   let rawhours=now.getHours()  //backup hours//used to ampm,there we need to modulo with 12 right if we used hours variable which is stringified,js may confuse  to do math with text like"14"and may give wrong answers
    let hours = now.getHours()  //extracts the current hour(returns a number from 0 to 23)
    let minutes = now.getMinutes()
    let seconds = now.getSeconds()  
  hours = hours.toString().padStart(2, "0")//if the hr is 1 it converts to 01 to become standard padstart is used,padstart only on strings 
    minutes = minutes.toString().padStart(2, "0")
    seconds = seconds.toString().padStart(2, "0")
 let year = now.getFullYear()
    let month = (now.getMonth() + 1).toString().padStart(2, "0")//starts fro 0 so to get 12 months will add 1(calender month)
    let day = now.getDate().toString().padStart(2, "0")
   dateElement.textContent = `${day}-${month}-${year}`
    if (is24Hour==false) { //checks if th24hr mode is turned off//as we did above right so it executes
       const amPm = rawhours >= 12 ? "PM" : "AM"
        hours = rawhours % 12 || 12 ;
      hours=hours.toString().padStart(2,"0");//becoz line 22gives number right ,to get clockformat as 00:00 it must be strigified
                                             //converts 24hr to 12 hr//if it is mrn 12%12=0so this is falsy value so it executes with || operator it checks for the truthy value so 12 executed.//if it is 12(noon)to0 12%12 gives 0 same process
        timeElement.textContent = `${hours}:${minutes}:${seconds} ${amPm}`  
        }
    else{
            timeElement.textContent = `${hours}:${minutes}:${seconds} `
        }
  
 toggleBtn.addEventListener("click",()=>{
    is24Hour= !is24Hour;
if (is24Hour){
    toggleBtn.textContent="Switch  to 12-Hour";

}
else{
    toggleBtn.textContent="Switch  to 24-Hour"; 
   
}
updateTime()//calls one time//to immediately refresh the clock after changing mode//instead of this need to wait to display
 })
}
setInterval(updateTime,1000)//for every second clling the function