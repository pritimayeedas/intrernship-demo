



function displayinput(val){

    display.value+=val
    
}
function allclear(){
    display.value=""
}

function del(){
    let getdata=displayinput.value
    console.log(getdata)
    newdata=getdata.slice(0,getdata.length-1)
    console.log(newdata);
    displayinput.value=newdata
}
function result(){

    let getdata=display.value
    display.value=eval(getdata)
}




