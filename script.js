const input = document.querySelector(".search");
const button = document.querySelector(".button");
const copy = document.querySelector(".img");

const str = ("ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@#$%&*");

button.addEventListener("click", function(){
    console.log("button click");

    let pass = "";

    for(let i=0 ; i<12 ; i++){
    const random = Math.floor(str.length*Math.random());
    console.log(str[random]);

    pass = pass + str[random];
 
    input.value = pass;
}
});

copy.addEventListener("click", function(){
    navigator.clipboard.writeText(input.value);

    alert("Password copied");
});





























// 1. Input box ko select kiya hai. Is input me generated password dikhayenge.
//const input = document.querySelector(".search");

// 2. Generate Password button ko select kiya hai.Jab user is button par click karega tab password generate hoga.
//const button = document.querySelector(".button");

// 3. Copy icon ko select kiya hai. Abhi use nahi kiya hai, baad me password copy karne ke liye use hoga.
//const copy = document.querySelector(".img");

// 4. Ye string hai jisme password ke liye saare characters rakhe hain. Random character isi string se select hoga.
//const str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@#$%&*";

// 5. Button par click event lagaya hai.User jab button par click karega tab ye function chalega.
//button.addEventListener("click", function(){

    // 6. Password store karne ke liye ek empty string banayi.Shuru me password khaali hai.
    //let pass = "";

    // 7. Loop 12 baar chalega.Har baar ek random character password me add hoga.
    //for(let i = 0; i < 12; i++){

        // 8. String ki length ke according random index generate kiya. Math.random() 0 se 1 ke beech number deta hai.
        // Math.floor() decimal ko integer me convert karta hai.
        //const random = Math.floor(str.length * Math.random());

        // 9. Random index se character nikala.aur password me add kar diya.
        //pass = pass + str[random];
    //}

    // 10. Loop complete hone ke baad.final password input box me dikha diya.
    //input.value = pass;
//});