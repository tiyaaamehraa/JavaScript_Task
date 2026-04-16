
var captcha,displayCaptcha,allCaptchaInput ;
function generateCaptcha()
{
    displayCaptcha = document.getElementById("gcap");
    captcha= parseInt((Math.random())*55321);
    console.log(captcha);
    displayCaptcha.innerHTML = captcha;
    allCaptchaInput = document.querySelector("#otp").children;
}
generateCaptcha();


var mixCap;
allCaptchaInput[0].addEventListner("input",() => {
    capVerify();
    allCaptchaInput[1].focus();
});
allCaptchaInput[1].addEventListner("input",() => {
    capVerify();
    allCaptchaInput[2].focus();
});
allCaptchaInput[2].addEventListner("input",() => {
    capVerify();
    allCaptchaInput[3].focus();
});
allCaptchaInput[3].addEventListner("input",() => {
    capVerify();
    allCaptchaInput[4].focus();
});
allCaptchaInput[4].addEventListner("input",() => {
    capVerify();
});


function capVerify()
{
    mixCap = `${allCaptchaInput[0].value}${allCaptchaInput[1].value}${allCaptchaInput[2].value}${allCaptchaInput[3].value}${allCaptchaInput[4].value}${allCaptchaInput[5].value}`
    console.log(mixCap);
}



// ---------**********------------ generate otp only ------------************--------------
// var captcha,displayCaptcha ;
// function generateCaptcha()
// {
//     displayCaptcha = document.getElementById("gcap");
//     captcha= parseInt((Math.random())*55321);
//     console.log(captcha);
//     displayCaptcha.innerHTML = captcha;
// }
// generateCaptcha();

// ---------**********------------ generate otp only ------------************--------------




// ---------**********------------ check or verify the otp. otp match or not ------------************--------------
// function capVerify()
// {
//     mixCap = `${allCaptchaInput[0].value}${allCaptchaInput[1].value}${allCaptchaInput[2].value}${allCaptchaInput[3].value}${allCaptchaInput[4].value}${allCaptchaInput[5].value}`

// }