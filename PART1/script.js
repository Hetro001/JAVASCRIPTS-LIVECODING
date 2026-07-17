

function checkoffer() {
    let askingPrice = 5000;
    let minPrice = 3500;
    let useroffer = offer.value;

    if(useroffer >= askingPrice){
        message.innerText = " Deal! You go carry am go"
    } else if(useroffer >= minPrice && offer <= askingPrice){
        message.innerText = "Abeg add small money";
    }else {
        message.innerText = "Ah ah, That price is too low o"
    };
    
}


